/* ============ AKIKO portfolio ============
   Left: every project on one line. Right: the stage, one big picture.
   Pointing at a line unfolds it into the stage. Opening it grows the stage to the full screen. */

// ---------- Projects ----------
// tint / ink: colour of the line and the stage behind it, and of the text on it
// art: file in assets/art (2000x1400, subject in the middle), "shot:x" for a real screenshot, or "live:x" for a text/canvas piece
// tags drive the filter: mobile, backend, web, devops
const projects = [
  {
    key: "thaifolio", title: "Thaifolio",
    links: [{ label: "Live site", url: "https://thaifolio.site" }],
    where: "Own product", years: "2026",
    tags: ["web", "backend"],
    stack: "Python · Flask · PyMuPDF · pdf2docx · Tesseract · Next.js · Stripe · Postgres",
    desc: "Converts Thai PDFs to Word without breaking the text. Foreign tools often mangle Thai floating vowels, tone marks and old fonts. Thaifolio repairs them, so the .docx is ready to edit.",
    did: [
      "Repairs legacy Thai fonts (cp874 → Unicode) and PUA floating vowels, then re-orders vowels and tone marks",
      "Sorts every page into normal text, broken text or scan, with Tesseract tha+eng OCR for scans",
      "Sets Word complex-script properties so Thai text keeps the right font and size",
      "Free quota plus paid passes with Stripe, Postgres storage and a Next.js upload site",
    ],
    facts: [["Role", "Founder & developer"], ["Platform", "Web · API"], ["Deploy", "Docker"]],
    tint: "#3d0c1d", ink: "#fff",
    art: "thaifolio", shots: ["thaifolio"],
  },
  {
    key: "heha", title: "heha.live",
    links: [{ label: "Live site", url: "https://heha.live" }],
    where: "Side project", years: "2026",
    tags: ["web", "backend"],
    stack: "Next.js · Tailwind · Node · Supabase",
    desc: "A real-time quiz game for classrooms. The host opens a room with a 6-digit PIN, students join from their phones and race on a live leaderboard.",
    did: [
      "6 game modes: speed quiz, true/false, poll, typed answer, word cloud, match & order",
      "Real-time rooms with a live leaderboard",
      "Deployed the web app on Vercel",
    ],
    facts: [["Role", "Solo developer"], ["Platform", "Web"], ["Commits", "21"]],
    tint: "#ee5b6d", ink: "#0c0c0e",
    art: "heha", shots: ["heha", "heha_m"],
  },
  {
    key: "verifyslip", title: "VerifySlip",
    links: [{ label: "Slip reader", url: "https://slip-reader-taupe.vercel.app" }],
    where: "Side project", years: "2026",
    tags: ["backend", "web"],
    stack: "TypeScript · Hono · Tesseract OCR · zxing · Docker",
    desc: "Checks Thai bank-transfer slips: an API, an automatic re-check queue, webhooks and a Thai dashboard in one app. It has a lightweight slip-reader page too.",
    did: [
      "Reads the slip QR code and Thai/English OCR text",
      "Retry queue and webhooks for merchants",
      "Branch & API-key management dashboard",
    ],
    facts: [["Role", "Solo developer"], ["Platform", "API · Web"], ["Deploy", "Docker"]],
    tint: "#1f5130", ink: "#fff",
    art: "slip", shots: ["slip_m"],
  },
  {
    key: "solar", title: "Solar Calc (โซลาร์ประชาชน)",
    links: [{ label: "Live site", url: "https://solar.thaifolio.site" }],
    where: "Side project", years: "2026",
    tags: ["web"],
    stack: "Next.js 16 · TypeScript · Vercel · Telegram Bot",
    desc: "A calculator for Thailand's people's solar program: panel size, bill savings, income from selling power back, loan installments and payback period.",
    did: [
      "Calculation formulas and form validation covered by tests",
      "Lead form that notifies a Telegram chat, no database needed",
      "Matches the 50,000-baht subsidy program, with Vercel Analytics and a privacy policy",
    ],
    facts: [["Role", "Solo developer"], ["Platform", "Web"], ["Commits", "6"]],
    tint: "#f0982c", ink: "#0c0c0e",
    art: "solar", shots: ["solar", "solar_m"],
  },
  {
    key: "tabiclimb", title: "TABICLIMB THAILAND",
    links: [{ label: "Live site", url: "https://tabiclimbthailand.com" }],
    where: "Side project", years: "2026",
    tags: ["web", "backend"],
    stack: "React · Vite · Tailwind · Supabase · Express · Stripe",
    desc: "A small e-commerce store for Japanese climbing socks, shipping within Thailand, with a warm vintage look.",
    did: [
      "Catalogue, cart synced on login, Thai shipping addresses",
      "Supabase auth with row-level security",
      "Stripe Checkout and referral-code tracking",
    ],
    facts: [["Role", "Solo developer"], ["Platform", "Web"], ["Commits", "39"]],
    tint: "#d8cdbb", ink: "#0c0c0e",
    art: "shot:tabi", shots: ["tabi_m"],
  },
  {
    key: "home-hub", title: "Home Hub",
    where: "Side project", years: "2026",
    tags: ["web", "backend"],
    stack: "React · Vite · Tailwind · Python · Socket.IO · Docker",
    desc: "A file manager for a home server. Browse, upload and edit files from any device on the network.",
    did: [
      "Drag & drop uploads with live progress",
      "Text editor (Monaco) and image viewer",
      "Dockerised Python backend",
    ],
    facts: [["Role", "Solo developer"], ["Platform", "Web"], ["Deploy", "Docker"]],
    tint: "#0c0c0e", ink: "#7dffb0",
    art: "live:tree", shots: [],
  },
  {
    key: "wangpa", title: "ว่างป่ะ (Wangpa)",
    links: [{ label: "Live site", url: "https://wangpa-gilt.vercel.app" }],
    where: "Side project", years: "2026",
    tags: ["web"],
    stack: "JavaScript · Vercel Functions · Upstash Redis",
    desc: "\"Are you free?\": a shared room where friends mark the days they're free, to find a time that works for everyone.",
    did: [
      "One Redis hash per room with per-person merge",
      "Newest write wins, so two people saving at once never overwrite each other",
      "Serverless API on Vercel",
    ],
    facts: [["Role", "Solo developer"], ["Platform", "Web"], ["Storage", "Redis"]],
    tint: "#d9d4fb", ink: "#0c0c0e",
    art: "shot:wangpa", shots: [],
  },
  {
    key: "tireflow", title: "TireFlow",
    where: "Client project", years: "2026",
    tags: ["mobile", "backend"],
    stack: "Flutter · Riverpod · Node · Express · Prisma · Postgres",
    desc: "A tire inspection and management system for truck fleets, built from a statement of work and 8 mobile design flows.",
    did: [
      "Thai-language Flutter app with QR/barcode scanning",
      "REST API with JWT auth, Prisma and Postgres",
      "PDF inspection reports",
    ],
    facts: [["Role", "Full-stack developer"], ["Platform", "Mobile · API"], ["Commits", "19"]],
    tint: "#cbc9c4", ink: "#0c0c0e",
    art: "tire", shots: [],
  },
  {
    key: "saha-pvc", title: "SAHA P.V.C. (2022)",
    links: [{ label: "Live site", url: "https://sahapvc2022.vercel.app" }],
    where: "Client project", years: "2026",
    tags: ["web"],
    stack: "React · Vite",
    desc: "A company website for a plastic packaging manufacturer.",
    did: ["Company profile and product pages", "Custom typography and layout", "Built with React + Vite"],
    facts: [["Role", "Web developer"], ["Platform", "Web"], ["Framework", "React"]],
    tint: "#a5d3ea", ink: "#0c0c0e",
    art: "shot:saha", shots: [],
  },
  {
    key: "sut-english", title: "SUT English Apps",
    where: "Client project", years: "2026",
    tags: ["mobile", "backend"],
    stack: "Flutter · FVM · Firebase · PHP Yii2",
    desc: "A mobile app for an English-learning platform, with a Yii2 web backend.",
    did: [
      "Flutter mobile app with a pinned SDK through FVM",
      "Android test builds through Firebase App Distribution",
      "Yii2 front-end / back-end web application",
    ],
    facts: [["Role", "Full-stack developer"], ["Platform", "Mobile · Web"], ["Repo", "Private"]],
    tint: "#f1ecdf", ink: "#0c0c0e",
    art: "sut", shots: [],
  },
  {
    key: "88brandname", title: "88brandname",
    links: [{ label: "Live site", url: "https://88brandname.vercel.app" }],
    where: "Client project", years: "2026",
    tags: ["web"],
    stack: "Next.js · React",
    desc: "A website for a luxury brand-name buy-back service.",
    did: ["Marketing site built with the Next.js App Router", "Reusable components and content data", "Responsive layout for mobile visitors"],
    facts: [["Role", "Web developer"], ["Platform", "Web"], ["Framework", "Next.js"]],
    tint: "#142771", ink: "#fff",
    art: "brand", shots: ["brand"],
  },
  {
    key: "open-source", title: "Open-source contribution",
    links: [{ label: "plus_plugins", url: "https://github.com/nsttaa/plus_plugins" }, { label: "AndroidPdfViewer", url: "https://github.com/nsttaa/AndroidPdfViewer" }],
    where: "Open source", years: "2025",
    tags: ["mobile"],
    stack: "Flutter · Dart · Java",
    desc: "A contribution to Flutter Community Plus Plugins, plus a maintained fork of an Android PDF viewer.",
    did: ["Patch to flutter plus_plugins", "Forked AndroidPdfViewer for use in app projects"],
    facts: [["Role", "Contributor"], ["Platform", "Flutter · Android"], ["GitHub", "nsttaa"]],
    tint: "#ff9bd3", ink: "#0c0c0e",
    art: "live:plus", shots: [],
  },
];

