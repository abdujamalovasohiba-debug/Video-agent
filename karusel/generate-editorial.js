// Jurnal (editorial) uslubidagi tibbiy karusel — Dildora Sogʻlomlashtirish markazi.
// Yaratish: node generate-editorial.js  →  output-editorial-askarida/01.png ...
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const W = 1080, H = 1350;
const BG = "#F7F3EE", INK = "#1E1824", MUTED = "#6B6170", ACC = "#9B4FB6", LINE = "#E4DCD3";
const OUT = path.join(__dirname, "output-editorial-askarida");

const file = (dir, n, mime) => { const f = path.join(__dirname, dir, n);
  return fs.existsSync(f) ? `data:${mime};base64,${fs.readFileSync(f).toString("base64")}` : ""; };
const foto = (n) => file("photos", n, "image/jpeg");
const LOGO = file("photos", "dildora-logo-belgi.png", "image/png");
const font = (n) => file("fonts", n, "font/woff2");

const fontFaces = [600, 700].flatMap((w) => ["normal", "italic"].flatMap((st) => ["latin", "latin-ext"].map((sub) =>
  `@font-face{font-family:"Playfair";font-weight:${w};font-style:${st};src:url(${font(`playfair-display-${sub}-${w}-${st}.woff2`)}) format("woff2")}`))).join("\n");

const css = `${fontFaces}
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:${W}px; height:${H}px; }
body { background:${BG}; color:${INK}; font-family:"Inter",sans-serif; position:relative; overflow:hidden; }
.serif { font-family:"Playfair",serif; }
.kicker { font-size:24px; letter-spacing:6px; text-transform:uppercase; font-weight:600; color:${ACC}; }
.rule { height:2px; background:${INK}; }
.foot { position:absolute; left:72px; right:72px; bottom:52px; display:flex; align-items:center; justify-content:space-between;
  border-top:2px solid ${LINE}; padding-top:22px; font-size:22px; letter-spacing:3px; text-transform:uppercase; color:${MUTED}; }
.foot .brand { display:flex; align-items:center; gap:16px; }
.foot img { height:52px; }
.photo { background-size:cover; background-position:center; }
.quote { border-left:5px solid ${ACC}; padding:6px 0 6px 30px; font-family:"Playfair",serif; font-style:italic; font-size:36px; line-height:1.35; color:${INK}; }
`;
const foot = (n, total, dark = false) => `<div class="foot" style="${dark ? "color:rgba(255,255,255,.85);border-color:rgba(255,255,255,.35)" : ""}">
  <div class="brand">${LOGO ? `<img src="${LOGO}" style="${dark ? "filter:brightness(0) invert(1)" : ""}">` : ""}<span>Dildora · Sogʻlomlashtirish markazi</span></div>
  <span>${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span></div>`;
const page = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${inner}</body></html>`;
// Serif shriftda oʻ/gʻ belgisini ‘ bilan beramiz (shriftda ʻ yoʻq)
const s = (t) => t.replace(/ʻ/g, "‘");

const zararlar = [
  { foto: "ask-1.jpg", nom: "Ichak tutilishi", matn: "Qurtlar koʻpayib, toʻp boʻlib qolsa, ichak yoʻlini toʻsib qoʻyishi mumkin. Bu — askaridaning eng xavfli asorati.",
    belgi: "Qattiq qorin ogʻrigʻi, qusish, ich kelmasligi", izoh: "Bunday holatda kutib turmang — darhol shifokorga murojaat qiling." },
  { foto: "ask-2.jpg", nom: "Oʻt yoʻllarining bekilishi", matn: "Qurt ichakdan oʻt yoʻliga yoki oshqozon osti beziga oʻtib, ularni bekitib qoʻyishi mumkin.",
    belgi: "Oʻng qovurgʻa ostida ogʻriq, sariqlik, isitma", izoh: "Oʻng tomondagi ogʻriq va sariqlik — jiddiy ogohlantirish belgisi." },
  { foto: "ask-3.jpg", nom: "Oʻsishdan ortda qolish", matn: "Askarida bola yegan ovqatdagi foydali moddalarning soʻrilishiga xalaqit beradi.",
    belgi: "Bola yaxshi ovqatlansa ham vazn olmaydi, boʻyi oʻsmaydi", izoh: "Ishtahasi yaxshi-yu, vazn olmayotgan bola — tekshirishga sabab." },
  { foto: "ask-4.jpg", nom: "Yoʻtal va allergiya", matn: "Lichinkalar rivojlanish davrida oʻpka orqali oʻtadi va u yerda yalligʻlanish chaqiradi.",
    belgi: "Sababsiz quruq yoʻtal, nafas qisishi, teri toshmalari", izoh: "Uzoq davom etayotgan yoʻtalning sababi ba’zan ichakda boʻladi." },
  { foto: "ask-5.jpg", nom: "Holsizlik va diqqat pasayishi", matn: "Uzoq davom etgan invaziya bolaning quvvatini va oʻqishdagi diqqatini pasaytiradi.",
    belgi: "Tez charchash, rangparlik, asabiylik, uyqu buzilishi", izoh: "Darsdagi charchoqni har doim ham dangasalik deb boʻlmaydi." },
];
const TOTAL = zararlar.length + 3;
const slides = [];

// 1. Muqova — shifokor portreti
slides.push(page(`
  <div class="photo" style="position:absolute;right:0;top:0;width:560px;height:1230px;background-image:url(${foto("dr-portret.jpg")});background-position:58% 20%"></div>
  <div style="position:absolute;right:0;top:0;width:560px;height:1230px;background:linear-gradient(90deg,${BG} 0%,rgba(247,243,238,0) 26%)"></div>
  <div style="position:absolute;left:72px;top:96px;width:560px">
    <div class="kicker">Parazitologiya</div>
    <div class="rule" style="width:120px;margin:34px 0 40px"></div>
    <div class="serif" style="font-size:104px;font-weight:700;line-height:1.02;letter-spacing:-2px">Askarida</div>
    <div class="serif" style="font-size:62px;font-weight:600;font-style:italic;line-height:1.12;margin-top:14px;color:${ACC}">bolaga qanday<br>zarar yetkazadi?</div>
    <div style="font-size:34px;line-height:1.45;margin-top:46px;color:${MUTED};max-width:470px">Har bir ota-ona bilishi kerak boʻlgan <b style="color:${INK}">5 ta asorat</b></div>
  </div>
  <div style="position:absolute;left:72px;top:900px;width:470px;font-size:26px;line-height:1.5;color:${MUTED}">
    <div style="font-weight:700;color:${INK};font-size:30px">Dildora</div>Sogʻlomlashtirish markazi mutaxassisi</div>
  ${foot(1, TOTAL)}
