import { continueRender, delayRender, staticFile } from "remotion";

export const F_HEAD = "Bricolage Grotesque Kila";
export const F_BODY = "Inter Kila";
export const F_MONO = "JetBrains Mono Kila";

let started = false;
export const loadKilaFonts = () => {
  if (started) return;
  started = true;
  const h = delayRender("fonts");
  const defs: [string, string, string][] = [
    [F_HEAD, "800", "fonts/bricolage-800.woff2"],
    [F_HEAD, "700", "fonts/bricolage-700.woff2"],
    [F_BODY, "500", "fonts/inter-500.woff2"],
    [F_MONO, "500", "fonts/jbmono-500.woff2"],
  ];
  Promise.all(
    defs.map(async ([family, weight, file]) => {
      const ff = new FontFace(family, `url(${staticFile(file)}) format("woff2")`, { weight });
      await ff.load();
      document.fonts.add(ff);
    }),
  )
    .then(() => continueRender(h))
    .catch((e) => {
      console.error(e);
      continueRender(h);
    });
};