// Company work is encrypted in locked.js (source: private/work.json, see tools/lock.mjs)
const lockedTags = [["mobile"], ["mobile"], ["web"], ["backend", "devops"], ["mobile", "backend"], ["web", "devops"]];
let work = null; // filled after the password is entered

// ---------- helpers ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const narrow = matchMedia("(max-width: 860px)");
const PIX = ["#ff5a2b", "#7d97ff", "#ffd02e", "#38c98a", "#ff86b4", "#a9a4ff"]; // grounds for the 1-bit company art
const rows = $("#rows"), stage = $("#stage"), sheet = $("#sheet");
const all = () => [...projects, ...(work || [])];
const find = (key) => all().find((p) => p.key === key);
const colours = (p) => `--tint:${p.tint};--ink-on:${p.ink}`;

// ---------- The list ----------
function rowHTML(p) {
  return `<li data-tags="${p.tags.join(" ")}"><a class="row" href="#${p.key}" data-key="${p.key}" style="${colours(p)}"><span>${p.title}</span><span>${p.where}</span><span>${p.years}</span></a></li>`;
}
const BARS = [[58, 22], [40, 34], [66, 0], [30, 48], [52, 18], [36, 42]];
function lockedRowHTML(tags, i) {
  return `<li data-tags="${tags.join(" ")}"><button class="row row--locked" type="button" data-key="locked" aria-label="Company project ${i + 1}, ${tags.join(" and ")}, locked. Enter the password"><span aria-hidden="true">${BARS[i].map((w) => (w ? `<b style="width:${w}%"></b>` : "")).join("")}</span><span>${tags.join(", ")}</span><span>locked</span></button></li>`;
}
function renderRows() {
  rows.innerHTML = projects.map(rowHTML).join("") + (work ? work.map(rowHTML) : lockedTags.map(lockedRowHTML)).join("");
  paintTag();
  paintRow();
}

