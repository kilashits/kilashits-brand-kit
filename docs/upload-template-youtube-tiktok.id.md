# Template Upload kilashits: YouTube & TikTok

Panduan untuk AI assistant (dan tim) saat mengisi judul, deskripsi, tag, caption, tagar, dan mention untuk setiap video kilashits. Isi template sesuai video yang diunggah, hitung karakternya, lalu jalankan cek akhir sebelum menyerahkan hasil.

Terakhir diperbarui: 1 Desember 2026.

---

## 1. Cara agent memakai file ini

1. **Kumpulkan data video dulu.** Wajib ada: inti momen, nama acara, nama kanal/akun asli, link video asli, dan platform asli. Sebaiknya ada: nama bintang tamu, tanggal tayang asli, dan layanan (Kilas Harian/Podcast/Panggung/Siaran).
2. **Kalau data wajib kurang,** ajukan satu pertanyaan singkat. Jangan menebak nama kanal, tamu, atau tanggal.
3. **Isi template** di bagian 3 (YouTube) dan 4 (TikTok). Ganti semua `[...]` dan jangan sisakan satu pun.
4. **Hitung karakter** setiap kolom (lihat bagian 2) dan laporkan angkanya dalam format `(jumlah/batas)`.
5. **Jalankan cek akhir** di bagian 6.

### Format serah terima yang diharapkan

```
YOUTUBE
Judul (72/100): ...
Deskripsi (1.240/5.000): ...
Tag (310/500): ...

TIKTOK
Caption (612/4.000): ...
Tagar (5): ...
Mention: @...
```

---

## 2. Batas karakter & cara menghitung

| Platform | Kolom | Batas | Target ideal | Catatan |
|---|---|---|---|---|
| YouTube | Judul | 100 | 50–70 | Di ponsel hanya ±40–60 karakter pertama yang terlihat. Inti momen wajib di depan. |
| YouTube | Deskripsi | 5.000 | 800–1.800 | Hanya 2 baris pertama (±150 karakter) yang tampil sebelum "…lainnya". |
| YouTube | Tag | 500 total | 250–450 | Dihitung termasuk koma. Tag multi-kata dihitung plus 2 karakter (tanda kutip) oleh YouTube. |
| YouTube | Tagar di deskripsi | maks. 3 disarankan | 3 | 3 tagar pertama tampil di atas judul. Lebih dari 60 tagar membuat semua tagar diabaikan. |
| TikTok | Caption (termasuk tagar & mention) | 4.000 | 300–900 | Hanya ±1 baris pertama (±90 karakter) yang terlihat sebelum "lainnya". |
| TikTok | Tagar | dihitung dalam caption | 3–6 | Lebih sedikit dan relevan lebih baik daripada banyak dan umum. |
| TikTok | Mention | dihitung dalam caption | 1–3 | Hanya akun resmi yang sudah dipastikan ada. |

### Aturan menghitung

- Hitung **semua karakter**: huruf, angka, spasi, tanda baca, baris baru (1 karakter per baris), tagar (`#`), dan mention (`@`).
- **Emoji bisa terhitung 2 karakter atau lebih** di sebagian platform. Sisakan cadangan minimal 5% dari batas.
- **YouTube menolak tanda `<` dan `>`** di judul dan deskripsi. Jangan dipakai.
- Untuk menghitung, pakai kode bila tersedia, misalnya `len(teks)` di Python. Jangan memperkirakan.

---

## 3. YouTube

### 3.1 Judul (batas 100)

**Template** (54 karakter; bagian tetap 18 karakter, tersisa ±82 karakter untuk diisi):

```
[inti momen] | [nama acara] – [kanal asli] | kilashits
```

**Contoh terisi** (70/100):

```
ngaku pernah ditolak 30 kali | Obrolan Sore – Kanal Contoh | kilashits
```

Aturan judul:
- Huruf kecil untuk inti momen (gaya brand). Nama acara dan kanal ikuti penulisan resminya.
- Isinya **apa yang benar-benar terjadi** di klip. Dilarang clickbait, kata "viral", "heboh", "gak nyangka", atau janji yang tidak ada di video.
- Kalau melewati 100 karakter, pendekkan dengan urutan ini: (1) hapus `| kilashits`, (2) singkat nama acara, (3) pendekkan inti momen. **Kanal asli tidak boleh dihapus.**
- Untuk Shorts, `#shorts` boleh ditaruh di deskripsi, tidak perlu di judul.

### 3.2 Deskripsi (batas 5.000)

**Template** (1.154 karakter dengan placeholder; bagian tetap ±820 karakter):

