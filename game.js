// ===== Game layer: points, ranks, combos, and the two-player Duel =====
(function () {
  const RANKS = LANG === "no" ? ["Lærling", "Speider", "Skald", "Høvding", "Jarl", "Konge"]
    : LANG === "fr" ? ["Apprenti", "Voyageur", "Poète", "Chevalier", "Duc", "Roi"]
    : LANG === "de" ? ["Lehrling", "Wanderer", "Dichter", "Ritter", "Herzog", "König"]
    : LANG === "it" ? ["Apprendista", "Viandante", "Poeta", "Cavaliere", "Duca", "Re"]
    : LANG === "ja" ? ["見習い", "旅人", "歌人", "侍", "大名", "将軍"]
    : LANG === "pt" ? ["Aprendiz", "Viajante", "Poeta", "Mestre", "Sábio", "Lenda"]
    : LANG === "nl" ? ["Leerling", "Reiziger", "Dichter", "Meester", "Wijze", "Legende"]
    : LANG === "ro" ? ["Ucenic", "Călător", "Poet", "Maestru", "Înțelept", "Legendă"]
    : LANG === "ru" ? ["Ученик", "Путник", "Поэт", "Мастер", "Мудрец", "Легенда"]
    : LANG === "sv" ? ["Lärling", "Vandrare", "Skald", "Mästare", "Vis", "Legend"]
    : LANG === "ko" ? ["견습생", "나그네", "시인", "장인", "현자", "전설"]
    : ["Aprendiz", "Viajero", "Poeta", "Caballero", "Duque", "Rey"];
  const RANK_EN = LANG === "no" ? ["Apprentice", "Scout", "Poet", "Chieftain", "Earl", "King"]
    : LANG === "sv" ? ["Apprentice", "Wanderer", "Skald (poet)", "Master", "Sage", "Legend"]
    : LANG === "ja" ? ["Apprentice", "Traveler", "Poet", "Samurai", "Feudal lord", "Shogun"]
    : LANG === "pt" || LANG === "nl" || LANG === "ro" || LANG === "ru" || LANG === "ko" ? ["Apprentice", "Traveler", "Poet", "Master", "Sage", "Legend"]
    : ["Apprentice", "Traveler", "Poet", "Knight", "Duke", "King"];
  const STEP = [0, 200, 600, 1500, 3500, 7000];
  const G = () => (store.game = store.game || { xp: 0, best: 0 });
  let combo = 0;
  const rankOf = xp => { let i = 0; while (i + 1 < STEP.length && xp >= STEP[i + 1]) i++; return i; };
  window.gameHit = function (ok) {
    const g = G(); if (window.answerFx) answerFx(ok);
    try { const T = JSON.parse(localStorage.getItem("hjem.today") || "{}"), d = today(); if (ok) localStorage.setItem("hjem.today", JSON.stringify({ d, n: (T.d === d ? T.n : 0) + 1 })); } catch (e) {}
    try { const d = today(), D = store.days = store.days || {}; const e = D[d] = D[d] || [0, 0]; e[ok ? 0 : 1]++; const ks = Object.keys(D).sort(); while (ks.length > 400) delete D[ks.shift()]; } catch (e) {}
    if (!ok) { combo = 0; save(); return; }
    combo++; const gain = 10 * Math.min(3, 1 + Math.floor(combo / 5));
    const before = rankOf(g.xp); g.xp += gain; g.best = Math.max(g.best, combo); save();
    toast(`+${gain}` + (combo >= 5 ? ` · combo ×${Math.min(3, 1 + Math.floor(combo / 5))} 🔥` : ""));
    if (rankOf(g.xp) > before) setTimeout(() => rankUp(rankOf(g.xp)), 600);
    checkStickers(); gameEvent("combo", combo); gameEvent("right");
  };
  // ---------- rank-up: a full moment with Magnus ----------
  function rankUp(r) {
    const o = document.createElement("div"); o.className = "celebrate";
    o.innerHTML = `<div class="cel-card"><div class="cel-mag">${window.mascot ? mascot("cheer", 150) : "🎉"}</div><p class="cel-k">New rank</p><h2>${RANKS[r]}</h2><p class="cel-en">${RANK_EN[r]} · ${STEP[r].toLocaleString()}+ points</p>${STEP[r + 1] ? `<p class="cel-next">Next: ${RANKS[r + 1]} at ${STEP[r + 1].toLocaleString()}</p>` : `<p class="cel-next">The top rank. Legendary!</p>`}<button class="btn pink">🎉 Hurra!</button></div>`;
    o.onclick = e => { if (e.target === o || e.target.closest("button")) o.remove(); };
    document.body.appendChild(o); confetti();
    if (r >= 2) award("rank3");
  }
  // ---------- sticker book: things to collect; nothing can be lost ----------
  const STICKERS = [
    ["first", "🌱", "First word", "Know your first word"],
    ["w10", "🔟", "Ten words", "Know 10 words"],
    ["w50", "📗", "Fifty words", "Know 50 words"],
    ["w100", "💯", "Hundred club", "Know 100 words"],
    ["w500", "📚", "Word hoard", "Know 500 words"],
    ["w1000", "🏛️", "Word keeper", "Know 1,000 words"],
    ["combo10", "🔥", "On fire", "10 right in a row"],
    ["combo25", "☄️", "Unstoppable", "25 right in a row"],
    ["perfect", "🎯", "Perfect round", "Get every answer right in a quiz, test or picture match"],
    ["set1", "⭐", "Set star", "Know every word in one set"],
    ["set5", "🌟", "Constellation", "Know every word in 5 sets"],
    ["sent10", "🧩", "Sentence builder", "Build 10 sentences right"],
    ["explorer", "🧭", "Explorer", "Try all 5 practice games"],
    ["duel", "⚔️", "Duel winner", "Win a Duel"],
    ["goal3", "☀️", "Good days", "Reach the daily goal on 3 different days"],
    ["quests", "🗺️", "Quest day", "Finish all 3 daily quests on one day"],
    ["rank3", "👑", "Rising", "Reach the third rank"],
  ];
  const ST = () => (store.stickers = store.stickers || {});
  function award(id) {
    if (ST()[id]) return; const s = STICKERS.find(x => x[0] === id); if (!s) return;
    ST()[id] = today(); save();
    setTimeout(() => { toast(`${s[1]} New sticker: ${s[2]}!`, true); confetti(); }, 900);
    const b = document.getElementById("xpBox"); if (b) b.innerHTML = gameBar();
  }
  window.award = award;
  function checkStickers() {
    const k = typeof known === "function" ? known() : 0;
    [[1, "first"], [10, "w10"], [50, "w50"], [100, "w100"], [500, "w500"], [1000, "w1000"]].forEach(([n, id]) => { if (k >= n) award(id); });
    const full = CATS.filter(c => { const ws = WORDS.filter(w => w.cat === c.id); return ws.length && ws.every(isKnown); }).length;
    if (full >= 1) award("set1"); if (full >= 5) award("set5");
    try { const T = JSON.parse(localStorage.getItem("hjem.today") || "{}"); if (T.n >= ((window.pref && Number(pref("goal"))) || 20)) { const g = store.goalDays = store.goalDays || []; if (!g.includes(T.d)) { g.push(T.d); save(); } if (g.length >= 3) award("goal3"); } } catch (e) {}
  }
  window.gameEvent = function (type, v) {
    const s = (store.gstat = store.gstat || {});
    if (type === "combo") { if (v >= 10) award("combo10"); if (v >= 25) award("combo25"); }
    if (type === "perfect") award("perfect");
    if (type === "sentence") { s.sent = (s.sent || 0) + 1; save(); if (s.sent >= 10) award("sent10"); }
    if (type === "played") { s.played = [...new Set([...(s.played || []), v])]; save(); if (["cards", "match", "quiz", "build", "test"].every(x => s.played.includes(x))) award("explorer"); }
    if (type === "duel") award("duel");
    questEvent(type, v);
  };

  // ---------- daily mini-quests: 3 small, optional, refresh every day; nothing is lost if skipped ----------
  const QUESTS = [ // id, emoji, text, goal, event (event:value)
    ["hear", "🔊", "Tap 🔊 to hear 5 words", 5, "hear"],
    ["right", "✅", "Get 10 answers right", 10, "right"],
    ["round", "⏱️", "Finish one 2-minute round", 1, "session"],
    ["match", "🖼️", "Finish a Picture match", 1, "finished:match"],
    ["quiz", "❓", "Finish a Quiz", 1, "finished:quiz"],
    ["build", "🧩", "Build 3 sentences", 3, "sentence"],
    ["cards", "🃏", "Finish a Flashcards round", 1, "finished:cards"],
    ["duel", "⚔️", "Play one Duel with someone", 1, "duelPlayed"],
  ];
  const dayKey = () => today();
  // small seeded random (mulberry32): same picks all day, new picks each day
  function questRand(d) { let a = (d * 0x9E3779B1) | 0; return n => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) % n; }; }
  const rawPicks = d => { const r = questRand(d), easy = r(2) ? "hear" : "round", rest = QUESTS.map(z => z[0]).filter(id => id !== "hear" && id !== "round"); return [easy, rest.splice(r(rest.length), 1)[0], rest.splice(r(rest.length), 1)[0]]; };
  const sameSet = (a, b) => a.slice().sort().join() === b.slice().sort().join();
  window.questPicks = d => { const p = rawPicks(d); if (!sameSet(p, rawPicks(d - 1))) return p; // never the same three as yesterday
    const others = QUESTS.map(z => z[0]).filter(id => id !== "hear" && id !== "round" && !p.includes(id)); p[2] = others[d % others.length]; return p; };
  function questsToday() {
    const d = dayKey(), q = store.quests;
    if (q && q.d === d) return q;
    // pick 3 by the date: always one easy (hear or round), then two others, never the same three two days running
    const [easy, a, b] = questPicks(d);
    store.quests = { d, ids: [easy, a, b], p: {}, done: [] }; save(); return store.quests;
  }
  function questEvent(type, v) {
    const q = questsToday(), key = v != null && type === "finished" ? type + ":" + v : type; let changed = false;
    q.ids.forEach(id => { const Q = QUESTS.find(z => z[0] === id); if (!Q || Q[4] !== key || q.done.includes(id)) return;
      q.p[id] = (q.p[id] || 0) + 1; changed = true;
      if (q.p[id] >= Q[3]) { q.done.push(id); const g2 = G(); g2.xp += 20; save();
        setTimeout(() => { toast(`${Q[1]} Quest done! +20`, true); if (q.done.length === 3) { award("quests"); confetti(); } }, 700); } });
    if (changed) { save(); drawQuests(); }
  }
  window.questEvent = questEvent;
  window.questCard = function () {
    const q = questsToday(), all = q.done.length === 3;
    return `<div class="quests ${all ? "all" : ""}"><div class="q-head"><b>🗺️ Today's quests</b><small>${all ? "All done! See you tomorrow" : "Optional · new ones every day"}</small></div>
      ${q.ids.map(id => { const Q = QUESTS.find(z => z[0] === id), n = Math.min(Q[3], q.p[id] || 0), ok = q.done.includes(id);
        return ok ? `<div class="q-row ok"><span class="q-e">✓</span><span class="q-t">${Q[2]}<i><s style="width:100%"></s></i></span><small>${n}/${Q[3]}</small></div>`
          : `<button class="q-row q-go" onclick="questGo('${id}')" aria-label="${Q[2]}: start"><span class="q-e">${Q[1]}</span><span class="q-t">${Q[2]}<i><s style="width:${Math.round(100 * n / Q[3])}%"></s></i></span><small>${n}/${Q[3]} <b class="q-arrow">›</b></small></button>`; }).join("")}</div>`;
  };
  // tap a quest to go straight to the screen that completes it (Alex's idea, 2026-12-10)
  window.questGo = function (id) {
    const P = (act) => { openPractice(); setTimeout(() => startAct(act), 60); };
    ({ hear: () => quickStart(), right: () => quickStart(), round: () => quickStart(), match: () => P("match"), quiz: () => P("quiz"),
       build: () => P("build"), cards: () => P("cards"), duel: () => openDuel() })[id]?.();
  };
  function drawQuests() { ["hubQuests", "homeQuests"].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = questCard(); }); }
  window.drawQuests = drawQuests;
  // count only taps on a hear button (not the automatic read-aloud)
  document.addEventListener("click", e => { if (e.target.closest(".speak, .say-mini, .say-btn, [aria-label='Hear it'], [onclick^='speak(']")) questEvent("hear"); }, true);
  window.openStickers = function () {
    const got = ST(), n = STICKERS.filter(s => got[s[0]]).length;
    const o = document.createElement("div"); o.className = "celebrate";
    o.innerHTML = `<div class="cel-card book"><h2>Sticker book</h2><p class="cel-en">${n} of ${STICKERS.length} collected · stickers never go away</p>
      <div class="stk-grid">${STICKERS.map(s => `<div class="stk ${got[s[0]] ? "got" : ""}"><span>${got[s[0]] ? s[1] : "🔒"}</span><b>${s[2]}</b><small>${s[3]}</small></div>`).join("")}</div>
      <button class="btn pink">Close</button></div>`;
    o.onclick = e => { if (e.target === o || e.target.closest("button")) o.remove(); };
    document.body.appendChild(o);
  };
  function toast(msg, big) {
    const t = document.createElement("div"); t.className = "xp-toast" + (big ? " big" : ""); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), big ? 2600 : 1100);
  }
  window.gameBar = function () {
    const g = G(), r = rankOf(g.xp), lo = STEP[r], hi = STEP[r + 1] || lo + 5000, pct = Math.round(100 * (g.xp - lo) / (hi - lo));
    return `<div class="xpbar"><div class="xp-r"><b>${RANKS[r]}</b><small>${RANK_EN[r]} · ${g.xp} points</small></div>
      <div class="xp-track"><i style="width:${pct}%"></i></div><small class="xp-next">${STEP[r + 1] ? (STEP[r + 1] - g.xp) + " to " + RANKS[r + 1] : "Top rank!"} · <u>how points work</u></small></div>
      <button class="stk-strip prog-strip" onclick="openProgress()"><span>📈</span><b>My progress</b><small>stats & charts</small><i>›</i></button>
      <button class="stk-strip" onclick="openStickers()"><span>${STICKERS.filter(s => ST()[s[0]]).slice(-5).map(s => s[1]).join("") || "🔒"}</span><b>Sticker book</b><small>${STICKERS.filter(s => ST()[s[0]]).length}/${STICKERS.length}</small><i>›</i></button>`;
  };

  // ---------- the breakdown shown under Home > How points and ranks work ----------
  window.pointsInfo = function () {
    const g = G(), r = rankOf(g.xp);
    return `<ul>
      <li><b>+10 points</b> for every right answer: flashcards ("Got it"), quizzes, picture match, sentences and tests.</li>
      <li><b>Combo ×2</b> after 5 right in a row (20 each). <b>Combo ×3</b> after 10 in a row (30 each). One miss resets the combo.</li>
      <li>Wrong answers never take points away. Skipped cards score nothing.</li>
      <li><b>Duel</b> keeps its own score: 1 per right answer, 2 when a player is on a streak of 3 or more. Pick Family, Classic or Hard; a tie goes to a sudden-death tiebreaker.</li>
      <li><b>Stickers</b>: 16 to collect in the Sticker book (first word, 100 words, a perfect round, a Duel win…). They never go away.</li>
      <li>Points are saved per language, on this phone. Your best combo so far: <b>${g.best || 0}</b>.</li></ul>
      <table class="ranks">${RANKS.map((n, i) => `<tr class="${i === r ? "me" : ""}"><td>${i + 1}</td><td><b>${n}</b> <small>${RANK_EN[i]}</small></td><td>${STEP[i].toLocaleString()}+ pts</td></tr>`).join("")}</table>
      <p class="hint">You: <b>${RANKS[r]}</b> with ${g.xp} points${STEP[r + 1] ? ", " + (STEP[r + 1] - g.xp) + " to " + RANKS[r + 1] : ""}.</p>`;
  };
  document.addEventListener("click", e => { if (e.target.closest(".xpbar")) { const d = document.getElementById("pointsHelp"); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "center" }); } } });
  document.addEventListener("toggle", e => { if (e.target.id === "pointsHelp" && e.target.open) document.getElementById("pointsInfo").innerHTML = pointsInfo(); }, true);

  // ---------- DUEL: two players, one phone, take turns naming the picture ----------
  let D = null;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // ---------- DUEL: two players, one phone ----------
  const DLV = {
    family: { icon: "🧒", name: "Family", desc: "Child-mode pictures, 3 choices", n: 3 },
    classic: { icon: "🙂", name: "Classic", desc: "Pictures, 4 choices", n: 4 },
    hard: { icon: "🔥", name: "Hard", desc: "English only, 5 tricky choices", n: 5 },
    listen: { icon: "👂", name: "Listen", desc: "Hear it, tap the picture. No reading!", n: 4 }
  };
  const coreEn = s => String(s).toLowerCase().replace(/\s*\(.*?\)\s*/g, " ").split(/[\/,;]/)[0].replace(/[!?.…¡¿。！？]/g, "").trim();
  const setPos = (() => { const r = {}, c = {}; WORDS.forEach(w => { c[w.cat] = c[w.cat] || 0; r[w.id] = c[w.cat]++; }); return w => r[w.id]; })();
  const diff = w => (typeof coreRank === "function" && coreRank(w) < 9999) ? 0 : 10 + setPos(w);
  const okFor = (lv, w) => !cat(w.cat).adultOnly && (lv === "hard" ? true : lv === "family" || lv === "listen" ? forChild(w) : hasPicture(w));
  window.openDuel = function () {
    const lv = store.duelLevel || "classic";
    const sets = CATS.filter(c => WORDS.some(w => w.cat === c.id && okFor(lv, w)));
    $("duelSetup").innerHTML = `
      <div class="duel-names"><label>Player 1<input id="dn1" maxlength="14" value="${esc((store.duelNames || [])[0] || "Player 1")}"></label>
      <label>Player 2<input id="dn2" maxlength="14" value="${esc((store.duelNames || [])[1] || "Player 2")}"></label></div>
      <div class="label">Level</div>
      <div class="dlv four" id="dLevel">${Object.entries(DLV).map(([id, v]) => `<button class="${id === lv ? "on" : ""}" data-l="${id}"><span>${v.icon}</span><b>${v.name}</b><small>${v.desc}</small></button>`).join("")}</div>
      <div class="label">Rounds each</div>
      <div class="seg" id="dRounds">${[5, 10, 15].map(n => `<button class="${n === (store.duelRounds || 10) ? "on" : ""}" data-n="${n}">${n}</button>`).join("")}</div>
      <div class="label">Words from</div>
      <div class="pchips" id="dSets"><button class="pchip on" data-s="all">All sets</button>${sets.map(c => `<button class="pchip" data-s="${c.id}">${c.no}</button>`).join("")}</div>
      <button class="btn pink" onclick="startDuel()">Start the duel</button>`;
    $("dLevel").onclick = e => { const b = e.target.closest("button"); if (!b) return; store.duelLevel = b.dataset.l; save(); openDuel(); };
    $("dRounds").onclick = e => { const b = e.target.closest("button"); if (!b) return; $("dRounds").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); };
    $("dSets").onclick = e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.s === "all") $("dSets").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      else { b.classList.toggle("on"); $("dSets").querySelector('[data-s="all"]').classList.toggle("on", !$("dSets").querySelector('.on:not([data-s="all"])')); } };
    $("duelSetup").classList.remove("hidden"); $("duelPlay").classList.add("hidden");
    show("duel");
  };
  // fair rounds: both players' words come from the same set and a similar difficulty
  function pairs(src, n) {
    const by = {}; src.forEach(w => (by[w.cat] = by[w.cat] || []).push(w));
    Object.values(by).forEach(a => a.sort((x, y) => diff(x) - diff(y)));
    const used = new Set(), out = [], cats = Object.keys(by).filter(k => by[k].length >= 2);
    for (let r = 0; r < n && cats.length; r++) {
      const c = cats[Math.floor(Math.random() * cats.length)], a = by[c].filter(w => !used.has(w.id));
      if (a.length < 2) { cats.splice(cats.indexOf(c), 1); r--; continue; }
      const i = Math.floor(Math.random() * (a.length - 1)), two = shuffle([a[i], a[i + 1]]);
      two.forEach(w => used.add(w.id)); out.push(...two);
    }
    return out;
  }
  window.startDuel = function () {
    const names = [$("dn1").value.trim() || "Player 1", $("dn2").value.trim() || "Player 2"]; store.duelNames = names;
    const lv = store.duelLevel || "classic", n = +$("dRounds").querySelector(".on").dataset.n; store.duelRounds = n; save();
    const picked = [...$("dSets").querySelectorAll('.on:not([data-s="all"])')].map(b => b.dataset.s);
    let src = WORDS.filter(w => okFor(lv, w) && (!picked.length || picked.includes(w.cat)));
    if (src.length < n * 2 + 6) src = WORDS.filter(w => okFor(lv, w));
    D = { names, lv, score: [0, 0], streak: [0, 0], miss: [[], []], i: 0, qs: pairs(src, n), src, tie: false };
    $("duelSetup").classList.add("hidden"); $("duelPlay").classList.remove("hidden"); duelTurn();
  };
  function choicesFor(w) {
    const lv = DLV[D.lv], L2 = D.lv === "listen", wp = L2 ? pic(w) : "", bad = x => x.id === w.id || x.no === w.no || coreEn(x.en) === coreEn(w.en) || (L2 && pic(x) === wp);
    const pool = D.src.filter(x => !bad(x));
    const score = x => { let s = Math.random() * 1.5; if (x.cat === w.cat) s += 3; if (x.sub && x.sub === w.sub) s += 3;
      if (D.lv === "hard") { const a = w.no.toLowerCase(), b = x.no.toLowerCase(); if (a[0] === b[0]) s += 2; if (Math.abs(a.length - b.length) <= 2) s += 1; }
      return s; };
    const picked = []; for (const x of pool.map(x => [score(x), x]).sort((p, q) => q[0] - p[0]).map(p => p[1])) { if (picked.length >= lv.n - 1) break; if (!picked.some(y => y.no === x.no || coreEn(y.en) === coreEn(x.en) || (L2 && pic(y) === pic(x)))) picked.push(x); }
    return shuffle([w, ...picked]);
  }
  function duelTurn() {
    if (D.i >= D.qs.length) return duelEnd();
    const p = D.i % 2, w = D.qs[D.i], choices = choicesFor(w), hard = D.lv === "hard", listen = D.lv === "listen";
    const round = Math.floor(D.i / 2) + 1, total = D.qs.length / 2;
    $("duelPlay").innerHTML = `
      <div class="duel-score">${D.names.map((nm, k) => `<div class="ds ${k === p ? "turn" : ""}"><b>${esc(nm)}</b><span>${D.score[k]}</span>${D.streak[k] >= 3 ? `<em class="hot">🔥${D.streak[k]}</em>` : ""}</div>`).join('<i>vs</i>')}</div>
      <p class="duel-who">${esc(D.names[p])}'s turn · ${D.tie ? "⚡ Tiebreaker" : `round ${round} of ${total}`}</p>
      <div class="card duel-card">${listen ? `<p class="qq">Listen. Which picture is it?</p><div class="dlisten"><button class="dhear" id="dHear" aria-label="Hear the word again">🔊</button><button class="dslow" id="dSlow" aria-label="Hear it slowly">🐢</button></div>
      <div class="dpics">${choices.map(c => `<button class="qopt dpic" data-id="${esc(c.id)}" aria-label="picture">${pic(c)}</button>`).join("")}</div>` : `${hard ? `<p class="qq">Which word means…</p><div class="qword en">${esc(w.en)}</div>` : `<div class="qpic">${pic(w)}</div><p class="qq">Which word is this?</p>`}
      <div class="qopts">${choices.map(c => `<button class="qopt" data-id="${esc(c.id)}">${c.no}${D.lv !== "hard" && window.kanaLine ? kanaLine(c, true) : ""}</button>`).join("")}</div>`}</div>
      <div class="pfeed" id="dFeed"></div>`;
    if (listen) { $("dHear").onclick = () => speak(w.no); $("dSlow").onclick = () => speak(w.no, 0.55); setTimeout(() => { if (D && D.qs[D.i] === w) speak(w.no); }, 450); }
    $("duelPlay").querySelectorAll(".qopt").forEach(b => b.onclick = () => {
      if ($("dFeed").textContent) return;
      const ok = b.dataset.id === w.id;
      $("duelPlay").querySelectorAll(".qopt").forEach(x => { x.disabled = true; if (x.dataset.id === w.id) x.classList.add("right"); });
      if (!ok) { b.classList.add("wrong"); D.miss[p].push(w); }
      if (ok) { D.streak[p]++; D.score[p] += D.streak[p] >= 3 ? 2 : 1; } else D.streak[p] = 0;
      speak(w.no);
      const last = D.i + 1 >= D.qs.length;
      $("dFeed").className = "pfeed " + (ok ? "good" : "bad");
      $("dFeed").innerHTML = `<span class="pf-txt"><span>${ok ? "✓ " + LM.right + "!" + (listen ? " " + w.no + " = " + esc(w.en) + "." : "") + (D.streak[p] >= 3 ? " Hot streak: +2" : " +1") : "✗ It's " + w.no + " (" + esc(w.en) + ")"}</span>${window.sayChip ? sayChip(w) : ""}</span><button class="btn ${ok ? "green" : "orange"}" onclick="duelNext()">${last ? "See who won" : "Pass to " + esc(D.names[1 - p]) + " ›"}</button>`;
    });
  }
  window.duelNext = () => { D.i++; duelTurn(); };
  function duelEnd() {
    const [a, b] = D.score;
    if (a === b && !D.tieDone) { // sudden death: one more fair pair, as many times as needed (max 3)
      D.tie = true; D.tieN = (D.tieN || 0) + 1; if (D.tieN > 3) D.tieDone = true;
      const more = pairs(D.src.filter(w => !D.qs.includes(w)), 1);
      if (more.length === 2 && !D.tieDone) { D.qs.push(...more); return duelTurn(); }
    }
    const win = a === b ? -1 : a > b ? 0 : 1;
    const missList = k => D.miss[k].length ? `<ul class="dmiss">${D.miss[k].slice(0, 8).map(w => `<li><button class="say-mini" onclick="speak('${esc(w.no).replace(/'/g, "\\'")}')">🔊</button><b>${w.no}</b> <span>${esc(w.en)}</span></li>`).join("")}</ul>` : `<p class="dperfect">No misses! ⭐</p>`;
    $("duelPlay").innerHTML = `<div class="card done"><div class="e">${win < 0 ? "🤝" : "🏆"}</div>
      <h2>${win < 0 ? "A tie!" : esc(D.names[win]) + " wins!"}</h2><p>${esc(D.names[0])} ${a} · ${esc(D.names[1])} ${b}</p>
      <div class="dreview"><h3>Words to practice</h3>${[0, 1].map(k => `<div><h4>${esc(D.names[k])}</h4>${missList(k)}</div>`).join("")}</div>
      <div class="row"><button class="btn ghost" onclick="openDuel()">New duel</button><button class="btn pink" onclick="startDuel()">Rematch</button></div></div>`;
    if (win >= 0) { confetti(); gameEvent("duel"); }
    gameEvent("duelPlayed");
  }
  // game.js loads after Home is first drawn, so fill the points bar now
  const xb = document.getElementById("xpBox"); if (xb) xb.innerHTML = gameBar();
  // ---------- My progress: a calm, detailed tracker for people who love numbers (Alex's idea, 2026-12-10) ----------
  window.openProgress = function () {
    const D = store.days || {}, GOAL = Number(pref("goal")) || 20, g = G(), r = rankOf(g.xp);
    const dayStr = off => { const x = new Date(); x.setDate(x.getDate() - off); return x.toISOString().slice(0, 10); };
    const days = []; for (let i = 29; i >= 0; i--) { const k = dayStr(i), e = D[k] || [0, 0]; days.push({ k, ok: e[0], miss: e[1] }); }
    const sum = (a, b) => days.slice(a, b).reduce((s, x) => s + x.ok, 0);
    const thisWk = sum(23, 30), lastWk = sum(16, 23), active = Object.values(D).filter(e => e[0] > 0).length;
    const allOk = Object.values(D).reduce((s, e) => s + e[0], 0), allTry = Object.values(D).reduce((s, e) => s + e[0] + e[1], 0);
    const goalDays = (store.goalDays || []).length, kn = WORDS.filter(isKnown).length, tot = WORDS.length;
    const max = Math.max(GOAL, ...days.map(x => x.ok)), W = 300, H = 110, bw = W / 30;
    const bars = days.map((x, i) => { const h = Math.round(H * x.ok / max); return `<rect x="${(i * bw + 1).toFixed(1)}" y="${H - h}" width="${(bw - 2).toFixed(1)}" height="${h}" rx="2" class="${x.ok >= GOAL ? "hit" : ""}"><title>${x.k}: ${x.ok} right</title></rect>`; }).join("");
    const gy = H - Math.round(H * GOAL / max);
    const sets = CATS.filter(c => !c.adultOnly || true).map(c => { const ws = WORDS.filter(w => w.cat === c.id); const k = ws.filter(isKnown).length; return { c, k, n: ws.length, p: ws.length ? Math.round(100 * k / ws.length) : 0 }; })
      .filter(s => s.n).sort((a, b) => (b.p < 100) - (a.p < 100) || b.p - a.p || b.k - a.k);
    const started = sets.filter(s => s.k), rest = sets.filter(s => !s.k);
    const row = s => `<button class="pg-set" onclick="openSet('${s.c.id}')"><span class="pg-ic">${catIcon(s.c)}</span><span class="pg-nm"><b lang="${LANG === "no" ? "nb" : LANG}">${s.c.no}</b><i><s style="width:${s.p}%"></s></i></span><small>${s.k}/${s.n}${s.p >= 100 ? " ⭐" : ""}</small></button>`;
    const tile = (big, lab) => `<div class="pg-tile"><b>${big}</b><small>${lab}</small></div>`;
    const o = document.createElement("div"); o.className = "celebrate pg-wrap";
    o.innerHTML = `<div class="cel-card pg-card"><div class="pg-head"><h2>📈 My progress</h2><button class="pg-x" aria-label="Close">✕</button></div>
      <p class="cel-en">${LM.name} · everything stays on this phone</p>
      <div class="pg-tiles">${tile(kn.toLocaleString(), `words known · ${tot ? Math.round(100 * kn / tot) : 0}% of ${tot.toLocaleString()}`)}${tile(g.xp.toLocaleString(), `points · ${RANKS[r]}`)}
        ${tile(allTry ? Math.round(100 * allOk / allTry) + "%" : "–", "answers right")}${tile(active, active === 1 ? "day practiced" : "days practiced")}
        ${tile(goalDays, "goal days")}${tile(g.best || 0, "best combo")}</div>
      <h3 class="pg-h">Last 30 days <small>right answers · line = your goal (${GOAL})</small></h3>
      <svg class="pg-chart" viewBox="0 0 ${W} ${H + 2}" role="img" aria-label="Right answers per day for the last 30 days">${bars}<line x1="0" x2="${W}" y1="${gy}" y2="${gy}" /></svg>
      <div class="pg-axis"><small>${days[0].k.slice(5)}</small><small>today</small></div>
      <p class="pg-week">This week <b>${thisWk}</b> right · last week <b>${lastWk}</b>${lastWk && thisWk > lastWk ? " · up 🌱" : ""}</p>
      <p class="pg-week">${STEP[r + 1] ? `<b>${STEP[r + 1] - g.xp}</b> points to ${RANKS[r + 1]} (${RANK_EN[r + 1]})` : "Top rank reached 👑"}</p>
      <h3 class="pg-h">Your sets <small>closest to done first · tap to practice</small></h3>
      <div class="pg-sets">${started.length ? started.map(row).join("") : `<p class="pg-empty">Practice any set and it shows up here.</p>`}</div>
      ${rest.length ? `<details class="pg-more"><summary>Not started yet (${rest.length})</summary><div class="pg-sets">${rest.map(row).join("")}</div></details>` : ""}
      </div>`;
    o.onclick = e => { if (e.target === o || e.target.closest(".pg-x") || e.target.closest(".pg-set")) o.remove(); };
    document.body.appendChild(o);
  };
})();
(() => { // draw quests now and whenever the homepage or a language home is drawn
  ["openHub", "drawHome"].forEach(n => { const f = window[n]; if (typeof f === "function") window[n] = function () { const r = f.apply(this, arguments); drawQuests(); return r; }; });
  drawQuests();

})();