// ---------- The stage ----------
function artHTML(p) {
  if (p.group === "work") return `<div class="art art--pix"><img src="assets/art/${p.icon}_bit.png" alt="" /></div>`;
  if (p.art === "live:tree") return `<div class="art art--tree"><pre data-live="tree" aria-hidden="true"></pre></div>`;
  if (p.art === "live:plus") return `<div class="art"><canvas data-live="plus" aria-hidden="true"></canvas></div>`;
  if (p.art.startsWith("shot:")) return `<div class="art art--shot"><img src="assets/shots/${p.art.slice(5)}.webp" alt="" /></div>`;
  const marks = p.key === "thaifolio" ? ["a", "b", "c"].map((l) => `<img class="${l === "a" ? "" : "loose loose--" + l}" src="assets/art/thaifolio_${l}.webp" alt="" />`).join("") : "";
  return `<div class="art"><img src="assets/art/${p.art}.webp" alt="" />${marks}</div>`;
}
// อากิโกะ: consonants stay put, vowels drift off and snap back
const nameHTML = () => `<div class="name" role="img" aria-label="อากิโกะ, Akiko in Thai">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<img class="${[1, 3, 4, 6].includes(i) ? "loose loose--" + i : ""}" src="assets/art/name_${i}.webp" alt="" />`).join("")}</div>`;
const lockHTML = () => `
  <div class="vault">
    <div class="vault__bars" aria-hidden="true">${[94, 71, 100, 58, 83, 40].map((w) => `<b style="width:${w}%"></b>`).join("")}</div>
    <p>Company work, 2023 – 2026. Six projects, private. <a class="u" href="mailto:akik0jr.work@gmail.com?subject=Portfolio%20password">Ask me for the password</a> and I'll share it.</p>
    <form class="lock" id="lockbox">
      <label class="sr" for="lockPw">Password</label>
      <input id="lockPw" type="password" autocomplete="off" placeholder="password" required />
      <button type="submit">Unlock</button>
    </form>
    <p class="lock__msg" id="lockMsg" role="status" aria-live="polite"></p>
  </div>`;

let shown = null;
// The new picture unfolds from the line that called it (or from the bottom edge when moving between open projects)
function show(key, from) {
  if (key === shown) return;
  shown = key;
  paintRow();
  const p = find(key), layer = document.createElement("div");
  layer.className = "layer";
  layer.style.cssText = p ? colours(p) : key === "locked" ? "--tint:#e4e2dc;--ink-on:#0c0c0e" : "--tint:#c8ff2e;--ink-on:#0c0c0e";
  layer.innerHTML = p ? artHTML(p) : key === "locked" ? lockHTML() : nameHTML();
  const old = [...stage.children], h = stage.clientHeight;
  old.forEach((el) => (el.inert = true));
  stage.append(layer);
  startLive(layer);
  if (!old.length || calm.matches) return old.forEach((el) => el.remove());
  let top = h, bottom = 0;
  if (from && !narrow.matches) {
    const r = from.getBoundingClientRect(), s = stage.getBoundingClientRect();
    top = Math.min(h, Math.max(0, r.top - s.top)); bottom = Math.min(h, Math.max(0, s.bottom - r.bottom));
  }
  layer.animate([{ clipPath: `inset(${top}px 0 ${bottom}px 0)` }, { clipPath: "inset(0px 0 0px 0)" }], { duration: 520, easing: "cubic-bezier(.7, 0, .15, 1)" })
    .finished.then(() => old.forEach((el) => el.remove()), () => {});
}
let currentRow = null;
function paintRow() {
  $$(".row.is-on", rows).forEach((el) => el.classList.remove("is-on"));
  const same = $$(`.row[data-key="${shown}"]`, rows);
  (same.includes(currentRow) ? currentRow : same[0])?.classList.add("is-on");
}
function pick(row) { // a line becomes the current one
  currentRow = row;
  if (row.dataset.key === shown) paintRow(); else show(row.dataset.key, row);
}

// Mouse: a short pause filters out lines the pointer only passes over.
// It is longer on the password panel, so you can reach the field without losing it.
let wait = 0;
const later = (fn) => { clearTimeout(wait); wait = setTimeout(fn, shown === "locked" ? 320 : 45); };
rows.addEventListener("pointerover", (e) => {
  const row = e.target.closest(".row");
  if (row && e.pointerType === "mouse" && !narrow.matches && !$("#lockPw")?.value) later(() => pick(row));
});
$$("[data-name]").forEach((el) => el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !narrow.matches && !$("#lockPw")?.value) later(() => show("name")); }));
stage.addEventListener("pointerenter", () => clearTimeout(wait));
rows.addEventListener("focusin", (e) => { const row = e.target.closest(".row"); if (row?.matches(":focus-visible")) pick(row); });
rows.addEventListener("click", (e) => {
  const row = e.target.closest(".row--locked");
  if (!row) return;
  clearTimeout(wait);
  pick(row);
  $("#lockPw")?.focus({ preventScroll: true });
});
stage.addEventListener("click", (e) => { if (find(shown) && !e.target.closest("a, form")) location.hash = shown; });

// Phone: the picture follows whichever line sits just under it while you scroll
let ticking = false;
function followScroll() {
  ticking = false;
  if (!narrow.matches || document.body.classList.contains("is-open") || document.activeElement?.id === "lockPw") return;
  const edge = stage.getBoundingClientRect().bottom, line = edge + (innerHeight - edge) * 0.3;
  if ($("#about").getBoundingClientRect().top < line) return show("name");
  const row = $$(".row", rows).filter((r) => r.getBoundingClientRect().top <= line).pop();
  if (row) pick(row); else show("name");
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(followScroll); } }, { passive: true });

// ---------- An open project ----------
function sheetHTML(p) {
  const list = all(), next = list[(list.indexOf(p) + 1) % list.length];
  const links = (p.links || []).map((l) => `<a class="u" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("<br />");
  const shots = (p.shots || []).map((s) => `<img class="${s.endsWith("_m") ? "is-phone" : ""}" src="assets/shots/${s}.webp" alt="${p.title}, ${s.endsWith("_m") ? "phone" : "desktop"} screen" loading="lazy" />`).join("");
  const line = (x, tag) => `<${tag}>${x.title}</${tag}><span>${x.where}</span><span>${x.years}</span>`;
  return `
    <button class="back" type="button" id="back" style="${colours(p)}">← All work</button>
    <div class="sheet__window" id="peek"></div>
    <header class="band" style="${colours(p)}">${line(p, 'h2 tabindex="-1"').replace('</h2 tabindex="-1">', "</h2>")}</header>
    <div class="sheet__body">
      <div class="sheet__cols">
        <div class="facts">
          ${links ? `<p>${links}</p>` : ""}
          <dl>${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}<div><dt>Built with</dt><dd>${p.stack.split(" · ").join("<br />")}</dd></div></dl>
        </div>
        <div>
          <p class="lead">${p.desc}</p>
          <ul class="did">${p.did.map((d) => `<li>${d}</li>`).join("")}</ul>
        </div>
      </div>
      ${shots ? `<div class="shots">${shots}</div>` : ""}
    </div>
    <a class="band band--next" href="#${next.key}" style="${colours(next)}"><span>Next: ${next.title}</span><span>${next.where}</span><span>${next.years}</span></a>`;
}

