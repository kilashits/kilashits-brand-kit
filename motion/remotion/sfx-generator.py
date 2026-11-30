import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
FPS = 30
rng = np.random.default_rng(7)
import os
HERE = os.path.dirname(os.path.abspath(__file__))
# Writes to Remotion's public/sfx (used by the compositions) and to ../sfx (the standalone WAV pack).
OUT_DIRS = [os.path.join(HERE, "public", "sfx"), os.path.join(HERE, "..", "sfx")]
T = lambda f: f / FPS  # frame -> detik

# ---------------- primitif ----------------
def n_(d): return int(d * SR)
def t_(d): return np.arange(n_(d)) / SR
def exp_env(d, tau, attack=0.002):
    t = t_(d); e = np.exp(-t / tau); a = np.minimum(t / max(attack, 1e-4), 1); return e * a
def sine(f, d, tau, attack=0.002, phase=0):
    return np.sin(2 * np.pi * f * t_(d) + phase) * exp_env(d, tau, attack)
def sweep_sine(f0, f1, d, tau, attack=0.002, curve=3.0):
    t = t_(d); x = t / d
    f = f1 + (f0 - f1) * np.exp(-curve * x)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * exp_env(d, tau, attack)
def hp(x, f, o=4): return sosfilt(butter(o, f, "hp", fs=SR, output="sos"), x)
def lp(x, f, o=4): return sosfilt(butter(o, f, "lp", fs=SR, output="sos"), x)
def noise(d): return rng.standard_normal(n_(d))
def bell(f, d=1.6, amp=1.0):
    parts = [(1, 1.0, 1.0), (2.76, 0.55, 0.6), (5.4, 0.25, 0.35), (8.93, 0.1, 0.2)]
    x = np.zeros(n_(d))
    for r, a, k in parts:
        x += a * sine(f * r, d, 0.55 * k * d / 1.6 + 0.05)
    return x * amp / 1.9
def pluck(f, d=0.22, amp=1.0):
    x = sine(f, d, 0.07) + 0.4 * sine(2 * f, d, 0.05) + 0.15 * sine(3 * f, d, 0.03)
    return x * amp / 1.4
def thump(d=0.35, amp=1.0, f0=110, f1=42):
    return sweep_sine(f0, f1, d, 0.11, 0.003, 6) * amp
def click(amp=1.0):
    x = hp(noise(0.012), 2500) * exp_env(0.012, 0.003, 0.0005)
    return (x * 0.8 + 0.5 * sine(1700, 0.012, 0.004, 0.0005)) * amp
def sweep_noise(d, f0, f1, curve_fn=None, bw=0.45, amp=1.0, attack=0.1, release=0.15, pan_fn=None):
    """derau terfilter bandpass dengan frekuensi tengah bergerak; kembalikan stereo."""
    n = n_(d); x = noise(d); out = np.zeros(n); chunk = 256
    zi = None; pos = 0
    xs = np.arange(n) / n
    while pos < n:
        c = pos + chunk // 2
        p = xs[min(c, n - 1)]
        if curve_fn: p = curve_fn(p)
        fc = np.exp(np.log(f0) + (np.log(f1) - np.log(f0)) * p)
        lo, hi = fc * (1 - bw / 2), min(fc * (1 + bw / 2), SR / 2 * 0.95)
        sos = butter(2, [lo, hi], "bp", fs=SR, output="sos")
        if zi is None: zi = np.zeros((sos.shape[0], 2))
        y, zi = sosfilt(sos, x[pos:pos + chunk], zi=zi)
        out[pos:pos + chunk] = y; pos += chunk
    t = t_(d)
    env = np.minimum(t / attack, 1) * np.minimum((d - t) / release, 1)
    out = out * env
    out = out / (np.max(np.abs(out)) + 1e-9) * amp
    if pan_fn is None: return np.stack([out, out], 1)
    p = np.clip(pan_fn(xs), -1, 1)
    l = np.cos((p + 1) * np.pi / 4); r = np.sin((p + 1) * np.pi / 4)
    return np.stack([out * l, out * r], 1)
def zap(amp=1.0):
    d = 0.32
    a = hp(noise(d), 3000) * exp_env(d, 0.05, 0.001) * 0.7
    b = sweep_sine(4200, 260, d, 0.09, 0.001, 9) * 0.8
    c = np.zeros(n_(d))
    for _ in range(26):  # retakan listrik
        i = int(abs(rng.exponential(0.07)) * SR)
        if i < n_(d) - 200:
            c[i:i + 90] += rng.standard_normal(90) * np.hanning(90)
    c = hp(c, 2000) * 1.2
    return (a + b + c) * amp / 2.2
def sparkle(d=0.5, amp=1.0, n=7, fmin=3000, fmax=9000):
    x = np.zeros(n_(d))
    for k in range(n):
        s = int(rng.uniform(0, d * 0.7) * SR)
        f = rng.uniform(fmin, fmax); seg = sine(f, 0.12, 0.025, 0.001) * rng.uniform(0.4, 1)
        x[s:s + len(seg)] += seg[: len(x) - s]
    return x * amp / 2.5
