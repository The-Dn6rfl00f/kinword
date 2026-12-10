// ===== Game layer: points, ranks, combos, and the two-player Duel =====
(function () {
  const RANKS = LANG === "no" ? ["Lærling", "Speider", "Skald", "Høvding", "Jarl", "Konge"]
    : LANG === "fr" ? ["Apprenti", "Voyageur", "Poète", "Chevalier", "Duc", "Roi"]
    : LANG === "de" ? ["Lehrling", "Wanderer", "Dichter", "Ritter", "Herzog", "König"]
    : LANG === "it" ? ["Apprendista", "Viandante", "Poeta", "Cavaliere", "Duca", "Re"]
    : LANG === "ja" ? ["見習い", "旅人", "歌人", "侍", "大名", "将軍"]
    : LANG === "pt" ? ["Aprendiz", "Viajante", "Poeta", "Mestre", "Sábio", "Lenda"]
    : LANG === "nl" ? ["Leerling", "Reiziger", "Dichter", "Meester", "Wijze", "Legende"]
    : ["Aprendiz", "Viajero", "Poeta", "Caballero", "Duque", "Rey"];
  const RANK_EN = LANG === "no" ? ["Apprentice", "Scout", "Poet", "Chieftain", "Earl", "King"]
    : LANG === "ja" ? ["Apprentice", "Traveler", "Poet", "Samurai", "Feudal lord", "Shogun"]
    : LANG === "pt" || LANG === "nl" ? ["Apprentice", "Traveler", "Poet", "Master", "Sage", "Legend"]
    : ["Apprentice", "Traveler", "Poet", "Knight", "Duke", "King"];
  const STEP = [0, 200, 600, 1500, 3500, 7000];
  const G = () => (store.game = store.game || { xp: 0, best: 0 });
  let combo = 0;
  const rankOf = xp => { let i = 0; while (i + 1 < STEP.length && xp >= STEP[i + 1]) i++; return i; };
  window.gameHit = function (ok) {
    const g = G();
    try { const T = JSON.parse(localStorage.getItem("hjem.today") || "{}"), d = today(); if (ok) localStorage.setItem("hjem.today", JSON.stringify({ d, n: (T.d === d ? T.n : 0) + 1 })); } catch (e) {}
    if (!ok) { combo = 0; return; }
    combo++; const gain = 10 * Math.min(3, 1 + Math.floor(combo / 5));
    const before = rankOf(g.xp); g.xp += gain; g.best = Math.max(g.best, combo); save();
    toast(`+${gain}` + (combo >= 5 ? ` · combo ×${Math.min(3, 1 + Math.floor(combo / 5))} 🔥` : ""));
    if (rankOf(g.xp) > before) { setTimeout(() => toast(`New rank: ${RANKS[rankOf(g.xp)]} (${RANK_EN[rankOf(g.xp)]})!`, true), 700); confetti(); }
  };
  function toast(msg, big) {
    const t = document.createElement("div"); t.className = "xp-toast" + (big ? " big" : ""); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), big ? 2600 : 1100);
  }
  window.gameBar = function () {
    const g = G(), r = rankOf(g.xp), lo = STEP[r], hi = STEP[r + 1] || lo + 5000, pct = Math.round(100 * (g.xp - lo) / (hi - lo));
    return `<div class="xpbar"><div class="xp-r"><b>${RANKS[r]}</b><small>${RANK_EN[r]} · ${g.xp} points</small></div>
      <div class="xp-track"><i style="width:${pct}%"></i></div><small class="xp-next">${STEP[r + 1] ? (STEP[r + 1] - g.xp) + " to " + RANKS[r + 1] : "Top rank!"} · <u>how points work</u></small></div>`;
  };

  // ---------- the breakdown shown under Home > How points and ranks work ----------
  window.pointsInfo = function () {
    const g = G(), r = rankOf(g.xp);
    return `<ul>
      <li><b>+10 points</b> for every right answer: flashcards ("Got it"), quizzes, picture match, sentences and tests.</li>
      <li><b>Combo ×2</b> after 5 right in a row (20 each). <b>Combo ×3</b> after 10 in a row (30 each). One miss resets the combo.</li>
      <li>Wrong answers never take points away. Skipped cards score nothing.</li>
      <li><b>Duel</b> keeps its own score: 1 per right answer, 2 when a player is on a streak of 3 or more.</li>
      <li>Points are saved per language, on this phone. Your best combo so far: <b>${g.best || 0}</b>.</li></ul>
      <table class="ranks">${RANKS.map((n, i) => `<tr class="${i === r ? "me" : ""}"><td>${i + 1}</td><td><b>${n}</b> <small>${RANK_EN[i]}</small></td><td>${STEP[i].toLocaleString()}+ pts</td></tr>`).join("")}</table>
      <p class="hint">You: <b>${RANKS[r]}</b> with ${g.xp} points${STEP[r + 1] ? ", " + (STEP[r + 1] - g.xp) + " to " + RANKS[r + 1] : ""}.</p>`;
  };
  document.addEventListener("click", e => { if (e.target.closest(".xpbar")) { const d = document.getElementById("pointsHelp"); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "center" }); } } });
  document.addEventListener("toggle", e => { if (e.target.id === "pointsHelp" && e.target.open) document.getElementById("pointsInfo").innerHTML = pointsInfo(); }, true);

  // ---------- DUEL: two players, one phone, take turns naming the picture ----------
  let D = null;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  window.openDuel = function () {
    const sets = CATS.filter(c => !c.adultOnly && WORDS.some(w => w.cat === c.id && hasPicture(w)));
    $("duelSetup").innerHTML = `
      <div class="duel-names"><label>Player 1<input id="dn1" maxlength="14" value="${esc((store.duelNames || [])[0] || "Player 1")}"></label>
      <label>Player 2<input id="dn2" maxlength="14" value="${esc((store.duelNames || [])[1] || "Player 2")}"></label></div>
      <div class="label">Rounds each</div>
      <div class="seg" id="dRounds">${[5, 10, 15].map(n => `<button class="${n === 10 ? "on" : ""}" data-n="${n}">${n}</button>`).join("")}</div>
      <div class="label">Words from</div>
      <div class="pchips" id="dSets"><button class="pchip on" data-s="all">All sets</button>${sets.map(c => `<button class="pchip" data-s="${c.id}">${c.no}</button>`).join("")}</div>
      <button class="btn pink" onclick="startDuel()">Start the duel</button>`;
    $("dRounds").onclick = e => { const b = e.target.closest("button"); if (!b) return; $("dRounds").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); };
    $("dSets").onclick = e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.s === "all") $("dSets").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      else { b.classList.toggle("on"); $("dSets").querySelector('[data-s="all"]').classList.toggle("on", !$("dSets").querySelector('.on:not([data-s="all"])')); } };
    $("duelSetup").classList.remove("hidden"); $("duelPlay").classList.add("hidden");
    show("duel");
  };
  window.startDuel = function () {
    const names = [$("dn1").value.trim() || "Player 1", $("dn2").value.trim() || "Player 2"]; store.duelNames = names; save();
    const n = +$("dRounds").querySelector(".on").dataset.n;
    const picked = [...$("dSets").querySelectorAll('.on:not([data-s="all"])')].map(b => b.dataset.s);
    let src = WORDS.filter(w => !cat(w.cat).adultOnly && hasPicture(w) && (!picked.length || picked.includes(w.cat)));
    if (src.length < n * 2 + 4) src = WORDS.filter(w => !cat(w.cat).adultOnly && hasPicture(w));
    const qs = shuffle(src).slice(0, n * 2);
    D = { names, score: [0, 0], streak: [0, 0], i: 0, qs, src };
    $("duelSetup").classList.add("hidden"); $("duelPlay").classList.remove("hidden"); duelTurn();
  };
  function duelTurn() {
    if (D.i >= D.qs.length) return duelEnd();
    const p = D.i % 2, w = D.qs[D.i];
    const same = D.src.filter(x => x !== w && x.no !== w.no);
    const near = shuffle(same.filter(x => x.cat === w.cat)).slice(0, 2), rest = shuffle(same.filter(x => !near.includes(x))).slice(0, 3 - near.length);
    const choices = shuffle([w, ...near, ...rest]);
    $("duelPlay").innerHTML = `
      <div class="duel-score">${D.names.map((nm, k) => `<div class="ds ${k === p ? "turn" : ""}"><b>${esc(nm)}</b><span>${D.score[k]}</span></div>`).join('<i>vs</i>')}</div>
      <p class="duel-who">${esc(D.names[p])}'s turn · round ${Math.floor(D.i / 2) + 1} of ${D.qs.length / 2}</p>
      <div class="card duel-card"><div class="qpic">${pic(w)}</div><p class="qq">Which word is this?</p>
      <div class="qopts">${choices.map(c => `<button class="qopt" data-id="${esc(c.id)}">${c.no}</button>`).join("")}</div></div>
      <div class="pfeed" id="dFeed"></div>`;
    $("duelPlay").querySelectorAll(".qopt").forEach(b => b.onclick = () => {
      if ($("dFeed").textContent) return;
      const ok = b.dataset.id === w.id;
      $("duelPlay").querySelectorAll(".qopt").forEach(x => { x.disabled = true; if (x.dataset.id === w.id) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      if (ok) { D.streak[p]++; D.score[p] += D.streak[p] >= 3 ? 2 : 1; } else D.streak[p] = 0;
      speak(w.no);
      $("dFeed").className = "pfeed " + (ok ? "good" : "bad");
      $("dFeed").innerHTML = `<span class="pf-txt"><span>${ok ? "✓ " + LM.right + "!" + (D.streak[p] >= 3 ? " Hot streak: +2" : " +1") : "✗ It's " + w.no + " (" + w.en + ")"}</span>${window.sayChip ? sayChip(w) : ""}</span><button class="btn ${ok ? "green" : "orange"}" onclick="duelNext()">${D.i + 1 < D.qs.length ? "Pass to " + esc(D.names[1 - p]) : "See who won"}</button>`;
    });
  }
  window.duelNext = () => { D.i++; duelTurn(); };
  function duelEnd() {
    const [a, b] = D.score, win = a === b ? -1 : a > b ? 0 : 1;
    $("duelPlay").innerHTML = `<div class="card done"><div class="e">${win < 0 ? "🤝" : "🏆"}</div>
      <h2>${win < 0 ? "A tie!" : esc(D.names[win]) + " wins!"}</h2><p>${esc(D.names[0])} ${a} · ${esc(D.names[1])} ${b}</p>
      <div class="row"><button class="btn ghost" onclick="openDuel()">New duel</button><button class="btn pink" onclick="startDuel()">Rematch</button></div></div>`;
    if (win >= 0) confetti();
  }
  // game.js loads after Home is first drawn, so fill the points bar now
  const xb = document.getElementById("xpBox"); if (xb) xb.innerHTML = gameBar();
})();
