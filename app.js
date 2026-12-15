// Abi 2027 Lerntrainer – App-Logik
// Ansichten: Heute, Fächer (+ Fach-Detail), Suche, Statistik. Lernrunde als Vollbild.
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h = s => { let x = 5381; for (const ch of s) x = (x * 33 + ch.charCodeAt(0)) | 0; return (x >>> 0).toString(36); };

// Fachfarben: gedeckt, nur als Akzent
const COL = { ek: "#2f7d55", en: "#bf4a30", bi: "#7650b8", ma: "#2f62b5" };
const subj = k => S.find(s => s.k === k);

// Karten aus cards.js erzeugen (ID = Fach + Hash der Frage, nicht ändern)
const CARDS = [];
for (const s of S) T[s.k].forEach((tp, ti) => tp.c.trim().split(/\n\s*\n/).forEach(b => {
  const L = b.trim().split("\n");
  CARDS.push({ id: s.k + h(L[0]), s: s.k, ti, q: L[0], a: L.slice(1).join("\n") });
}));

// ---------- Zustand ----------
const LK = "abi27";
let st = { c: {}, u: [], exams: {}, goal: 20, log: {}, flag: {}, best: 0, ex: {}, tm: null };
try { const j = JSON.parse(localStorage.getItem(LK)); if (j) st = Object.assign(st, j); } catch (e) {}
// Migration v1: ein gemeinsames Prüfungsdatum → schriftliche Fächer
if (st.exam && !Object.keys(st.exams).length) { for (const k of ["ek", "en", "bi"]) st.exams[k] = st.exam; }
delete st.exam;
for (const k of ["exams", "log", "flag", "ex"]) if (!st[k] || typeof st[k] !== "object") st[k] = {};
if (!Array.isArray(st.u)) st.u = [];

function save() {
  try { localStorage.setItem(LK, JSON.stringify(st)); }
  catch (e) { toast("Speichern fehlgeschlagen – bitte Backup exportieren"); }
}
function merge(a, b) { // a = importiert, b = aktuell; neuere Kartenstände gewinnen
  const o = Object.assign({}, b, { c: Object.assign({}, b.c), log: Object.assign({}, b.log), flag: Object.assign({}, b.flag, a.flag || {}), exams: Object.assign({}, a.exams || {}, b.exams) });
  for (const k in a.c || {}) if (!o.c[k] || (a.c[k].t || 0) > (o.c[k].t || 0)) o.c[k] = a.c[k];
  for (const d in a.log || {}) o.log[d] = Math.max(o.log[d] || 0, a.log[d]);
  const ids = new Set(o.u.map(x => x.id)); o.u = o.u.concat((a.u || []).filter(x => !ids.has(x.id)));
  o.best = Math.max(a.best || 0, b.best || 0);
  o.ex = Object.assign({}, a.ex || {}, b.ex || {});
  return o;
}

// ---------- Zeit ----------
const dnum = (d = new Date()) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
const fromNum = n => new Date(Math.floor(n / 10000), Math.floor(n / 100) % 100 - 1, n % 100);
const plus = (n, base = new Date()) => { const d = new Date(base); d.setDate(d.getDate() + n); return d; };
const today = () => dnum();
const daysUntil = iso => { if (!iso) return null; const [y, m, d] = iso.split("-").map(Number); return Math.round((new Date(y, m - 1, d) - new Date(new Date().toDateString())) / 864e5); };
const fmtDate = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("de-DE", { day: "numeric", month: "short" }); };

// ---------- Wiederholung (Leitner) ----------
const IV = [0, 1, 2, 4, 8, 16, 32, 64];
const nextBox = (b, r) => r === 0 ? 1 : Math.min(IV.length - 1, (b || 0) + (r === 1 ? 1 : 2));
const fmtIv = d => d === 0 ? "gleich nochmal" : d === 1 ? "morgen" : d < 30 ? d + " Tage" : Math.round(d / 30) + " Mon.";
const all = () => CARDS.concat(st.u.map(x => ({ ...x, own: 1 })));
const isNew = c => !st.c[c.id];
const isDue = c => st.c[c.id] && st.c[c.id].d <= today();
const isSafe = c => st.c[c.id] && st.c[c.id].b >= 4;