let opened = null;
function route({ focus = true } = {}) {
  const p = find(decodeURIComponent(location.hash.slice(1)));
  if (p === opened) return;
  const was = opened;
  opened = p || null;
  document.body.classList.toggle("is-open", !!p);
  $("#list").inert = !!p;
  sheet.inert = !p;
  if (!p) return;
  clearTimeout(wait);
  currentRow = $(`.row[data-key="${p.key}"]`, rows);
  show(p.key, was ? null : currentRow);
  sheet.innerHTML = sheetHTML(p);
  sheet.scrollTop = 0;
  document.title = `${p.title} | Akiko`;
  if (focus) $("h2", sheet).focus({ preventScroll: true });
}
function close() {
  const key = opened?.key;
  history.pushState(null, "", location.pathname + location.search);
  route();
  $(`.row[data-key="${key}"]`, rows)?.focus({ preventScroll: true });
}
const routed = () => { route(); if (!opened) document.title = "Akiko | Software Engineer"; };
addEventListener("hashchange", routed);
addEventListener("popstate", routed);
addEventListener("keydown", (e) => { if (e.key === "Escape" && opened) { close(); document.title = "Akiko | Software Engineer"; } });
sheet.addEventListener("click", (e) => {
  if (e.target.closest("header.band, #peek")) sheet.scrollTo({ top: $("#peek").offsetHeight - 44, behavior: calm.matches ? "auto" : "smooth" });
  if (e.target.closest("#back")) { close(); document.title = "Akiko | Software Engineer"; }
});

