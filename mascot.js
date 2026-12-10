// Magnus the ram: Kinword's mascot (white wool, black curled horns, red scarf). Named after the boy this app was made for.
// mascot(pose) returns an SVG string. Poses: "hi" (wave), "cheer" (jump), "think", "sleep", "sad" (gentle, never scolding).
(() => {
  const W = "#ffffff", WS = "#e7e9f2", INK = "#1c1d2b", HORN = "#23232e", HORN2 = "#4a4a5c", PINK = "#ff9db2", RED = "#d7263d";
  const wool = (cx, cy, r, n, f, seed) => { let s = "", k = seed; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; k = (k * 16807) % 2147483647; const rr = r * (0.9 + (k % 100) / 500); s += `<circle cx="${(cx + Math.cos(a) * r * .82).toFixed(1)}" cy="${(cy + Math.sin(a) * r * .72).toFixed(1)}" r="${(rr * .42).toFixed(1)}" fill="${f}"/>`; } return s; };
  const horn = (x, flip) => `<g transform="translate(${x} 34) scale(${flip} 1)"><path d="M0 0 C-14 -10 -30 0 -27 15 C-25 26 -12 28 -9 19 C-7 12 -14 9 -17 13" fill="none" stroke="${HORN}" stroke-width="9" stroke-linecap="round"/><path d="M-4 -3 C-14 -8 -26 0 -24 12" fill="none" stroke="${HORN2}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>`;
  window.mascot = (pose = "hi", size = 120) => {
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
        </g>
      </g>${extra}</svg>`;
  };
})();