`));

// 2–6. Zararlar
zararlar.forEach((z, k) => {
  slides.push(page(`
    <div style="position:absolute;left:72px;right:72px;top:70px;display:flex;align-items:flex-end;justify-content:space-between;border-bottom:2px solid ${INK};padding-bottom:18px">
      <div class="kicker">Zarar ${k + 1} dan 5</div>
      <div class="serif" style="font-size:96px;font-weight:700;font-style:italic;line-height:.8;color:${ACC}">0${k + 1}</div>
    </div>
    <div class="serif" style="position:absolute;left:72px;right:72px;top:210px;font-size:72px;font-weight:700;line-height:1.05;letter-spacing:-1px">${s(z.nom)}</div>
    <div class="photo" style="position:absolute;left:72px;right:72px;top:330px;height:470px;border-radius:6px;background-image:url(${foto(z.foto)})"></div>
    <div style="position:absolute;left:72px;right:72px;top:840px;display:grid;grid-template-columns:1fr 1fr;gap:44px">
      <div style="font-size:30px;line-height:1.45">${z.matn}</div>
      <div><div class="kicker" style="font-size:20px;letter-spacing:4px;margin-bottom:12px">Belgilari</div>
        <div style="font-size:30px;line-height:1.45;font-weight:600">${z.belgi}</div></div>
    </div>
    <div class="quote" style="position:absolute;left:72px;right:72px;top:1080px;font-size:30px">${s(z.izoh)}</div>
    ${foot(k + 2, TOTAL)}
  `));
});

// 7. Mutaxassis tavsiyasi — shifokor ish joyida
slides.push(page(`
  <div class="photo" style="position:absolute;left:0;top:0;width:470px;height:1230px;background-image:url(${foto("dr-yozmoqda.jpg")});background-position:45% 40%"></div>
  <div style="position:absolute;left:530px;right:72px;top:100px">
    <div class="kicker">Mutaxassis tavsiyasi</div>
    <div class="rule" style="width:100px;margin:30px 0 40px"></div>
    <div class="serif" style="font-size:150px;font-weight:700;line-height:.6;color:${ACC}">“</div>
    <div class="serif" style="font-size:44px;font-weight:600;font-style:italic;line-height:1.3;margin-top:10px">${s("Askarida koʻpincha belgisiz yuradi. Zarari esa sekin, sezdirmay toʻplanadi.")}</div>
    <div style="margin-top:56px;display:flex;flex-direction:column;gap:26px;font-size:30px;line-height:1.4">
      ${["Taxmin bilan dori ichmang — avval tahlil topshiring", "Bola bilan birga oila aʼzolarini ham tekshiring", "Davodan keyin qayta tahlil bilan natijani tasdiqlang"]
        .map((t, i) => `<div style="display:flex;gap:18px"><span class="serif" style="color:${ACC};font-weight:700;font-style:italic;font-size:34px">${i + 1}.</span><span>${t}</span></div>`).join("")}
    </div>
  </div>
  ${foot(TOTAL - 1, TOTAL)}
`));

// 8. CTA
slides.push(page(`
  <div class="photo" style="position:absolute;inset:0;background-image:url(${foto("dr-portret.jpg")});background-position:58% 18%"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,24,36,0) 20%,rgba(30,24,36,.78) 52%,rgba(30,24,36,.94) 100%)"></div>
  <div style="position:absolute;left:72px;right:72px;top:640px;color:#fff">
    <div class="kicker" style="color:#E7C6F2">Konsultatsiya</div>
    <div class="serif" style="font-size:72px;font-weight:700;line-height:1.08;margin-top:24px">${s("Farzandingiz sogʻligʻini")}<br><i style="color:#E7C6F2">vaqtida tekshiring</i></div>
    <div style="font-size:32px;line-height:1.45;margin-top:30px;color:rgba(255,255,255,.85)">Direktga <b style="color:#fff">«ASKARIDA»</b> deb yozing yoki qoʻngʻiroq qiling:</div>
    <div class="serif" style="font-size:54px;font-weight:600;line-height:1.35;margin-top:22px">+998 50 790 43 39<br>+998 33 545 33 22</div>
  </div>
  ${foot(TOTAL, TOTAL, true)}
`));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: W, height: H } });
  for (const [i, html] of slides.entries()) {
    await p.setContent(html);
    await p.evaluate(() => document.fonts.ready);
    const f = path.join(OUT, `${String(i + 1).padStart(2, "0")}.png`);
    await p.screenshot({ path: f });
    console.log(f);
  }
  await browser.close();
})();
