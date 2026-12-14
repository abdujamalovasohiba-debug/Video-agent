// "Lyambliya borligini bildiruvchi 5 ta belgi" karuseli — qizil-pushti tibbiy uslub.
// Yaratish: node generate-lyambliya.js  →  output-lyambliya/01.png ...
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const W = 1080, H = 1350;
// AI rasmlar photos/ papkasida (lyam-*.jpg). Fayl bo'lmasa — ikonka chiqadi.
const foto = (n) => { const f = path.join(__dirname, "photos", n);
  return fs.existsSync(f) ? `data:image/jpeg;base64,${fs.readFileSync(f).toString("base64")}` : null; };
const RED = "#8A5CD0", RED2 = "#A985E6", INK = "#2A1E3B", PINK = "#EFE6FB"; // och siyohrang (Dildora brendi)
// Mavzu: node generate-lyambliya.js [lyambliya|askarida]
const TOPICS = {
  lyambliya: {
    out: "output-lyambliya", cover: "lyam-0.jpg", lupa: "lyam-giardia.jpg",
    t1: "Lyambliya", t2: "borligini bildiruvchi", t3: "5 ta belgi", hook: "Farzandingizda ham bormi?",
    label: "Lyambliya<br>belgisi", listTitle: "Lyambliyada", listSub: "Koʻp uchraydigan 5 ta belgi",
    s8sub: "Agar sizda ushbu belgilardan", s8big: "2–3", s8small: "tasi boʻlsa,", s8right: "lyambliya boʻlishi mumkin.",
    s8note: "Taxmin qilmang — <b>tahlil topshiring.</b><br>Oʻzingizcha dori ichish holatni yashirib qoʻyishi mumkin.",
    ctaLead: "Belgilardan birortasi <b>tanish boʻlsa</b>, vaqtni boy bermang.", code: "LYAMBLIYA",
    items: [
      { ic: "qorin", foto: "lyam-1.jpg", nom: "Qorin ogʻrigʻi va dam boʻlishi", qator: ["Kindik atrofida tez-tez ogʻriq", "Ovqatdan keyin qorin shishishi", "Qorinda qurillash, gaz"] },
      { ic: "ich", foto: "lyam-2.jpg", nom: "Ich ketishi yoki qabziyat", qator: ["Najas suyuq, koʻpikli, yogʻli", "Badboʻy hid", "Ich ketishi va qabziyat almashib turishi"] },
      { ic: "kongil", foto: "lyam-3.jpg", nom: "Koʻngil aynishi, ishtahasizlik", qator: ["Ertalab koʻngil aynishi", "Ishtaha yoʻqolishi", "Ogʻizda achchiq taʼm"] },
      { ic: "holsiz", foto: "lyam-4.jpg", nom: "Holsizlik va vazn yoʻqotish", qator: ["Tez charchash, rangparlik", "Bola vazn olmaydi", "Uyquda tishlarini gʻijirlatish, bezovtalik"] },
      { ic: "teri", foto: "lyam-5.jpg", nom: "Teri toshmalari va allergiya", qator: ["Teri qichishi, toshmalar", "Davolansa ham qaytadigan dermatit", "Sababsiz allergiya"] },
    ],
  },
  askarida: {
    out: "output-askarida", cover: "ask-0.jpg", lupa: "ask-qurt.jpg", dr: "dr-portret.jpg",
    t1: "Askarida", t2: "bolangizga yetkazadigan", t3: "5 ta zarar", hook: "3-sini koʻpchilik bilmaydi 👀",
    label: "Askarida<br>zarari", listTitle: "Askaridaning", listSub: "Eng xavfli 5 ta zarari",
    s8title: "Vaqtida<br>aniqlash muhim", s8sub: "Askarida koʻpincha", s8big: "Belgisiz", s8small: "yuradi,", s8right: "zarari esa sekin toʻplanadi.",
    s8note: "Taxmin qilmang — <b>tahlil topshiring.</b><br>Oʻzingizcha dori ichish holatni yashirib qoʻyishi mumkin.",
    ctaLead: "Farzandingizni <b>vaqtida tekshiring</b> — asoratlarning oldini oling.", code: "ASKARIDA",
    items: [
      { ic: "ichak", foto: "ask-1.jpg", nom: "Ichak tutilishi", qator: ["Qurtlar ichakni toʻsib qoʻyadi", "Qattiq ogʻriq, qusish — shoshilinch holat"] },
      { ic: "jigar", foto: "ask-2.jpg", nom: "Oʻt yoʻllari bekilishi", qator: ["Qurt oʻt yoʻliga kirib qoladi", "Oʻng qovurgʻa ostida ogʻriq, sariqlik"] },
      { ic: "holsiz", foto: "ask-3.jpg", nom: "Oʻsishdan ortda qolish", qator: ["Ovqat foydasi soʻrilmaydi", "Bola vazn olmaydi, boʻyi oʻsmaydi"] },
      { ic: "opka", foto: "ask-4.jpg", nom: "Yoʻtal va allergiya", qator: ["Lichinkalar oʻpka orqali oʻtadi", "Sababsiz yoʻtal, toshmalar"] },
      { ic: "kitob", foto: "ask-5.jpg", nom: "Holsizlik, diqqat pasayishi", qator: ["Tez charchash, rangparlik", "Darsda diqqatni jamlay olmaslik"] },
    ],
  },
};
const T = TOPICS[process.argv[2] || "lyambliya"];
const OUT = path.join(__dirname, T.out);

