/* ESPRIT — app de quiz personnelle. Interface et logique (fonctionne hors ligne). */
(function () {
  "use strict";

  // ---------- Constantes ----------
  const SECTIONS = {
    philo: { name: "Philosophie", desc: "Grands penseurs, notions clés, morale, liberté, vérité…", icon: "book" },
    eco: { name: "Économie", desc: "Marchés, monnaie, croissance, théories et grands économistes.", icon: "trend" },
    poli: { name: "Politique", desc: "Institutions, régimes, idées politiques et relations internationales.", icon: "gov" },
    culture: { name: "Culture générale", desc: "Histoire, sciences, géographie, arts et littérature.", icon: "globe" },
  };
  const LEVELS = [
    { n: 1, name: "Découverte", hint: "mots courants", min: 0 },
    { n: 2, name: "Débutant", hint: "notions de base", min: 300 },
    { n: 3, name: "Intermédiaire", hint: "auteurs, théories", min: 1000 },
    { n: 4, name: "Avancé", hint: "concepts fins", min: 2200 },
    { n: 5, name: "Expert", hint: "débats, nuances", min: 4000 },
  ];
  const DAILY_GOAL = 3;
  const QUIZ_LEN = 10;
  const SPEED_LEN = 10;
  const SPEED_TIME = 60;

  const ICONS = {
    brain: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M32 14C29 10 21 10 20 17C14 17 11 23 14 28C10 31 10 39 15 41C14 47 19 52 25 50C27 54 32 54 32 50Z"/><path d="M32 14C35 10 43 10 44 17C50 17 53 23 50 28C54 31 54 39 49 41C50 47 45 52 39 50C37 54 32 54 32 50"/><path d="M20 17C22 21 26 22 28 21M14 28C18 30 22 29 24 27M15 41C19 40 22 37 22 34M44 17C42 21 38 22 36 21M50 28C46 30 42 29 40 27M49 41C45 40 42 37 42 34"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2"/><path d="M8 7h6"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    gov: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V10M10 21V10M14 21V10M19 21V10"/><path d="M2 10l10-6 10 6"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 3"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.5 1 2.5h6c0-1 .4-1.9 1-2.5A6 6 0 0 0 12 3z"/></svg>',
    retry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8"/><path d="M18 2v4h-4M6 22v-4h4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  };
  const ic = (name, size = 20) => `<span style="display:inline-flex;width:${size}px;height:${size}px">${ICONS[name].replace("<svg ", `<svg width="${size}" height="${size}" `)}</span>`;

  // ---------- Utilitaires ----------
  const $app = document.getElementById("app");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return today(d); };
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  let toastTimer;
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
  }
  function safeGet(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }
  function safeSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* stockage plein ou indisponible */ } }

  // ---------- État (progression) ----------
  const DEFAULT_STATE = {
    started: false,
    points: 0,
    streak: { count: 0, last: null },
    daily: { day: null, done: 0 },
    answers: {},          // id -> { n: essais, ok: réussites, last: "ok"|"ko", t: horodatage }
    chess: {},            // id -> true si résolu
    words: {},            // id -> { ok, ko }
    sessions: 0,
    sync: { last: null, added: 0, version: null, newIds: [] },
    notif: { question: true, perDay: 2, reminder: true, reminderTime: "08:30", word: true, streak: true, quietStart: 22, quietEnd: 7 },
    asked: false,
  };
  let state = Object.assign({}, DEFAULT_STATE, safeGet("esprit_state", {}));
  state.notif = Object.assign({}, DEFAULT_STATE.notif, state.notif || {});
  state.sync = Object.assign({}, DEFAULT_STATE.sync, state.sync || {});
  const save = () => safeSet("esprit_state", state);

  const levelInfo = () => {
    let cur = LEVELS[0];
    for (const l of LEVELS) if (state.points >= l.min) cur = l;
    const next = LEVELS[cur.n] || null;
    return { cur, next, pct: next ? Math.min(100, Math.round(((state.points - cur.min) / (next.min - cur.min)) * 100)) : 100 };
  };
  const level = () => levelInfo().cur.n;

  function addPoints(p) {
    const before = level();
    state.points += p;
    if (level() > before) setTimeout(() => toast(`Niveau ${level()} débloqué : ${LEVELS[level() - 1].name} !`), 600);
  }
  function sessionDone() {
    const d = today();
    if (state.daily.day !== d) state.daily = { day: d, done: 0 };
    state.daily.done++;
    state.sessions++;
    save();
    pushNativeConfig();
  }
  function recordAnswer(id, ok) {
    const a = state.answers[id] || { n: 0, ok: 0 };
    a.n++; if (ok) a.ok++; a.last = ok ? "ok" : "ko"; a.t = Date.now();
    state.answers[id] = a;
  }
  const streakNow = () => (state.streak.last === today() || state.streak.last === yesterday() ? state.streak.count : 0);
  const dailyDone = () => (state.daily.day === today() ? state.daily.done : 0);

  // ---------- Banque de questions ----------
  let BANK = { version: null, questions: [], words: [], chess: [] };
  let QBY = {};
  function indexBank() {
    QBY = {};
    BANK.questions.forEach((q) => { QBY[q.id] = q; });
  }
  function mergeBank(base, extra) {
    if (!extra) return base;
    const out = { version: extra.version || base.version };
    for (const k of ["questions", "words", "chess"]) {
      const map = new Map();
      (base[k] || []).forEach((x) => map.set(x.id, x));
      (extra[k] || []).forEach((x) => map.set(x.id, x));
      out[k] = Array.from(map.values());
    }
    return out;
  }
  async function loadBank() {
    let base = { version: null, questions: [], words: [], chess: [] };
    if (window.ESPRIT_BANK) base = window.ESPRIT_BANK;
    else { try { const r = await fetch("data/bank.json"); base = await r.json(); } catch (e) { console.warn("bank", e); } }
    const remote = safeGet("esprit_bank_remote", null);
    BANK = mergeBank(base, remote);
    indexBank();
  }
  async function syncBank(manual) {
    const url = (window.ESPRIT_CONFIG || {}).DATA_URL;
    if (!url) { if (manual) toast("Mise à jour en ligne pas encore configurée"); return; }
    if (!navigator.onLine) { if (manual) toast("Pas de réseau : réessaie plus tard"); return; }
    try {
      const r = await fetch(url + (url.includes("?") ? "&" : "?") + "t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      const data = await r.json();
      const before = new Set(BANK.questions.map((q) => q.id).concat(BANK.words.map((w) => w.id), BANK.chess.map((c) => c.id)));
      safeSet("esprit_bank_remote", data);
      await loadBank();
      const fresh = BANK.questions.map((q) => q.id).concat(BANK.words.map((w) => w.id), BANK.chess.map((c) => c.id)).filter((id) => !before.has(id));
      state.sync = { last: Date.now(), added: fresh.length ? fresh.length : state.sync.added, version: BANK.version, newIds: fresh.length ? fresh : state.sync.newIds };
      save();
      if (fresh.length) toast(`${fresh.length} nouveaux contenus ajoutés`);
      else if (manual) toast("Tout est à jour");
      pushNativePool();
    } catch (e) {
      if (manual) toast("Mise à jour impossible pour le moment");
    }
  }

  // Sélection : jamais vues d'abord, puis ratées, puis les plus anciennes.
  function rankPool(pool) {
    const never = [], wrong = [], rest = [];
    shuffle(pool).forEach((q) => {
      const a = state.answers[q.id];
      if (!a) never.push(q); else if (a.last === "ko") wrong.push(q); else rest.push(q);
    });
    rest.sort((x, y) => state.answers[x.id].t - state.answers[y.id].t);
    return never.concat(wrong, rest);
  }
  function pickQuestions({ section = null, lvl = level(), n = QUIZ_LEN, ids = null }) {
    if (ids) return shuffle(ids.map((id) => QBY[id]).filter(Boolean)).slice(0, n);
    let picked = [];
    for (let l = lvl; l >= 1 && picked.length < n; l--) {
      const pool = BANK.questions.filter((q) => q.l === l && (!section || q.s === section));
      picked = picked.concat(rankPool(pool).slice(0, n - picked.length));
    }
    return shuffle(picked);
  }

  // ---------- Pont vers le code Android (notifications) ----------
  const Cap = window.Capacitor;
  const isNative = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  const Native = isNative && Cap.Plugins ? Cap.Plugins.Esprit : null;
  const LocalNotif = isNative && Cap.Plugins ? Cap.Plugins.LocalNotifications : null;

  async function ensurePermission() {
    if (!LocalNotif) return false;
    try {
      let p = await LocalNotif.checkPermissions();
      if (p.display !== "granted") p = await LocalNotif.requestPermissions();
      return p.display === "granted";
    } catch (e) { return false; }
  }
  function pushNativeConfig() {
    if (!Native) return;
    const n = state.notif;
    const [rh, rm] = n.reminderTime.split(":").map(Number);
    Native.configure({
      question: n.question, perDay: n.perDay, reminder: n.reminder, reminderHour: rh, reminderMinute: rm,
      word: n.word, streak: n.streak, quietStart: n.quietStart, quietEnd: n.quietEnd,
      lastPlayed: state.streak.last || "", streakCount: streakNow(),
    }).catch(() => {});
  }
  function pushNativePool() {
    if (!Native) return;
    const qs = pickQuestions({ n: 60 }).map((q) => {
      const opts = shuffle([q.a[0]].concat(shuffle(q.a.slice(1)).slice(0, 2)));
      return { id: q.id, q: q.q, o: opts, c: opts.indexOf(q.a[0]), e: (q.e || "").slice(0, 220), s: SECTIONS[q.s] ? SECTIONS[q.s].name : "", l: q.l };
    });
    const ws = shuffle(BANK.words.filter((w) => w.l <= level())).slice(0, 40).map((w) => ({ id: w.id, w: w.w, d: w.d }));
    Native.setPool({ questions: JSON.stringify(qs), words: JSON.stringify(ws) }).catch(() => {});
  }
  async function pullNativeResults() {
    if (!Native) return;
    try {
      const r = await Native.getResults();
      const list = JSON.parse(r.results || "[]");
      if (!list.length) return;
      let good = 0;
      list.forEach((x) => { recordAnswer(x.id, !!x.ok); if (x.ok) { good++; addPoints(10); } });
      if (state.streak.last !== today()) { state.streak.count = state.streak.last === yesterday() ? state.streak.count + 1 : 1; state.streak.last = today(); }
      save();
      toast(`${list.length} réponse(s) depuis les notifications · +${good * 10} pts`);
      pushNativePool(); pushNativeConfig();
    } catch (e) { /* rien */ }
  }

  // ---------- Navigation ----------
  let current = null;
  let cleanup = null;
  function go(name, params = {}, replace = false) {
    if (cleanup) { cleanup(); cleanup = null; }
    current = { name, params };
    try { history[replace ? "replaceState" : "pushState"]({ name, params }, ""); } catch (e) { /* ignore */ }
    draw();
  }
  window.addEventListener("popstate", (e) => {
    if (cleanup) { cleanup(); cleanup = null; }
    const st = e.state && e.state.name ? e.state : { name: "home", params: {} };
    if (["quiz", "speed", "chess", "reform"].includes(current && current.name) && st.name === current.name) return;
    current = { name: st.name === "splash" ? "home" : st.name, params: st.params || {} };
    draw();
  });
  function draw() {
    const fn = SCREENS[current.name] || SCREENS.home;
    $app.innerHTML = "";
    const el = document.createElement("div");
    el.className = "screen";
    $app.appendChild(el);
    fn(el, current.params);
    window.scrollTo(0, 0);
  }
  function bind(el, sel, fn) { el.querySelectorAll(sel).forEach((n) => n.addEventListener("click", (ev) => fn(n, ev))); }
  const backBtn = (label = "Retour", icon = "back") => `<button class="icon-btn" data-back aria-label="${label}">${ic(icon)}</button>`;
  function wireBack(el, target = "home") { bind(el, "[data-back]", () => go(target)); }

  function navBar(active) {
    const items = [["home", "Accueil"], ["progress", "Progrès"], ["review", "À revoir"], ["settings", "Réglages"]];
    return `<nav class="nav">${items.map(([k, l]) => `<button data-nav="${k}" class="${k === active ? "on" : ""}">${l}</button>`).join("")}</nav>`;
  }
  function wireNav(el) { bind(el, "[data-nav]", (n) => go(n.dataset.nav)); }

  // ---------- Écrans ----------
  const SCREENS = {};

  SCREENS.splash = (el) => {
    el.style.alignItems = "center";
    el.innerHTML = `
      <div class="grow col" style="align-items:center;justify-content:center;gap:24px">
        <div style="width:140px;height:140px;color:#fff">${ICONS.brain.replace("<svg ", '<svg width="140" height="140" ')}</div>
        <h1 style="font-size:40px;letter-spacing:.2em">ESPRIT</h1>
        <p class="muted">Muscle ton esprit, chaque jour.</p>
      </div>
      <button class="btn" data-start>Commencer</button>`;
    bind(el, "[data-start]", async () => {
      state.started = true; save();
      go("home", {}, true);
      if (!state.asked && isNative) { state.asked = true; save(); if (await ensurePermission()) { pushNativeConfig(); pushNativePool(); } }
    });
  };

  // ---------- Défi du jour ----------
  // Chaque jour : rappels (questions réussies il y a un moment), pièges (vrai ou faux sur des questions déjà vues),
  // surprises (nouvelles questions, parfois du niveau au-dessus) et questions ouvertes (explique avec tes mots).
  const DEFI_TYPES = {
    rappel: { label: "Rappel", hint: "Tu l'avais réussie : t'en souviens-tu encore ?" },
    piege: { label: "Piège · Vrai ou faux", hint: "Attention, la réponse proposée peut être fausse." },
    surprise: { label: "Surprise", hint: "Une question que tu n'as jamais vue." },
    bonus: { label: "Surprise · Niveau supérieur", hint: "Un avant-goût du niveau suivant." },
    ouverte: { label: "Question ouverte", hint: "Explique avec tes propres mots." },
  };
  function buildDefi() {
    const lv = level(), now = Date.now(), used = new Set();
    const take = (arr, n) => { const out = []; for (const q of arr) { if (out.length >= n) break; if (!used.has(q.id)) { used.add(q.id); out.push(q); } } return out; };
    const seen = BANK.questions.filter((q) => state.answers[q.id]);
    const rappelPool = seen.filter((q) => state.answers[q.id].last === "ok" && now - state.answers[q.id].t > 2 * 864e5)
      .sort((a, b) => state.answers[a.id].t - state.answers[b.id].t).slice(0, 15);
    const rappel = take(shuffle(rappelPool), 3);
    const wrong = shuffle(seen.filter((q) => state.answers[q.id].last === "ko"));
    const piegeSrc = wrong.concat(shuffle(seen), shuffle(BANK.questions.filter((q) => q.l <= lv)));
    const piege = take(piegeSrc, 2);
    const nextLv = BANK.questions.filter((q) => q.l === lv + 1 && !state.answers[q.id]);
    const bonus = take(shuffle(nextLv), 1);
    const fresh = BANK.questions.filter((q) => q.l <= lv && !state.answers[q.id]);
    const surprise = take(shuffle(fresh.filter((q) => q.l === lv)).concat(shuffle(fresh)), 2 + (3 - rappel.length) + (1 - bonus.length));
    const ouverte = rankWords(BANK.words.filter((w) => w.l <= lv)).slice(0, 2);
    const items = []
      .concat(rappel.map((q) => ({ t: "rappel", id: q.id })))
      .concat(piege.map((q) => { const truth = Math.random() < 0.5; return { t: "piege", id: q.id, truth, prop: truth ? q.a[0] : q.a[1 + Math.floor(Math.random() * 3)] }; }))
      .concat(surprise.map((q) => ({ t: "surprise", id: q.id })))
      .concat(bonus.map((q) => ({ t: "bonus", id: q.id })))
      .concat(ouverte.map((w) => ({ t: "ouverte", id: w.id })));
    const order = shuffle(items.filter((x) => x.t !== "ouverte"));
    // les questions ouvertes au milieu et à la fin
    const o = items.filter((x) => x.t === "ouverte");
    if (o[0]) order.splice(Math.min(4, order.length), 0, o[0]);
    if (o[1]) order.push(o[1]);
    return { day: today(), items: order, i: 0, res: [], done: false };
  }
  function currentDefi() {
    if (!state.defi || state.defi.day !== today()) { state.defi = buildDefi(); save(); }
    return state.defi;
  }
  function timeLeft() {
    const n = new Date(), m = new Date(n); m.setHours(24, 0, 0, 0);
    const mins = Math.max(0, Math.round((m - n) / 60000));
    return `${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, "0")}`;
  }
  function weekDots() {
    const days = new Set(state.defiDays || []);
    const out = [];
    for (let k = 6; k >= 0; k--) {
      const d = new Date(); d.setDate(d.getDate() - k);
      const key = today(d);
      const letter = ["D", "L", "M", "M", "J", "V", "S"][d.getDay()];
      const done = days.has(key), isToday = k === 0;
      out.push(`<span class="col" style="align-items:center;gap:4px"><span style="width:26px;height:26px;border-radius:99px;display:flex;align-items:center;justify-content:center;${done ? "background:#fff;color:#000" : isToday ? "border:1.5px dashed #fff" : "border:1px solid var(--line)"}">${done ? ic("check", 14) : ""}</span><span class="small ${isToday ? "" : "muted"}" style="font-size:11px">${letter}</span></span>`);
    }
    return `<div class="row between" aria-label="Défis des 7 derniers jours">${out.join("")}</div>`;
  }

  SCREENS.home = (el) => {
    const li = levelInfo();
    const defi = currentDefi();
    const n = defi.items.length, doneN = defi.i;
    const good = defi.res.filter((r) => r.ok).length;
    const newCount = state.sync.added && state.sync.last && Date.now() - state.sync.last < 7 * 864e5 ? state.sync.added : 0;
    const secStats = (s) => {
      const qs = BANK.questions.filter((q) => q.s === s);
      const ok = qs.filter((q) => state.answers[q.id] && state.answers[q.id].ok > 0).length;
      return { total: qs.length, pct: qs.length ? Math.round((ok / qs.length) * 100) : 0 };
    };
    const lost = !defi.done && state.streak.count > 0 && state.streak.last && state.streak.last !== today() && state.streak.last !== yesterday();
    const defiCard = defi.done
      ? `<div class="card white col" style="gap:12px">
          <div class="row between"><b style="font-size:17px">Défi du jour réussi</b>${ic("check", 22)}</div>
          <span class="small" style="color:#404040">Score : ${good}/${n} · Prochain défi dans ${timeLeft()}</span>
          ${weekDots().replace(/background:#fff;color:#000/g, "background:#000;color:#fff").replace(/border:1px solid var\(--line\)/g, "border:1px solid #BDBDBD").replace(/border:1.5px dashed #fff/g, "border:1.5px dashed #000").replace(/class="small muted"/g, 'class="small" style="color:#595959"')}
        </div>`
      : `<div class="card col" style="gap:12px;border:1px solid #fff">
          <div class="row between"><b style="font-size:17px">Défi du jour</b><span class="small muted">Il reste ${timeLeft()}</span></div>
          <span class="small soft" style="line-height:1.45">${n} questions : rappels, pièges, surprises et questions ouvertes.${streakNow() > 0 ? ` Ne casse pas ta série de ${streakNow()} jour${streakNow() > 1 ? "s" : ""} !` : ""}</span>
          ${doneN > 0 ? `<div class="bar"><i style="width:${(doneN / n) * 100}%"></i></div>` : ""}
          <button class="btn" data-defi>${doneN > 0 ? `Reprendre le défi (${doneN}/${n})` : "Relever le défi"}</button>
          ${weekDots()}
        </div>`;
    el.innerHTML = `
      <div class="row between">
        <div class="row"><span style="width:34px;height:34px;color:#fff">${ICONS.brain.replace("<svg ", '<svg width="34" height="34" ')}</span>
          <span class="display" style="font-size:20px;letter-spacing:.12em">ESPRIT</span></div>
        <span class="pill" aria-label="Série de ${streakNow()} jours">${ic("flame", 16)} ${streakNow()} j</span>
      </div>
      <div class="col">
        <h1 style="font-size:28px">Prêt à apprendre ?</h1>
        <button class="row small soft" data-go="progress" style="gap:8px"><span class="badge">Niv. ${li.cur.n}</span> ${li.cur.name}${newCount ? ` · ${newCount} nouveautés` : ""}</button>
      </div>
      ${lost ? `<p class="small soft">Tu as manqué un défi : ta série repart à zéro. Relève celui d'aujourd'hui !</p>` : ""}
      ${defiCard}
      <div class="grid3">
        <button class="tile center" data-go="speed">${ic("bolt", 24)}<b>Quiz Speed</b></button>
        <button class="tile center" data-go="reform">${ic("swap", 24)}<b>Reformuler</b></button>
        <button class="tile center" data-go="chess"><span style="font-family:Pieces;font-size:26px;line-height:24px" aria-hidden="true">♞</span><b>Échecs</b></button>
      </div>
      <h2 style="font-size:18px">Sections</h2>
      <div class="grid2">
        ${Object.entries(SECTIONS).map(([k, s]) => { const st = secStats(k); return `
          <button class="tile" data-section="${k}">${ic(s.icon, 22)}<b>${s.name}</b><span class="small muted">${st.total} questions · ${st.pct} %</span></button>`; }).join("")}
      </div>
      ${navBar("home")}`;
    bind(el, "[data-go]", (n2) => go(n2.dataset.go));
    bind(el, "[data-section]", (n2) => go("section", { s: n2.dataset.section }));
    bind(el, "[data-defi]", () => go("defi"));
    wireNav(el);
  };

  SCREENS.defi = (el) => {
    const defi = currentDefi();
    if (defi.done) return go("defiDone", {}, true);
    const it = defi.items[defi.i];
    if (!it) return finishDefi();
    const n = defi.items.length;
    const meta = DEFI_TYPES[it.t];
    const head = `
      <div class="row" style="gap:14px">${backBtn("Quitter le défi (ta progression est gardée)", "close")}
        <div class="bar grow"><i style="width:${(defi.i / n) * 100}%"></i></div><b class="small muted">${defi.i + 1}/${n}</b></div>
      <div class="col" style="gap:4px"><span class="label">${meta.label}</span><span class="small muted">${meta.hint}</span></div>`;
    const record = (ok, extra) => {
      defi.res.push(Object.assign({ t: it.t, id: it.id, ok }, extra || {}));
      if (ok) addPoints(it.t === "bonus" ? 20 : 10);
      save();
    };
    const next = () => { defi.i++; save(); if (defi.i >= n) finishDefi(); else go("defi", {}, true); };
    const nextBtn = `<button class="btn mt-auto" data-next hidden>${defi.i + 1 < n ? "Question suivante" : "Terminer le défi"}</button>`;

    if (it.t === "ouverte") {
      const w = BANK.words.find((x) => x.id === it.id);
      if (!w) { defi.i++; save(); return go("defi", {}, true); }
      el.innerHTML = `${head}
        <div class="card outline col"><span class="small muted">${esc(SECTIONS[w.s] ? SECTIONS[w.s].name : "")}</span><h1 style="font-size:30px">${esc(w.w)}</h1></div>
        <label class="col" style="font-size:14px;font-weight:600">Ta réponse<textarea rows="4" data-answer placeholder="Explique ce mot avec tes mots…"></textarea></label>
        <button class="btn" data-reveal>Voir la réponse</button>
        <div data-ref></div>`;
      bind(el, "[data-back]", () => go("home"));
      bind(el, "[data-reveal]", (b) => {
        b.hidden = true;
        el.querySelector("[data-ref]").innerHTML = `
          <div class="card col"><b style="font-size:14px">Réponse de référence</b><p class="soft" style="font-size:14px;line-height:1.5">${esc(w.d)}</p><p class="small muted">Synonyme : ${esc(w.syn)}</p></div>
          <div class="col" style="margin-top:14px"><span class="small muted">Compare : avais-tu l'idée ?</span>
          <div class="row"><button class="btn" data-self="1">${ic("check", 18)} J'avais juste</button><button class="btn line" data-self="0">${ic("retry", 18)} À revoir</button></div></div>`;
        bind(el, "[data-self]", (x) => {
          const ok = x.dataset.self === "1";
          const rec = state.words[w.id] || { ok: 0, ko: 0 }; ok ? rec.ok++ : rec.ko++; rec.t = Date.now(); state.words[w.id] = rec;
          record(ok, { q: w.w, a: w.d });
          next();
        });
      });
      return;
    }

    const q = QBY[it.id];
    if (!q) { defi.i++; save(); return go("defi", {}, true); }

    if (it.t === "piege") {
      el.innerHTML = `${head}
        <h1 style="font-size:22px;line-height:1.3">${esc(q.q)}</h1>
        <div class="card outline col" style="gap:6px"><span class="small muted">Réponse proposée</span><b style="font-size:18px;line-height:1.35">${esc(it.prop)}</b></div>
        <div class="row" style="gap:12px"><button class="option" style="justify-content:center;font-weight:600" data-tf="1">Vrai</button><button class="option" style="justify-content:center;font-weight:600" data-tf="0">Faux</button></div>
        <div data-fb></div>${nextBtn}`;
      bind(el, "[data-back]", () => go("home"));
      let answered = false;
      bind(el, "[data-tf]", (b) => {
        if (answered) return; answered = true;
        const said = b.dataset.tf === "1", ok = said === it.truth;
        el.querySelectorAll("[data-tf]").forEach((x) => { const v = x.dataset.tf === "1"; x.classList.add(v === it.truth ? "good" : x === b ? "bad" : "dim"); });
        recordAnswer(q.id, ok); record(ok, { q: q.q, a: q.a[0] });
        el.querySelector("[data-fb]").innerHTML = `<div class="card col"><b style="font-size:14px">${ok ? "Bien vu !" : "Piégé…"}</b><p class="soft" style="font-size:14px;line-height:1.5">La bonne réponse : ${esc(q.a[0])}.${q.e ? " " + esc(q.e) : ""}</p></div>`;
        const nb = el.querySelector("[data-next]"); nb.hidden = false;
        bind(el, "[data-next]", next);
      });
      return;
    }

    const opts = shuffle(q.a.map((txt, k) => ({ txt, ok: k === 0 })));
    el.innerHTML = `${head}
      <span class="tag" style="align-self:flex-start">${esc(SECTIONS[q.s] ? SECTIONS[q.s].name : "")} · Niv. ${q.l}</span>
      <h1 style="font-size:22px;line-height:1.3">${esc(q.q)}</h1>
      <div class="col" style="gap:12px">${opts.map((o, k) => `<button class="option" data-k="${k}"><span class="letter">${"ABCD"[k]}</span><span>${esc(o.txt)}</span></button>`).join("")}</div>
      <div data-fb></div>${nextBtn}`;
    bind(el, "[data-back]", () => go("home"));
    let answered = false;
    bind(el, ".option", (b) => {
      if (answered) return; answered = true;
      const k = +b.dataset.k, ok = opts[k].ok;
      el.querySelectorAll(".option").forEach((x, j) => {
        if (opts[j].ok) { x.classList.add("good"); x.insertAdjacentHTML("beforeend", `<span class="mark">${ic("check")}</span>`); }
        else if (j === k) { x.classList.add("bad"); x.insertAdjacentHTML("beforeend", `<span class="mark">${ic("cross")}</span>`); }
        else x.classList.add("dim");
      });
      recordAnswer(q.id, ok); record(ok, { q: q.q, a: q.a[0] });
      el.querySelector("[data-fb]").innerHTML = `<div class="card col"><b style="font-size:14px">${ok ? (it.t === "rappel" ? "Toujours en tête !" : "Bonne réponse !") : "Pas tout à fait…"}</b>${q.e ? `<p class="soft" style="font-size:14px;line-height:1.5">${esc(q.e)}</p>` : ""}</div>`;
      el.querySelector("[data-next]").hidden = false;
      bind(el, "[data-next]", next);
    });
  };

  function finishDefi() {
    const defi = currentDefi();
    if (!defi.done) {
      defi.done = true;
      const d = today();
      if (state.streak.last !== d) {
        state.streak.count = state.streak.last === yesterday() ? state.streak.count + 1 : 1;
        state.streak.last = d;
      }
      state.defiDays = (state.defiDays || []).filter((x) => x !== d).concat(d).slice(-60);
      addPoints(30);
      sessionDone();
    }
    go("defiDone", {}, true);
  }

  SCREENS.defiDone = (el) => {
    const defi = currentDefi();
    const n = defi.items.length, good = defi.res.filter((r) => r.ok).length;
    const pct = n ? Math.round((good / n) * 100) : 0;
    const misses = defi.res.filter((r) => !r.ok);
    el.innerHTML = `
      <div class="col center" style="align-items:center;gap:10px;margin-top:12px"><span class="label">Défi du jour</span><h1 style="font-size:30px">${pct >= 80 ? "Défi réussi haut la main !" : "Défi accompli !"}</h1></div>
      <div class="ring" style="align-self:center;width:170px;height:170px;background:conic-gradient(#fff 0 ${pct}%, var(--line) ${pct}% 100%)">
        <div style="width:138px;height:138px"><span class="display" style="font-size:42px">${good}/${n}</span><span class="small muted">bonnes réponses</span></div></div>
      <div class="grid3">
        <div class="card center col" style="padding:14px 8px;gap:4px"><b style="font-size:20px">${streakNow()} j</b><span class="small muted">série</span></div>
        <div class="card center col" style="padding:14px 8px;gap:4px"><b style="font-size:20px">+30</b><span class="small muted">bonus du jour</span></div>
        <div class="card center col" style="padding:14px 8px;gap:4px"><b style="font-size:20px">${timeLeft()}</b><span class="small muted">avant demain</span></div>
      </div>
      ${weekDots()}
      ${misses.length ? `<div class="col"><b style="font-size:15px">À revoir</b>${misses.map((x) => `<div class="card col" style="gap:3px;padding:12px 14px"><span style="font-size:14px">${esc(x.q || "")}</span><span class="small soft">Réponse : ${esc(x.a || "")}</span></div>`).join("")}</div>` : `<p class="soft center">Aucune erreur aujourd'hui. Bravo !</p>`}
      <div class="col mt-auto" style="gap:10px">
        <button class="btn" data-home>Retour à l'accueil</button>
        <button class="btn ghost" data-train>Continuer à m'entraîner</button>
      </div>`;
    bind(el, "[data-home]", () => go("home"));
    bind(el, "[data-train]", () => go("quiz", { title: "Entraînement libre", ids: pickQuestions({ n: QUIZ_LEN }).map((q) => q.id) }));
  };

  SCREENS.section = (el, { s }) => {
    const sec = SECTIONS[s];
    const cur = level();
    const items = LEVELS.map((l) => {
      const qs = BANK.questions.filter((q) => q.s === s && q.l === l.n);
      const ok = qs.filter((q) => state.answers[q.id] && state.answers[q.id].ok > 0).length;
      const locked = l.n > cur;
      const full = qs.length && ok === qs.length;
      return `<button class="list-item ${l.n === cur ? "current" : ""} ${locked ? "locked" : ""}" data-lvl="${l.n}" ${locked || !qs.length ? 'aria-disabled="true"' : ""}>
        <span class="circle ${l.n === cur ? "white" : ""}">${locked ? ic("lock", 16) : full ? ic("check", 18) : l.n === cur ? ic("play", 14) : `<b>${l.n}</b>`}</span>
        <span class="col grow" style="gap:3px"><b style="font-size:15px">Niveau ${l.n} · ${l.name}</b>
        <span class="small ${l.n === cur ? "soft" : "muted"}">${locked ? `Débloqué à ${l.min} pts` : `${ok} / ${qs.length} réussies`}</span></span></button>`;
    }).join("");
    const wrong = BANK.questions.filter((q) => q.s === s && state.answers[q.id] && state.answers[q.id].last === "ko");
    el.innerHTML = `
      ${backBtn()}
      <div class="col"><span class="label">Section</span><h1 style="font-size:32px">${sec.name}</h1><p class="muted" style="font-size:15px;line-height:1.45">${sec.desc}</p></div>
      <button class="btn" data-mix>Quiz rapide (10 questions)</button>
      <div class="col" style="gap:10px">${items}</div>
      ${wrong.length ? `<button class="btn line" data-wrong>Revoir mes ${wrong.length} erreur(s)</button>` : ""}`;
    wireBack(el);
    bind(el, "[data-mix]", () => go("quiz", { title: sec.name, ids: pickQuestions({ section: s }).map((q) => q.id), back: { name: "section", s } }));
    bind(el, "[data-lvl]", (n) => {
      const l = +n.dataset.lvl;
      if (l > cur) return toast(`Gagne ${LEVELS[l - 1].min - state.points} pts de plus pour débloquer ce niveau`);
      const ids = pickQuestions({ section: s, lvl: l }).filter((q) => q.l === l).map((q) => q.id);
      if (!ids.length) return toast("Pas encore de questions à ce niveau");
      go("quiz", { title: `${sec.name} · Niveau ${l}`, ids, back: { name: "section", s } });
    });
    bind(el, "[data-wrong]", () => go("quiz", { title: `${sec.name} · Erreurs`, ids: shuffle(wrong.map((q) => q.id)).slice(0, QUIZ_LEN), back: { name: "section", s } }));
  };

  SCREENS.quiz = (el, params) => {
    const qs = params.ids.map((id) => QBY[id]).filter(Boolean);
    if (!qs.length) { el.innerHTML = `${backBtn()}<p class="empty">Aucune question disponible.</p>`; wireBack(el); return; }
    let i = 0, score = 0, answered = false, wrongs = [], gained = 0;
    const t0 = Date.now();
    let timer = setInterval(() => { const t = el.querySelector("[data-time]"); if (t) t.textContent = fmtTime(Math.floor((Date.now() - t0) / 1000)); }, 1000);
    cleanup = () => clearInterval(timer);
    function show() {
      const q = qs[i];
      const opts = shuffle(q.a.map((txt, k) => ({ txt, ok: k === 0 })));
      answered = false;
      el.innerHTML = `
        <div class="row" style="gap:14px">${backBtn("Quitter le quiz", "close")}
          <div class="bar grow"><i style="width:${(i / qs.length) * 100}%"></i></div><b class="small muted">${i + 1}/${qs.length}</b></div>
        <div class="row between"><span class="tag">${esc(SECTIONS[q.s] ? SECTIONS[q.s].name : "")} · Niv. ${q.l}</span><span class="row small muted" style="gap:6px">${ic("clock", 16)}<span data-time>${fmtTime(Math.floor((Date.now() - t0) / 1000))}</span></span></div>
        <h1 style="font-size:23px;line-height:1.3">${esc(q.q)}</h1>
        <div class="col" style="gap:12px">${opts.map((o, k) => `<button class="option" data-k="${k}"><span class="letter">${"ABCD"[k]}</span><span>${esc(o.txt)}</span></button>`).join("")}</div>
        <div data-fb></div>
        <button class="btn mt-auto" data-next hidden>${i + 1 < qs.length ? "Question suivante" : "Voir mon résultat"}</button>`;
      bind(el, "[data-back]", () => go(params.back ? params.back.name : "home", params.back || {}));
      bind(el, ".option", (n) => {
        if (answered) return;
        answered = true;
        const k = +n.dataset.k, ok = opts[k].ok;
        el.querySelectorAll(".option").forEach((b, j) => {
          if (opts[j].ok) { b.classList.add("good"); b.insertAdjacentHTML("beforeend", `<span class="mark">${ic("check")}</span>`); }
          else if (j === k) { b.classList.add("bad"); b.insertAdjacentHTML("beforeend", `<span class="mark">${ic("cross")}</span>`); }
          else b.classList.add("dim");
        });
        recordAnswer(q.id, ok);
        if (ok) { score++; gained += 10; addPoints(10); } else wrongs.push(q);
        save();
        el.querySelector("[data-fb]").innerHTML = `<div class="card col"><b style="font-size:14px">${ok ? "Bonne réponse !" : "Pas tout à fait…"}</b>${q.e ? `<p class="soft small" style="line-height:1.5;font-size:14px">${esc(q.e)}</p>` : ""}</div>`;
        const nb = el.querySelector("[data-next]"); nb.hidden = false; nb.focus();
      });
      bind(el, "[data-next]", () => { i++; if (i < qs.length) show(); else finish(); });
    }
    function finish() {
      clearInterval(timer);
      sessionDone();
      go("results", { title: params.title, score, total: qs.length, gained, secs: Math.floor((Date.now() - t0) / 1000), wrongs: wrongs.map((q) => q.id), back: params.back, again: params.again }, true);
    }
    show();
  };

  SCREENS.results = (el, p) => {
    const pct = p.total ? Math.round((p.score / p.total) * 100) : 0;
    const wrongItems = (p.wrongs || []).map((id) => QBY[id]).filter(Boolean);
    const extra = p.extraList || [];
    el.innerHTML = `
      <div class="col center" style="align-items:center;gap:10px;margin-top:12px"><span class="label">${esc(p.title || "Quiz")}</span><h1 style="font-size:30px">${pct >= 80 ? "Excellent !" : pct >= 50 ? "Quiz terminé !" : "Continue, ça vient !"}</h1></div>
      <div class="ring" style="align-self:center;width:180px;height:180px;background:conic-gradient(#fff 0 ${pct}%, var(--line) ${pct}% 100%)">
        <div style="width:146px;height:146px"><span class="display" style="font-size:44px">${p.score}/${p.total}</span><span class="small muted">${esc(p.unit || "bonnes réponses")}</span></div></div>
      <div class="grid3">
        <div class="card center col" style="padding:14px 8px;gap:4px"><b style="font-size:20px">+${p.gained}</b><span class="small muted">points</span></div>
        <div class="card center col" style="padding:14px 8px;gap:4px"><b style="font-size:20px">${fmtTime(p.secs || 0)}</b><span class="small muted">durée</span></div>
        <div class="card center col" style="padding:14px 8px;gap:4px"><b style="font-size:20px">${streakNow()} j</b><span class="small muted">série</span></div>
      </div>
      ${wrongItems.length || extra.length ? `<div class="col"><b style="font-size:15px">À revoir</b>
        ${wrongItems.slice(0, 6).map((q) => `<div class="card row" style="align-items:flex-start;gap:12px;padding:12px 14px">${ic("cross", 18)}<div class="col" style="gap:3px"><span style="font-size:14px">${esc(q.q)}</span><span class="small soft">Réponse : ${esc(q.a[0])}</span></div></div>`).join("")}
        ${extra.slice(0, 6).map((x) => `<div class="card row" style="align-items:flex-start;gap:12px;padding:12px 14px">${ic("cross", 18)}<div class="col" style="gap:3px"><span style="font-size:14px">${esc(x.q)}</span><span class="small soft">${esc(x.a)}</span></div></div>`).join("")}
      </div>` : ""}
      <div class="col mt-auto" style="gap:10px">
        <button class="btn" data-again>${p.againLabel || "Continuer"}</button>
        <button class="btn ghost" data-home>Retour à l'accueil</button>
      </div>`;
    bind(el, "[data-home]", () => go("home"));
    bind(el, "[data-again]", () => {
      if (p.again) return go(p.again.name, p.again);
      if (p.back && p.back.name === "section") return go("section", p.back);
      go("quiz", { title: "Entraînement libre", ids: pickQuestions({ n: QUIZ_LEN }).map((q) => q.id) });
    });
  };

  // ----- Quiz Speed : trouver la bonne définition contre la montre -----
  SCREENS.speed = (el) => {
    const lv = level();
    let pool = BANK.words.filter((w) => w.l <= lv);
    const fresh = shuffle(pool.filter((w) => !state.words[w.id]));
    const seen = shuffle(pool.filter((w) => state.words[w.id]));
    const list = fresh.concat(seen).slice(0, SPEED_LEN);
    if (!list.length) { el.innerHTML = `${backBtn()}<p class="empty">Aucun mot disponible.</p>`; wireBack(el); return; }
    let i = 0, score = 0, combo = 1, pts = 0, left = SPEED_TIME, locked = false;
    const misses = [];
    const t0 = Date.now();
    const timer = setInterval(() => {
      left--;
      const t = el.querySelector("[data-left]"); if (t) t.textContent = left + "s";
      const r = el.querySelector("[data-ring]"); if (r) r.style.background = `conic-gradient(#fff 0 ${(left / SPEED_TIME) * 100}%, var(--line) 0 100%)`;
      if (left <= 0) end();
    }, 1000);
    cleanup = () => clearInterval(timer);
    function show() {
      const w = list[i];
      // Fausses réponses : de vraies définitions d'autres mots de longueur proche (impossible de deviner à la longueur)
      const near = BANK.words.filter((x) => x.id !== w.id && x.d !== w.d)
        .map((x) => ({ x, k: Math.abs(x.d.length - w.d.length) + (x.s === w.s ? 0 : 8) + Math.abs(x.l - w.l) * 10 + Math.random() * 6 }))
        .sort((a, b) => a.k - b.k).slice(0, 3).map((o) => o.x.d);
      const wrong = near.length === 3 ? near : shuffle(w.f).slice(0, 3);
      const opts = shuffle([{ txt: w.d, ok: true }].concat(wrong.map((t) => ({ txt: t, ok: false }))));
      locked = false;
      el.innerHTML = `
        <div class="row between">${backBtn("Quitter", "close")}<span class="row display" style="gap:6px;font-size:16px;letter-spacing:.1em">${ic("bolt", 18)} QUIZ SPEED</span><b class="small" style="width:44px;text-align:right">${i + 1}/${list.length}</b></div>
        <div class="card row" style="gap:16px">
          <div class="ring" data-ring style="width:64px;height:64px;background:conic-gradient(#fff 0 ${(left / SPEED_TIME) * 100}%, var(--line) 0 100%)"><div style="width:52px;height:52px;background:var(--card)"><b class="display" data-left style="font-size:18px">${left}s</b></div></div>
          <div class="col grow" style="gap:2px"><span class="small muted">Score</span><b class="display" style="font-size:24px">${pts} pts</b></div>
          <span class="badge" style="padding:6px 12px;border-radius:99px;font-size:14px">Combo ×${combo}</span>
        </div>
        <div class="col center" style="align-items:center;padding:6px 0"><span class="tag">${esc(SECTIONS[w.s] ? SECTIONS[w.s].name : "")} · Trouve la définition</span><h1 style="font-size:34px;margin-top:8px">${esc(w.w)}</h1></div>
        <div class="col" style="gap:10px">${opts.map((o, k) => `<button class="option" style="font-size:15px;min-height:52px" data-k="${k}"><span>${esc(o.txt)}</span></button>`).join("")}</div>
        <div class="dots mt-auto">${list.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("")}</div>`;
      bind(el, "[data-back]", () => go("home"));
      bind(el, ".option", (n) => {
        if (locked) return; locked = true;
        const k = +n.dataset.k, ok = opts[k].ok;
        el.querySelectorAll(".option").forEach((b, j) => { if (opts[j].ok) b.classList.add("good"); else if (j === k) b.classList.add("bad"); else b.classList.add("dim"); });
        const rec = state.words[w.id] || { ok: 0, ko: 0 }; ok ? rec.ok++ : rec.ko++; state.words[w.id] = rec;
        if (ok) { score++; const g = 10 * combo; pts += g; combo = Math.min(3, combo + 1); } else { combo = 1; misses.push({ q: w.w, a: w.d }); }
        setTimeout(() => { i++; if (i < list.length && left > 0) show(); else end(); }, ok ? 450 : 1100);
      });
    }
    let ended = false;
    function end() {
      if (ended) return; ended = true;
      clearInterval(timer);
      addPoints(pts); save(); sessionDone();
      go("results", { title: "Quiz Speed", score, total: list.length, gained: pts, secs: Math.floor((Date.now() - t0) / 1000), unit: "mots trouvés", extraList: misses, again: { name: "speed" }, againLabel: "Rejouer" }, true);
    }
    show();
  };

  // ----- Reformulation : définir / synonyme / reformuler, puis auto-évaluation -----
  SCREENS.reform = (el, params) => {
    const mode = params.mode || "reform";
    const MODES = { def: ["Définition", "Donne la définition"], syn: ["Synonyme", "Donne un synonyme ou un équivalent"], reform: ["Reformuler", "Explique avec tes mots"] };
    const lv = level();
    const pool = BANK.words.filter((w) => w.l <= lv && (mode !== "syn" || w.syn));
    const w = rankWords(pool)[0];
    if (!w) { el.innerHTML = `${backBtn()}<p class="empty">Aucun mot disponible.</p>`; wireBack(el); return; }
    const done = params.done || 0;
    el.innerHTML = `
      <div class="row">${backBtn()}<span class="display" style="font-size:18px">Reformuler</span><span class="grow"></span><span class="small muted">${done} fait${done > 1 ? "s" : ""}</span></div>
      <div class="seg" role="tablist">${Object.entries(MODES).map(([k, m]) => `<button role="tab" data-mode="${k}" class="${k === mode ? "on" : ""}" aria-selected="${k === mode}">${m[0]}</button>`).join("")}</div>
      <div class="card outline col"><span class="small muted">${esc(SECTIONS[w.s] ? SECTIONS[w.s].name : "")} · ${MODES[mode][1]}</span><h1 style="font-size:30px">${esc(w.w)}</h1></div>
      <label class="col" style="font-size:14px;font-weight:600">Ta réponse<textarea rows="4" data-answer placeholder="Écris ta réponse ici…"></textarea></label>
      <button class="btn" data-reveal>Voir la réponse</button>
      <div data-ref></div>`;
    wireBack(el);
    bind(el, "[data-mode]", (n) => go("reform", { mode: n.dataset.mode, done }, true));
    bind(el, "[data-reveal]", (n) => {
      n.hidden = true;
      const ref = mode === "syn" ? `${w.syn}` : w.d;
      el.querySelector("[data-ref]").innerHTML = `
        <div class="card col"><b style="font-size:14px">Réponse de référence</b><p class="soft" style="font-size:14px;line-height:1.5">${esc(ref)}</p>${mode === "syn" ? `<p class="small muted" style="line-height:1.5">Définition : ${esc(w.d)}</p>` : ""}</div>
        <div class="col" style="margin-top:14px"><span class="small muted">Compare : avais-tu l'idée ?</span>
        <div class="row"><button class="btn" data-self="1">${ic("check", 18)} J'avais juste</button><button class="btn line" data-self="0">${ic("retry", 18)} À revoir</button></div></div>`;
      bind(el, "[data-self]", (b) => {
        const ok = b.dataset.self === "1";
        const rec = state.words[w.id] || { ok: 0, ko: 0 }; ok ? rec.ok++ : rec.ko++; rec.t = Date.now(); state.words[w.id] = rec;
        if (ok) addPoints(10);
        const nd = done + 1;
        if (nd % 5 === 0) sessionDone(); else save();
        toast(ok ? "+10 pts" : "Ajouté à tes révisions");
        go("reform", { mode, done: nd }, true);
      });
    });
  };
  function rankWords(pool) {
    const never = [], ko = [], rest = [];
    shuffle(pool).forEach((w) => { const r = state.words[w.id]; if (!r) never.push(w); else if (r.ko > r.ok) ko.push(w); else rest.push(w); });
    return never.concat(ko, rest);
  }

  // ----- Échecs -----
  SCREENS.chess = (el, params) => {
    const type = params.type || 1;
    const all = BANK.chess.filter((c) => c.type === type).sort((a, b) => a.level - b.level);
    const solvedCount = all.filter((c) => state.chess[c.id]).length;
    const pz = params.id ? all.find((c) => c.id === params.id) : all.find((c) => !state.chess[c.id]) || shuffle(all)[0];
    if (!pz) { el.innerHTML = `${backBtn()}<p class="empty">Aucun problème disponible.</p>`; wireBack(el); return; }
    let board = ChessLite.parseFen(pz.fen);
    let step = 0;        // 0 = coup clé, 1 = coup final (mat en 2)
    let sel = null, last = [], hint = null, fails = 0, solved = false;
    function needed() { return step === 0 ? (pz.type === 1 ? pz.mates : pz.solution) : pz.mates; }
    function render(msg) {
      const sqs = ChessLite.squares().map((s) => {
        const p = board[s];
        const cls = ["sq", ChessLite.isLight(s) ? "l" : "d", sel === s ? "sel" : "", last.includes(s) ? "last" : "", hint === s ? "hint" : ""].join(" ");
        const coord = s[0] === "a" ? `<span class="coord">${s[1]}</span>` : s[1] === "1" ? `<span class="coord" style="left:auto;right:3px">${s[0]}</span>` : "";
        const piece = p ? `<span class="${p === p.toUpperCase() ? "w" : "b"}">${ChessLite.GLYPH[p.toLowerCase()]}</span>` : "";
        return `<button class="${cls}" data-sq="${s}" aria-label="${s}${p ? " " + p : ""}">${piece}${coord}</button>`;
      }).join("");
      el.innerHTML = `
        <div class="row between">${backBtn()}
          <div class="seg" style="width:200px"><button data-type="1" class="${type === 1 ? "on" : ""}">Mat en 1</button><button data-type="2" class="${type === 2 ? "on" : ""}">Mat en 2</button></div>
          <span class="small muted" style="width:44px;text-align:right">${solvedCount}/${all.length}</span></div>
        <div class="col" style="gap:4px"><h1 style="font-size:23px">Les Blancs jouent et matent</h1>
          <p class="small muted">${pz.type === 1 ? "Trouve le coup gagnant en un seul mouvement." : step === 0 ? "Mat en 2 coups : trouve le premier coup." : "Les Noirs ont répondu. À toi de mater !"} · Niv. ${pz.level}</p></div>
        <div class="board" role="grid" aria-label="Échiquier">${sqs}</div>
        <div class="row"><button class="btn ghost" data-hint>${ic("bulb", 18)} Indice</button><button class="btn ghost" data-reset>${ic("retry", 18)} Recommencer</button></div>
        <div data-msg>${msg || ""}</div>
        <button class="btn mt-auto" data-next>${solved ? "Problème suivant" : "Passer ce problème"}</button>`;
      wireBack(el);
      bind(el, "[data-type]", (n) => go("chess", { type: +n.dataset.type }, true));
      bind(el, "[data-sq]", (n) => tap(n.dataset.sq));
      bind(el, "[data-hint]", () => { if (solved) return; hint = needed()[0].slice(0, 2); render(fails >= 2 ? solutionMsg() : ""); });
      bind(el, "[data-reset]", () => go("chess", { type, id: pz.id }, true));
      bind(el, "[data-next]", () => go("chess", { type }, true));
    }
    function solutionMsg() { return `<div class="card small soft">Solution : ${needed().map((m) => ChessLite.moveToFrench(board, m)).join(" ou ")}</div>`; }
    function tap(s) {
      if (solved) return;
      const p = board[s];
      if (!sel) { if (p && p === p.toUpperCase()) { sel = s; render(); } return; }
      if (p && p === p.toUpperCase()) { sel = s === sel ? null : s; render(); return; }
      const mv = sel + s;
      sel = null;
      const match = needed().find((m) => m.slice(0, 4) === mv);
      if (!match) {
        if (!board[mv.slice(0, 2)]) return render();
        fails++;
        render(`<div class="card small">Ce n'est pas le bon coup. Réessaie !${fails >= 2 ? " (L'indice montre la pièce à jouer.)" : ""}</div>`);
        return;
      }
      const fr = ChessLite.moveToFrench(board, match);
      board = ChessLite.apply(board, match); last = [match.slice(0, 2), match.slice(2, 4)]; hint = null;
      if (pz.type === 2 && step === 0) {
        step = 1;
        render(`<div class="card small">Bien vu : ${esc(fr)} ! Les Noirs répondent…</div>`);
        setTimeout(() => {
          board = ChessLite.apply(board, pz.reply); last = [pz.reply.slice(0, 2), pz.reply.slice(2, 4)];
          render(`<div class="card small">Les Noirs ont joué. Trouve le mat !</div>`);
        }, 700);
        return;
      }
      solved = true;
      if (!state.chess[pz.id]) { state.chess[pz.id] = true; addPoints(pz.type === 1 ? 20 : 40); }
      save();
      sessionDoneOnce();
      render(`<div class="card white col" style="gap:4px"><b>Bravo ! ${esc(fr)}#</b><span class="small">Échec et mat. +${pz.type === 1 ? 20 : 40} pts</span></div>`);
    }
    let counted = false;
    function sessionDoneOnce() { if (!counted) { counted = true; if (Object.keys(state.chess).length % 3 === 0) sessionDone(); } }
    render();
  };

  // ----- Progression -----
  SCREENS.progress = (el) => {
    const li = levelInfo();
    const sec = Object.entries(SECTIONS).map(([k, s]) => {
      const ans = BANK.questions.filter((q) => q.s === k && state.answers[q.id]);
      const ok = ans.filter((q) => state.answers[q.id].last === "ok").length;
      return `<div class="row between small"><span>${s.name}</span><span class="muted">${ans.length ? Math.round((ok / ans.length) * 100) + " % de réussite" : "pas encore joué"}</span></div>`;
    }).join("");
    const sync = state.sync.last ? `Dernière mise à jour : ${new Date(state.sync.last).toLocaleDateString("fr-FR")}${state.sync.added ? ` · ${state.sync.added} ajouts` : ""}` : "Pas encore de mise à jour en ligne";
    el.innerHTML = `
      <div class="row">${backBtn()}<h1 style="font-size:22px">Ma progression</h1></div>
      <div class="card white col" style="gap:10px">
        <div class="row between" style="align-items:baseline"><span class="display" style="font-size:26px">Niveau ${li.cur.n}</span><b class="small">${li.cur.name}</b></div>
        <div class="bar"><i style="width:${li.pct}%"></i></div>
        <span class="small" style="color:#404040">${li.next ? `${state.points} / ${li.next.min} pts pour passer au niveau ${li.next.n}` : `${state.points} pts · niveau maximum atteint`}</span>
      </div>
      <div class="col"><span class="small muted">Les niveaux</span>
        ${LEVELS.map((l) => `<div class="list-item ${l.n === li.cur.n ? "current" : ""} ${l.n > li.cur.n ? "locked" : ""}" style="padding:10px 14px">
          ${l.n < li.cur.n ? ic("check", 18) : l.n === li.cur.n ? '<span style="width:18px;height:18px;border-radius:99px;background:#fff"></span>' : ic("lock", 18)}
          <b class="grow" style="font-size:15px">${l.n} · ${l.name}</b><span class="small muted">${l.hint}</span></div>`).join("")}
      </div>
      <div class="card col" style="gap:10px"><b style="font-size:15px">Par section</b>${sec}
        <div class="row between small"><span>Échecs</span><span class="muted">${Object.keys(state.chess).length} problèmes résolus</span></div>
        <div class="row between small"><span>Séances terminées</span><span class="muted">${state.sessions}</span></div></div>
      <button class="card row" data-sync style="gap:12px;text-align:left">${ic("sync", 22)}<span class="col grow" style="gap:3px"><b style="font-size:15px">Chercher de nouveaux quiz</b><span class="small muted">${sync}</span></span></button>
      <p class="small muted center">${BANK.questions.length} questions · ${BANK.words.length} mots · ${BANK.chess.length} problèmes d'échecs</p>
      ${navBar("progress")}`;
    wireBack(el); wireNav(el);
    bind(el, "[data-sync]", async () => { toast("Recherche…"); await syncBank(true); if (current.name === "progress") draw(); });
  };

  // ----- À revoir -----
  SCREENS.review = (el) => {
    const wrong = BANK.questions.filter((q) => state.answers[q.id] && state.answers[q.id].last === "ko").sort((a, b) => state.answers[b.id].t - state.answers[a.id].t);
    el.innerHTML = `
      <div class="row">${backBtn()}<h1 style="font-size:22px">À revoir</h1></div>
      ${wrong.length ? `<button class="btn" data-replay>Rejouer mes erreurs (${Math.min(wrong.length, QUIZ_LEN)})</button>
        <div class="col">${wrong.slice(0, 40).map((q) => `<div class="card col" style="gap:4px;padding:12px 14px"><span style="font-size:14px">${esc(q.q)}</span><span class="small soft">Réponse : ${esc(q.a[0])}</span></div>`).join("")}</div>`
        : `<p class="empty">Aucune erreur à revoir pour le moment. Bravo !</p>`}
      ${navBar("review")}`;
    wireBack(el); wireNav(el);
    bind(el, "[data-replay]", () => go("quiz", { title: "Mes erreurs", ids: wrong.slice(0, 30).map((q) => q.id).slice(0, QUIZ_LEN) }));
  };

  // ----- Réglages -----
  SCREENS.settings = (el) => {
    const n = state.notif;
    const hours = Array.from({ length: 24 }, (_, h) => h);
    const times = []; for (let h = 5; h <= 23; h++) for (const m of ["00", "30"]) times.push(`${String(h).padStart(2, "0")}:${m}`);
    el.innerHTML = `
      <div class="row">${backBtn()}<h1 style="font-size:22px">Réglages</h1></div>
      ${isNative ? `
      ${!isNative ? `<p class="small muted">Les notifications fonctionnent dans l'app installée sur ton téléphone.</p>` : ""}
      <div class="settings">
        <label><span class="col grow" style="gap:3px"><b style="font-size:15px">Questions éclair</b><span class="small muted">Réponds directement depuis la notification</span></span><input type="checkbox" class="switch" data-k="question" ${n.question ? "checked" : ""}></label>
        <div class="item"><span class="grow" style="font-size:15px">Nombre par jour</span><select data-k="perDay" aria-label="Nombre de questions par jour">${[1, 2, 3, 5, 8].map((v) => `<option ${v === n.perDay ? "selected" : ""}>${v}</option>`).join("")}</select></div>
        <label><span class="col grow" style="gap:3px"><b style="font-size:15px">Rappel du défi du jour</b><span class="small muted">Chaque jour à l'heure choisie</span></span><input type="checkbox" class="switch" data-k="reminder" ${n.reminder ? "checked" : ""}></label>
        <div class="item"><span class="grow" style="font-size:15px">Heure du rappel</span><select data-k="reminderTime" aria-label="Heure du rappel">${times.map((t) => `<option ${t === n.reminderTime ? "selected" : ""}>${t}</option>`).join("")}</select></div>
        <label><span class="col grow" style="gap:3px"><b style="font-size:15px">Mot du jour</b><span class="small muted">Découvre sa définition sans ouvrir l'app</span></span><input type="checkbox" class="switch" data-k="word" ${n.word ? "checked" : ""}></label>
        <label><span class="col grow" style="gap:3px"><b style="font-size:15px">Série en danger</b><span class="small muted">À 20:00 si tu n'as pas encore joué</span></span><input type="checkbox" class="switch" data-k="streak" ${n.streak ? "checked" : ""}></label>
      </div>
      <div class="settings">
        <div class="item"><span class="col grow" style="gap:3px"><b style="font-size:15px">Ne pas déranger</b><span class="small muted">Aucune notification pendant ces heures</span></span>
          <select data-k="quietStart" aria-label="Début">${hours.map((h) => `<option value="${h}" ${h === n.quietStart ? "selected" : ""}>${h}h</option>`).join("")}</select>
          <span class="muted">–</span>
          <select data-k="quietEnd" aria-label="Fin">${hours.map((h) => `<option value="${h}" ${h === n.quietEnd ? "selected" : ""}>${h}h</option>`).join("")}</select></div>
      </div>
      ${isNative ? `<button class="btn line" data-test>Envoyer une question test maintenant</button>` : ""}
      <p class="small muted" style="line-height:1.5">Les notifications sont créées par l'app sur ton téléphone : elles marchent sans Internet.</p>
` : `<p class="small muted" style="line-height:1.5">Ta progression est enregistrée sur ce téléphone. Reviens chaque jour pour le défi du jour !</p>`}
      <button class="btn line" data-reset style="margin-top:6px">Remettre ma progression à zéro</button>
      <p class="small muted center">ESPRIT ${esc((window.ESPRIT_CONFIG || {}).APP_VERSION || "")}</p>
      ${navBar("settings")}`;
    wireBack(el); wireNav(el);
    el.querySelectorAll("[data-k]").forEach((inp) => inp.addEventListener("change", async () => {
      const k = inp.dataset.k;
      let v = inp.type === "checkbox" ? inp.checked : inp.value;
      if (["perDay", "quietStart", "quietEnd"].includes(k)) v = +v;
      state.notif[k] = v; save();
      if (v === true && isNative) await ensurePermission();
      pushNativeConfig();
    }));
    bind(el, "[data-test]", async () => {
      if (!(await ensurePermission())) return toast("Autorise les notifications dans les réglages du téléphone");
      pushNativePool();
      setTimeout(() => Native.testQuestion().then(() => toast("Question envoyée : regarde tes notifications")).catch(() => toast("Échec de l'envoi")), 300);
    });
    bind(el, "[data-reset]", (b) => {
      if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Appuie encore pour tout effacer (définitif)"; return; }
      const keep = { notif: state.notif, started: true, asked: state.asked, sync: state.sync };
      state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), keep); save(); toast("Progression remise à zéro"); go("home");
    });
  };

  // ---------- Démarrage ----------
  async function start() {
    await loadBank();
    go(state.started ? "home" : "splash", {}, true);
    if (isNative) {
      if (state.asked) { pushNativeConfig(); pushNativePool(); }
      pullNativeResults();
      document.addEventListener("visibilitychange", () => { if (!document.hidden) { pullNativeResults(); syncBank(false); } });
    }
    syncBank(false);
    window.addEventListener("online", () => syncBank(false));
  }
  // Accès pour les tests
  window.__esprit = { go, get state() { return state; }, get bank() { return BANK; } };
  start();
})();