function stats(list) {
  const o = { total: list.length, neu: 0, lern: 0, safe: 0, due: 0 };
  for (const c of list) { if (isNew(c)) o.neu++; else if (isSafe(c)) o.safe++; else o.lern++; if (isDue(c)) o.due++; }
  o.pct = o.total ? Math.round(o.safe / o.total * 100) : 0;
  return o;
}
const doneToday = () => st.log[today()] || 0;
function streak() {
  let n = 0, d = new Date();
  if (!st.log[dnum(d)]) d = plus(-1, d);
  while (st.log[dnum(d)]) { n++; d = plus(-1, d); }
  return n;
}
// Lernplan: neue Karten pro Tag, um 7 Tage vor der Prüfung alles einmal gesehen zu haben
function plan(k) {
  const left = daysUntil(st.exams[k]); if (left === null) return null;
  const neu = stats(all().filter(c => c.s === k)).neu;
  if (left < 0) return { left, txt: "Prüfung vorbei" };
  const days = Math.max(1, left - 7);
  return { left, perDay: neu ? Math.ceil(neu / days) : 0, txt: neu ? (Math.ceil(neu / days) === 1 ? "1 neue Karte pro Tag" : `${Math.ceil(neu / days)} neue Karten pro Tag`) : "Alle Karten begonnen" };
}
function nextExam() {
  return S.map(s => ({ s, d: daysUntil(st.exams[s.k]) })).filter(x => x.d !== null && x.d >= 0).sort((a, b) => a.d - b.d)[0];
}

// ---------- Icons ----------
const I = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  stack: '<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M7 4h10"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  exam: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
  chev: '<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  backc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>'
};
const TABS = [["heute", "Heute", I.home], ["faecher", "Fächer", I.stack], ["pruefen", "Prüfen", I.exam], ["suche", "Suche", I.search], ["statistik", "Statistik", I.chart]];
$("#lClose").innerHTML = I.x; $("#lUndo").innerHTML = I.undo;

function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2600); }

// ---------- Bausteine ----------
const meter = (s, c) => `<div class="meter" style="--c:${c}"><i style="width:${s.total ? s.safe / s.total * 100 : 0}%"></i><i class="l" style="width:${s.total ? s.lern / s.total * 100 : 0}%"></i></div>`;
function subjRow(s) {
  const x = stats(all().filter(c => c.s === s.k)), p = plan(s.k);
  return `<button class="row" data-go="fach:${s.k}" style="--c:${COL[s.k]}">
    <span class="dot"></span>
    <span class="grow"><h3>${esc(s.n)}</h3><div class="sub">${esc(s.l)}${p && p.left >= 0 ? ` · noch ${p.left} Tage` : ""}</div><div style="margin-top:8px">${meter(x, COL[s.k])}</div></span>
    <span class="badge ${x.due ? "" : "z"} num" aria-label="${x.due} fällig">${x.due}</span>${I.chev}</button>`;
}


