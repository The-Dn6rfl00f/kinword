// Magnus the ram: Kinword's mascot (white wool, black curled horns, red scarf). Named after the boy this app was made for.
// mascot(pose) returns an SVG string. Poses: "hi" (wave), "cheer" (jump), "think", "sleep", "sad" (gentle, never scolding).
(() => {
  const W = "#ffffff", WS = "#e7e9f2", INK = "#1c1d2b", HORN = "#23232e", HORN2 = "#4a4a5c", PINK = "#ff9db2", RED = "#d7263d";
  const wool = (cx, cy, r, n, f, seed) => { let s = "", k = seed; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; k = (k * 16807) % 2147483647; const rr = r * (0.9 + (k % 100) / 500); s += `<circle cx="${(cx + Math.cos(a) * r * .82).toFixed(1)}" cy="${(cy + Math.sin(a) * r * .72).toFixed(1)}" r="${(rr * .42).toFixed(1)}" fill="${f}"/>`; } return s; };
  const horn = (x, flip) => `<g transform="translate(${x} 34) scale(${flip} 1)"><path d="M0 0 C-14 -10 -30 0 -27 15 C-25 26 -12 28 -9 19 C-7 12 -14 9 -17 13" fill="none" stroke="${HORN}" stroke-width="9" stroke-linecap="round"/><path d="M-4 -3 C-14 -8 -26 0 -24 12" fill="none" stroke="${HORN2}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>`;
  const HAT = {
    no: `<path d="M44 26 q20 -26 40 0z" fill="#c8102e"/><rect x="42" y="23" width="44" height="7" rx="3.5" fill="#fff"/><path d="M50 23 h28" stroke="#1f3a8a" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="64" cy="4" r="5.5" fill="#fff"/>`,
    fr: `<ellipse cx="62" cy="19" rx="23" ry="8" fill="#1f2a5a" transform="rotate(-8 62 19)"/><path d="M60 11 q1 -5 4 -6" stroke="#1f2a5a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    es: `<g transform="translate(84 22)"><circle r="5" fill="#d7263d"/><circle cx="-5" cy="-3" r="4.5" fill="#e83e5a"/><circle cx="4" cy="-5" r="4.5" fill="#e83e5a"/><circle cx="-1" cy="4" r="4.5" fill="#c41e3a"/><circle r="2.4" fill="#ffd166"/><path d="M-6 6 q-6 4 -10 2" stroke="#2f7d3a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`,
    de: `<path d="M44 24 q4 -16 20 -17 q16 1 20 17z" fill="#3f6b3a"/><rect x="40" y="22" width="48" height="5" rx="2.5" fill="#2f5229"/><rect x="45" y="20" width="38" height="3" fill="#8a5a3a"/><path d="M80 20 q8 -14 3 -22 q-1 10 -5 20z" fill="#d7263d"/>`,
    it: `<ellipse cx="64" cy="23" rx="28" ry="5" fill="#e9c77b"/><rect x="48" y="11" width="32" height="12" rx="3" fill="#e9c77b"/><rect x="48" y="17" width="32" height="4" fill="#c8102e"/>`,
    ja: `<rect x="41" y="25" width="46" height="7" rx="3" fill="#fff" stroke="#e6e6ee"/><circle cx="64" cy="28.5" r="3.2" fill="#bc002d"/><path d="M86 28 l9 -4 M86 30 l8 4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
  };
  const PROP = {
    book: `<g transform="translate(86 84) rotate(-10)"><rect x="-4" y="-12" width="26" height="20" rx="3" fill="#d7263d"/><rect x="-2" y="-10" width="22" height="16" rx="2" fill="#fffaf2"/><path d="M9 -10 v16" stroke="#d7263d" stroke-width="1.6"/><path d="M1 -5 h6 M1 -1 h6 M11 -5 h6 M11 -1 h6" stroke="#9aa0b8" stroke-width="1.2"/></g>`,
    block: `<g transform="translate(90 84) rotate(8)"><rect x="-11" y="-11" width="22" height="22" rx="5" fill="#ffd166"/><rect x="-11" y="-11" width="22" height="22" rx="5" fill="none" stroke="#e0a526" stroke-width="2"/><text y="6" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="900" font-size="16" fill="#d7263d">A</text></g>`,
    shield: `<g transform="translate(92 88)"><circle r="14" fill="#8a5a3a"/><circle r="14" fill="none" stroke="#5a3a26" stroke-width="2.5"/><path d="M-14 0 h28 M0 -14 v28" stroke="#d7263d" stroke-width="4"/><circle r="4" fill="#c9ccd6"/></g><path d="M30 96 l-10 -30" stroke="#c9a46a" stroke-width="5" stroke-linecap="round"/><path d="M24 84 h10" stroke="#5a3a26" stroke-width="3.5" stroke-linecap="round"/>`,
    cup: `<g transform="translate(90 88)"><rect x="-9" y="-9" width="16" height="16" rx="3" fill="#fff" stroke="#d7263d" stroke-width="2"/><path d="M7 -5 q6 0 6 5 q0 5 -6 5" fill="none" stroke="#d7263d" stroke-width="2"/><path d="M-5 -14 q2 -3 0 -6 M0 -14 q2 -3 0 -6" stroke="#9aa0b8" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`,
    balloon: `<path d="M96 96 q-6 -22 4 -46" stroke="#9aa0b8" stroke-width="1.4" fill="none"/><ellipse cx="102" cy="36" rx="11" ry="13" fill="#d7263d"/><ellipse cx="98" cy="31" rx="3" ry="4" fill="#fff" opacity=".45"/>`,
    gear: `<g transform="translate(92 86)"><circle r="10" fill="none" stroke="#9aa0b8" stroke-width="5" stroke-dasharray="4 3.2"/><circle r="5.5" fill="#c9ccd6"/></g>`
  };
  window.mascot = (pose = "hi", size = 120, prop = "") => {
    const lang = typeof LANG !== "undefined" && document.documentElement.dataset.lang !== undefined && !(document.getElementById("hub") && !document.getElementById("hub").classList.contains("hidden")) ? LANG : "";
    const eyes = pose === "sleep" ? `<path d="M48 54 q5 4 10 0 M70 54 q5 4 10 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      : pose === "cheer" ? `<path d="M47 56 q6 -7 12 0 M69 56 q6 -7 12 0" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="53" cy="55" rx="5" ry="6.2" fill="${INK}"/><ellipse cx="75" cy="55" rx="5" ry="6.2" fill="${INK}"/><circle cx="55" cy="52.5" r="1.9" fill="#fff"/><circle cx="77" cy="52.5" r="1.9" fill="#fff"/>`;
    const mouth = pose === "sad" ? `<path d="M58 71 q6 -4 12 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : pose === "think" ? `<path d="M60 70 h8" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
      : `<path d="M57 67 q7 7 14 0" stroke="${INK}" stroke-width="2.4" fill="${pose === "cheer" ? "#9b2335" : "none"}" stroke-linecap="round"/>`;
    const armL = pose === "hi" ? `<path d="M34 92 q-12 -8 -10 -22" stroke="${WS}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="24" cy="68" r="5" fill="${INK}"/>`
      : pose === "cheer" ? `<path d="M36 88 q-14 -10 -14 -26" stroke="${WS}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="22" cy="60" r="5" fill="${INK}"/>` : "";
    const armR = pose === "cheer" ? `<path d="M92 88 q14 -10 14 -26" stroke="${WS}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="106" cy="60" r="5" fill="${INK}"/>`
      : pose === "think" ? `<path d="M88 96 q8 -10 -6 -24" stroke="${WS}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="80" cy="72" r="5" fill="${INK}"/>` : "";
    const extra = pose === "sleep" ? `<text x="96" y="30" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="14" fill="#7d6cff">z</text><text x="106" y="18" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="10" fill="#7d6cff">z</text>`
      : pose === "think" ? `<circle cx="100" cy="26" r="7" fill="#fff" stroke="${WS}"/><text x="100" y="30.5" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="11" fill="${INK}">?</text>`
      : pose === "cheer" ? `<path d="M18 30 l2 5 5 .5 -4 3 1.5 5 -4.5 -3 -4.5 3 1.5 -5 -4 -3 5 -.5z" fill="#ffd166"/><path d="M110 24 l1.6 4 4 .4 -3 2.4 1 4 -3.6 -2.3 -3.6 2.3 1 -4 -3 -2.4 4 -.4z" fill="#ffd166"/>` : "";
    return `<svg class="magnus m-${pose}" viewBox="0 0 128 128" width="${size}" height="${size}" role="img" aria-label="Magnus the ram"><title>Magnus the ram</title>
      <ellipse cx="64" cy="120" rx="30" ry="5" fill="#000" opacity=".12"/>
      <g class="m-body">
        <rect x="46" y="104" width="9" height="14" rx="4" fill="${INK}"/><rect x="73" y="104" width="9" height="14" rx="4" fill="${INK}"/>
        ${wool(64, 92, 30, 11, WS, 7)}<ellipse cx="64" cy="92" rx="27" ry="20" fill="${W}"/>${wool(64, 90, 22, 9, W, 3)}
        <path d="M44 80 q20 12 40 0 l-2 9 q-18 9 -36 0z" fill="${RED}"/><path d="M76 84 l6 16 -8 -2z" fill="${RED}"/>
        ${armL}${armR}
        <g class="m-head">
          ${wool(64, 38, 26, 10, WS, 11)}${wool(64, 36, 22, 9, W, 5)}
          <ellipse cx="38" cy="58" rx="10" ry="6" fill="${W}" transform="rotate(-25 38 58)"/><ellipse cx="90" cy="58" rx="10" ry="6" fill="${W}" transform="rotate(25 90 58)"/>
          <ellipse cx="38" cy="58" rx="5" ry="2.6" fill="${PINK}" transform="rotate(-25 38 58)" opacity=".7"/><ellipse cx="90" cy="58" rx="5" ry="2.6" fill="${PINK}" transform="rotate(25 90 58)" opacity=".7"/>
          ${horn(46, 1)}${horn(82, -1)}
          <ellipse cx="64" cy="58" rx="22" ry="21" fill="#fffaf2"/>
          ${eyes}<ellipse cx="46" cy="64" rx="4.5" ry="3" fill="${PINK}" opacity=".75"/><ellipse cx="82" cy="64" rx="4.5" ry="3" fill="${PINK}" opacity=".75"/>
          <path d="M60 62.5 q4 3 8 0" fill="${INK}"/>${mouth}
          ${HAT[lang] || ""}
        </g>
        ${PROP[prop] || ""}
      </g>${extra}</svg>`;
  };

  const lname = () => (typeof LM !== "undefined" && LM.en) ? LM.en : "the new language";
  const TIPS = [
    () => "Say each new word out loud. Your mouth remembers too!",
    () => "Five minutes every day works better than one long hour.",
    () => "Missed a word? No worries. It comes back tomorrow for another try.",
    () => `Point at things around the house and name them in ${lname()}!`,
    () => "Try Child mode together: tap a picture and say the word.",
    () => "Turn your phone sideways for bigger pictures.",
    () => "Tap a word twice quickly to hear it slowly. 🐢",
    () => "Not sure how to say a word? The blue guide under it spells out the sounds. The CAPITAL part is said strongest.",
    () => "Picture match on Hard is fast. Think you can beat it?",
    () => "Every word you learn is a little magic."
  ];
  window.magnusTip = () => TIPS[Math.floor(Math.random() * TIPS.length)]();
  // where Magnus appears, what he holds, and what he says
  const SPOTS = {
    home: ["hi", "", true],
    adultHub: ["think", "book", "Pick a set, or mix them all!"],
    childCats: ["cheer", "balloon", "Tap a picture with me!"],
    duel: ["hi", "shield", "Ready? Take turns. Best of luck!"],
    alpha: ["hi", "block", "Let's learn the letters!"],
    settings: ["hi", "cup", "Thanks for being here."],
    practice: ["think", "book", "Pick a game. I'll cheer you on!"]
  };
  const place = id => {
    const sec = document.getElementById(id), spot = SPOTS[id];
    if (!sec || !spot || sec.classList.contains("hidden")) return;
    let el = sec.querySelector(":scope > .mag-spot");
    if (!el) { el = document.createElement("div"); el.className = "mag-spot"; el.setAttribute("role", "button"); el.tabIndex = 0;
      const top = sec.querySelector(":scope > .top"); (top ? top.nextSibling : sec.firstChild) ? sec.insertBefore(el, top ? top.nextSibling : sec.firstChild) : sec.appendChild(el);
      el.onclick = () => { el.querySelector(".mag-say").textContent = magnusTip(); el.querySelector(".mag-pic").innerHTML = mascot("cheer", 64, spot[1]); setTimeout(() => el.querySelector(".mag-pic").innerHTML = mascot(spot[0], 64, spot[1]), 1400); }; }
    el.innerHTML = `<span class="mag-pic" aria-hidden="true">${mascot(spot[0], 64, spot[1])}</span><span class="mag-say">${spot[2] === true ? magnusTip() : spot[2]}</span>`;
  };
  const watch = () => Object.keys(SPOTS).forEach(id => { const s = document.getElementById(id); if (s) new MutationObserver(() => place(id)).observe(s, { attributes: true, attributeFilter: ["class"] }); place(id); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else setTimeout(watch, 0);
})();