// ---------- Filter ----------
let tag = null;
$("#filter").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  tag = b.dataset.tag === tag ? null : b.dataset.tag || null;
  paintTag();
  const first = tag && $(`li:not(.is-off) .row`, rows);
  if (first && !narrow.matches) pick(first);
});
function paintTag() {
  $$("#filter button").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.tag || null) === tag));
  $$("li", rows).forEach((el) => el.classList.toggle("is-off", !!tag && !el.dataset.tags.split(" ").includes(tag)));
}
$$("#filter button").forEach((b) => {
  const t = b.dataset.tag, has = (tags) => !t || tags.includes(t);
  $("sup", b).textContent = projects.filter((p) => has(p.tags)).length + lockedTags.filter(has).length;
});

// ---------- Password lock for company projects ----------
async function decryptLocked(password) {
  const L = window.LOCKED;
  if (!L || !window.crypto?.subtle) throw new Error("unavailable");
  const bytes = (s) => Uint8Array.from(atob(s), (ch) => ch.charCodeAt(0));
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: bytes(L.salt), iterations: L.iter, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(L.iv) }, key, bytes(L.data));
  return JSON.parse(new TextDecoder().decode(plain));
}

function applyUnlocked(list) {
  work = list.map((p, n) => {
    const name = p.art[2] || p.art[0];
    return { ...p, where: /^x+$/i.test(p.where) ? "Company work" : p.where, group: "work", key: `work-${n + 1}`, icon: name === "phone" ? "chart" : name, tint: PIX[n % PIX.length], ink: "#0c0c0e" };
  });
  renderRows();
}