// ---------- Prüfen: Probeklausuren, mündliche Probeprüfungen, Training ----------
const exS = id => st.ex[id] || (st.ex[id] = { n: {}, p: {}, o: {} });
const scorable = e => e.sections.flatMap(sec => sec.tasks).filter(t => t.pts > 0);
function exResult(e) {
  const x = st.ex[e.id]; if (!x) return null;
  let max = 0, got = 0, done = 0, n = 0;
  e.sections.forEach((sec, si) => sec.tasks.forEach((t, ti) => { if (!t.pts) return; n++; max += t.pts; const v = x.p[si + "-" + ti]; if (v !== undefined && v !== "") { done++; got += +v; } }));
  if (!n || done < n) return null;
  const pct = got / max * 100, np = GRADE.find(g => pct >= g[0])[1];
  return { got, max, np };
}
function exRow(e) {
  const r = exResult(e), x = st.ex[e.id], started = x && (Object.keys(x.n).some(k => x.n[k]) || Object.keys(x.o).length);
  const right = r ? `<span class="num" style="font-weight:600">${r.np} NP</span>` : started ? `<span class="small mut">begonnen</span>` : "";
  return `<button class="row" data-go="exam:${e.id}" style="--c:${COL[e.s]}"><span class="dot"></span><span class="grow"><h3>${esc(e.title)}</h3><div class="sub">${esc(subj(e.s).n)} · ${esc(e.meta)}</div></span>${right}${I.chev}</button>`;
}
function vPruefen() {
  const g = k => EX.filter(e => e.kind === k);
  return `<div class="head"><h1>Prüfen</h1></div>
  <p class="mut" style="margin:-6px 4px 4px">Prüfungsnah üben: erst selbst lösen, dann mit dem Erwartungshorizont vergleichen und Punkte vergeben.</p>
  <h2>Probeklausuren</h2><div class="group">${g("klausur").map(exRow).join("")}</div>
  <h2>Mündliche Probeprüfung · Mathe</h2><div class="group">${g("muendlich").map(exRow).join("")}</div>
  <h2>Klausurtraining · kurze Aufgaben</h2><div class="group">${g("training").map(exRow).join("")}</div>
  <p class="small mut" style="margin:12px 4px">Alle Aufgaben und Texte sind eigens für diese App geschrieben und an die Aufgabenformate des NRW-Abiturs angelehnt. Original-Abiturklausuren findest du über deine Schule.</p>`;
}
function fmtClock(ms) { const t = Math.max(0, Math.round(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), sec = t % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0"); }
const tmLeft = () => !st.tm ? 0 : st.tm.end ? st.tm.end - Date.now() : st.tm.left;
function timerHtml(e) {
  const mine = st.tm && st.tm.id === e.id, run = mine && st.tm.end;
  return `<div class="timer"><div><div class="small mut">${e.kind === "muendlich" ? "Vorbereitungszeit" : "Bearbeitungszeit"}</div><div class="clock num" id="clock">${fmtClock(mine ? tmLeft() : e.min * 60000)}</div></div>
  <div style="display:flex;gap:8px"><button class="btn sec" style="width:auto;min-height:40px" data-tm="${run ? "pause" : "start"}">${run ? "Pause" : mine ? "Weiter" : "Starten"}</button>${mine ? `<button class="btn sec" style="width:auto;min-height:40px" data-tm="reset">Zurücksetzen</button>` : ""}</div></div>`;
}
function vExam(id) {
  const e = EX.find(x => x.id === id); if (!e) return vPruefen();
  const x = exS(id), r = exResult(e);
  const secs = e.sections.map((sec, si) => `<h2>${esc(sec.title)}</h2>
    ${sec.material.map(m => `<details class="group mat" open><summary class="row"><span class="grow"><h3>${esc(m.t)}</h3></span></summary>
      ${m.audio ? `<div class="pad" style="padding-bottom:0"><div class="btns"><button class="btn pri" data-speak="${si}">Anhören (zweimal)</button><button class="btn sec" data-speak="stop">Stopp</button></div><p class="small mut" style="margin-top:8px">Erst hören und Fragen beantworten, dann das Transkript lesen.</p></div>
        <details class="pad"><summary class="small" style="color:var(--acc);cursor:pointer">Transkript anzeigen</summary><div class="body">${esc(m.body)}</div></details>`
      : `<div class="pad body">${esc(m.body)}</div>`}</details>`).join("")}
    ${sec.tasks.map((t, ti) => { const k = si + "-" + ti, op = x.o[k];
      return `<div class="group task"><div class="pad"><div class="tline"><span class="tag" style="--c:${COL[e.s]}">${esc(t.op)}</span>${t.pts ? `<span class="small mut num">${t.pts} P.</span>` : ""}</div>
      <p class="body" style="margin-top:10px">${esc(t.text)}</p>
      <textarea rows="4" data-note="${k}" placeholder="Deine Lösung in Stichpunkten">${esc(x.n[k] || "")}</textarea>
      <button class="btn sec" style="margin-top:10px" data-sol="${k}">${op ? "Lösung ausblenden" : "Lösung zeigen"}</button></div>
      ${op ? `<div class="sol pad"><div class="small" style="font-weight:600;margin-bottom:6px">Erwartungshorizont</div><div class="body">${esc(t.sol)}</div>
        ${t.pts ? `<label class="field" style="padding:12px 0 0"><span>Deine Punkte</span><span><input type="number" inputmode="numeric" min="0" max="${t.pts}" data-pts="${k}" value="${esc(x.p[k] ?? "")}" class="ptin num"> / ${t.pts}</span></label>` : ""}</div>` : ""}
      </div>`; }).join("")}`).join("");
  const sum = scorable(e).length ? `<h2>Ergebnis</h2><div class="group pad">${r ? `<div style="display:flex;align-items:baseline;gap:8px"><span class="num" style="font-size:34px;font-weight:650">${r.got}</span><span class="mut num">/ ${r.max} Punkte · ${r.np} Notenpunkte</span></div><p class="small mut" style="margin-top:6px">Umrechnung nach der üblichen NRW-Tabelle, nur als Richtwert.</p>` : `<p class="mut">Vergib bei allen Teilaufgaben Punkte, dann erscheint hier dein Ergebnis mit Notenpunkten.</p>`}</div>` : "";
  return `<button class="back" data-go="pruefen">${I.backc}Prüfen</button>
  <div class="head" style="margin-top:0"><div><div class="eyebrow">${esc(subj(e.s).n)} · ${esc(e.meta)}</div><h1>${esc(e.title)}</h1></div></div>
  ${e.note ? `<div class="group pad small mut" style="margin-bottom:12px">${esc(e.note)}</div>` : ""}
  <div class="group${st.tm && st.tm.id === e.id && st.tm.end ? " run" : ""}" id="tbox">${timerHtml(e)}</div>
  ${secs}${sum}
  <div style="margin-top:16px"><button class="btn sec" data-exreset="${esc(id)}">Notizen und Punkte löschen</button></div>`;
}
let tick = 0;
function runTick() {
  clearInterval(tick);
  if (!st.tm || !st.tm.end) return;
  tick = setInterval(() => {
    const c = $("#clock"), l = tmLeft();
    if (l <= 0) { st.tm = { id: st.tm.id, left: 0 }; save(); clearInterval(tick); toast("Zeit ist um"); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); if (view === "exam" && $("#tbox")) { $("#tbox").innerHTML = timerHtml(EX.find(e => e.id === arg)); $("#tbox").classList.remove("run"); } return; }
    if (c && view === "exam" && st.tm.id === arg) c.textContent = fmtClock(l);
  }, 1000);
}
function speak(e, si) {
  const ss = window.speechSynthesis; if (!ss) { toast("Vorlesen wird auf diesem Gerät nicht unterstützt"); return; }
  ss.cancel();
  const m = e.sections[si].material.find(x => x.audio);
  const voices = ss.getVoices(), v = voices.find(x => /en[-_]GB/i.test(x.lang)) || voices.find(x => /^en/i.test(x.lang));
  const say = (txt) => { const u = new SpeechSynthesisUtterance(txt); u.lang = v ? v.lang : "en-GB"; if (v) u.voice = v; u.rate = 0.95; return u; };
  const text = m.body.replace(/^(Presenter|Tolu):\s*/gm, "");
  const u1 = say(text), pause = say(" . . . "), u2 = say(text);
  ss.speak(u1); ss.speak(pause); ss.speak(u2);
}

// ---------- Ansichten ----------
let view = "heute", arg = null, query = "", qFilter = "alle", open = new Set();

function vHeute() {
  const A = all(), x = stats(A), d = doneToday(), g = st.goal, sk = streak();
  const n = sessionCards("mix").length, ne = nextExam();
  const date = new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
  return `<div class="head"><div><div class="eyebrow">${date}</div><h1>Heute</h1></div></div>
  <div class="group">
    <div class="hero"><div class="small mut">Tagesziel</div>
      <div style="display:flex;align-items:baseline;gap:6px;margin:6px 0 12px"><span class="big num">${d}</span><span class="of num">/ ${g} Karten</span></div>
      <div class="meter" style="height:6px;border-radius:3px"><i style="width:${Math.min(100, d / g * 100)}%"></i></div>
    </div>
    <div class="kpis sep"><div class="kpi"><b class="num">${x.due}</b><span>fällig</span></div><div class="kpi"><b class="num">${sk}</b><span>${sk === 1 ? "Tag" : "Tage"} in Folge</span></div><div class="kpi"><b class="num">${x.pct} %</b><span>sicher</span></div></div>
  </div>
  <div style="margin-top:12px">${n ? `<button class="btn pri" data-act="mix">Lernen · ${n} ${n === 1 ? "Karte" : "Karten"}</button>` : `<button class="btn sec" data-act="extra">Ziel erreicht · 10 neue Karten extra</button>`}</div>
  ${ne ? `<h2>Nächste Prüfung</h2><div class="group"><button class="row" data-go="fach:${ne.s.k}" style="--c:${COL[ne.s.k]}"><span class="dot"></span><span class="grow"><h3>${esc(ne.s.n)} · ${fmtDate(st.exams[ne.s.k])}</h3><div class="sub">${esc(plan(ne.s.k).txt)}</div></span><span class="num" style="font-weight:650;font-size:20px">${ne.d}<span class="mut small" style="font-weight:400"> Tage</span></span></button></div>`
    : `<h2>Prüfungstermine</h2><div class="group"><button class="row" data-go="faecher"><span class="grow"><h3>Termine eintragen</h3><div class="sub">Dann rechnet die App aus, wie viele neue Karten du pro Tag brauchst.</div></span>${I.chev}</button></div>`}
  <h2>Fächer</h2><div class="group">${S.map(subjRow).join("")}</div>`;
}

function vFaecher() {
  return `<div class="head"><h1>Fächer</h1></div><div class="group">${S.map(subjRow).join("")}</div>
  <p class="small mut" style="margin:12px 4px">Der Balken zeigt sichere Karten (voll) und Karten im Lernen (hell).</p>`;
}

function vFach(k) {
  const s = subj(k), A = all().filter(c => c.s === k), x = stats(A), p = plan(k), c = COL[k];
  const topics = T[k].map((tp, i) => {
    const y = stats(A.filter(cc => cc.ti === i));
    return `<button class="row" data-act="topic" data-ti="${i}" style="--c:${c}"><span class="grow"><h3>${esc(tp.t)}</h3><div class="sub">${y.total} Karten · ${y.pct} % sicher${y.due ? ` · ${y.due} fällig` : ""}</div><div style="margin-top:8px">${meter(y, c)}</div></span>${I.chev}</button>`;
  }).join("");
  const own = st.u.filter(u => u.s === k);
  return `<button class="back" data-go="faecher">${I.backc}Fächer</button>
  <div class="head" style="margin-top:0"><div><div class="eyebrow">${esc(s.l)}</div><h1>${esc(s.n)}</h1></div><span class="dot" style="--c:${c};width:12px;height:12px;margin-bottom:10px"></span></div>
  <div class="group"><div class="kpis"><div class="kpi"><b class="num">${x.total}</b><span>Karten</span></div><div class="kpi"><b class="num">${x.due}</b><span>fällig</span></div><div class="kpi"><b class="num">${x.pct} %</b><span>sicher</span></div></div></div>
  <div class="btns" style="margin-top:12px"><button class="btn pri" data-act="due" ${x.due ? "" : "disabled"}>Fällige lernen</button><button class="btn sec" data-act="new" ${x.neu ? "" : "disabled"}>Neue Karten</button></div>
  <h2>Prüfung</h2><div class="group">
    <label class="field"><span>Termin</span><input type="date" id="examIn" value="${esc(st.exams[k] || "")}"></label>
    ${p ? `<div class="field"><span class="mut">Lernplan</span><span>${esc(p.txt)}</span></div>` : ""}
  </div>
  <h2>Themen nach Vorgaben 2027</h2><div class="group">${topics}</div>
  <h2>Prüfungsformat</h2><div class="group pad"><ul style="margin:0;padding-left:18px;display:grid;gap:6px">${s.info.map(i => `<li>${esc(i)}</li>`).join("")}</ul><p class="small mut src" style="margin-top:12px">Quelle: <a href="${esc(s.src)}" target="_blank" rel="noopener">Vorgaben Abitur 2027, Schulministerium NRW</a></p></div>
  <h2>Eigene Karten</h2>
  <form class="group pad" id="addF" style="display:grid;gap:10px">
    <select id="addT" aria-label="Thema">${T[k].map((tp, i) => `<option value="${i}">${esc(tp.t)}</option>`).join("")}</select>
    <textarea id="addQ" rows="2" placeholder="Frage" required></textarea>
    <textarea id="addA" rows="3" placeholder="Antwort" required></textarea>
    <button class="btn sec">Karte hinzufügen</button>
  </form>
  ${own.length ? `<div class="group" style="margin-top:10px">${own.map(u => `<div class="row"><span class="grow">${esc(u.q)}</span><button class="small" style="color:var(--bad);min-height:44px" data-del="${esc(u.id)}">Löschen</button></div>`).join("")}</div>` : ""}`;
}

function searchResults() {
  const q = query.trim().toLowerCase();
  let R = all();
  if (qFilter === "mark") R = R.filter(c => st.flag[c.id]); else if (qFilter !== "alle") R = R.filter(c => c.s === qFilter);
  if (q) R = R.filter(c => (c.q + " " + c.a).toLowerCase().includes(q));
  const status = c => isNew(c) ? "neu" : isSafe(c) ? "sicher" : "im Lernen";
  const list = R.slice(0, 60).map(c => `<button class="res" data-open="${c.id}"><div style="display:flex;gap:8px;justify-content:space-between;align-items:flex-start"><span class="q">${esc(c.q)}</span><span class="tag" style="--c:${COL[c.s]}">${esc(subj(c.s).n)}</span></div>${open.has(c.id) ? `<div class="a">${esc(c.a)}</div><div class="small mut" style="margin-top:8px">${esc(T[c.s][c.ti] ? T[c.s][c.ti].t : "")} · ${status(c)}</div>` : ""}</button>`).join("");
  return `<p class="small mut" style="margin:10px 4px">${R.length} ${R.length === 1 ? "Karte" : "Karten"}${R.length > 60 ? " · die ersten 60" : ""}</p>
  ${R.length ? `<div class="group">${list}</div>` : `<div class="group pad mut">${qFilter === "mark" ? "Noch keine Karten markiert. Tippe beim Lernen auf den Stern." : "Nichts gefunden."}</div>`}
  ${qFilter === "mark" && R.length ? `<div style="margin-top:12px"><button class="btn sec" data-act="marked">Markierte lernen</button></div>` : ""}`;
}
function vSuche() {
  const chips = [["alle", "Alle"], ...S.map(s => [s.k, s.n]), ["mark", "Markiert"]];
  return `<div class="head"><h1>Suche</h1></div>
  <input type="search" id="q" placeholder="Begriff, z. B. Gentrifizierung" value="${esc(query)}" autocomplete="off" enterkeyhint="search" aria-label="Karten durchsuchen">
  <div class="chips">${chips.map(([k, n]) => `<button data-f="${k}" aria-pressed="${qFilter === k}">${esc(n)}</button>`).join("")}</div>
  <div id="results">${searchResults()}</div>`;
}
const refreshResults = () => { const r = $("#results"); if (r) r.innerHTML = searchResults(); };

function vStatistik() {
  const A = all(), x = stats(A), total = Object.values(st.log).reduce((a, b) => a + b, 0);
  // Aktivitätskalender: 18 Wochen, Montag oben
  const weeks = 18, end = new Date(), start = plus(-((end.getDay() + 6) % 7) - (weeks - 1) * 7, end);
  let cells = "";
  for (let i = 0; i < weeks * 7; i++) {
    const d = plus(i, start), n = dnum(d), v = st.log[n] || 0, future = n > today();
    const l = future ? 0 : v === 0 ? 0 : v < 10 ? 1 : v < 20 ? 2 : v < 40 ? 3 : 4;
    cells += `<i data-l="${l}" title="${d.toLocaleDateString("de-DE")}: ${v}"${future ? ' style="opacity:.35"' : ""}></i>`;
  }
  const bars = S.map(s => {
    const y = stats(A.filter(c => c.s === s.k));
    return `<div class="row" style="--c:${COL[s.k]};display:block"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px 12px;margin-bottom:8px"><span>${esc(s.n)}</span><span class="small mut num">${y.safe} sicher · ${y.lern} im Lernen · ${y.neu} neu</span></div>
    <div class="meter stack"><i style="width:${y.safe / y.total * 100}%"></i><i class="l" style="width:${y.lern / y.total * 100}%"></i></div></div>`;
  }).join("");
  const goals = [10, 20, 30, 50];
  return `<div class="head"><h1>Statistik</h1></div>
  <div class="group"><div class="kpis"><div class="kpi"><b class="num">${streak()}</b><span>Serie (Tage)</span></div><div class="kpi"><b class="num">${Math.max(st.best || 0, streak())}</b><span>beste Serie</span></div><div class="kpi"><b class="num">${total}</b><span>Wiederholungen</span></div></div></div>
  <h2>Aktivität · letzte 18 Wochen</h2><div class="group pad"><div class="heat">${cells}</div>
    <div class="legend"><span style="--k:var(--sunken)">0</span><span style="--k:color-mix(in srgb,var(--acc) 30%,var(--sunken))">1–9</span><span style="--k:color-mix(in srgb,var(--acc) 55%,var(--sunken))">10–19</span><span style="--k:color-mix(in srgb,var(--acc) 80%,var(--sunken))">20–39</span><span style="--k:var(--acc)">40+</span></div></div>
  <h2>Fortschritt · ${x.pct} % sicher</h2><div class="group">${bars}</div>
  <p class="small mut" style="margin:10px 4px">„Sicher“ = mindestens viermal hintereinander gewusst (Wiederholung frühestens in 8 Tagen).</p>
  <h2>Einstellungen</h2><div class="group">
    <div class="field"><span>Tagesziel</span><div class="seg" id="goalSeg">${goals.map(g => `<button data-g="${g}" aria-pressed="${st.goal === g}">${g}</button>`).join("")}</div></div>
  </div>
  <h2>Sicherung</h2><div class="group pad" style="display:grid;gap:10px">
    <p class="small mut">Dein Fortschritt liegt nur auf diesem Gerät. Exportiere regelmäßig ein Backup, vor allem vor einem Handywechsel.</p>
    <div class="btns"><button class="btn sec" id="exp">Exportieren</button><label class="btn sec file">Importieren<input type="file" id="imp" accept="application/json,.json"></label></div>
  </div>
  <p class="small mut src" style="margin:24px 4px">Themen nach den Vorgaben Abitur 2027 des Schulministeriums NRW (<a href="https://www.standardsicherung.schulministerium.nrw.de" target="_blank" rel="noopener">standardsicherung.nrw.de</a>). Karteninhalte sind eine Zusammenfassung des Schulstoffs. Im Zweifel gilt, was im Kurs behandelt wurde.</p>`;
}

function render(keepFocus) {
  const v = $("#view"), y = window.scrollY;
  v.innerHTML = view === "heute" ? vHeute() : view === "faecher" ? vFaecher() : view === "fach" ? vFach(arg) : view === "suche" ? vSuche() : view === "pruefen" ? vPruefen() : view === "exam" ? vExam(arg) : vStatistik();
  $("#nav").innerHTML = TABS.map(([k, n, ic]) => `<button data-go="${k}" ${(view === k || (view === "fach" && k === "faecher") || (view === "exam" && k === "pruefen")) ? 'aria-current="page"' : ""}>${ic}<span>${n}</span></button>`).join("");
  if (keepFocus) window.scrollTo(0, y);
}
function go(target) {
  const [v, a] = target.split(":"); view = v; arg = a || null;
  const hash = v === "fach" || v === "exam" ? v + "-" + a : v;
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (location.hash.slice(1) !== hash) history.replaceState(null, "", "#" + hash);
  render(); window.scrollTo(0, 0);
}
function fromHash() {
  const hs = location.hash.slice(1);
  if (hs.startsWith("fach-") && subj(hs.slice(5))) { view = "fach"; arg = hs.slice(5); }
  else if (hs.startsWith("exam-") && EX.some(e => e.id === hs.slice(5))) { view = "exam"; arg = hs.slice(5); }
  else if (["heute", "faecher", "pruefen", "suche", "statistik"].includes(hs)) view = hs;
  render();
}

// ---------- Ereignisse ----------
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (g) { go(g.dataset.go); return; }
  const a = e.target.closest("[data-act]");
  if (a) {
    const t = a.dataset.act;
    if (t === "mix") startSession("mix", "Tagesrunde");
    else if (t === "extra") startSession("extra", "Extra-Runde");
    else if (t === "due") startSession("due", subj(arg).n, arg);
    else if (t === "new") startSession("new", subj(arg).n, arg);
    else if (t === "topic") startSession("topic", T[arg][+a.dataset.ti].t, arg, +a.dataset.ti);
    else if (t === "marked") startSession("marked", "Markierte Karten");
    return;
  }
  const so = e.target.closest("[data-sol]");
  if (so) { const x = exS(arg), k = so.dataset.sol; x.o[k] ? delete x.o[k] : (x.o[k] = 1); save(); render(true); return; }
  const tmb = e.target.closest("[data-tm]");
  if (tmb) { const ex = EX.find(z => z.id === arg), a = tmb.dataset.tm;
    if (a === "start") { const left = st.tm && st.tm.id === arg ? st.tm.left : ex.min * 60000; st.tm = { id: arg, end: Date.now() + left }; }
    else if (a === "pause") st.tm = { id: arg, left: tmLeft() };
    else st.tm = null;
    save(); const tb = $("#tbox"); tb.innerHTML = timerHtml(ex); tb.classList.toggle("run", !!(st.tm && st.tm.end)); runTick(); return; }
  const sp = e.target.closest("[data-speak]");
  if (sp) { if (sp.dataset.speak === "stop") { if (window.speechSynthesis) speechSynthesis.cancel(); } else speak(EX.find(z => z.id === arg), +sp.dataset.speak); return; }
  const xr = e.target.closest("[data-exreset]");
  if (xr) { if (xr.dataset.confirm) { delete st.ex[xr.dataset.exreset]; save(); render(); toast("Gelöscht"); } else { xr.dataset.confirm = 1; xr.textContent = "Wirklich löschen? Nochmal tippen"; xr.style.color = "var(--bad)"; } return; }
  const f = e.target.closest("[data-f]"); if (f) { qFilter = f.dataset.f; for (const b of document.querySelectorAll("[data-f]")) b.setAttribute("aria-pressed", b === f); refreshResults(); return; }
  const o = e.target.closest("[data-open]"); if (o) { const id = o.dataset.open; open.has(id) ? open.delete(id) : open.add(id); refreshResults(); return; }
  const gg = e.target.closest("[data-g]"); if (gg) { st.goal = +gg.dataset.g; save(); render(true); return; }
  const d = e.target.closest("[data-del]");
  if (d) { st.u = st.u.filter(u => u.id !== d.dataset.del); delete st.c[d.dataset.del]; delete st.flag[d.dataset.del]; save(); render(true); toast("Karte gelöscht"); return; }
  if (e.target.id === "exp") exportBackup();
});
document.addEventListener("input", e => {
  if (e.target.id === "q") { query = e.target.value; open.clear(); refreshResults(); }
  if (e.target.dataset.note) { exS(arg).n[e.target.dataset.note] = e.target.value; clearTimeout(save.t); save.t = setTimeout(save, 600); }
});
document.addEventListener("change", e => {
  if (e.target.id === "examIn") { st.exams[arg] = e.target.value; save(); render(true); }
  if (e.target.id === "imp") importBackup(e.target);
  if (e.target.dataset.pts) { const t = e.target, mx = +t.max; let v = t.value === "" ? "" : Math.max(0, Math.min(mx, Math.round(+t.value))); exS(arg).p[t.dataset.pts] = v; save(); render(true); }
});
document.addEventListener("submit", e => {
  if (e.target.id !== "addF") return; e.preventDefault();
  const q = $("#addQ").value.trim(), a = $("#addA").value.trim(); if (!q || !a) return;
  st.u.push({ id: "u" + Date.now().toString(36), s: arg, ti: +$("#addT").value, q, a }); save(); render(true); toast("Karte hinzugefügt");
});
window.addEventListener("hashchange", fromHash);

