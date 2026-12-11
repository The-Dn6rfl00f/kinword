// ===== Øving (Practice mode): levels, set picker, 5 activities =====
// Uses helpers from index.html: WORDS, CATS, cat, pic, hasPicture, speak, sayOf, show, store, save, prog, today, esc, $, tone, catIcon, confetti, pref
(function () {
  const LEVELS = [
    { id: "fro", no: LM.levels[0][1], en: LM.levels[0][2], icon: "🌱", desc: "First words. Pictures and 3 choices.", band: [0, 10], choices: 3 },
    { id: "spire", no: LM.levels[1][1], en: LM.levels[1][2], icon: "🌿", desc: `Everyday words. ${LM.en} → English, 4 choices.`, band: [0, 40], choices: 4 },
    { id: "tre", no: LM.levels[2][1], en: LM.levels[2][2], icon: "🌳", desc: `English → ${LM.en}, listening, short sentences.`, band: [25, 90], choices: 4 },
    { id: "ygg", no: LM.levels[3][1], en: LM.levels[3][2], icon: LM.levels[3][0], desc: "Listen only, close look-alikes, longer sentences.", band: [50, 9999], choices: 5 },
  ];
  const ACTS = [
    { id: "cards", no: "Flashcards", desc: "Flip, rate, repeat. Spaced repetition.", icon: "🃏" },
    { id: "match", no: "Picture match", desc: "Drag the right word onto the picture.", icon: "🖼️" },
    { id: "quiz", no: "Quiz", desc: "10 quick questions. Read, listen, choose.", icon: "❓" },
    { id: "build", no: "Build a sentence", desc: "Put the words in the right order.", icon: "🧩" },
    { id: "test", no: "Test", desc: "15 mixed questions. 80% passes.", icon: "🏅" },
  ];
  const P = () => (store.practice = store.practice || { level: "fro", sets: [] });
  const lvl = () => LEVELS.find(l => l.id === P().level) || LEVELS[0];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // difficulty rank: beginner-path words (greetings, numbers, family, food…) are rank 0; others follow their set's order from 10 up
  const rankOf = (() => { const r = {}, c = {}; WORDS.forEach(w => { c[w.cat] = c[w.cat] || 0; const i = c[w.cat]++; r[w.id] = (typeof coreRank === "function" && coreRank(w) < 9999) ? 0 : 10 + i; }); return w => r[w.id]; })();
  const chosenSets = () => { const s = P().sets.filter(id => cat(id)); return s.length ? s : CATS.filter(c => !c.adultOnly).map(c => c.id); };
  function pool(filter) {
    const sets = chosenSets(), [a, b] = lvl().band;
    const all = WORDS.filter(w => sets.includes(w.cat) && (!filter || filter(w)));
    // widen the band step by step if the chosen sets are too small (never jump straight to everything)
    for (let hi = b; hi < 2000; hi += 20) { const band = all.filter(w => rankOf(w) >= a && rankOf(w) < hi); if (band.length >= 12) return band; }
    return all;
  }
  // Japanese beginners can't read kanji yet: show the kana reading under it (not on the top level)
  window.kanaLine = (w, always) => (LANG === "ja" && w.kana && w.kana !== w.no && (always || (store.practice || {}).level !== "ygg")) ? `<small class="kana-r">${w.kana}</small>` : "";
  const isPhrase = w => LANG === "ja" ? /[すかねよ。？！?!]$/.test(w.no) && w.no.length >= 4 : w.no.trim().split(/\s+/).length >= 2;
  // Japanese has no spaces: cut before particles that follow kanji/katakana, and before polite endings
  const jaTiles = s => s.replace(/[。？！?!、]/g, "").replace(/([\u4e00-\u9fff\u30a0-\u30ffー])(は|が|を|に|で(?!す|し)|へ|と|も|から|まで)(?=[^\s])/g, "$1 $2 ").replace(/(?<=[ぁ-ん])(は|を|が|で(?!す)|も)(?=[\u4e00-\u9fff\u30a0-\u30ff])/g, " $1 ").replace(/(です|ます|ません|ください|でした|ましょう)(か?)$/, " $1$2").trim().split(/\s+/);
  const tilesOf = w => w.tiles ? w.tiles.split("|") : LANG === "ja" ? jaTiles(w.no) : w.no.replace(/[!?.,¡¿]/g, "").trim().split(/\s+/);
  const SENT_SETS = ["sentences", "phrases", "daily", "talk", "restaurant", "shopping", "travel", "emergency", "business", "love", "feelings", "small", "health", "school", "city"];
  const isSentence = w => isPhrase(w) && tilesOf(w).length >= 2 && (/[?!.。？！]$/.test(w.no.trim()) || SENT_SETS.includes(w.cat) || LANG === "ja");
  const words1 = w => !isPhrase(w);

  // ---------- hub ----------
  window.openPractice = function () {
    stopTimer();
    const p = P(), L = lvl();
    $("lvlPick").innerHTML = LEVELS.map(l => `<button class="lvl ${l.id === p.level ? "on" : ""}" onclick="setLevel('${l.id}')"><span class="li">${l.icon}</span><b>${l.no}</b><small>${l.en}</small><span class="ld">${l.desc}</span></button>`).join("");
    const sets = CATS.filter(c => !c.adultOnly || p.sets.includes(c.id) || true);
    $("setPick").innerHTML = `<button class="pchip ${p.sets.length ? "" : "on"}" onclick="pickSet('all')">All sets</button>` +
      sets.map(c => `<button class="pchip ${p.sets.includes(c.id) ? "on" : ""} ${c.adultOnly ? "spicy" : ""}" onclick="pickSet('${c.id}')">${c.no}</button>`).join("");
    const n = pool().length;
    $("poolInfo").textContent = `${L.icon} ${L.no} · ${p.sets.length ? p.sets.length + " sets" : "all sets"} · ${n} words to practice`;
    $("actList").innerHTML = ACTS.map(a => `<button class="mode act" onclick="startAct('${a.id}')"><span class="e">${a.icon}</span><span><h2>${a.no}</h2><p>${a.desc}</p></span><span class="go"><svg class="ic"><use href="#i-next"/></svg></span></button>`).join("");
    show("practice");
  };
  window.setLevel = id => { P().level = id; save(); openPractice(); };
  window.pickSet = id => { const p = P(); if (id === "all") p.sets = []; else p.sets = p.sets.includes(id) ? p.sets.filter(x => x !== id) : p.sets.concat(id); save(); openPractice(); };

  // ---------- shared play screen ----------
  let S = null; // current run
  function begin(title, rounds, render) {
    S = { title, rounds, i: 0, right: 0, missed: [], render };
    $("pTitle").textContent = title; show("pplay"); next();
  }
  function next() {
    stopTimer();
    if (S.i >= S.rounds.length) return finish();
    $("pSub").textContent = `${S.i + 1} of ${S.rounds.length} · ${lvl().icon} ${lvl().no}`;
    $("pDots").innerHTML = S.rounds.map((_, k) => `<i class="${k < S.i ? "on" : k === S.i ? "cur" : ""}"></i>`).join("");
    $("pFeed").className = "pfeed"; $("pFeed").innerHTML = "";
    S.render(S.rounds[S.i]);
  }
  function result(ok, w, msg) {
    if (window.gameHit) gameHit(ok);
    if (ok && S.act === "build" && window.gameEvent) gameEvent("sentence");
    if (ok) S.right++; else if (w) { S.missed.push(w); const p = prog(w) || { box: 0 }; p.box = 0; p.due = today(); store.progress[w.id] = p; save(); }
    $("pFeed").className = "pfeed " + (ok ? "good" : "bad");
    $("pFeed").innerHTML = (window.mascot ? `<span class="pf-mag" aria-hidden="true">${mascot(ok ? "cheer" : "think", 54)}</span>` : "") + `<span class="pf-txt"><span>${ok ? "✓ " + LM.right + "!" : "✗ " + LM.notquite + "."} ${msg || ""}</span>${w && window.sayChip ? `<span><b>${w.no}</b> · ${w.en}</span>` + sayChip(w) : ""}</span>` + `<button class="btn ${ok ? "green" : "orange"}" onclick="pNext()">${S.i + 1 < S.rounds.length ? "Next" : "See result"}</button>`;
    if (pref("auto") === "on" && w) speak(w.no);
  }
  window.pNext = () => { S.i++; next(); };
  function finish() {
    const pct = Math.round(100 * S.right / S.rounds.length), pass = pct >= 80;
    if (window.gameEvent && S.right === S.rounds.length && S.rounds.length >= 6) gameEvent("perfect");
    if (window.gameEvent) gameEvent("finished", S.act);
    $("pDots").innerHTML = S.rounds.map(() => `<i class="on"></i>`).join(""); $("pSub").textContent = "Done";
    $("pArea").innerHTML = `<div class="done"><div class="mascot-spot">${window.mascot ? mascot(pass ? "cheer" : "think", 110) : ""}</div><h2>${S.right} / ${S.rounds.length}</h2>
      <p>${pct}% · ${pass ? LM.passed + "! (Passed)" : LM.goodjob[0] + "! (" + LM.goodjob[1] + ".) Keep practicing."}</p>
      ${S.missed.length ? `<p class="miss-h">Practice these again (added to your flashcards):</p><div class="miss">${S.missed.map(w => `<button class="pchip" onclick="speak('${esc(w.no).replace(/'/g, "\\'")}')"><b>${w.no}</b> · ${w.en}</button>`).join("")}</div>` : ""}
      <div class="row"><button class="btn ghost" onclick="openPractice()">Back to ${LM.practice}</button><button class="btn pink" onclick="startAct('${S.act}')">Again</button></div></div>`;
    $("pFeed").className = "pfeed"; $("pFeed").innerHTML = "";
    if (pass) confetti();
  }
  // Wrong answers that are easy to mix up: same group first, then same set, similar spelling and length.
  const opts = (w, n, from, key = "en", easy = false) => {
    const pool = easy ? from : WORDS.filter(x => !x.noChild || w.noChild || cat(x.cat) === cat(w.cat));
    const a = w[key].toLowerCase(), score = x => {
      const b = x[key].toLowerCase(); let s = Math.random() * 1.5;
      if (x.sub && x.sub === w.sub) s += 6; if (x.cat === w.cat) s += 3;
      if (b[0] === a[0]) s += 2; if (Math.abs(b.length - a.length) <= 2) s += 1; if (b.slice(-2) === a.slice(-2)) s += 1;
      if (isPhrase(x) !== isPhrase(w)) s -= 4; return s; };
    const core = s => String(s).toLowerCase().replace(/\s*\(.*?\)\s*/g, " ").split(/[\/,;]/)[0].replace(/[!?.…¡¿。！？]/g, "").trim();
    const same = x => core(x.en) === core(w.en) || core(x.no) === core(w.no);
    const cands = pool.filter(x => x.id !== w.id && x[key].toLowerCase() !== a && !same(x)).map(x => [score(x), x]).sort((p, q) => q[0] - p[0]);
    const picked = []; for (const [, x] of cands) { if (picked.length >= n - 1) break; if (!picked.some(y => y[key].toLowerCase() === x[key].toLowerCase())) picked.push(x); }
    return shuffle([w].concat(picked));
  };

  // ---------- activities ----------
  window.startAct = function (id) {
    const L = lvl();
    if (window.gameEvent) gameEvent("played", id.split(":")[0]);
    if (id === "cards") return startAdult(null, pool(), `${L.icon} ${L.no} flashcards`);
    if (id === "match") return startMatch();
    if (id.startsWith("match:")) return startMatch(id.slice(6));
    if (id === "quiz") return startQuiz(10, false);
    if (id === "build") return startBuild();
    if (id === "test") return startQuiz(15, true);
  };

  // Picture match: 1 picture, 3 words (1 right + 2 random). Drag a word onto the picture (or tap it).
  const DIFF = {
    easy: { no: "Easy", en: "Lett", icon: "🐢", rounds: 8, choices: 3, secs: 0, desc: "8 pictures · 3 words · no timer" },
    medium: { no: "Medium", en: "Middels", icon: "🦊", rounds: 12, choices: 4, secs: 10, desc: "12 pictures · 4 words · 10 seconds each" },
    hard: { no: "Hard", en: "Vanskelig", icon: "🐺", rounds: 20, choices: 5, secs: 6, desc: "20 pictures · 5 words · 6 seconds each" },
  };
  // the level names in the language being learned (was Norwegian for every language)
  const DIFF_L = { no: { easy: "Lett", medium: "Middels", hard: "Vanskelig" }, fr: { easy: "Facile", medium: "Moyen", hard: "Difficile" },
    es: { easy: "Fácil", medium: "Medio", hard: "Difícil" }, de: { easy: "Leicht", medium: "Mittel", hard: "Schwer" }, it: { easy: "Facile", medium: "Medio", hard: "Difficile" },
    ja: { easy: "かんたん", medium: "ふつう", hard: "むずかしい" }, pt: { easy: "Fácil", medium: "Médio", hard: "Difícil" }, nl: { easy: "Makkelijk", medium: "Gemiddeld", hard: "Moeilijk" },
    ro: { easy: "Ușor", medium: "Mediu", hard: "Greu" }, ru: { easy: "Легко", medium: "Средне", hard: "Сложно" },
    sv: { easy: "Lätt", medium: "Medel", hard: "Svår" }, ko: { easy: "쉬움", medium: "보통", hard: "어려움" } };
  let timer = null;
  const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
  function startMatch(d) {
    stopTimer();
    if (!d) {
      S = null; $("pTitle").textContent = "Picture match"; $("pSub").textContent = "Pick a speed"; $("pDots").innerHTML = ""; $("pFeed").className = "pfeed"; $("pFeed").innerHTML = "";
      $("pArea").innerHTML = `<p class="qq">How fast do you want to go?</p><div class="qopts">${Object.entries(DIFF).map(([k, v]) =>
        `<button class="qopt diff" onclick="startAct('match:${k}')"><span class="di">${v.icon}</span><span><b>${v.no}</b> <small>${(DIFF_L[typeof LANG !== "undefined" ? LANG : "no"] || DIFF_L.no)[k]}</small><br><small>${v.desc}</small></span></button>`).join("")}</div>`;
      return show("pplay");
    }
    const D = DIFF[d];
    let src = pool(w => hasPicture(w) && words1(w));
    if (src.length < D.rounds) src = WORDS.filter(w => chosenSets().includes(w.cat) && hasPicture(w) && words1(w));
    if (src.length < 3) return alert("These sets have too few pictures. Pick more sets.");
    begin(`Picture match · ${D.no}`, shuffle(src).slice(0, D.rounds), w => {
      S.firstTry = true;
      const choices = opts(w, D.choices, src, "no");
      $("pArea").innerHTML = (D.secs ? `<div class="tbar"><i id="tFill"></i><span id="tNum">${D.secs}</span></div>` : "") + `<p class="phint">Drag the right word onto the picture</p>
        <div class="drop" id="dropZone">${pic(w)}</div>
        <div class="dragrow">${choices.map(c => `<button class="dchip" data-id="${esc(c.id)}">${c.no}${kanaLine(c)}</button>`).join("")}</div>`;
      armDrag(w, choices);
      if (D.secs) {
        const t0 = Date.now();
        timer = setInterval(() => {
          const left = Math.max(0, D.secs - (Date.now() - t0) / 1000);
          const f = $("tFill"); if (!f) return stopTimer();
          f.style.width = (100 * left / D.secs) + "%"; f.classList.toggle("low", left < D.secs * .34); $("tNum").textContent = Math.ceil(left);
          if (left <= 0) { stopTimer(); document.querySelectorAll(".dchip").forEach(c => { c.disabled = true; if (c.dataset.id === w.id) c.classList.add("right"); });
            result(false, w, `Time's up! It's <b>${w.no}</b> = ${w.en}.`); }
        }, 100);
      }
    });
    S.act = "match:" + d;
  }
  function armDrag(w, choices) {
    const zone = $("dropZone");
    document.querySelectorAll(".dchip").forEach(chip => {
      let ghost = null, sx = 0, sy = 0, moved = false;
      chip.addEventListener("pointerdown", e => { if (chip.disabled) return; sx = e.clientX; sy = e.clientY; moved = false; chip.setPointerCapture(e.pointerId); });
      chip.addEventListener("pointermove", e => {
        if (!chip.hasPointerCapture(e.pointerId)) return;
        if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 8) return;
        if (!ghost) { moved = true; ghost = chip.cloneNode(true); ghost.className = "dchip ghost"; document.body.appendChild(ghost); chip.classList.add("lift"); }
        ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px";
        const r = zone.getBoundingClientRect(); zone.classList.toggle("over", e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom);
      });
      const end = e => {
        if (!chip.hasPointerCapture || !chip.hasPointerCapture(e.pointerId)) { if (!moved) return; }
        const r = zone.getBoundingClientRect(), inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
        if (ghost) { ghost.remove(); ghost = null; } chip.classList.remove("lift"); zone.classList.remove("over");
        if (!moved || inside) choose(chip, w);
      };
      chip.addEventListener("pointerup", end);
      chip.addEventListener("pointercancel", () => { if (ghost) ghost.remove(); ghost = null; chip.classList.remove("lift"); zone.classList.remove("over"); });
    });
  }
  function choose(chip, w) {
    if (chip.disabled || $("pFeed").classList.contains("good")) return;
    const ok = chip.dataset.id === w.id;
    if (ok) { stopTimer(); chip.classList.add("right"); $("dropZone").classList.add("hit"); document.querySelectorAll(".dchip").forEach(c => c.disabled = true);
      result(S.firstTry, w, S.firstTry ? `<b>${w.no}</b> = ${w.en}` : `It's <b>${w.no}</b> = ${w.en}. Added to your flashcards.`); }
    else { chip.classList.add("wrong"); chip.disabled = true; S.firstTry = false; speak(chip.textContent); }
  }

  // Quiz / Test: question types depend on the level.
  function startQuiz(n, isTest) {
    const L = lvl(); let src = pool(words1); if (src.length < 4) src = WORDS.filter(w => chosenSets().includes(w.cat) && words1(w));
    const types = { fro: ["pic2no", "no2en"], spire: ["no2en", "pic2no", "listen2en"], tre: ["en2no", "listen2no", "no2en"], ygg: ["listen2en", "en2no", "listen2no"] }[L.id];
    const rounds = shuffle(src).slice(0, n).map((w, k) => ({ w, t: types[k % types.length] }));
    if (isTest) { const ph = shuffle(pool(isPhrase)).slice(0, 3); ph.forEach((w, k) => rounds.splice(4 + k * 4, 0, { w, t: "build" })); rounds.length = Math.min(rounds.length, n); }
    begin(isTest ? "Test" : "Quiz", rounds, r => r.t === "build" ? renderBuild(r.w) : renderQ(r.w, r.t, src));
    S.act = isTest ? "test" : "quiz";
  }
  function renderQ(w, t, src) {
    if (t === "pic2no" && !hasPicture(w)) t = "no2en";
    const key = t.endsWith("2en") ? "en" : "no", choices = opts(w, lvl().choices, src, key, lvl().id === "fro");
    const prompt = { pic2no: `<div class="qpic">${pic(w)}</div><p class="qq">What is this in ${LM.en}?</p>`,
      no2en: `<p class="qq">What does this mean?</p><div class="qword">${w.no}</div><div class="sayit">${sayOf(w)}</div>`,
      en2no: `<p class="qq">How do you say this in ${LM.en}?</p><div class="qword en">${w.en}</div>`,
      listen2en: `<p class="qq">Listen. What does it mean?</p><button class="speak big" onclick="speak(S_w())">🔊</button>`,
      listen2no: `<p class="qq">Listen. Which word did you hear?</p><button class="speak big" onclick="speak(S_w())">🔊</button>` }[t];
    window.S_w = () => w.no;
    $("pArea").innerHTML = prompt + `<div class="qopts">${choices.map(c => `<button class="qopt" data-id="${esc(c.id)}">${c[key]}${key === "no" ? kanaLine(c) : ""}</button>`).join("")}</div>`;
    if (t.startsWith("listen") || (t === "pic2no" && pref("auto") === "on")) setTimeout(() => speak(w.no), 250);
    document.querySelectorAll(".qopt").forEach(b => b.onclick = () => {
      if ($("pFeed").classList.contains("good") || $("pFeed").classList.contains("bad")) return;
      const ok = b.dataset.id === w.id;
      document.querySelectorAll(".qopt").forEach(x => { x.disabled = true; if (x.dataset.id === w.id) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      result(ok, w, `<b>${w.no}</b> = ${w.en}`);
    });
  }

  // Build a sentence: tap the words in order.
  function startBuild() {
    const L = lvl(), [mn, mx] = { fro: [2, 3], spire: [2, 4], tre: [3, 5], ygg: [4, 9] }[L.id];
    const len = w => tilesOf(w).length;
    let src = WORDS.filter(w => chosenSets().includes(w.cat) && isSentence(w) && !cat(w.cat).adultOnly && len(w) >= mn && len(w) <= mx);
    if (src.length < 5) src = WORDS.filter(w => isSentence(w) && !cat(w.cat).adultOnly && len(w) >= mn && len(w) <= mx);
    if (src.length < 3) src = WORDS.filter(w => isSentence(w) && !cat(w.cat).adultOnly && len(w) >= 2);
    begin("Build a sentence", shuffle(src).slice(0, 6), renderBuild);
    S.act = "build";
  }
  function renderBuild(w) {
    const target = tilesOf(w), extra = lvl().id === "ygg" ? shuffle(WORDS.filter(x => !isPhrase(x) && !target.includes(x.no))).slice(0, 2).map(x => x.no) : [];
    const tiles = shuffle(target.concat(extra));
    $("pArea").innerHTML = `<p class="qq">Build it in ${LM.en}:</p><div class="qword en">${w.en}</div>
      <div class="bline" id="bLine"></div><div class="btiles" id="bTiles">${tiles.map((t, k) => `<button class="btile" data-k="${k}">${t}</button>`).join("")}</div>
      <div class="row"><button class="btn ghost" onclick="bClear()">Clear</button><button class="btn pink" id="bCheck" onclick="bCheck()">Check</button></div>`;
    const line = $("bLine");
    document.querySelectorAll("#bTiles .btile").forEach(b => b.onclick = () => { if (b.classList.contains("used")) return; b.classList.add("used");
      const t = document.createElement("button"); t.className = "btile in"; t.textContent = b.textContent; t.dataset.k = b.dataset.k;
      t.onclick = () => { t.remove(); b.classList.remove("used"); }; line.appendChild(t); });
    window.bClear = () => { line.innerHTML = ""; document.querySelectorAll("#bTiles .btile").forEach(b => b.classList.remove("used")); };
    window.bCheck = () => {
      if ($("pFeed").classList.contains("good") || $("pFeed").classList.contains("bad")) return;
      const got = [...line.children].map(x => x.textContent).join(" ").toLowerCase(), want = target.join(" ").toLowerCase();
      $("bCheck").disabled = true; line.classList.add(got === want ? "right" : "wrong");
      result(got === want, w, `<b>${w.no}</b> = ${w.en}`);
    };
  }
})();