// Ikonkalar: qizil chiziqli chizmalar (viewBox 0 0 200 200)
const I = {
  ichak: `<path d="M52 168V60a18 18 0 0 1 18-18h60a18 18 0 0 1 18 18v94a16 16 0 0 1-16 16h-16" fill="none" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 168V60a18 18 0 0 1 18-18h60a18 18 0 0 1 18 18v94a16 16 0 0 1-16 16h-16" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 74h48a12 12 0 0 1 0 24H76a12 12 0 0 0 0 24h48a12 12 0 0 1 0 24H96" fill="none" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 74h48a12 12 0 0 1 0 24H76a12 12 0 0 0 0 24h48a12 12 0 0 1 0 24H96" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  jigar: `<path d="M30 92c0-34 36-52 80-52 40 0 62 16 62 40 0 30-34 64-84 70-36 4-58-22-58-58z" fill="none" stroke-width="8" stroke-linejoin="round"/><path d="M96 112c0 20 14 34 30 34" fill="none" stroke-width="7" stroke-linecap="round"/><ellipse cx="88" cy="136" rx="14" ry="20" fill="none" stroke-width="7"/>`,
  opka: `<path d="M100 30v70M100 70l-20 14M100 70l20 14" fill="none" stroke-width="8" stroke-linecap="round"/><path d="M78 60c-26 6-44 40-44 80 0 20 10 30 26 28 20-2 26-20 26-40V74c0-8-2-14-8-14zM122 60c26 6 44 40 44 80 0 20-10 30-26 28-20-2-26-20-26-40V74c0-8 2-14 8-14z" fill="none" stroke-width="8" stroke-linejoin="round"/>`,
  kitob: `<path d="M100 60c-20-14-46-18-70-14v110c24-4 50 0 70 14 20-14 46-18 70-14V46c-24-4-50 0-70 14z" fill="none" stroke-width="8" stroke-linejoin="round"/><path d="M100 60v110" stroke-width="7"/><path d="M150 26c-6 6-8 12-4 18M164 20c-4 8-4 14 2 18" fill="none" stroke-width="5" stroke-linecap="round"/>`,
  lupa: `<circle cx="80" cy="80" r="56" fill="#fff" stroke-width="10"/><path d="M122 122l46 46" stroke-width="16" stroke-linecap="round"/><path d="M80 44c-20 0-30 18-30 34 0 22 14 40 30 40s30-18 30-40c0-16-10-34-30-34z" fill="#f5effd" stroke-width="5"/><circle cx="70" cy="70" r="7" stroke-width="0"/><circle cx="90" cy="70" r="7" stroke-width="0"/><path d="M72 118l-10 14M88 118l10 14M80 118v18" stroke-width="4" stroke-linecap="round"/>`,
  qorin: `<path d="M100 30c-38 0-58 30-58 72 0 40 26 68 58 68s58-28 58-68c0-42-20-72-58-72z" fill="none" stroke-width="8"/><circle cx="100" cy="112" r="6"/><path d="M70 74l10 14-10 14M130 74l-10 14 10 14" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 60l-12-8M24 100H8M28 140l-12 8M172 60l12-8M176 100h16M172 140l12 8" stroke-width="7" stroke-linecap="round"/>`,
  ich: `<path d="M100 28c-26 34-44 60-44 84a44 44 0 0 0 88 0c0-24-18-50-44-84z" fill="none" stroke-width="8" stroke-linejoin="round"/><path d="M78 118a22 22 0 0 0 22 22" fill="none" stroke-width="7" stroke-linecap="round"/><path d="M40 60c-10 14-16 24-16 32a16 16 0 0 0 32 0c0-8-6-18-16-32zM160 60c-10 14-16 24-16 32a16 16 0 0 0 32 0c0-8-6-18-16-32z" fill="none" stroke-width="6"/>`,
  kongil: `<circle cx="100" cy="100" r="66" fill="none" stroke-width="8"/><path d="M70 82h16M114 82h16" stroke-width="8" stroke-linecap="round"/><path d="M68 128c10-10 20 10 32 0s22 10 32 0" fill="none" stroke-width="7" stroke-linecap="round"/><path d="M150 40c6 8 10 14 10 18a8 8 0 0 1-16 0c0-4 2-10 6-18z" stroke-width="4"/>`,
  holsiz: `<rect x="34" y="66" width="112" height="68" rx="12" fill="none" stroke-width="8"/><rect x="146" y="88" width="14" height="24" rx="4" stroke-width="0"/><rect x="48" y="80" width="22" height="40" rx="5" stroke-width="0"/><path d="M96 34l-12 22h18l-12 22" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 160h80M80 176h40" stroke-width="7" stroke-linecap="round"/>`,
  teri: `<path d="M40 150c0-46 26-96 60-96s60 50 60 96z" fill="none" stroke-width="8" stroke-linejoin="round"/><circle cx="78" cy="104" r="6"/><circle cx="104" cy="92" r="5"/><circle cx="124" cy="116" r="6"/><circle cx="94" cy="126" r="5"/><circle cx="70" cy="132" r="4"/><circle cx="132" cy="138" r="4"/><circle cx="112" cy="140" r="5"/><path d="M150 40l10-10M160 54l14-4M138 30l2-14" stroke-width="6" stroke-linecap="round"/>`,
  tahlil: `<rect x="66" y="30" width="68" height="140" rx="16" fill="none" stroke-width="8"/><path d="M66 80h68" stroke-width="7"/><path d="M82 104h36M82 126h36M82 148h22" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="150" r="26" fill="#fff" stroke-width="7"/><path d="M168 168l18 18" stroke-width="9" stroke-linecap="round"/>`,
  shifokor: `<circle cx="100" cy="64" r="30" fill="none" stroke-width="8"/><path d="M44 172c0-36 24-60 56-60s56 24 56 60" fill="none" stroke-width="8" stroke-linecap="round"/><path d="M78 118v22a14 14 0 0 0 28 0" fill="none" stroke-width="6"/><circle cx="128" cy="146" r="9" fill="none" stroke-width="6"/><path d="M128 118v19" stroke-width="6"/>`,
};
const icon = (k, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 200 200" stroke="currentColor" fill="currentColor">${I[k]}</svg>`;

const css = `
* { margin:0; padding:0; box-sizing:border-box; }
html, body { width:${W}px; height:${H}px; }
body { font-family:"Inter",sans-serif; color:${INK}; overflow:hidden; position:relative;
  background: radial-gradient(120% 70% at 20% 10%, #fff 0%, ${PINK} 55%, #e3d4f7 100%); }
.wave { position:absolute; left:0; right:0; bottom:0; height:330px; }
.burst { position:absolute; width:90px; }
.pill { display:inline-block; background:linear-gradient(180deg,${RED2},${RED}); color:#fff; border-radius:60px;
  box-shadow:0 14px 30px rgba(120,80,190,.28), inset 0 2px 0 rgba(255,255,255,.25); }
.pill span { display:block; font-weight:800; font-style:italic; text-transform:uppercase; letter-spacing:-.5px; }
.sub { display:inline-block; background:#fff; border-radius:40px; box-shadow:0 8px 22px rgba(120,80,190,.12);
  font-weight:700; font-style:italic; color:${RED}; }
.circle { position:absolute; border-radius:50%; background:radial-gradient(circle at 35% 30%, #fff, #f5effd 70%);
  border:10px solid #fff; box-shadow:0 0 0 6px ${RED}, 0 20px 40px rgba(120,80,190,.25);
  display:flex; align-items:center; justify-content:center; color:${RED}; }
.circle .ic { width:62%; height:62%; }
.badge { position:absolute; left:64px; bottom:56px; display:flex; align-items:center; gap:22px; background:rgba(255,255,255,.92);
  border-radius:60px; padding:20px 40px 20px 30px; box-shadow:0 10px 26px rgba(120,80,190,.16); }
.badge .ic { width:72px; height:72px; color:${RED}; }
.badge .bar { width:4px; height:78px; background:${RED}; border-radius:2px; }
.badge b { display:block; font-size:36px; font-weight:800; font-style:italic; color:${RED}; line-height:1.05; }
.badge small { display:block; font-size:21px; letter-spacing:5px; color:${INK}; margin-top:6px; text-transform:uppercase; }
.count { position:absolute; right:64px; bottom:72px; background:#fff; border-radius:40px; padding:14px 28px;
  font-size:32px; font-weight:800; font-style:italic; color:${RED}; box-shadow:0 8px 20px rgba(120,80,190,.15); }
`;
const deco = `
<svg class="wave" viewBox="0 0 1080 330" preserveAspectRatio="none">
  <path d="M0 210 C 300 120, 620 330, 1080 120 L1080 330 L0 330Z" fill="${RED}" opacity=".9"/>
  <path d="M0 250 C 340 170, 640 340, 1080 180 L1080 330 L0 330Z" fill="${RED2}"/>
  <path d="M0 200 C 300 110, 620 320, 1080 110" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5"/>
</svg>`;
const burst = (x, y, r = 0) => `<svg class="burst" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)" viewBox="0 0 90 90">
  <path d="M20 70L8 40M45 62L45 20M70 70L84 42" stroke="${RED}" stroke-width="9" stroke-linecap="round"/></svg>`;
const png = (n) => { const f = path.join(__dirname, "photos", n);
  return fs.existsSync(f) ? `data:image/png;base64,${fs.readFileSync(f).toString("base64")}` : null; };
const LOGO_BELGI = png("dildora-logo-belgi.png"), LOGO_MATN = png("dildora-logo-matn.png");
const badge = LOGO_BELGI && LOGO_MATN
  ? `<div class="badge" style="padding:16px 40px 16px 28px;gap:20px"><img src="${LOGO_BELGI}" style="height:104px">
      <div class="bar" style="background:#CC66CC"></div><img src="${LOGO_MATN}" style="height:92px"></div>`
  : `<div class="badge">${icon("shifokor")}<div class="bar"></div><div><b>Dildora</b><b>Sogʻlomlashtirish</b><small>markazi</small></div></div>`;
const page = (inner, n, total) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
  ${deco}${inner}${badge}<div class="count">${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")} ›</div></body></html>`;

const belgilar = T.items;
const TOTAL = belgilar.length + 4;
const slides = [];

// 1. Muqova
slides.push(T.dr && foto(T.dr) ? page(`
  <div style="position:absolute;right:0;top:0;width:620px;height:1350px;background:url(${foto(T.dr)}) 60% 15%/cover;
    -webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 30%);mask-image:linear-gradient(90deg,transparent 0%,#000 30%)"></div>
  <div style="position:absolute;left:56px;top:130px;width:640px">
    <div class="pill" style="padding:24px 46px"><span style="font-size:104px;line-height:1">${T.t1}</span></div>
    <div style="margin:24px 0 0 18px;font-size:50px;font-weight:800;font-style:italic;line-height:1.1;color:${INK}">${T.t2}</div>
    <div class="pill" style="margin-top:22px;padding:18px 42px"><span style="font-size:92px;line-height:1">${T.t3}</span></div>
  </div>
  <div style="position:absolute;left:56px;top:640px;width:400px;height:400px;filter:drop-shadow(0 20px 34px rgba(120,80,190,.4))">
    <div style="position:absolute;left:280px;top:270px;width:40px;height:150px;background:${RED};border-radius:20px;transform:rotate(-45deg);transform-origin:top center"></div>
    <div style="position:absolute;inset:0 50px 50px 0;border-radius:50%;border:16px solid ${RED};background:#fff url(${foto(T.lupa)}) center/cover;box-shadow:inset 0 0 0 6px #fff"></div>
  </div>
  <div style="position:absolute;left:300px;top:1030px;transform:rotate(-4deg);background:#FFE46B;color:${INK};font-size:40px;font-weight:800;
    padding:18px 30px;border-radius:18px;box-shadow:0 12px 28px rgba(0,0,0,.18)">${T.hook}</div>
`, 1, TOTAL) : page(`
  ${burst(900, 110, 15)}
  <div style="position:absolute;left:56px;top:150px;width:780px">
    <div class="pill" style="padding:26px 52px"><span style="font-size:96px;line-height:1">${T.t1}</span></div>
    <div style="margin:22px 0 0 24px;font-size:58px;font-weight:800;font-style:italic;line-height:1.08;color:${INK}">${T.t2}</div>
    <div class="pill" style="margin-top:22px;padding:20px 46px"><span style="font-size:84px;line-height:1">${T.t3}</span></div>
  </div>
  ${foto(T.cover) ? `<div style="position:absolute;left:56px;right:56px;top:660px;height:480px;border-radius:44px;border:8px solid #fff;
    box-shadow:0 20px 50px rgba(120,80,190,.22);background:url(${foto(T.cover)}) center 30%/cover"></div>` :
    `<div class="circle" style="left:300px;top:640px;width:500px;height:500px">${icon("ichak")}</div>`}
  ${foto(T.lupa) ? `<div style="position:absolute;left:740px;top:520px;width:300px;height:300px;filter:drop-shadow(0 16px 26px rgba(120,80,190,.35))">
    <div style="position:absolute;left:203px;top:200px;width:32px;height:120px;background:${RED};border-radius:15px;transform:rotate(-45deg);transform-origin:top center"></div>
    <div style="position:absolute;inset:0 40px 40px 0;border-radius:50%;border:14px solid ${RED};background:#fff url(${foto(T.lupa)}) center/cover;box-shadow:inset 0 0 0 5px #fff"></div></div>` :
  `<div style="position:absolute;left:770px;top:540px;width:260px;height:260px;color:${RED};filter:drop-shadow(0 16px 26px rgba(120,80,190,.3))">${icon("lupa").replace('class="ic "','style="width:260px;height:260px"')}</div>`}
  <div class="sub" style="position:absolute;left:56px;top:570px;padding:16px 34px;font-size:38px">${T.hook}</div>
`, 1, TOTAL));

// 2–6. Belgilar
belgilar.forEach((b, k) => {
  slides.push(page(`
    ${burst(920, 70, 15)}
    <div style="position:absolute;left:56px;top:96px;width:820px">
      <div class="pill" style="padding:24px 50px"><span style="font-size:72px;line-height:1">${T.label}</span></div>
    </div>
    <div class="sub" style="position:absolute;left:72px;top:340px;padding:16px 34px;font-size:44px;max-width:760px">${b.nom}</div>
    <div style="position:absolute;left:56px;right:56px;top:440px;height:${b.qator.length < 3 ? 540 : 470}px;border-radius:44px;overflow:hidden;border:8px solid #fff;
      box-shadow:0 20px 50px rgba(120,80,190,.22);background:#ece2fa ${foto(b.foto) ? `url(${foto(b.foto)}) center/cover` : ""};
      display:flex;align-items:center;justify-content:center;color:${RED}">${foto(b.foto) ? "" : icon(b.ic).replace('class="ic "', 'style="width:260px;height:260px"')}</div>
    <div class="circle" style="right:40px;top:150px;width:250px;height:250px">${icon(b.ic)}</div>
    <div style="position:absolute;left:30px;top:410px;background:${RED};color:#fff;font-size:60px;font-weight:800;font-style:italic;
      border-radius:50%;width:116px;height:116px;display:flex;align-items:center;justify-content:center;border:6px solid #fff;
      box-shadow:0 10px 22px rgba(120,80,190,.35)">0${k + 1}</div>
    <div style="position:absolute;left:56px;right:56px;top:${b.qator.length < 3 ? 1004 : 936}px;background:#fff;border-radius:36px;padding:24px 34px;
      box-shadow:0 12px 30px rgba(120,80,190,.14);display:flex;flex-direction:column;gap:12px">
      ${b.qator.map((q) => `<div style="display:flex;gap:16px;align-items:center;font-size:34px;line-height:1.2;font-weight:600">
        <svg viewBox="0 0 40 40" style="flex:none;width:36px;height:36px"><circle cx="20" cy="20" r="20" fill="${RED}"/>
        <path d="M11 21l6 6 12-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${q}</span></div>`).join("")}
    </div>
  `, k + 2, TOTAL));
});

// 7. Umumiy roʻyxat
slides.push(page(`
  ${burst(920, 70, 15)}
  <div style="position:absolute;left:56px;top:90px"><div class="pill" style="padding:24px 50px"><span style="font-size:74px;line-height:1">${T.listTitle}</span></div></div>
  <div class="sub" style="position:absolute;left:72px;top:232px;padding:16px 34px;font-size:42px">${T.listSub}</div>
  <div style="position:absolute;left:56px;right:56px;top:340px;display:flex;flex-direction:column;gap:22px">
    ${belgilar.map((b, k) => `<div style="display:flex;align-items:center;gap:24px;background:#fff;border-radius:60px;padding:14px 30px 14px 14px;
      box-shadow:0 8px 22px rgba(120,80,190,.12)">
      <div style="flex:none;background:${RED};color:#fff;font-size:44px;font-weight:800;font-style:italic;border-radius:40px;padding:14px 26px">0${k + 1}</div>
      <div style="flex:none;width:96px;height:96px;border-radius:50%;border:4px solid ${RED};color:${RED};display:flex;align-items:center;justify-content:center">${icon(b.ic).replace('class="ic "', 'style="width:66px;height:66px"')}</div>
      <div style="font-size:42px;font-weight:700">${b.nom}</div></div>`).join("")}
  </div>
`, belgilar.length + 2, TOTAL));

// 8. Sababini aniqlash
slides.push(page(`
  ${burst(920, 70, 15)}
  <div style="position:absolute;left:56px;top:96px"><div class="pill" style="padding:24px 50px"><span style="font-size:74px;line-height:1.05">${T.s8title || "Sababini<br>aniqlash muhim"}</span></div></div>
  <div class="sub" style="position:absolute;left:72px;top:348px;padding:16px 34px;font-size:40px">${T.s8sub}</div>
  <div style="position:absolute;left:56px;top:450px;width:420px;height:330px;background:#fff;border-radius:40px;border-top:46px solid ${RED};
    box-shadow:0 16px 40px rgba(120,80,190,.2);text-align:center;padding-top:30px">
    <div style="font-size:150px;font-weight:800;font-style:italic;color:${RED};line-height:1;font-size:${T.s8big.length > 4 ? 96 : 150}px">${T.s8big}</div>
    <div style="font-size:46px;font-weight:700;font-style:italic">${T.s8small}</div></div>
  <div style="position:absolute;left:520px;top:500px;right:56px;background:#fff;border-radius:40px;padding:34px 40px;
    box-shadow:0 16px 40px rgba(120,80,190,.14);font-size:46px;font-weight:800;font-style:italic;color:${RED};line-height:1.18">
    ${T.s8right}</div>
  <div style="position:absolute;left:56px;right:56px;top:830px;display:flex;align-items:center;gap:30px;background:#fff;border-radius:40px;
    padding:30px 40px;box-shadow:0 16px 40px rgba(120,80,190,.14)">
    <div style="flex:none;width:130px;height:130px;color:${RED}">${icon("tahlil").replace('class="ic "', 'style="width:130px;height:130px"')}</div>
    <div style="font-size:38px;line-height:1.3;font-weight:600">${T.s8note.replace("<b>", `<b style="color:${RED}">`)}</div>
  </div>
`, belgilar.length + 3, TOTAL));

// 9. CTA
slides.push(page(`
  ${burst(920, 70, 15)}
  <div style="position:absolute;left:56px;top:80px"><div class="pill" style="padding:22px 46px"><span style="font-size:70px;line-height:1.05">Konsultatsiyaga<br>yoziling</span></div></div>
  ${T.dr && foto(T.dr) ? `<div style="position:absolute;right:56px;top:300px;width:250px;height:250px;border-radius:50%;border:8px solid #fff;
    box-shadow:0 0 0 5px ${RED},0 18px 36px rgba(120,80,190,.3);background:url(${foto(T.dr)}) 55% 12%/220%"></div>` :
    `<div class="circle" style="right:70px;top:330px;width:220px;height:220px">${icon("shifokor")}</div>`}
  <div style="position:absolute;left:56px;top:350px;width:640px;font-size:44px;line-height:1.3;font-weight:600">
    ${T.ctaLead.replace("<b>", `<b style="color:${RED}">`)}</div>
  <div style="position:absolute;left:56px;right:56px;top:580px;background:#fff;border-radius:40px;padding:26px 40px;
    box-shadow:0 20px 50px rgba(120,80,190,.18);text-align:center">
    <span style="font-size:40px;font-weight:600">Direktga </span>
    <span class="pill" style="padding:10px 32px;vertical-align:middle"><span style="font-size:52px;line-height:1">«${T.code}»</span></span>
    <span style="font-size:40px;font-weight:600"> deb yozing</span>
  </div>
  <div style="position:absolute;left:56px;right:56px;top:760px;background:#fff;border-radius:40px;padding:28px 40px;
    box-shadow:0 20px 50px rgba(120,80,190,.18);text-align:center">
    <div style="font-size:38px;font-weight:600;margin-bottom:14px">yoki qoʻngʻiroq qiling 📞</div>
    ${["+998 50 790 43 39", "+998 33 545 33 22"].map((t) => `<div style="font-size:64px;font-weight:800;font-style:italic;color:${RED};line-height:1.25;letter-spacing:-1px">${t}</div>`).join("")}
  </div>
`, TOTAL, TOTAL));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page_ = await browser.newPage({ viewport: { width: W, height: H } });
  for (const [i, html] of slides.entries()) {
    await page_.setContent(html);
    await page_.evaluate(() => document.fonts.ready);
    const f = path.join(OUT, `${String(i + 1).padStart(2, "0")}.png`);
    await page_.screenshot({ path: f });
    console.log(f);
  }
  await browser.close();
})();