// ---------- Lernrunde ----------
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function sessionCards(mode, k, ti) {
  let A = all();
  if (k) A = A.filter(c => c.s === k);
  if (ti !== undefined) A = A.filter(c => c.ti === ti);
  const due = shuffle(A.filter(isDue)).slice(0, 100);
  const fresh = A.filter(isNew);
  if (mode === "mix") return due.concat(fresh.slice(0, Math.max(0, st.goal - doneToday() - due.length)));
  if (mode === "extra") return fresh.slice(0, 10);
  if (mode === "due") return due;
  if (mode === "new") return fresh.slice(0, 20);
  if (mode === "topic") return due.concat(fresh).slice(0, 25);
  if (mode === "marked") return shuffle(A.filter(c => st.flag[c.id]));
  return [];
}
let Q = [], qi = 0, flipped = false, hist = [], tally = [0, 0, 0];
const L = $("#learn");
function startSession(mode, title, k, ti) {
  Q = sessionCards(mode, k, ti); qi = 0; hist = []; tally = [0, 0, 0];
  if (!Q.length) { toast("Hier ist gerade nichts zu lernen"); return; }
  $("#lTitle").textContent = title;
  L.hidden = false; document.body.style.overflow = "hidden"; show();
}
function show() {
  $("#lProg").style.width = (Q.length ? qi / Q.length * 100 : 100) + "%";
  $("#lCount").textContent = qi < Q.length ? `${qi + 1} von ${Q.length}` : "";
  $("#lUndo").disabled = !hist.length;
  flipped = false;
  if (qi >= Q.length) {
    const sk = streak(); if (sk > (st.best || 0)) { st.best = sk; save(); }
    $("#lBody").innerHTML = `<div class="done"><div class="big num">${tally[0] + tally[1] + tally[2]}</div><div>Karten wiederholt</div>
      <p class="mut small num">${tally[2]} sicher · ${tally[1]} gewusst · ${tally[0]} nochmal</p>
      <p class="mut small">${sk ? `${sk} ${sk === 1 ? "Tag" : "Tage"} in Folge gelernt.` : ""} Heute: ${doneToday()} von ${st.goal}.</p></div>`;
    $("#lFoot").innerHTML = `<button class="btn pri" id="lDone">Fertig</button>`;
    return;
  }
  const c = Q[qi], tp = T[c.s][c.ti];
  $("#lBody").innerHTML = `<article class="card"><div class="ctop"><span class="tag" style="--c:${COL[c.s]}">${esc(subj(c.s).n)}${tp ? " · " + esc(tp.t.replace(/^IF \d+ · /, "")) : ""}</span>
    <button class="star" id="star" aria-pressed="${!!st.flag[c.id]}" aria-label="Karte markieren">${I.star}</button></div>
    <div class="q">${esc(c.q)}</div><div id="ans"></div></article>`;
  $("#lFoot").innerHTML = `<button class="btn pri" id="flip">Antwort zeigen</button>`;
  $("#lBody").scrollTop = 0;
}
function flip() {
  if (flipped || qi >= Q.length) return; flipped = true;
  const c = Q[qi], p = st.c[c.id] || { b: 0 };
  $("#ans").className = "a"; $("#ans").textContent = c.a;
  const lab = ["Nochmal", "Gewusst", "Sicher"];
  $("#lFoot").innerHTML = `<div class="rate">${[0, 1, 2].map(r => `<button class="r${r}" data-r="${r}">${lab[r]}<small>${r === 0 ? "in dieser Runde" : fmtIv(IV[nextBox(p.b, r)])}</small></button>`).join("")}</div>`;
}
function rate(r) {
  const c = Q[qi], prev = st.c[c.id] ? { ...st.c[c.id] } : null, nb = nextBox(prev && prev.b, r);
  st.c[c.id] = { b: nb, d: r === 0 ? today() : dnum(plus(IV[nb])), t: Date.now() };
  st.log[today()] = (st.log[today()] || 0) + 1;
  let ins = -1;
  if (r === 0) { ins = Math.min(Q.length, qi + 4); Q.splice(ins, 0, c); }
  hist.push({ id: c.id, prev, ins, qi, r }); tally[r]++;
  qi++; save(); show();
}
function undo() {
  const u = hist.pop(); if (!u) return;
  if (u.prev) st.c[u.id] = u.prev; else delete st.c[u.id];
  st.log[today()] = Math.max(0, (st.log[today()] || 1) - 1);
  if (u.ins >= 0) Q.splice(u.ins, 1);
  tally[u.r]--; qi = u.qi; save(); show(); flip();
}
function closeLearn() { L.hidden = true; document.body.style.overflow = ""; render(); }
L.addEventListener("click", e => {
  if (e.target.closest("#flip") || (e.target.closest(".card") && !e.target.closest("#star"))) { flip(); return; }
  const r = e.target.closest("[data-r]"); if (r) { rate(+r.dataset.r); return; }
  if (e.target.closest("#star")) { const c = Q[qi], b = $("#star"); st.flag[c.id] ? delete st.flag[c.id] : (st.flag[c.id] = 1); b.setAttribute("aria-pressed", !!st.flag[c.id]); save(); toast(st.flag[c.id] ? "Markiert" : "Markierung entfernt"); return; }
  if (e.target.closest("#lUndo")) { undo(); return; }
  if (e.target.closest("#lClose") || e.target.closest("#lDone")) closeLearn();
});
document.addEventListener("keydown", e => {
  if (L.hidden) return;
  if ((e.key === " " || e.key === "Enter") && !flipped && qi < Q.length) { e.preventDefault(); flip(); }
  else if (flipped && ["1", "2", "3"].includes(e.key)) rate(+e.key - 1);
  else if (e.key === "z" || e.key === "Backspace") undo();
  else if (e.key === "Escape") closeLearn();
});

// ---------- Backup ----------
function exportBackup() {
  const blob = new Blob([JSON.stringify(st)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "abi2027-backup-" + today() + ".json";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast("Backup gespeichert");
}
async function importBackup(inp) {
  const f = inp.files[0]; if (!f) return;
  try {
    const j = JSON.parse(await f.text()); if (!j || typeof j.c !== "object") throw 0;
    if (j.exam && !j.exams) { j.exams = { ek: j.exam, en: j.exam, bi: j.exam }; }
    st = merge(j, st); save(); render(); toast("Backup importiert");
  } catch (err) { toast("Datei ist kein gültiges Backup"); }
  inp.value = "";
}

// ---------- Start ----------
fromHash();
runTick();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