```
[Kalimat 1: siapa melakukan/mengatakan apa, di acara apa. Maks ±150 karakter.]
[Kalimat 2: konteks singkat atau hal yang dibahas, pakai kata kunci alami.]

🎬 Sumber asli: [nama acara] – [nama kanal asli]
📅 Tayang asli: [tanggal tayang asli, mis. 28 November 2026]
👤 Tampil: [nama bintang tamu / pengisi acara]
▶️ Tonton versi lengkap: [link video asli]

Klip ini potongan singkat dari konten di atas. Seluruh hak cipta video, audio, dan acara milik pemilik aslinya. Kalau suka momennya, dukung kreator aslinya dengan menonton versi lengkap di kanal mereka.

––––––––––
Tentang kilashits
kilashits memotong momen hiburan paling seru menjadi video pendek, lengkap dengan sumber aslinya. Kilas dulu, baru hits.

Yang tayang di kilashits:
• Kilas Harian: momen hiburan pilihan
• Kilas Podcast: potongan obrolan podcast Indonesia
• Kilas Panggung: momen konser, stand-up, dan acara live
• Kilas Siaran: cuplikan acara TV dan siaran

Pemilik konten yang ingin klipnya dihapus atau ingin bekerja sama, hubungi: [email kilashits]
Kami tanggapi setiap permintaan.

Ikuti kilashits. Sebentar, lagi kami kilas.

#kilashits #[namaacara] #[layanan, mis. kilaspodcast]
```

**Contoh terisi** (1.117/5.000):

```
Rina Contoh mengaku pernah ditolak 30 kali sebelum film pertamanya dibuat, dalam podcast Obrolan Sore.
Ia cerita cara bertahan saat proposal filmnya terus ditolak produser.

🎬 Sumber asli: Obrolan Sore – Kanal Contoh
📅 Tayang asli: 28 November 2026
👤 Tampil: Rina Contoh
▶️ Tonton versi lengkap: https://www.youtube.com/watch?v=CONTOH

Klip ini potongan singkat dari konten di atas. Seluruh hak cipta video, audio, dan acara milik pemilik aslinya. Kalau suka momennya, dukung kreator aslinya dengan menonton versi lengkap di kanal mereka.

––––––––––
Tentang kilashits
kilashits memotong momen hiburan paling seru menjadi video pendek, lengkap dengan sumber aslinya. Kilas dulu, baru hits.

Yang tayang di kilashits:
• Kilas Harian: momen hiburan pilihan
• Kilas Podcast: potongan obrolan podcast Indonesia
• Kilas Panggung: momen konser, stand-up, dan acara live
• Kilas Siaran: cuplikan acara TV dan siaran

Pemilik konten yang ingin klipnya dihapus atau ingin bekerja sama, hubungi: halo@contoh.id
Kami tanggapi setiap permintaan.

Ikuti kilashits. Sebentar, lagi kami kilas.

#kilashits #obrolansore #kilaspodcast
```

Aturan deskripsi:
- **Kalimat 1 menjawab langsung**: siapa, melakukan/mengatakan apa, di acara apa. Kalimat ini muncul di hasil pencarian dan sering dikutip mesin jawaban.
- Baris `Sumber asli` dan link asli **wajib**, tidak boleh dihapus atau dipindah ke bawah.
- Kalau tanggal tayang atau nama tamu tidak diketahui, **hapus barisnya**. Jangan menebak.
- Sisa kuota (±3.500 karakter) boleh dipakai untuk ringkasan isi klip 2–4 kalimat. Jangan diisi kata kunci berulang.
- Maksimal 3 tagar di baris terakhir.

### 3.3 Tag (batas 500 total)

**Tag dasar** (157 karakter, selalu dipakai):

```
kilashits, kilas dulu baru hits, klip hiburan, potongan podcast, klip podcast indonesia, cuplikan acara tv, video pendek, shorts indonesia, hiburan indonesia
```

**Contoh tag dasar + tag per video** (244/500):

```
kilashits, kilas dulu baru hits, klip hiburan, potongan podcast, klip podcast indonesia, cuplikan acara tv, video pendek, shorts indonesia, hiburan indonesia, obrolan sore, kanal contoh, rina contoh, ditolak 30 kali, cerita gagal sebelum sukses
```

Tambahkan 3–6 tag per video: nama acara, kanal asli, nama tamu, dan 1–2 frasa topik yang mungkin dicari orang. Jangan memakai nama orang atau acara yang tidak muncul di klip.

### 3.4 Setelan tetap (sudah di Default upload)

- Visibilitas: **Pribadi** sampai semua placeholder terisi, baru ganti ke Publik.
- Kategori: Hiburan · Lisensi: YouTube Standar · Bahasa: Indonesia.

---

## 4. TikTok

### 4.1 Caption (batas 4.000, termasuk tagar & mention)

**Template** (500 karakter dengan placeholder; bagian tetap ±188 karakter):

```
[Kalimat 1: inti momen, siapa + apa. Maks ±90 karakter supaya tidak terpotong.]
[Kalimat 2–3: konteks singkat dengan kata kunci yang biasa diketik orang di pencarian TikTok.]

🎬 Sumber: [nama acara] – [@akunresmi atau nama kanal asli]
📅 Tayang asli: [tanggal] di [platform asli]
▶️ Versi lengkap: cari "[judul/nama acara]" di [platform asli]

Klip ini potongan singkat. Hak cipta milik pemilik aslinya.

Kilas dulu, baru hits. Ikuti kilashits.

#kilashits #[namaacara] #[namatamu] #[layanan] #[topik]
```