def stereo(x, p=0.0):
    l = np.cos((p + 1) * np.pi / 4); r = np.sin((p + 1) * np.pi / 4); return np.stack([x * l, x * r], 1)

class Track:
    def __init__(self, dur):
        self.n = n_(dur); self.y = np.zeros((self.n, 2)); self.dry = np.zeros((self.n, 2)); self.wet = np.zeros((self.n, 2))
    def add(self, sig, t0, gain=1.0, pan=0.0, wet=0.0):
        if sig.ndim == 1: sig = stereo(sig, pan)
        s = int(t0 * SR)
        if s >= self.n: return
        e = min(s + len(sig), self.n); seg = sig[: e - s] * gain
        self.y[s:e] += seg * (1 - 0.0); self.wet[s:e] += seg * wet
    def render(self):
        ir_n = n_(0.7); t = np.arange(ir_n) / SR
        ir = rng.standard_normal((ir_n, 2)) * (np.exp(-t / 0.16) * np.minimum(t / 0.01, 1))[:, None]
        ir = hp(lp(ir.T, 7000), 200).T
        ir /= np.sqrt(np.sum(ir ** 2, 0)) + 1e-9
        rev = np.stack([fftconvolve(self.wet[:, c], ir[:, c])[: self.n] for c in (0, 1)], 1)
        mix = self.y + 0.75 * rev
        mix = hp(mix.T, 35, 2).T
        rms = np.sqrt(np.mean(mix ** 2)) + 1e-9
        mix = mix * (10 ** (-21 / 20) / rms)          # target RMS sekitar -21 dBFS
        mix = 0.89 * np.tanh(mix / 0.89)               # pembatas lembut
        # fade-out singkat di ujung agar tidak terpotong
        f = n_(0.08); mix[-f:] *= np.linspace(1, 0, f)[:, None]
        return mix
def save(name, mix):
    data = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
    for d in OUT_DIRS:
        os.makedirs(d, exist_ok=True)
        wavfile.write(os.path.join(d, name), SR, data)

PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.7, 1318.5, 1568.0]  # C pentatonik

# ================= LOGO (150 frame = 5 dtk) =================
tr = Track(5.0)
tr.add(sweep_noise(0.34, 500, 6500, lambda p: p ** 1.6, 0.6, 0.45, 0.25, 0.04), T(0), 0.9)          # whoosh naik sebelum kilat
tr.add(zap(), T(6), 0.42, wet=0.18)                                                                    # kilat menyambar (ikon)
tr.add(thump(0.4, 0.9), T(9), 0.5)                                                                   # benturan ikon
tr.add(bell(1760, 1.3, 0.35), T(14), 0.5, wet=0.5)                                                     # kilau glow
for i in range(9):                                                                                    # huruf naik berurutan
    f = T(18 + i * 3)
    tr.add(pluck(PENTA[i], 0.24, 0.75), f + 0.02, 0.55, pan=-0.5 + i * 0.125, wet=0.22)
    tr.add(click(0.5), f, 0.5, pan=-0.5 + i * 0.125)
tr.add(sweep_noise(1.0, 1800, 9000, lambda p: p, 0.35, 0.5, 0.2, 0.3, pan_fn=lambda x: -0.7 + 1.4 * x), T(62), 0.7, wet=0.2)  # kilau menyapu
tr.add(sparkle(0.9, 0.9, 12), T(66), 0.55, wet=0.3)
tr.add(bell(2093, 1.9, 0.6), T(90), 0.55, wet=0.6)                                                     # ding akhir
tr.add(bell(1046.5, 1.9, 0.5), T(90), 0.35, wet=0.6)
save("logo.wav", tr.render())

# ================= PONSEL (210 frame = 7 dtk) =================
tr = Track(7.0)
tr.add(sweep_noise(0.75, 250, 2600, lambda p: p ** 1.3, 0.7, 0.55, 0.3, 0.15), T(0), 0.8)              # ponsel naik
tr.add(thump(0.45, 1.0, 95, 48), T(21), 0.5)                                                          # ponsel mendarat
tr.add(pluck(880, 0.2, 0.6), T(16), 0.4, wet=0.2)                                                      # bingkai klip pop
for i, d in enumerate([0, 5, 10]):                                                                     # baris teks tergambar
    tr.add(click(0.7), T(28 + d), 0.4, pan=-0.2 + i * 0.1)
    tr.add(pluck(PENTA[i + 1], 0.16, 0.5), T(28 + d), 0.28, pan=-0.2 + i * 0.1, wet=0.2)
