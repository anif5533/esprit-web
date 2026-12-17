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
    enigme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7v.5M12 17h.01"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18.5h8"/></svg>',
    steps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 20h4v-4h4v-4h4V8h4V4"/></svg>',
    hash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/></svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="7" width="11" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5"/></svg>',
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
  let BANK = { version: null, questions: [], words: [], chess: [], facts: [], enigmes: [], jeux: [] };
  let QBY = {};
  function indexBank() {
    QBY = {};
    BANK.questions.forEach((q) => { QBY[q.id] = q; });
    (BANK.enigmes || []).forEach((e) => { QBY[e.id] = Object.assign({ s: "enigme", l: 1 }, e); });
  }
  function mergeBank(base, extra) {
    if (!extra) return base;
    const out = { version: extra.version || base.version };
    for (const k of ["questions", "words", "chess", "facts", "enigmes", "jeux"]) {
      const map = new Map();
      (base[k] || []).forEach((x) => map.set(x.id || x.n, x));
      (extra[k] || []).forEach((x) => map.set(x.id || x.n, x));
      out[k] = Array.from(map.values());
    }
    return out;
  }
  async function loadBank() {
    let base = { version: null, questions: [], words: [], chess: [], facts: [], enigmes: [], jeux: [] };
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
    if (["quiz", "speed", "chess", "reform", "mot", "anagramme", "calcul", "suites", "chiffres", "paires", "enigme"].includes(current && current.name) && st.name === current.name) return;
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
    const items = [["home", "Accueil"], ["fil", "Fil"], ["jeux", "Jeux"], ["progress", "Progrès"], ["settings", "Réglages"]];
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
      ? `<div class="card white col" style="gap:10px;padding:14px">
          <div class="row between"><b style="font-size:16px">Défi du jour réussi</b>${ic("check", 20)}</div>
          <span class="small" style="color:#404040">Score : ${good}/${n} · Prochain défi dans ${timeLeft()}</span>
          ${weekDots().replace(/background:#fff;color:#000/g, "background:#000;color:#fff").replace(/border:1px solid var\(--line\)/g, "border:1px solid #BDBDBD").replace(/border:1.5px dashed #fff/g, "border:1.5px dashed #000").replace(/class="small muted"/g, 'class="small" style="color:#595959"')}
        </div>`
      : `<div class="card col" style="gap:10px;padding:14px;border:1px solid #fff">
          <div class="row between"><b style="font-size:16px">Défi du jour</b><span class="small muted">Il reste ${timeLeft()}</span></div>
          <span class="small soft defi-desc" style="line-height:1.4">${n} questions : rappels, pièges, surprises, questions ouvertes.${streakNow() > 0 ? ` Garde ta série de ${streakNow()} j !` : ""}</span>
          ${doneN > 0 ? `<div class="bar"><i style="width:${(doneN / n) * 100}%"></i></div>` : ""}
          <button class="btn" style="min-height:46px" data-defi>${doneN > 0 ? `Reprendre le défi (${doneN}/${n})` : "Relever le défi"}</button>
          ${weekDots()}
        </div>`;
    const eg = G().enigme || {}, doneE = eg.day === today();
    el.classList.add("home");
    el.innerHTML = `
      <div class="row between">
        <div class="row" style="gap:8px"><span style="width:28px;height:28px;color:#fff">${ICONS.brain.replace("<svg ", '<svg width="28" height="28" ')}</span>
          <span class="display" style="font-size:18px;letter-spacing:.12em">ESPRIT</span></div>
        <div class="row" style="gap:8px"><button class="pill" data-go="progress" style="padding:5px 10px"><span class="badge" style="padding:1px 6px">Niv. ${li.cur.n}</span><span class="lvname">${li.cur.name}</span></button>
          <span class="pill" style="padding:5px 10px" aria-label="Série de ${streakNow()} jours">${ic("flame", 15)} ${streakNow()} j</span></div>
      </div>
      ${lost ? `<p class="small soft">Tu as manqué un défi : ta série repart à zéro.</p>` : newCount ? `<p class="small muted">${newCount} nouveautés ajoutées</p>` : ""}
      ${defiCard}
      <div class="fill">
      <button class="card row hrow" data-go="enigme">${ic("enigme", 24)}
        <span class="col grow" style="gap:2px"><b class="hb">Énigme du jour</b><span class="small muted">${doneE ? (eg.ok ? "Résolue · reviens demain" : "Faite · reviens demain") : "Une nouvelle énigme t'attend"}</span></span>${doneE ? ic("check", 18) : ic("chev", 16)}</button>
      <div class="grid3">
        <button class="tile center" data-go="fil">${ic("book", 28)}<b>Fil de savoir</b></button>
        <button class="tile center" data-go="enigmes">${ic("bulb", 28)}<b>Énigmes</b></button>
        <button class="tile center" data-go="jeux">${ic("grid", 28)}<b>Tous les jeux</b></button>
      </div>
      <div class="grid2">
        ${Object.entries(SECTIONS).map(([k, s]) => { const st = secStats(k); return `
          <button class="tile srow" data-section="${k}">${ic(s.icon, 24)}<span class="col" style="gap:1px;min-width:0"><b>${s.name}</b><span class="small muted">${st.pct} % réussi</span></span></button>`; }).join("")}
      </div>
      <button class="card row hrow" data-go="progress">${ic("clock", 24)}
        <span class="col grow" style="gap:2px"><b class="hb">Temps gagné sur le scroll</b><span class="small muted">${fmtDur(timeToday())} aujourd'hui · ${fmtDur(timeTotal())} au total</span></span>${ic("chev", 16)}</button>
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
          ${savoirHTML({ verdict: "Réponse de référence", e: `${w.d} (synonyme : ${w.syn})`, text: w.w + " " + w.d, s: w.s, wordId: w.id })}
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
        el.querySelector("[data-fb]").innerHTML = savoirHTML({ verdict: ok ? "Bien vu !" : "Piégé…", ok, e: `La bonne réponse : ${q.a[0]}.${q.e ? " " + q.e : ""}`, text: q.q + " " + q.a[0], s: q.s });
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
      el.querySelector("[data-fb]").innerHTML = savoirHTML({ verdict: ok ? (it.t === "rappel" ? "Toujours en tête !" : "Bonne réponse !") : `Réponse : ${q.a[0]}`, ok, e: q.e, text: q.q + " " + q.a[0], s: q.s });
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
        <div class="row between"><span class="tag">${q.s === "enigme" ? "Énigme" : esc(SECTIONS[q.s] ? SECTIONS[q.s].name : "")} · Niv. ${q.l}</span><span class="row small muted" style="gap:6px">${ic("clock", 16)}<span data-time>${fmtTime(Math.floor((Date.now() - t0) / 1000))}</span></span></div>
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
        el.querySelector("[data-fb]").innerHTML = savoirHTML({ verdict: ok ? "Bonne réponse !" : `Réponse : ${q.a[0]}`, ok, e: q.e, text: q.q + " " + q.a[0], s: q.s, fact: q.s !== "enigme" });
        const nb = el.querySelector("[data-next]"); nb.hidden = false; nb.focus();
      });
      bind(el, "[data-next]", () => { i++; if (i < qs.length) show(); else finish(); });
    }
    function finish() {
      clearInterval(timer);
      sessionDone();
      go("results", { title: params.title, score, total: qs.length, gained, secs: Math.floor((Date.now() - t0) / 1000), wrongs: wrongs.map((q) => q.id), back: params.back, again: params.again, againLabel: params.againLabel }, true);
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
        ${savoirHTML({ verdict: "Réponse de référence", e: mode === "syn" ? `${ref} — ${w.d}` : ref, text: w.w + " " + w.d, s: w.s, wordId: w.id })}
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
      ${badgesHTML()}
      <button class="card row" data-go="review" style="gap:12px;text-align:left">${ic("retry", 22)}<span class="col grow" style="gap:3px"><b style="font-size:15px">À revoir</b><span class="small muted">${BANK.questions.filter((q) => state.answers[q.id] && state.answers[q.id].last === "ko").length} question(s) ratée(s) à retravailler</span></span>${ic("chev", 18)}</button>
      <div class="card col" style="gap:10px"><b style="font-size:15px">Par section</b>${sec}
        <div class="row between small"><span>Fil de savoir</span><span class="muted">${state.filRead || 0} cartes lues</span></div>
        <div class="row between small"><span>Échecs</span><span class="muted">${Object.keys(state.chess).length} problèmes résolus</span></div>
        <div class="row between small"><span>Séances terminées</span><span class="muted">${state.sessions}</span></div></div>
      <button class="card row" data-sync style="gap:12px;text-align:left">${ic("sync", 22)}<span class="col grow" style="gap:3px"><b style="font-size:15px">Chercher de nouveaux quiz</b><span class="small muted">${sync}</span></span></button>
      <p class="small muted center">${BANK.questions.length} questions · ${BANK.words.length} mots · ${BANK.chess.length} problèmes d'échecs · ${(BANK.facts || []).length} « Le savais-tu ? » · ${(BANK.enigmes || []).length} énigmes</p>
      ${navBar("progress")}`;
    wireBack(el); wireNav(el);
    bind(el, "[data-go]", (n) => go(n.dataset.go));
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
      ${navBar("progress")}`;
    wireBack(el, "progress"); wireNav(el);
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
      <div data-confirm hidden class="card col" style="gap:12px;border:1px solid #fff">
        <b style="font-size:15px">Tout effacer ?</b>
        <p class="small soft" style="line-height:1.5">Tes points, ton niveau, ta série, tes réponses et tes records seront supprimés pour toujours. Pour confirmer, écris <b style="color:#fff">EFFACER</b> ci-dessous.</p>
        <input type="text" data-word autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="EFFACER" aria-label="Écris EFFACER pour confirmer">
        <div class="row"><button class="btn line" data-cancel>Annuler</button><button class="btn" data-wipe disabled>Effacer</button></div>
      </div>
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
    const conf = el.querySelector("[data-confirm]"), word = el.querySelector("[data-word]"), wipe = el.querySelector("[data-wipe]");
    bind(el, "[data-reset]", (b) => { b.hidden = true; conf.hidden = false; word.value = ""; wipe.disabled = true; word.focus(); });
    bind(el, "[data-cancel]", () => { conf.hidden = true; el.querySelector("[data-reset]").hidden = false; });
    word.addEventListener("input", () => { wipe.disabled = word.value.trim().toUpperCase() !== "EFFACER"; });
    bind(el, "[data-wipe]", () => {
      if (word.value.trim().toUpperCase() !== "EFFACER") return;
      const keep = { notif: state.notif, started: true, asked: state.asked, sync: state.sync, time: state.time };
      state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), keep); save(); toast("Progression remise à zéro"); go("home");
    });
  };

  // ================================================================
  // ---------- « À savoir » : ce qu'on apprend après chaque réponse ----------
  // ================================================================
  const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const tokens = (s) => norm(s).replace(/[^a-z0-9]+/g, " ").trim();
  // Un mot du lexique cité dans la question ou la réponse
  function relatedWord(text, excludeId) {
    const t = " " + tokens(text) + " ";
    let best = null, bestLen = 0;
    for (const w of BANK.words) {
      if (w.id === excludeId) continue;
      const k = tokens(w.w);
      if (k.length < 5) continue;
      if ((t.includes(" " + k + " ") || t.includes(" " + k + "s ")) && k.length > bestLen) { best = w; bestLen = k.length; }
    }
    return best;
  }
  // Un « Le savais-tu ? » : d'abord celui qui partage le plus de mots avec la question, sinon le moins récemment lu
  function pickFact(text, section) {
    const facts = BANK.facts || [];
    if (!facts.length) return null;
    const seen = state.factSeen || (state.factSeen = {});
    const words = new Set(tokens(text).split(" ").filter((x) => x.length >= 6));
    let best = null, bestScore = 0;
    if (words.size) {
      for (const f of facts) {
        if (seen[f.id] && Date.now() - seen[f.id] < 3 * 864e5) continue;
        let sc = 0;
        for (const x of tokens(f.t + " " + f.x).split(" ")) if (words.has(x)) sc++;
        if (sc > bestScore) { bestScore = sc; best = f; }
      }
    }
    if (!best) {
      const pool = facts.filter((f) => !section || f.s === section);
      const list = (pool.length ? pool : facts).slice().sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0) || Math.random() - 0.5);
      best = list[Math.floor(Math.random() * Math.min(8, list.length))];
    }
    if (best) seen[best.id] = Date.now();
    return best;
  }
  // Encadré qui se déplie après une réponse : explication + définition liée ou fait historique
  function savoirHTML({ verdict = "", ok = null, e = "", text = "", s = null, wordId = null, def = null, fact = true }) {
    const parts = [];
    if (e) parts.push(`<p class="sv-main">${esc(e)}</p>`);
    const w = def || relatedWord(text, wordId);
    if (w) parts.push(`<div class="sv-item"><span class="label">Le mot</span><p><b>${esc(w.w)}</b> : ${esc(w.d)}</p></div>`);
    else if (fact) { const f = pickFact(text + " " + e, s); if (f) parts.push(`<div class="sv-item"><span class="label">Le savais-tu ?</span><p><b>${esc(f.t)}.</b> ${esc(f.x)}</p></div>`); }
    return `<details class="savoir" open>
      <summary>${verdict ? `<b class="sv-verdict">${ok === true ? ic("check", 18) : ok === false ? ic("cross", 18) : ""}${esc(verdict)}</b>` : ""}<span class="sv-tag">À savoir ${ic("chev", 14)}</span></summary>
      <div class="sv-body">${parts.join("")}</div></details>`;
  }

  // ================================================================
  // ---------- Temps gagné sur le scroll ----------
  // ================================================================
  const BADGES = [
    { s: 15 * 60, name: "Premier quart d'heure" }, { s: 3600, name: "Une heure gagnée" }, { s: 3 * 3600, name: "Lecteur assidu" },
    { s: 10 * 3600, name: "Esprit affûté" }, { s: 24 * 3600, name: "Une journée entière" }, { s: 50 * 3600, name: "Marathonien" }, { s: 100 * 3600, name: "Centurion" },
  ];
  const fmtDur = (s) => { const m = Math.floor(s / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`; };
  function timeToday() { return ((state.time || {}).days || {})[today()] || 0; }
  function timeTotal() { return (state.time || {}).total || 0; }
  function startTimeTracking() {
    let n = 0;
    setInterval(() => {
      if (document.hidden || !current || current.name === "splash") return;
      const t = state.time || (state.time = { total: 0, days: {} });
      const before = t.total;
      t.total += 5; t.days[today()] = (t.days[today()] || 0) + 5;
      const keys = Object.keys(t.days); if (keys.length > 40) keys.sort().slice(0, keys.length - 40).forEach((k) => delete t.days[k]);
      const b = BADGES.find((x) => before < x.s && t.total >= x.s);
      if (b) { save(); toast(`Badge débloqué : ${b.name}`); }
      if (++n % 6 === 0) save();
    }, 5000);
    document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
  }
  function timeCard() {
    const tot = timeTotal(), d = timeToday();
    return `<button class="card row" data-go="progress" style="gap:14px;text-align:left">${ic("clock", 24)}
      <span class="col grow" style="gap:2px"><b style="font-size:15px">Temps gagné sur le scroll</b>
      <span class="small muted">Aujourd'hui ${fmtDur(d)} · au total ${fmtDur(tot)}</span></span>${ic("chev", 18)}</button>`;
  }
  function badgesHTML() {
    const tot = timeTotal();
    const next = BADGES.find((b) => tot < b.s);
    return `<div class="card col" style="gap:12px"><div class="row between"><b style="font-size:15px">Temps gagné sur le scroll</b><span class="display" style="font-size:18px">${fmtDur(tot)}</span></div>
      <span class="small muted" style="line-height:1.45">Chaque minute passée ici, c'est une minute de moins à scroller. Aujourd'hui : ${fmtDur(timeToday())}.${next ? ` Prochain badge à ${fmtDur(next.s)}.` : ""}</span>
      <div class="badges">${BADGES.map((b) => `<span class="bdg ${tot >= b.s ? "on" : ""}">${tot >= b.s ? ic("check", 14) : ic("lock", 14)}<span>${b.name}<br><i>${fmtDur(b.s)}</i></span></span>`).join("")}</div></div>`;
  }

  // ================================================================
  // ---------- Fil de savoir (à la place du scroll) ----------
  // ================================================================
  const FEED_PATTERN = ["fact", "quiz", "fact", "word", "fact", "quiz", "fact", "vf"];
  SCREENS.fil = (el) => {
    el.classList.add("fil");
    el.innerHTML = `<div class="feed" data-feed></div>${navBar("fil")}`;
    wireNav(el);
    const feed = el.querySelector("[data-feed]");
    let k = state.filPos || 0, count = 0;
    const usedQ = new Set(), usedF = new Set(), usedW = new Set();
    const secName = (s) => (SECTIONS[s] ? SECTIONS[s].name : "");
    function pickFeedFact() {
      const seen = state.factSeen || (state.factSeen = {});
      const pool = (BANK.facts || []).filter((f) => !usedF.has(f.id)).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
      const f = pool[Math.floor(Math.random() * Math.min(10, pool.length))];
      if (f) usedF.add(f.id);
      return f;
    }
    function make() {
      const type = FEED_PATTERN[k++ % FEED_PATTERN.length];
      const c = document.createElement("section");
      c.className = "fcard";
      if (type === "fact") {
        const f = pickFeedFact(); if (!f) return null;
        c.dataset.fact = f.id;
        c.innerHTML = `<span class="label">Le savais-tu ? · ${esc(secName(f.s))}</span><h2 class="ftitle">${esc(f.t)}</h2><p class="ftext">${esc(f.x)}</p>`;
      } else if (type === "word") {
        const w = rankWords(BANK.words.filter((x) => x.l <= level() && !usedW.has(x.id)))[0]; if (!w) return null;
        usedW.add(w.id);
        c.innerHTML = `<span class="label">Le mot · ${esc(secName(w.s))}</span><h2 class="ftitle" style="font-size:38px">${esc(w.w)}</h2>
          <p class="muted">Tu sais ce que ça veut dire ? Réfléchis, puis touche pour vérifier.</p>
          <button class="btn line" data-reveal>Voir la définition</button><div data-out></div>`;
        c.querySelector("[data-reveal]").addEventListener("click", (ev) => {
          ev.currentTarget.hidden = true;
          c.querySelector("[data-out]").innerHTML = `<div class="sv-body" style="padding:0"><p class="ftext">${esc(w.d)}</p><p class="small muted">Synonyme : ${esc(w.syn)}</p></div>`;
          const rec = state.words[w.id] || { ok: 0, ko: 0 }; rec.t = Date.now(); state.words[w.id] = rec; save();
        });
      } else {
        const q = pickQuestions({ n: 12 }).find((x) => !usedQ.has(x.id)); if (!q) return null;
        usedQ.add(q.id);
        if (type === "vf") {
          const truth = Math.random() < 0.5, prop = truth ? q.a[0] : q.a[1 + Math.floor(Math.random() * 3)];
          c.innerHTML = `<span class="label">Vrai ou faux · ${esc(secName(q.s))}</span><h2 class="fq">${esc(q.q)}</h2>
            <div class="card outline col" style="gap:4px"><span class="small muted">Réponse proposée</span><b style="font-size:17px;line-height:1.35">${esc(prop)}</b></div>
            <div class="row" style="gap:10px"><button class="option" style="justify-content:center;font-weight:600" data-tf="1">Vrai</button><button class="option" style="justify-content:center;font-weight:600" data-tf="0">Faux</button></div><div data-out></div>`;
          let done = false;
          c.querySelectorAll("[data-tf]").forEach((b) => b.addEventListener("click", () => {
            if (done) return; done = true;
            const ok = (b.dataset.tf === "1") === truth;
            c.querySelectorAll("[data-tf]").forEach((x) => x.classList.add((x.dataset.tf === "1") === truth ? "good" : x === b ? "bad" : "dim"));
            recordAnswer(q.id, ok); if (ok) addPoints(5); save();
            c.querySelector("[data-out]").innerHTML = savoirHTML({ verdict: ok ? "Bien vu ! +5" : `Non : ${q.a[0]}`, ok, e: q.e, text: q.q + " " + q.a[0], s: q.s, fact: false });
          }));
        } else {
          const opts = shuffle([{ t: q.a[0], ok: true }].concat(shuffle(q.a.slice(1)).slice(0, 2).map((t) => ({ t, ok: false }))));
          c.innerHTML = `<span class="label">Question · ${esc(secName(q.s))}</span><h2 class="fq">${esc(q.q)}</h2>
            <div class="col" style="gap:10px">${opts.map((o, j) => `<button class="option" data-k="${j}"><span>${esc(o.t)}</span></button>`).join("")}</div><div data-out></div>`;
          let done = false;
          c.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => {
            if (done) return; done = true;
            const ok = opts[+b.dataset.k].ok;
            c.querySelectorAll("[data-k]").forEach((x, j) => x.classList.add(opts[j].ok ? "good" : x === b ? "bad" : "dim"));
            recordAnswer(q.id, ok); if (ok) addPoints(5); save();
            c.querySelector("[data-out]").innerHTML = savoirHTML({ verdict: ok ? "Bonne réponse ! +5" : "Pas tout à fait…", ok, e: q.e, text: q.q + " " + q.a[0], s: q.s, fact: false });
          }));
        }
      }
      return c;
    }
    function more(n) { for (let j = 0; j < n; j++) { const c = make(); if (c) { feed.appendChild(c); count++; io.observe(c); } } }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting || en.target.dataset.read) return;
      en.target.dataset.read = "1";
      state.filRead = (state.filRead || 0) + 1;
      if (en.target.dataset.fact) (state.factSeen || (state.factSeen = {}))[en.target.dataset.fact] = Date.now();
      state.filPos = k;
      if (state.filRead % 10 === 0) save();
    }), { root: feed, threshold: 0.6 });
    more(8);
    if (feed.firstChild) feed.firstChild.insertAdjacentHTML("beforeend", `<span class="swipe-hint small muted">${ic("chev", 16)} Glisse vers le haut</span>`);
    feed.addEventListener("scroll", () => { if (feed.scrollTop + feed.clientHeight * 3 > feed.scrollHeight) more(6); }, { passive: true });
    cleanup = () => { io.disconnect(); save(); };
  };

  // ================================================================
  // ---------- Écran Jeux ----------
  // ================================================================
  const G = () => state.games || (state.games = {});
  const gs = (k) => G()[k] || (G()[k] = {});
  const ENIG_EPOCH = Date.UTC(2026, 0, 1);
  const enigmeOfDay = () => { const list = BANK.enigmes || []; if (!list.length) return null; const n = Math.floor((Date.parse(today() + "T00:00:00Z") - ENIG_EPOCH) / 864e5); return list[((n % list.length) + list.length) % list.length]; };
  const GAMES = [
    { k: "enigme", name: "Énigme du jour", desc: "Une énigme de logique chaque jour", icon: "enigme" },
    { k: "enigmes", name: "Énigmes par niveau", desc: "De la devinette au casse-tête d'expert", icon: "bulb" },
    { k: "mot", name: "Mot mystère", desc: "Trouve le mot en 6 essais", icon: "grid" },
    { k: "anagramme", name: "Anagrammes", desc: "Remets les lettres dans l'ordre", icon: "shuffle" },
    { k: "calcul", name: "Calcul express", desc: "Un maximum de calculs en 60 s", icon: "calc" },
    { k: "suites", name: "Suites logiques", desc: "Trouve le nombre qui suit", icon: "steps" },
    { k: "chiffres", name: "Suite de chiffres", desc: "Retiens une série de plus en plus longue", icon: "hash" },
    { k: "paires", name: "Paires cachées", desc: "Associe chaque mot à son synonyme", icon: "cards" },
    { k: "speed", name: "Quiz Speed", desc: "La bonne définition, contre la montre", icon: "bolt" },
    { k: "reform", name: "Reformuler", desc: "Explique un mot avec tes mots", icon: "swap" },
    { k: "chess", name: "Échecs", desc: "Mat en 1 et mat en 2", icon: null },
  ];
  function gameStat(k) {
    const g = G();
    if (k === "enigme") { const e = g.enigme || {}; return e.day === today() ? (e.ok ? "Résolue aujourd'hui" : "Faite aujourd'hui") : "Nouvelle énigme disponible"; }
    if (k === "enigmes") { const n = (BANK.enigmes || []).filter((e) => state.answers[e.id] && state.answers[e.id].ok > 0).length; return n ? `${n} / ${(BANK.enigmes || []).length} résolues` : ""; }
    if (k === "mot") return g.mot && g.mot.played ? `${g.mot.won || 0} trouvés sur ${g.mot.played}` : "";
    if (k === "anagramme") return g.anagramme && g.anagramme.found ? `${g.anagramme.found} mots trouvés` : "";
    if (k === "calcul") return g.calcul && g.calcul.best ? `Record : ${g.calcul.best}` : "";
    if (k === "suites") return g.suites && g.suites.best ? `Record : ${g.suites.best}/8` : "";
    if (k === "chiffres") return g.chiffres && g.chiffres.best ? `Record : ${g.chiffres.best} chiffres` : "";
    if (k === "paires") return g.paires && g.paires.best ? `Record : ${g.paires.best} coups` : "";
    if (k === "chess") return `${Object.keys(state.chess).length} résolus`;
    return "";
  }
  SCREENS.jeux = (el) => {
    el.innerHTML = `
      <div class="col" style="gap:4px"><h1 style="font-size:28px">Jeux</h1><p class="muted small">De quoi muscler ton cerveau, en quelques minutes.</p></div>
      <div class="col" style="gap:10px">${GAMES.map((g) => `<button class="list-item" data-game="${g.k}">
        <span class="circle">${g.icon ? ic(g.icon, 18) : '<span style="font-family:Pieces;font-size:20px" aria-hidden="true">♞</span>'}</span>
        <span class="col grow" style="gap:3px"><b style="font-size:15px">${g.name}</b><span class="small muted">${gameStat(g.k) || g.desc}</span></span>${ic("chev", 18)}</button>`).join("")}</div>
      ${navBar("jeux")}`;
    wireNav(el);
    bind(el, "[data-game]", (n) => go(n.dataset.game));
  };
  const gameHead = (title, right = "") => `<div class="row">${backBtn()}<span class="display" style="font-size:18px">${title}</span><span class="grow"></span>${right}</div>`;
  const wireGameBack = (el) => bind(el, "[data-back]", () => go("jeux"));

  // ----- Énigmes par niveau : la difficulté monte, chaque niveau se débloque en résolvant le précédent -----
  const ENIG_LEVELS = ["Devinettes", "Pièges et logique", "Casse-têtes", "Raisonnement", "Expert"];
  const ENIG_UNLOCK = 8, ENIG_LEN = 6;
  const enigSolved = (l) => (BANK.enigmes || []).filter((e) => e.l === l && state.answers[e.id] && state.answers[e.id].ok > 0).length;
  const enigOpen = (l) => l === 1 || enigSolved(l - 1) >= ENIG_UNLOCK;
  SCREENS.enigmes = (el) => {
    const items = [1, 2, 3, 4, 5].map((l) => {
      const all = (BANK.enigmes || []).filter((e) => e.l === l), ok = enigSolved(l), open = enigOpen(l);
      const curr = open && (l === 5 || !enigOpen(l + 1));
      return `<button class="list-item ${curr ? "current" : ""} ${open ? "" : "locked"}" data-l="${l}" ${open ? "" : 'aria-disabled="true"'}>
        <span class="circle ${curr ? "white" : ""}">${!open ? ic("lock", 16) : ok === all.length && all.length ? ic("check", 18) : `<b>${l}</b>`}</span>
        <span class="col grow" style="gap:3px"><b style="font-size:15px">Niveau ${l} · ${ENIG_LEVELS[l - 1]}</b>
        <span class="small ${curr ? "soft" : "muted"}">${open ? `${ok} / ${all.length} résolues` : `Résous ${ENIG_UNLOCK} énigmes du niveau ${l - 1} (${enigSolved(l - 1)}/${ENIG_UNLOCK})`}</span></span></button>`;
    }).join("");
    el.innerHTML = `${backBtn()}
      <div class="col"><span class="label">Section</span><h1 style="font-size:32px">Énigmes</h1><p class="muted" style="font-size:15px;line-height:1.45">Devinettes, pièges, logique, calcul, déduction… La difficulté monte à chaque niveau. Résous ${ENIG_UNLOCK} énigmes d'un niveau pour ouvrir le suivant.</p></div>
      <div class="col" style="gap:10px">${items}</div>`;
    wireBack(el);
    bind(el, "[data-l]", (n) => {
      const l = +n.dataset.l;
      if (!enigOpen(l)) return toast(`Résous encore ${ENIG_UNLOCK - enigSolved(l - 1)} énigme(s) du niveau ${l - 1}`);
      const ids = rankPool((BANK.enigmes || []).filter((e) => e.l === l)).slice(0, ENIG_LEN).map((e) => e.id);
      go("quiz", { title: `Énigmes · Niveau ${l}`, ids, back: { name: "enigmes" }, again: { name: "enigmes" }, againLabel: "Choisir un niveau" });
    });
  };

  // ----- Énigme du jour -----
  SCREENS.enigme = (el, params) => {
    const daily = enigmeOfDay();
    if (!daily) { el.innerHTML = `${gameHead("Énigme")}<p class="empty">Aucune énigme disponible.</p>`; wireGameBack(el); return; }
    const g = gs("enigme"); g.seen = g.seen || [];
    let e = daily, isDaily = true;
    if (params.extra) {
      const pool = BANK.enigmes.filter((x) => x.id !== daily.id && !g.seen.includes(x.id));
      e = shuffle(pool.length ? pool : BANK.enigmes.filter((x) => x.id !== daily.id))[0] || daily; isDaily = false;
    }
    const doneToday = isDaily && g.day === today();
    const opts = shuffle(e.a.map((t, j) => ({ t, ok: j === 0 })));
    el.innerHTML = `${gameHead(isDaily ? "Énigme du jour" : "Énigme bonus")}
      <div class="card outline col" style="gap:10px"><span class="label">${isDaily ? new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "Pour le plaisir"}</span>
        <h1 style="font-size:22px;line-height:1.35">${esc(e.q)}</h1></div>
      <p class="small muted">${isDaily ? (doneToday ? "Tu as déjà répondu aujourd'hui : rejoue pour le plaisir." : "Prends ton temps : relis bien l'énoncé, c'est souvent là que se cache le piège.") : "Énigme supplémentaire."}</p>
      <div class="col" style="gap:10px">${opts.map((o, j) => `<button class="option" data-k="${j}"><span class="letter">${"ABCD"[j]}</span><span>${esc(o.t)}</span></button>`).join("")}</div>
      <div data-fb></div>
      <div class="col mt-auto" style="gap:10px" data-after hidden><button class="btn" data-more>Encore une énigme</button><button class="btn ghost" data-jeux>Retour aux jeux</button></div>`;
    wireGameBack(el);
    let done = false;
    bind(el, ".option", (b) => {
      if (done) return; done = true;
      const ok = opts[+b.dataset.k].ok;
      el.querySelectorAll(".option").forEach((x, j) => x.classList.add(opts[j].ok ? "good" : x === b ? "bad" : "dim"));
      if (!g.seen.includes(e.id)) g.seen.push(e.id);
      if (isDaily && !doneToday) { g.day = today(); g.ok = ok; if (ok) { addPoints(20); g.won = (g.won || 0) + 1; } }
      else if (ok && !params.replay) addPoints(5);
      save();
      el.querySelector("[data-fb]").innerHTML = savoirHTML({ verdict: ok ? (isDaily && !doneToday ? "Bien joué ! +20" : "Bien joué !") : `La réponse : ${e.a[0]}`, ok, e: e.e, fact: false });
      el.querySelector("[data-after]").hidden = false;
    });
    bind(el, "[data-more]", () => go("enigme", { extra: Date.now() }, true));
    bind(el, "[data-jeux]", () => go("jeux"));
  };

  // ----- Dictionnaire pour valider les mots proposés -----
  let DICO = null, dicoLoading = null;
  function loadDico() {
    if (DICO || dicoLoading) return dicoLoading;
    dicoLoading = fetch("data/dico.json").then((r) => r.json()).then((d) => { DICO = {}; for (const k in d) DICO[k] = new Set(d[k].split(" ")); })
      .catch(() => { DICO = null; });
    return dicoLoading;
  }
  const inDico = (w) => !DICO || !DICO[w.length] || DICO[w.length].has(w);
  const jeuxDef = (j) => ({ w: j.w.charAt(0).toUpperCase() + j.w.slice(1), d: j.d });

  // Clavier AZERTY à l'écran
  function keyboardHTML(colors = {}) {
    const rows = ["AZERTYUIOP", "QSDFGHJKLM", "<WXCVBN>"];
    return `<div class="kb">${rows.map((r) => `<div class="kb-row">${r.split("").map((ch) => {
      if (ch === "<") return `<button class="key wide" data-key="back" aria-label="Effacer">${ic("back", 18)}</button>`;
      if (ch === ">") return `<button class="key wide" data-key="enter">OK</button>`;
      return `<button class="key ${colors[ch] || ""}" data-key="${ch}">${ch}</button>`;
    }).join("")}</div>`).join("")}</div>`;
  }

  // ----- Mot mystère (façon Motus : la première lettre est donnée) -----
  SCREENS.mot = (el) => {
    loadDico();
    const g = gs("mot"); g.ids = g.ids || [];
    const pool = (BANK.jeux || []).filter((j) => j.n.length === 5 || j.n.length === 6);
    if (!pool.length) { el.innerHTML = `${gameHead("Mot mystère")}<p class="empty">Aucun mot disponible.</p>`; wireGameBack(el); return; }
    const fresh = pool.filter((j) => !g.ids.includes(j.n));
    const target = shuffle(fresh.length ? fresh : pool)[0];
    const W = target.n.toUpperCase(), L = W.length, TRIES = 6;
    const rows = []; let cur = W[0], over = false;
    const keyCol = {};
    function evaluate(guess) {
      const res = Array(L).fill("no"), left = {};
      for (let j = 0; j < L; j++) { if (guess[j] === W[j]) res[j] = "ok"; else left[W[j]] = (left[W[j]] || 0) + 1; }
      for (let j = 0; j < L; j++) if (res[j] !== "ok" && left[guess[j]]) { res[j] = "mid"; left[guess[j]]--; }
      return res;
    }
    const rank = { no: 1, mid: 2, ok: 3 };
    function render(msg = "") {
      let grid = "";
      for (let r = 0; r < TRIES; r++) {
        let cells = "";
        for (let j = 0; j < L; j++) {
          if (r < rows.length) cells += `<span class="t ${rows[r].res[j]}">${rows[r].g[j]}</span>`;
          else if (r === rows.length && !over) cells += `<span class="t cur ${j === cur.length ? "caret" : ""}">${cur[j] || (j === 0 ? W[0] : "")}</span>`;
          else cells += `<span class="t"></span>`;
        }
        grid += `<div class="trow" style="grid-template-columns:repeat(${L},1fr)">${cells}</div>`;
      }
      el.innerHTML = `${gameHead("Mot mystère", `<span class="small muted">${L} lettres</span>`)}
        <p class="small muted" style="line-height:1.45">Le mot commence par <b style="color:#fff">${W[0]}</b>. Blanc : bonne place · gris : lettre mal placée · noir : absente.</p>
        <div class="tgrid" data-grid>${grid}</div>
        <div data-msg>${msg}</div>
        ${over ? "" : keyboardHTML(keyCol)}`;
      wireGameBack(el);
      bind(el, "[data-key]", (b) => press(b.dataset.key));
      bind(el, "[data-again]", () => go("mot", {}, true));
      bind(el, "[data-jeux]", () => go("jeux"));
    }
    async function press(key) {
      if (over) return;
      if (key === "back") { if (cur.length > 1) cur = cur.slice(0, -1); return render(); }
      if (key === "enter") {
        if (cur.length < L) return toast(`Il faut ${L} lettres`);
        await loadDico();
        const low = cur.toLowerCase();
        if (low !== target.n && !inDico(low)) { toast("Ce mot n'est pas dans le dictionnaire"); const g2 = el.querySelector("[data-grid]"); g2.classList.add("shake"); setTimeout(() => g2.classList.remove("shake"), 400); return; }
        const res = evaluate(cur);
        rows.push({ g: cur, res });
        cur.split("").forEach((ch, j) => { if (!keyCol[ch] || rank[res[j]] > rank[keyCol[ch]]) keyCol[ch] = res[j]; });
        const won = cur === W;
        if (won || rows.length >= TRIES) return end(won);
        cur = W[0];
        return render();
      }
      if (cur.length < L) { cur += key; render(); }
    }
    function end(won) {
      over = true;
      g.played = (g.played || 0) + 1; if (won) g.won = (g.won || 0) + 1;
      g.ids.push(target.n); if (g.ids.length > 400) g.ids.shift();
      const pts = won ? 10 + 10 * (TRIES - rows.length + 1) : 0;
      if (pts) addPoints(pts);
      save();
      render(`${savoirHTML({ verdict: won ? `Trouvé en ${rows.length} essai${rows.length > 1 ? "s" : ""} ! +${pts}` : `Le mot était : ${target.w.toUpperCase()}`, ok: won, def: jeuxDef(target) })}
        <div class="col" style="gap:10px;margin-top:14px"><button class="btn" data-again>Nouveau mot</button><button class="btn ghost" data-jeux>Retour aux jeux</button></div>`);
    }
    render();
  };

  // ----- Anagrammes -----
  SCREENS.anagramme = (el, params) => {
    loadDico();
    const g = gs("anagramme"); g.ids = g.ids || [];
    const lv = level();
    const [mn, mx] = lv <= 2 ? [5, 6] : lv === 3 ? [6, 7] : [7, 9];
    let pool = (BANK.jeux || []).filter((j) => j.n.length >= mn && j.n.length <= mx);
    if (pool.length < 5) pool = (BANK.jeux || []).filter((j) => j.n.length >= 5);
    const fresh = shuffle(pool.filter((j) => !g.ids.includes(j.n)));
    const list = fresh.concat(shuffle(pool.filter((j) => g.ids.includes(j.n)))).slice(0, 5);
    if (!list.length) { el.innerHTML = `${gameHead("Anagrammes")}<p class="empty">Aucun mot disponible.</p>`; wireGameBack(el); return; }
    let i = 0, score = 0, pts = 0; const misses = []; const t0 = Date.now();
    let letters, slots, hints, solved;
    function setup() {
      const W = list[i].n.toUpperCase();
      let sc; do { sc = shuffle(W.split("")); } while (sc.join("") === W && new Set(W).size > 1);
      letters = sc.map((ch, j) => ({ ch, j, used: false }));
      slots = []; hints = 0; solved = false;
      render();
    }
    function render(msg = "") {
      const w = list[i], W = w.n.toUpperCase();
      el.innerHTML = `${gameHead("Anagrammes", `<b class="small muted">${i + 1}/${list.length}</b>`)}
        <div class="bar"><i style="width:${(i / list.length) * 100}%"></i></div>
        <p class="small muted">Remets les ${W.length} lettres dans l'ordre pour former un mot.</p>
        <div class="slots" style="grid-template-columns:repeat(${W.length},1fr)">${W.split("").map((_, j) => { const s = slots[j]; return `<button class="t ${s ? (s.hint ? "ok" : "cur") : ""}" data-slot="${j}">${s ? s.ch : ""}</button>`; }).join("")}</div>
        <div class="tiles">${letters.map((l, j) => `<button class="tile-l ${l.used ? "used" : ""}" data-l="${j}" ${l.used ? "disabled" : ""}>${l.ch}</button>`).join("")}</div>
        <div data-msg>${msg}</div>
        ${solved ? `<button class="btn mt-auto" data-next>${i + 1 < list.length ? "Mot suivant" : "Voir mon résultat"}</button>`
          : `<div class="row mt-auto"><button class="btn ghost" data-hint>${ic("bulb", 18)} Indice</button><button class="btn ghost" data-skip>Passer</button></div>`}`;
      wireGameBack(el);
      bind(el, "[data-l]", (b) => { if (solved) return; const l = letters[+b.dataset.l]; const j = slots.findIndex((s, x) => !s && x < W.length); const pos = j === -1 ? slots.length : j; if (pos >= W.length) return; slots[pos] = { ch: l.ch, from: +b.dataset.l }; l.used = true; if (slots.filter(Boolean).length === W.length) check(); else render(); });
      bind(el, "[data-slot]", (b) => { if (solved) return; const s = slots[+b.dataset.slot]; if (!s || s.hint) return; letters[s.from].used = false; slots[+b.dataset.slot] = null; render(); });
      bind(el, "[data-hint]", () => hint());
      bind(el, "[data-skip]", () => { misses.push({ q: w.w, a: w.d }); reveal(false); });
      bind(el, "[data-next]", () => { i++; if (i < list.length) setup(); else finish(); });
    }
    function hint() {
      const W = list[i].n.toUpperCase();
      letters.forEach((l) => { l.used = false; }); const keep = [];
      for (let j = 0; j < W.length; j++) if (slots[j] && slots[j].hint) keep.push(j);
      const n = Math.min(W.length - 1, keep.length + 1);
      slots = [];
      for (let j = 0; j < n; j++) { const li = letters.findIndex((l) => !l.used && l.ch === W[j]); letters[li].used = true; slots[j] = { ch: W[j], from: li, hint: true }; }
      hints++;
      render(`<p class="small muted">Indice : ${n === 1 ? "la première lettre est placée" : `les ${n} premières lettres sont placées`}.</p>`);
    }
    function check() {
      const w = list[i], guess = slots.map((s) => s.ch).join("").toLowerCase();
      if (guess === w.n) return reveal(true);
      if ((guess.length === 5 || guess.length === 6) && DICO && inDico(guess)) return reveal(true, guess);
      render(`<p class="small center">Ce n'est pas ça. Touche une lettre placée pour la retirer.</p>`);
      const s = el.querySelector(".slots"); s.classList.add("shake");
    }
    function reveal(ok, alt) {
      const w = list[i];
      solved = true;
      if (!g.ids.includes(w.n)) g.ids.push(w.n); if (g.ids.length > 300) g.ids.shift();
      if (ok) { score++; const p = Math.max(5, 15 - hints * 5); pts += p; addPoints(p); g.found = (g.found || 0) + 1; }
      save();
      slots = w.n.toUpperCase().split("").map((ch) => ({ ch, hint: true }));
      letters.forEach((l) => { l.used = true; });
      render(savoirHTML({ verdict: ok ? (alt ? `Bien trouvé ! Le mot attendu : ${w.w}` : `Bravo : ${w.w} !`) : `C'était : ${w.w}`, ok, def: jeuxDef(w) }));
    }
    function finish() {
      sessionDone();
      go("results", { title: "Anagrammes", score, total: list.length, gained: pts, secs: Math.floor((Date.now() - t0) / 1000), unit: "mots trouvés", extraList: misses, again: { name: "anagramme" }, againLabel: "Rejouer" }, true);
    }
    setup();
  };

  // Pavé numérique
  const padHTML = (okLabel = "OK") => `<div class="pad">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "back", "0", "ok"].map((k) => `<button class="key ${k === "ok" ? "white" : ""}" data-pad="${k}" ${k === "back" ? 'aria-label="Effacer"' : ""}>${k === "back" ? ic("back", 20) : k === "ok" ? okLabel : k}</button>`).join("")}</div>`;

  // ----- Calcul express -----
  const CALC_TIPS = [
    "Pour multiplier par 5, multiplie par 10 puis divise par 2 : 48 × 5 = 480 ÷ 2 = 240.",
    "Pour multiplier par 9, multiplie par 10 et retire le nombre : 7 × 9 = 70 − 7 = 63.",
    "Pour multiplier par 11 un nombre à deux chiffres, écarte-les et mets leur somme au milieu : 34 × 11 = 3(3+4)4 = 374.",
    "Pour ajouter 98, ajoute 100 puis retire 2. C'est la technique du « nombre rond ».",
    "Le carré d'un nombre qui finit par 5 : 35² → 3 × 4 = 12, puis on colle 25 : 1 225.",
    "Pour calculer 25 % d'un nombre, divise-le par 4. Pour 10 %, déplace la virgule d'un rang vers la gauche.",
    "Pour soustraire, compte à partir du plus petit : 1 000 − 647, c'est 3 + 50 + 300 = 353.",
    "Pour multiplier par 4, double deux fois : 23 × 4 → 46 → 92.",
  ];
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function makeCalc(lv) {
    const kinds = lv <= 1 ? ["+", "-"] : lv === 2 ? ["+", "-", "×"] : lv === 3 ? ["+", "-", "×", "÷"] : ["+", "-", "×", "÷", "%"];
    const k = kinds[ri(0, kinds.length - 1)];
    const big = [0, 20, 60, 120, 500, 999][lv];
    if (k === "+") { const a = ri(2, big), b = ri(2, big); return { q: `${a} + ${b}`, a: a + b }; }
    if (k === "-") { const a = ri(5, big), b = ri(1, a); return { q: `${a} − ${b}`, a: a - b }; }
    if (k === "×") { const a = ri(2, lv >= 4 ? 25 : 10), b = ri(2, lv >= 5 ? 19 : 10); return { q: `${a} × ${b}`, a: a * b }; }
    if (k === "÷") { const b = ri(2, 10), r = ri(2, lv >= 4 ? 15 : 10); return { q: `${b * r} ÷ ${b}`, a: r }; }
    const p = [10, 20, 25, 50][ri(0, 3)], base = p === 25 ? ri(1, 40) * 4 : ri(2, 60) * 10; return { q: `${p} % de ${base}`, a: (base * p) / 100 };
  }
  SCREENS.calcul = (el) => {
    const g = gs("calcul"), lv = level(), TIME = 60;
    let left = TIME, score = 0, wrong = 0, input = "", pb = makeCalc(lv), started = false, ended = false;
    const misses = [];
    function render(flash = "") {
      el.innerHTML = `${gameHead("Calcul express", `<b class="display" data-left style="font-size:18px">${left}s</b>`)}
        <div class="bar"><i data-tbar style="width:${(left / TIME) * 100}%"></i></div>
        <div class="row between small muted"><span>Bonnes réponses : <b style="color:#fff">${score}</b></span><span>${g.best ? `Record : ${g.best}` : "Pas encore de record"}</span></div>
        <div class="calc-q ${flash}"><span class="display">${pb.q} =</span><span class="calc-in display">${input || "?"}</span></div>
        <p class="small muted center">${started ? "La réponse est validée dès qu'elle est juste. « OK » pour passer." : "Le chrono démarre à ta première touche."}</p>
        ${padHTML("Passer")}`;
      wireGameBack(el);
      bind(el, "[data-pad]", (b) => key(b.dataset.pad));
    }
    let timer = null;
    function key(k) {
      if (ended) return;
      if (!started) { started = true; timer = setInterval(tick, 1000); }
      if (k === "back") { input = input.slice(0, -1); return render(); }
      if (k === "ok") { wrong++; misses.push({ q: `${pb.q} = ?`, a: `Réponse : ${pb.a}` }); pb = makeCalc(lv); input = ""; return render("no"); }
      if (input.length >= 6) return;
      input += k;
      if (+input === pb.a) { score++; pb = makeCalc(lv); input = ""; return render("yes"); }
      render();
    }
    function tick() {
      left--;
      const t = el.querySelector("[data-left]"); if (t) t.textContent = left + "s";
      const b = el.querySelector("[data-tbar]"); if (b) b.style.width = (left / TIME) * 100 + "%";
      if (left <= 0) end();
    }
    function end() {
      if (ended) return; ended = true; clearInterval(timer);
      const rec = score > (g.best || 0); if (rec) g.best = score; g.played = (g.played || 0) + 1;
      const pts = score * 3; addPoints(pts); save(); sessionDone();
      const tip = CALC_TIPS[(g.played || 0) % CALC_TIPS.length];
      el.innerHTML = `${gameHead("Calcul express")}
        <div class="col center" style="align-items:center;gap:6px;margin-top:10px"><span class="label">${rec ? "Nouveau record !" : "Temps écoulé"}</span>
          <span class="display" style="font-size:64px">${score}</span><span class="muted">calculs justes en 60 s · +${pts} pts</span></div>
        ${savoirHTML({ verdict: "Astuce de calcul mental", e: tip, fact: false })}
        ${misses.length ? `<div class="col"><b style="font-size:15px">Passés</b>${misses.slice(0, 5).map((m) => `<div class="card row between" style="padding:12px 14px"><span>${esc(m.q)}</span><span class="soft">${esc(m.a)}</span></div>`).join("")}</div>` : ""}
        <div class="col mt-auto" style="gap:10px"><button class="btn" data-again>Rejouer</button><button class="btn ghost" data-jeux>Retour aux jeux</button></div>`;
      wireGameBack(el);
      bind(el, "[data-again]", () => go("calcul", {}, true));
      bind(el, "[data-jeux]", () => go("jeux"));
    }
    cleanup = () => clearInterval(timer);
    render();
  };

  // ----- Suites logiques -----
  const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
  function makeSuite(lv) {
    const gens = [
      () => { const a = ri(1, 20), d = ri(2, 9); const s = [0, 1, 2, 3, 4, 5].map((n) => a + n * d); return { s, e: `On ajoute ${d} à chaque fois : c'est une suite arithmétique (raison ${d}).`, alt: [s[5] + d, s[5] - 1, s[4] + 2 * d - 1] }; },
      () => { const a = ri(60, 120), d = ri(3, 9); const s = [0, 1, 2, 3, 4, 5].map((n) => a - n * d); return { s, e: `On retire ${d} à chaque fois.`, alt: [s[5] + d, s[5] - d - 1, s[5] - 2] }; },
      () => { const a = ri(1, 4), r = lv >= 3 ? ri(2, 3) : 2; const s = [0, 1, 2, 3, 4, 5].map((n) => a * r ** n); return { s, e: `On multiplie par ${r} à chaque fois : c'est une suite géométrique.`, alt: [s[4] + s[5], s[5] + (s[5] - s[4]) + 1, s[5] * r + r] }; },
      () => { const a = ri(1, 10), st = ri(1, 3); const s = [a]; for (let n = 0; n < 5; n++) s.push(s[n] + st + n); return { s, e: `L'écart augmente de 1 à chaque fois : +${st}, +${st + 1}, +${st + 2}, +${st + 3}…`, alt: [s[5] + st + 4, s[5] + st + 3, s[5] + 2 * (st + 4)] }; },
      () => { const o = ri(1, 4); const s = [0, 1, 2, 3, 4, 5].map((n) => (n + o) ** 2); return { s, e: `Ce sont les carrés : ${o}², ${o + 1}², ${o + 2}²… (un nombre multiplié par lui-même).`, alt: [s[5] + (s[5] - s[4]), s[5] + 2 * (o + 5), (o + 6) ** 2 - 1] }; },
      () => { const a = ri(1, 5), b = ri(2, 6); const s = [a, b]; for (let n = 2; n < 6; n++) s.push(s[n - 1] + s[n - 2]); return { s, e: "Chaque nombre est la somme des deux précédents, comme dans la célèbre suite de Fibonacci (1, 1, 2, 3, 5, 8…).", alt: [s[5] + s[3], 2 * s[5], s[5] + s[4] + 1] }; },
      () => { const a = ri(1, 6), d = ri(2, 5); const s = [a]; for (let n = 1; n < 6; n++) s.push(n % 2 ? s[n - 1] + d : s[n - 1] * 2); return { s, e: `On ajoute ${d}, puis on multiplie par 2, en alternance.`, alt: [s[5] * 2, s[5] + d + 1, s[5] + 2 * d] }; },
      () => { const a = ri(1, 9), b = ri(20, 40), da = ri(2, 4), db = ri(1, 3); const s = [a, b, a + da, b - db, a + 2 * da, b - 2 * db]; return { s, e: `Deux suites s'alternent : l'une monte de ${da} (${a}, ${a + da}, ${a + 2 * da}…), l'autre descend de ${db} (${b}, ${b - db}…).`, alt: [b - 3 * db, a + 4 * da, a + 3 * da + 1] }; },
      () => { const o = ri(0, 6); const s = PRIMES.slice(o, o + 6); return { s, e: "Ce sont les nombres premiers : ils ne sont divisibles que par 1 et par eux-mêmes.", alt: [s[5] + 2 === PRIMES[o + 6] ? s[5] + 4 : s[5] + 2, s[5] + 1, s[5] + (s[5] - s[4])] }; },
      () => { const o = ri(1, 3); const s = [0, 1, 2, 3, 4, 5].map((n) => (n + o) ** 3); return { s, e: `Ce sont les cubes : ${o}³ = ${o ** 3}, ${o + 1}³ = ${(o + 1) ** 3}… (un nombre multiplié trois fois par lui-même).`, alt: [s[5] + (s[5] - s[4]), (o + 6) ** 2, s[5] * 2] }; },
      () => { const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; const st = ri(2, 3), o = ri(0, 4); const idx = [0, 1, 2, 3, 4, 5].map((n) => o + n * st); return { s: idx.map((n) => A[n]), e: `On avance de ${st} lettres dans l'alphabet à chaque fois (on saute ${st - 1} lettre${st > 2 ? "s" : ""}).`, alt: [A[idx[5] + 1], A[idx[5] - 1], A[idx[5] + st + 1]], letters: true }; },
    ];
    const allowed = lv <= 1 ? [0, 1, 2, 3, 10] : lv === 2 ? [0, 1, 2, 3, 4, 6, 10] : lv === 3 ? [0, 2, 3, 4, 5, 6, 7, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
    const r = gens[allowed[ri(0, allowed.length - 1)]]();
    const shown = r.s.slice(0, 5), ans = r.s[5];
    const opts = [ans];
    for (const x of r.alt.concat(r.letters ? [] : [ans + 1, ans - 2, ans + 3])) if (x !== undefined && !opts.includes(x) && opts.length < 4 && (r.letters || x > 0)) opts.push(x);
    return { shown, ans, opts: shuffle(opts), e: r.e };
  }
  SCREENS.suites = (el) => {
    const g = gs("suites"), lv = level(), N = 8;
    let i = 0, score = 0, pts = 0; const t0 = Date.now(), misses = [];
    function show() {
      const p = makeSuite(lv);
      el.innerHTML = `${gameHead("Suites logiques", `<b class="small muted">${i + 1}/${N}</b>`)}
        <div class="bar"><i style="width:${(i / N) * 100}%"></i></div>
        <p class="small muted">Quel est l'élément suivant ?</p>
        <div class="seq">${p.shown.map((x) => `<span>${x}</span>`).join("")}<span class="q">?</span></div>
        <div class="grid2">${p.opts.map((o, j) => `<button class="option" style="justify-content:center;font-size:20px;font-weight:600" data-k="${j}">${o}</button>`).join("")}</div>
        <div data-fb></div>
        <button class="btn mt-auto" data-next hidden>${i + 1 < N ? "Suite suivante" : "Voir mon résultat"}</button>`;
      wireGameBack(el);
      let done = false;
      bind(el, ".option", (b) => {
        if (done) return; done = true;
        const ok = p.opts[+b.dataset.k] === p.ans;
        el.querySelectorAll(".option").forEach((x, j) => x.classList.add(p.opts[j] === p.ans ? "good" : x === b ? "bad" : "dim"));
        if (ok) { score++; pts += 10; addPoints(10); } else misses.push({ q: p.shown.join(", ") + ", ?", a: `Réponse : ${p.ans}` });
        save();
        el.querySelector("[data-fb]").innerHTML = savoirHTML({ verdict: ok ? "Bien vu !" : `C'était ${p.ans}`, ok, e: p.e, fact: false });
        el.querySelector("[data-next]").hidden = false;
      });
      bind(el, "[data-next]", () => { i++; if (i < N) show(); else finish(); });
    }
    function finish() {
      if (score > (g.best || 0)) g.best = score; save(); sessionDone();
      go("results", { title: "Suites logiques", score, total: N, gained: pts, secs: Math.floor((Date.now() - t0) / 1000), unit: "suites trouvées", extraList: misses, again: { name: "suites" }, againLabel: "Rejouer" }, true);
    }
    show();
  };

  // ----- Suite de chiffres (mémoire) -----
  SCREENS.chiffres = (el, params) => {
    const g = gs("chiffres"), reverse = !!params.reverse;
    let len = 3, lives = 2, seq = [], input = "", phase = "intro", timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    cleanup = clear;
    const head = () => `${gameHead("Suite de chiffres", `<span class="small muted">${len} chiffres</span>`)}`;
    function intro() {
      el.innerHTML = `${head()}
        <div class="seg"><button data-mode="0" class="${reverse ? "" : "on"}">Dans l'ordre</button><button data-mode="1" class="${reverse ? "on" : ""}">À l'envers</button></div>
        <div class="card outline col" style="gap:8px"><b>Comment jouer</b><p class="small soft" style="line-height:1.5">Des chiffres s'affichent un par un. Retiens-les, puis tape-les ${reverse ? "<b>à l'envers</b> (du dernier au premier)" : "dans le même ordre"}. Chaque réussite ajoute un chiffre. Deux erreurs d'affilée et la partie s'arrête.</p></div>
        <p class="small muted center">${g.best ? `Ton record : ${g.best} chiffres${g.bestRev ? ` · à l'envers : ${g.bestRev}` : ""}` : "Astuce : regroupe les chiffres par deux ou trois, comme un numéro de téléphone."}</p>
        <button class="btn mt-auto" data-go>Commencer</button>`;
      wireGameBack(el);
      bind(el, "[data-mode]", (b) => go("chiffres", { reverse: b.dataset.mode === "1" }, true));
      bind(el, "[data-go]", round);
    }
    function round() {
      clear(); phase = "show"; input = "";
      seq = []; for (let j = 0; j < len; j++) { let d; do { d = ri(0, 9); } while (j && d === seq[j - 1]); seq.push(d); }
      el.innerHTML = `${head()}<div class="row" style="gap:6px;justify-content:center">${Array.from({ length: lives }, () => ic("flame", 16)).join("")}</div>
        <div class="digit display" data-d></div><p class="small muted center" data-info>Regarde bien…</p>`;
      wireGameBack(el);
      const d = el.querySelector("[data-d]");
      seq.forEach((x, j) => {
        timers.push(setTimeout(() => { d.textContent = x; d.classList.add("on"); }, 600 + j * 1000));
        timers.push(setTimeout(() => { d.textContent = ""; d.classList.remove("on"); }, 600 + j * 1000 + 750));
      });
      timers.push(setTimeout(ask, 600 + len * 1000));
    }
    function ask(msg = "", interactive = true) {
      phase = interactive ? "ask" : "wait";
      el.innerHTML = `${head()}<div class="row" style="gap:6px;justify-content:center">${Array.from({ length: lives }, () => ic("flame", 16)).join("")}</div>
        <p class="small muted center">Tape les ${len} chiffres ${reverse ? "à l'envers" : "dans l'ordre"}</p>
        <div class="slots" style="grid-template-columns:repeat(${len},1fr);max-width:${len * 44}px;align-self:center;width:100%">${seq.map((_, j) => `<span class="t ${input[j] ? "cur" : ""}">${input[j] || ""}</span>`).join("")}</div>
        <div data-msg>${msg}</div>${padHTML("Valider")}`;
      wireGameBack(el);
      bind(el, "[data-pad]", (b) => {
        if (phase !== "ask") return;
        const k = b.dataset.pad;
        if (k === "back") { input = input.slice(0, -1); return ask(); }
        if (k === "ok") return input.length === len ? check() : null;
        if (input.length < len) { input += k; if (input.length === len) return check(); ask(); }
      });
    }
    function check() {
      const want = (reverse ? seq.slice().reverse() : seq).join("");
      if (input === want) {
        addPoints(len * 2); lives = 2;
        const key = reverse ? "bestRev" : "best"; if (len > (g[key] || 0)) g[key] = len; save();
        len++; timers.push(setTimeout(round, 900));
        return ask(`<p class="center" style="font-weight:600">Juste !</p>`, false);
      }
      lives--;
      if (lives <= 0) return end(want);
      ask(`<p class="center small soft">Raté : c'était ${want}. Encore une chance à ${len} chiffres.</p>`, false);
      timers.push(setTimeout(round, 1800));
    }
    function end(want) {
      clear(); save(); sessionDone();
      const best = len - 1;
      el.innerHTML = `${gameHead("Suite de chiffres")}
        <div class="col center" style="align-items:center;gap:6px;margin-top:10px"><span class="label">Partie terminée</span>
          <span class="display" style="font-size:64px">${Math.max(best, 0)}</span><span class="muted">chiffres retenus${reverse ? " à l'envers" : ""}</span>
          <span class="small muted">La dernière suite était ${want}.</span></div>
        ${savoirHTML({ verdict: "Ta mémoire de travail", e: "En 1956, le psychologue George Miller a montré qu'on retient en moyenne environ 7 éléments à la fois (« le nombre magique 7 ± 2 »). Les recherches plus récentes parlent plutôt de 4 « paquets ». Astuce : regrouper les chiffres (12 – 85 – 39) permet d'en retenir bien plus.", fact: false })}
        <div class="col mt-auto" style="gap:10px"><button class="btn" data-again>Rejouer</button><button class="btn ghost" data-jeux>Retour aux jeux</button></div>`;
      wireGameBack(el);
      bind(el, "[data-again]", () => go("chiffres", { reverse }, true));
      bind(el, "[data-jeux]", () => go("jeux"));
    }
    intro();
  };

  // ----- Paires cachées (mot ↔ synonyme) -----
  SCREENS.paires = (el) => {
    const g = gs("paires"), lv = level(), P = 6;
    const pool = BANK.words.filter((w) => w.l <= lv && w.syn && w.syn.length <= 22 && w.w.length <= 18);
    const chosen = []; const used = new Set();
    for (const w of rankWords(pool)) { const k = norm(w.syn); if (used.has(k) || used.has(norm(w.w))) continue; used.add(k); used.add(norm(w.w)); chosen.push(w); if (chosen.length === P) break; }
    if (chosen.length < P) { el.innerHTML = `${gameHead("Paires cachées")}<p class="empty">Pas assez de mots disponibles.</p>`; wireGameBack(el); return; }
    const cards = shuffle(chosen.flatMap((w, p) => [{ p, t: w.w, kind: "w" }, { p, t: w.syn, kind: "s" }]));
    let open = [], found = new Set(), moves = 0, lock = false; const t0 = Date.now();
    function render() {
      el.innerHTML = `${gameHead("Paires cachées", `<span class="small muted">${moves} coup${moves > 1 ? "s" : ""}</span>`)}
        <p class="small muted">Retourne les cartes et associe chaque mot <b style="color:#fff">en gras</b> à son synonyme.</p>
        <div class="mem">${cards.map((c, j) => { const up = open.includes(j) || found.has(c.p); return `<button class="mcard ${up ? "up" : ""} ${found.has(c.p) ? "found" : ""} ${c.kind}" data-c="${j}" aria-label="${up ? esc(c.t) : "Carte cachée"}">${up ? `<span>${esc(c.t)}</span>` : ic("brain", 26)}</button>`; }).join("")}</div>
        <p class="small muted center">${found.size} / ${P} paires</p>`;
      wireGameBack(el);
      bind(el, "[data-c]", (b) => flip(+b.dataset.c));
    }
    function flip(j) {
      if (lock || open.includes(j) || found.has(cards[j].p)) return;
      open.push(j);
      if (open.length === 2) {
        moves++;
        const [a, b] = open;
        if (cards[a].p === cards[b].p) { found.add(cards[a].p); open = []; render(); if (found.size === P) setTimeout(end, 500); return; }
        lock = true; render();
        setTimeout(() => { open = []; lock = false; render(); }, 950);
        return;
      }
      render();
    }
    function end() {
      const pts = Math.max(10, 60 - 4 * Math.max(0, moves - P));
      const rec = !g.best || moves < g.best; if (rec) g.best = moves; addPoints(pts);
      chosen.forEach((w) => { const r = state.words[w.id] || { ok: 0, ko: 0 }; r.ok++; r.t = Date.now(); state.words[w.id] = r; });
      save(); sessionDone();
      el.innerHTML = `${gameHead("Paires cachées")}
        <div class="col center" style="align-items:center;gap:6px;margin-top:10px"><span class="label">${rec ? "Nouveau record !" : "Toutes les paires trouvées"}</span>
          <span class="display" style="font-size:56px">${moves}</span><span class="muted">coups · ${fmtTime(Math.floor((Date.now() - t0) / 1000))} · +${pts} pts</span></div>
        <details class="savoir" open><summary><b class="sv-verdict">Les mots de la partie</b><span class="sv-tag">À savoir ${ic("chev", 14)}</span></summary>
          <div class="sv-body">${chosen.map((w) => `<div class="sv-item"><p><b>${esc(w.w)}</b> (≈ ${esc(w.syn)}) : ${esc(w.d)}</p></div>`).join("")}</div></details>
        <div class="col mt-auto" style="gap:10px"><button class="btn" data-again>Rejouer</button><button class="btn ghost" data-jeux>Retour aux jeux</button></div>`;
      wireGameBack(el);
      bind(el, "[data-again]", () => go("paires", {}, true));
      bind(el, "[data-jeux]", () => go("jeux"));
    }
    render();
  };

  // ---------- Démarrage ----------
  async function start() {
    await loadBank();
    go(state.started ? "home" : "splash", {}, true);
    startTimeTracking();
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