**Contoh terisi** (523/4.000):

```
Rina Contoh ngaku pernah ditolak 30 kali sebelum film pertamanya jadi.
Di podcast Obrolan Sore, ia cerita cara bertahan saat proposal film terus ditolak produser. Cocok buat kamu yang lagi merintis karier kreatif.

🎬 Sumber: Obrolan Sore – @kanalcontoh
📅 Tayang asli: 28 November 2026 di YouTube
▶️ Versi lengkap: cari "Obrolan Sore Rina Contoh" di YouTube

Klip ini potongan singkat. Hak cipta milik pemilik aslinya.

Kilas dulu, baru hits. Ikuti kilashits.

#kilashits #obrolansore #rinacontoh #kilaspodcast #ceritakarier
```

Aturan caption:
- **Baris 1 adalah inti momen (±90 karakter)**, karena hanya bagian ini yang terlihat sebelum "lainnya".
- TikTok bekerja seperti mesin pencari. Tulis frasa yang biasa diketik orang (misalnya "cerita gagal sebelum sukses") secara alami di kalimat 2–3, bukan sebagai daftar.
- Link di caption TikTok biasanya tidak bisa diklik. Karena itu tulis **"cari [judul] di [platform]"**, bukan URL.
- Teks di layar (judul di video) dan ucapan di klip juga dibaca TikTok. Usahakan kata kunci utama ada di caption **dan** di teks layar.

### 4.2 Tagar

Pakai 3–6 tagar, dengan urutan:

1. `#kilashits` (selalu)
2. `#[namaacara]`, ditulis tanpa spasi, huruf kecil
3. `#[namatamu]`, kalau ada
4. `#[layanan]`: `#kilasharian` / `#kilaspodcast` / `#kilaspanggung` / `#kilassiaran`
5. `#[topik]`: 1–2 tagar topik spesifik, misalnya `#ceritakarier` atau `#standupcomedy`

**Jangan pakai** `#fyp`, `#foryou`, `#viral`, `#xyzbca`. Tagar ini tidak relevan dengan isi, dan bertentangan dengan aturan brand untuk tidak menjanjikan viral.

### 4.3 Mention

- Mention **akun TikTok resmi** kanal asli atau bintang tamu, **hanya jika sudah dipastikan** akunnya ada dan centang/resmi.
- Kalau tidak ada akun TikTok resmi, tulis nama kanal **tanpa @**.
- Maksimal 3 mention. Jangan mention akun yang tidak ada di klip.

---

## 5. Prinsip SEO, AEO & GEO

| Prinsip | Penerapan |
|---|---|
| **SEO** (pencarian YouTube/TikTok/Google) | Kata kunci utama di 60 karakter pertama judul dan kalimat pertama deskripsi/caption. Tag dan tagar spesifik (acara, tamu, topik). |
| **AEO** (mesin jawaban, cuplikan unggulan) | Kalimat pertama berbentuk jawaban lengkap: *siapa + apa + di mana*. Contoh: "Rina Contoh mengaku pernah ditolak 30 kali … dalam podcast Obrolan Sore." |
| **GEO** (pencarian AI seperti Gemini, ChatGPT, Perplexity) | Sebut **entitas dengan nama lengkap**: acara, kanal, tamu, tanggal tayang, platform. Pakai baris berlabel yang konsisten (`Sumber asli:`, `Tayang asli:`, `Tampil:`) supaya mudah diekstrak dan dikutip. |
| **Kepercayaan** | Sumber asli selalu disebut, hak cipta diakui, dan ada kontak penghapusan. Sinyal ini juga membantu kredibilitas di mata platform. |

Yang **dilarang**: menumpuk kata kunci, memakai nama orang terkenal yang tidak ada di klip, tagar tidak relevan, dan judul yang tidak sesuai isi.

---

## 6. Cek akhir (wajib sebelum serah terima)

- [ ] Tidak ada `[...]` yang tersisa.
- [ ] Judul YouTube ≤ 100, deskripsi ≤ 5.000, tag ≤ 500, caption TikTok ≤ 4.000 karakter, dan angkanya dilaporkan.
- [ ] Inti momen ada di depan judul dan di kalimat pertama.
- [ ] Sumber asli (acara + kanal) disebut di judul, deskripsi, dan caption.
- [ ] Tidak ada clickbait, "viral", `#fyp`, atau klaim yang tidak ada di video.
- [ ] Tagar YouTube ≤ 3, tagar TikTok 3–6, mention hanya akun resmi yang sudah dipastikan.
- [ ] Tidak ada tanda `<` atau `>` di teks YouTube.
- [ ] Nama brand ditulis `kilashits` (huruf kecil, satu kata).
- [ ] Nada santai, ringkas, cepat, jeli, dan jujur pada sumber.

---

*Contoh di file ini memakai nama fiktif (Rina Contoh, Obrolan Sore, Kanal Contoh). Ganti dengan data asli setiap video.*