const PW_KEY = "akiko-unlock";
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "lockbox") return;
  e.preventDefault();
  const input = $("#lockPw"), msg = $("#lockMsg"), btn = $("button", e.target);
  btn.disabled = true;
  msg.textContent = "Checking…";
  try {
    const list = await decryptLocked(input.value);
    try { sessionStorage.setItem(PW_KEY, input.value); } catch {}
    input.blur();
    applyUnlocked(list);
    pick($('.row[data-key="work-1"]', rows));
  } catch (err) {
    msg.textContent = err.message === "unavailable" ? "Unlocking needs https or localhost." : "Wrong password. Try again, or email me for it.";
    input.select();
  } finally {
    btn.disabled = false;
  }
});

// ---------- Live pieces ----------
const TREE = ["home-hub/", "├── photos/", "│   ├── 2026-04/", "│   │   ├── IMG_0412.jpg", "│   │   └── IMG_0413.jpg", "│   └── scans/", "├── music/", "├── notes/", "│   ├── todo.md", "│   └── recipes.md", "├── backups/", "└── docker-compose.yml", "", "> upload holiday.zip", "@bar", "> open notes/todo.md", "  saved."];
function runTree(el) {
  const bar = (n) => `  [${"#".repeat(n)}${".".repeat(20 - n)}] ${String(n * 5).padStart(3)}%`;
  const full = TREE.map((l) => (l === "@bar" ? bar(20) : l)).join("\n");
  if (calm.matches) { el.textContent = full; return; }
  let line = 0, n = 0, hold = 0;
  const id = setInterval(() => {
    if (!el.isConnected) return clearInterval(id);
        if (line >= TREE.length) { if (++hold > 45) line = n = hold = 0; return; }
    if (TREE[line] === "@bar" && n < 20) n++;
    else line++;
    const shown = TREE.slice(0, line).map((l) => (l === "@bar" ? bar(20) : l));
    if (TREE[line] === "@bar") shown.push(bar(n));
    el.textContent = shown.join("\n") + "\n█";
  }, 90);
}