tr.add(thump(0.25, 0.6, 140, 70), T(36), 0.5)                                                          # lampu sorot dinyalakan
tr.add(click(1.0), T(36), 0.7)
tr.add(sweep_noise(0.5, 300, 3500, lambda p: p ** 2, 0.25, 0.4, 0.2, 0.05), T(36), 0.55)               # dengung naik
sx = lambda p: np.interp(p, [0, 14 / 56, 28 / 56, 42 / 56, 1], [246, 150, 252, 168, 204])              # sama dengan posisi sorot (pan mengikuti)
def pan_follow(p): return (sx(p) - 200) / 70
tr.add(sweep_noise(1.87, 700, 2300, lambda p: 0.5 + 0.5 * np.sin(p * np.pi * 4), 0.55, 0.7, 0.3, 0.2, pan_fn=pan_follow), T(40), 0.8)  # menyapu
tr.add(thump(0.3, 0.8, 120, 55), T(96), 0.5)                                                           # mendarat
tr.add(click(1.0), T(96), 0.6)
tr.add(bell(1318.5, 1.6, 0.8), T(100), 0.6, wet=0.5)                                                   # play muncul
tr.add(bell(1975.5, 1.4, 0.5), T(100) + 0.04, 0.4, wet=0.5)
tr.add(sweep_noise(0.9, 2500, 8500, lambda p: p, 0.4, 0.4, 0.1, 0.5), T(100), 0.45, wet=0.3)           # gelombang cahaya
for i, f in enumerate([104, 108, 112]):                                                                # kilau
    tr.add(pluck(2093 * (1 + i * 0.25), 0.18, 0.7), T(f), 0.4, pan=-0.6 + i * 0.1, wet=0.4)
    tr.add(sparkle(0.25, 0.6, 4, 4000, 9500), T(f), 0.4, pan=-0.6)
tr.add(sparkle(1.0, 0.7, 10, 3500, 9000), T(118), 0.3, wet=0.5)
save("phone.wav", tr.render())

# ================= OUTRO (180 frame = 6 dtk) =================
tr = Track(6.0)
tr.add(sweep_noise(1.5, 400, 4500, lambda p: np.sin(p * np.pi / 2), 0.55, 0.5, 0.3, 0.5, pan_fn=lambda x: -0.8 + 1.6 * x), T(0), 0.5)  # pita cahaya
tr.add(zap(), T(4), 0.4, wet=0.15)                                                                     # ikon menyambar
tr.add(thump(0.35, 0.85), T(8), 0.45)
tr.add(bell(1568, 1.0, 0.5), T(12), 0.45, wet=0.5)                                                     # cincin kejut
for i, f in enumerate([20, 25, 30, 35]):                                                               # kata demi kata
    tr.add(sweep_noise(0.2, 1200, 3200, None, 0.5, 0.4, 0.05, 0.1), T(f) - 0.04, 0.5, pan=-0.4 + i * 0.27)
    tr.add(pluck(PENTA[i * 2 // 1 % 9], 0.22, 0.8), T(f) + 0.03, 0.5, pan=-0.4 + i * 0.27, wet=0.22)
    tr.add(thump(0.15, 0.5, 130, 80), T(f) + 0.02, 0.4, pan=-0.4 + i * 0.27)
tr.add(sweep_noise(0.7, 1500, 7000, lambda p: p, 0.4, 0.5, 0.05, 0.1), T(48), 0.55)                    # garis magenta tergambar
tr.add(pluck(1567.98, 0.26, 0.8), T(68), 0.4, wet=0.3)                                                 # garis selesai
tr.add(sweep_sine(300, 900, 0.22, 0.12, 0.004, 3) , T(66), 0.55)                                       # tombol bloop
tr.add(sine(1180, 0.18, 0.08), T(68), 0.3, wet=0.2)
tr.add(click(1.0), T(104), 0.6, pan=0.05)                                                              # tombol ditekan
tr.add(thump(0.12, 0.6, 180, 90), T(104), 0.5)
tr.add(click(0.7), T(108), 0.7)                                                                        # dilepas
tr.add(bell(1046.5, 1.4, 0.7), T(111), 0.45, wet=0.5)                                                  # chime sukses C-E-G
tr.add(bell(1318.5, 1.4, 0.7), T(111) + 0.09, 0.45, wet=0.5)
tr.add(bell(1568.0, 1.8, 0.8), T(111) + 0.18, 0.5, wet=0.6)
tr.add(sweep_noise(0.9, 2000, 9000, lambda p: p, 0.4, 0.3, 0.1, 0.3), T(108), 0.4, wet=0.3)            # gelombang
tr.add(sweep_noise(0.75, 400, 3500, lambda p: p ** 1.4, 0.6, 0.4, 0.3, 0.1), T(128), 0.6)              # logo naik
tr.add(bell(2093, 2.0, 0.6), T(148), 0.45, wet=0.6)                                                    # ding penutup
tr.add(bell(1046.5, 2.0, 0.5), T(148), 0.3, wet=0.6)
save("outro.wav", tr.render())
print("ok")