// A field of plus signs that swells around the pointer
function runPlus(cv) {
  const x = cv.getContext("2d");
  let px = 0.6, py = 0.42, tx = px, ty = py, t = 0;
  const frame = () => {
    const dpr = Math.min(devicePixelRatio, 2), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    x.clearRect(0, 0, w, h); x.fillStyle = "#0c0c0e";
    const g = h / Math.round(h / dpr / 31), nx = Math.ceil(w / g), ox = (w - nx * g) / 2;
    for (let j = 0; j * g < h; j++) for (let i = 0; i < nx; i++) {
      const cx = ox + (i + 0.5) * g, cy = (j + 0.5) * g, d = Math.hypot(cx - px * w, cy - py * h) / h;
      const k = Math.max(0.1, 0.5 + 0.5 * Math.sin(d * 21 - t * 2.2)) * (0.35 + 0.95 * Math.exp(-d * d * 5));
      const a = g * Math.min(1, k * 1.15), b = Math.max(1, a * (0.16 + 0.32 * k));
      x.fillRect(cx - a / 2, cy - b / 2, a, b); x.fillRect(cx - b / 2, cy - a / 2, b, a);
    }
  };
  const move = (e) => { const r = stage.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; };
  if (calm.matches) { requestAnimationFrame(frame); return; }
  addEventListener("pointermove", move, { passive: true });
  const loop = () => {
    if (!cv.isConnected) return removeEventListener("pointermove", move);
    t += 0.016; px += (tx - px) * 0.07; py += (ty - py) * 0.07; frame();
    requestAnimationFrame(loop);
  };
  loop();
}
function startLive(root) { $$("[data-live]", root).forEach((el) => (el.dataset.live === "tree" ? runTree : runPlus)(el)); }

// ---------- Start ----------
// A picture that fails to load gets two more tries (weak signal, busy server)
document.addEventListener("error", (e) => {
  const i = e.target;
  if (i.tagName !== "IMG" || (i.tries = (i.tries || 0) + 1) > 2) return;
  setTimeout(() => (i.src = i.src.split("?")[0] + "?" + i.tries), 500 * i.tries);
}, true);
renderRows();
if (!find(decodeURIComponent(location.hash.slice(1)))) show("name");
route({ focus: false });
(async () => { // stay unlocked for the rest of this browser session
  let pw = null;
  try { pw = sessionStorage.getItem(PW_KEY); } catch {}
  if (!pw) return;
  try { applyUnlocked(await decryptLocked(pw)); route({ focus: false }); }
  catch { try { sessionStorage.removeItem(PW_KEY); } catch {} }
})();
// Fetch the big pictures once the page is idle, so pointing at a line feels instant
addEventListener("load", () => setTimeout(() => {
  if (navigator.connection?.saveData) return;
  const files = projects.flatMap((p) => (p.art.startsWith("live:") ? [] : p.art.startsWith("shot:") ? [`shots/${p.art.slice(5)}`] : [`art/${p.art}`, ...(p.key === "thaifolio" ? ["art/thaifolio_a", "art/thaifolio_b", "art/thaifolio_c"] : [])]));
  const step = () => { const f = files.shift(); if (!f) return; const i = new Image(); i.onload = i.onerror = step; i.src = `assets/${f}.webp`; };
  step(); step();
}, 400));

$("#copyMail").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText("akik0jr.work@gmail.com"); b.textContent = "copied"; } catch { b.textContent = "couldn't copy"; }
  setTimeout(() => (b.textContent = "copy"), 1800);
});
