/* Wordstave brand art (v108). One vector drawing for every logo size and season, plus the homepage banner.
   The stabbur (Norwegian storehouse on stone stilts) keeps the family's words; its posts and braces form the rune ᛗ
   (Mannaz: "person, family", and M for the boy the app was made for). The door is a speech bubble. */
(function () {
  const SEASONS = {
    "winter-night": { sky: ["#0a0f2e", "#1c2360", "#3a3478"], aur: true, stars: true, snow: true, ground: ["#f4f7ff", "#c3cdef"], hill: "#2b2f6c", tree: "pine", star: true },
    "jul": { sky: ["#0b1030", "#1d2357", "#40306f"], aur: true, stars: true, snow: true, ground: ["#f6f8ff", "#c6cff0"], hill: "#2a2d68", tree: "pine", star: true, lights: true, flakes: true },
    "winter-dusk": { sky: ["#2a2468", "#7a4f9c", "#f2a3b3"], stars: true, snow: true, ground: ["#fff6f8", "#d9cbe6"], hill: "#5a4a8e", tree: "pine", star: true },
    "spring-day": { sky: ["#7ec8f2", "#b5e2f7", "#e8f7ff"], clouds: true, ground: ["#8fd16a", "#5aa84a"], hill: "#7cb7a0", tree: "birch", flowers: true },
    "spring-dusk": { sky: ["#3d4a9a", "#b98bc4", "#ffc9a8"], stars: true, ground: ["#7fc463", "#4d9443"], hill: "#6a6aa6", tree: "birch", flowers: true, star: true },
    "summer-midnight-sun": { sky: ["#5b6fc0", "#f0a6a0", "#ffd98a"], sun: "low", ground: ["#7dc35c", "#478f3f"], hill: "#7d77ae", tree: "birch", flowers: true, water: true },
    "summer-day": { sky: ["#4fb3ee", "#9ad8f6", "#e2f6ff"], sun: "high", clouds: true, ground: ["#86cc5f", "#4f9a43"], hill: "#6db39a", tree: "birch", flowers: true },
    "autumn-dusk": { sky: ["#3a2a6a", "#c0567a", "#ffb067"], moon: true, stars: true, ground: ["#d9a04a", "#a8692e"], hill: "#6b4a7e", tree: "autumn", leaves: true, star: true },
    "autumn-night": { sky: ["#0d1233", "#272a66", "#4a3a6e"], moon: true, stars: true, ground: ["#b98a46", "#7d5a2c"], hill: "#2f2d62", tree: "autumn", leaves: true, star: true }
  };
  const INK = "#3f2718", WOOD = "#f4e6c9", RED = "#d7263d", GOLD = "#ffd166";
  let uid = 0;

  // ---- the stabbur, drawn around (0,0) = ground centre; about 360 tall and 370 wide ----
  function stabbur(o = {}) {
    const id = "s" + (++uid);
    const logs = [-170, -151, -132, -113, -94, -75].map(y => `<path d="M-112 ${y}h224" stroke="#dcc49c" stroke-width="3"/>`).join("");
    const plank = [-300, -268, -236, -204].map(y => { const w = (338 + y) / 158 * 176 - 6; return `<path d="M${-w} ${y}h${2 * w}" stroke="#a8172c" stroke-width="3" opacity=".55"/>`; }).join("");
    let lights = "";
    if (o.lights) { const C = ["#ff5a5f", "#ffd166", "#3ee0a1", "#6cc3ff", "#ff9de2"]; for (let i = 0; i <= 14; i++) { const t = i / 14, side = i < 7 ? -1 : 1, u = side < 0 ? t * 2 : (t - .5) * 2; const x = side < 0 ? -176 + u * 176 : u * 176, y = side < 0 ? -180 - u * 158 : -338 + u * 158; const c = C[i % 5]; lights += `<circle cx="${x.toFixed(1)}" cy="${(y + 9).toFixed(1)}" r="10" fill="${c}" opacity=".35"/><circle cx="${x.toFixed(1)}" cy="${(y + 9).toFixed(1)}" r="5.5" fill="${c}"/>`; } }
    return `<g>
      <defs><linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4057"/><stop offset="1" stop-color="#b3112a"/></linearGradient>
        <radialGradient id="${id}g"><stop offset="0" stop-color="${GOLD}" stop-opacity=".75"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="0" cy="2" rx="150" ry="14" fill="#000" opacity=".18"/>
      ${[-96, 0, 96].map(x => `<rect x="${x - 12}" y="-40" width="24" height="40" rx="5" fill="#9aa3b8"/><rect x="${x - 12}" y="-40" width="9" height="40" rx="4" fill="#b8c0d2"/><rect x="${x - 22}" y="-50" width="44" height="12" rx="5" fill="#7c859c"/>`).join("")}
      <rect x="-126" y="-62" width="252" height="14" rx="4" fill="#5a3a26"/>
      <rect x="-112" y="-190" width="224" height="130" fill="${WOOD}"/>${logs}
      <path d="M-84 -190v128M84 -190v128" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
      <path d="M-84 -184L84 -112M84 -184L-84 -112" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="0" cy="-96" r="62" fill="url(#${id}g)"/>
      <path d="M-40 -120h80a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14h-48l-20 16 4-16h-16a14 14 0 0 1-14-14v-30a14 14 0 0 1 14-14z" fill="${GOLD}" stroke="#e0a92e" stroke-width="3"/>
      <circle cx="-20" cy="-91" r="7" fill="${RED}"/><circle cx="0" cy="-91" r="7" fill="#1f7a55"/><circle cx="20" cy="-91" r="7" fill="#1d2357"/>
      <path d="M0 -338L-176 -180H176Z" fill="url(#${id}r)"/>${plank}
      <path d="M-182 -186H182V-172H-182Z" fill="#8f0b1f"/>
      ${o.snow ? `<path d="M0 -352L-192 -180Q-188 -170 -176 -174L0 -326L176 -174Q188 -170 192 -180Z" fill="#fff"/><circle cx="-150" cy="-170" r="6" fill="#fff"/><circle cx="150" cy="-170" r="6" fill="#fff"/><circle cx="-120" cy="-168" r="4" fill="#fff"/>` : ""}
      <path d="M0 -334L-26 -376M0 -334L26 -376" stroke="#5a3a26" stroke-width="10" stroke-linecap="round"/><circle cx="-27" cy="-379" r="9" fill="${GOLD}"/><circle cx="27" cy="-379" r="9" fill="${GOLD}"/>
      ${lights}
    </g>`;
  }
  function pine(x, y, s, snow) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-14" width="10" height="16" fill="#3a2a20"/>
      <path d="M0 -130L-30 -82H-16L-44 -40H-26L-54 -10H54L26 -40H44L16 -82H30Z" fill="#1d5a45"/><path d="M0 -130L-30 -82H-16L-44 -40H-26L-54 -10H0Z" fill="#256e54"/>
      ${snow ? `<path d="M0 -130L-20 -98L-8 -102L0 -94L8 -102L20 -98ZM-16 -82L-30 -62L-18 -66L-8 -60L0 -68L8 -60L18 -66L30 -62L16 -82ZM-26 -40L-42 -22L-28 -26L-14 -20L0 -28L14 -20L28 -26L42 -22L26 -40Z" fill="#fff" opacity=".92"/>` : ""}</g>`;
  }
  function birch(x, y, s, flowers) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-96" width="12" height="96" rx="5" fill="#f4f1ea"/><path d="M-6 -76h6M2 -54h4M-6 -32h7M1 -14h5" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="-112" r="40" fill="#6dbb4f"/><circle cx="-22" cy="-96" r="26" fill="#5aa845"/><circle cx="24" cy="-100" r="28" fill="#7fca5c"/>${flowers ? `<circle cx="-14" cy="-120" r="5" fill="#fff"/><circle cx="16" cy="-108" r="5" fill="#ffd166"/>` : ""}</g>`;
  }
  function autumnTree(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-90" width="12" height="90" rx="5" fill="#5a3a26"/>
      <circle cx="0" cy="-108" r="40" fill="#e0782f"/><circle cx="-24" cy="-92" r="26" fill="#c8522a"/><circle cx="24" cy="-96" r="28" fill="#f0a23a"/></g>`;
  }
  const sparkle = (x, y, r, c = GOLD) => { const g = "sp" + (++uid); return `<g transform="translate(${x} ${y})"><defs><radialGradient id="${g}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle r="${r * 2.4}" fill="url(#${g})"/><path d="M0 ${-r}Q${r * .18} ${-r * .18} ${r} 0Q${r * .18} ${r * .18} 0 ${r}Q${-r * .18} ${r * .18} ${-r} 0Q${-r * .18} ${-r * .18} 0 ${-r}Z" fill="${c}"/></g>`; };
  function rnd(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

  // ---- the logo tile, 512 x 512 ----
  function logo(season = "winter-night", o = {}) {
    const S = SEASONS[season] || SEASONS["winter-night"], id = "w" + (++uid), r = rnd(7);
    const round = o.square ? 0 : 112;
    let stars = ""; if (S.stars) for (let i = 0; i < 34; i++) stars += `<circle cx="${(r() * 512).toFixed(0)}" cy="${(r() * 250).toFixed(0)}" r="${(1 + r() * 2.2).toFixed(1)}" fill="#fff" opacity="${(.45 + r() * .55).toFixed(2)}"/>`;
    let flakes = ""; if (S.flakes) for (let i = 0; i < 26; i++) flakes += `<circle cx="${(r() * 512).toFixed(0)}" cy="${(r() * 430).toFixed(0)}" r="${(2 + r() * 3).toFixed(1)}" fill="#fff" opacity=".85"/>`;
    let leaves = ""; if (S.leaves) for (let i = 0; i < 12; i++) leaves += `<ellipse cx="${(40 + r() * 430).toFixed(0)}" cy="${(140 + r() * 260).toFixed(0)}" rx="7" ry="4" fill="${["#e0782f", "#f0a23a", "#c8522a"][i % 3]}" transform="rotate(${(r() * 180).toFixed(0)} 0 0)" opacity=".9"/>`;
    const aur = S.aur ? `<g filter="url(#${id}b)" opacity=".85"><path d="M-40 170C80 90 180 200 300 120S470 60 560 110L560 160C460 110 400 200 300 175S100 150 -40 220Z" fill="url(#${id}a)"/><path d="M-40 110C100 60 200 130 330 80S480 40 560 60L560 90C470 70 400 130 320 115S100 100 -40 150Z" fill="url(#${id}a2)"/></g>` : "";
    const sun = S.sun === "low" ? `<circle cx="400" cy="356" r="60" fill="#fff0b8" opacity=".5"/><circle cx="400" cy="356" r="34" fill="#ffe08a"/>` : S.sun === "high" ? `<circle cx="410" cy="96" r="58" fill="#fff6c8" opacity=".45"/><circle cx="410" cy="96" r="36" fill="#ffe27a"/>` : "";
    const moon = S.moon ? `<circle cx="98" cy="98" r="44" fill="#fff6dc" opacity=".18"/><path d="M118 70a34 34 0 1 0 0 56a28 28 0 1 1 0-56z" fill="#fff3c9"/>` : "";
    const clouds = S.clouds ? `<g fill="#fff" opacity=".92"><ellipse cx="96" cy="112" rx="52" ry="20"/><ellipse cx="124" cy="98" rx="32" ry="22"/><ellipse cx="380" cy="168" rx="44" ry="16"/><ellipse cx="402" cy="156" rx="26" ry="18"/></g>` : "";
    const trees = S.tree === "pine" ? pine(70, 446, 1.05, S.snow) + pine(118, 452, .72, S.snow) + pine(444, 446, 1.1, S.snow) + pine(398, 454, .7, S.snow)
      : S.tree === "birch" ? birch(72, 450, .95, S.flowers) + birch(442, 448, 1.05, S.flowers) : autumnTree(70, 450, 1) + autumnTree(442, 448, 1.08);
    const flowers = S.flowers && !S.snow ? [[150, 470, "#fff"], [176, 482, "#ffd166"], [338, 476, "#ff9de2"], [364, 466, "#fff"], [210, 494, "#ffd166"], [312, 492, "#fff"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join("") : "";
    const water = S.water ? `<rect x="0" y="384" width="512" height="26" fill="#f6c58c" opacity=".55"/><path d="M200 392h112M220 402h72" stroke="#fff3c9" stroke-width="4" stroke-linecap="round" opacity=".8"/>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${o.size || 512}" height="${o.size || 512}">
      <defs><clipPath id="${id}c"><rect width="512" height="512" rx="${round}"/></clipPath>
        <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S.sky[0]}"/><stop offset=".55" stop-color="${S.sky[1]}"/><stop offset="1" stop-color="${S.sky[2]}"/></linearGradient>
        <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3ee0a1" stop-opacity="0"/><stop offset=".3" stop-color="#3ee0a1" stop-opacity=".9"/><stop offset=".7" stop-color="#5fd0ff" stop-opacity=".6"/><stop offset="1" stop-color="#9b7dff" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}a2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b7dff" stop-opacity="0"/><stop offset=".5" stop-color="#9b7dff" stop-opacity=".7"/><stop offset="1" stop-color="#3ee0a1" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S.ground[0]}"/><stop offset="1" stop-color="${S.ground[1]}"/></linearGradient>
        <linearGradient id="${id}sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <filter id="${id}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs>
      <g clip-path="url(#${id}c)">
        <rect width="512" height="512" fill="url(#${id}s)"/>${stars}${aur}${moon}${S.sun === "high" ? sun : ""}${clouds}
        <path d="M0 400L70 330L130 372L200 300L262 360L330 296L410 362L470 320L512 352V512H0Z" fill="${S.hill}" opacity=".85"/>
        ${S.snow ? `<path d="M200 300L222 320L212 322L200 314L188 324L180 320ZM330 296L352 316L340 318L330 310L318 320L310 316ZM70 330L88 346L70 344L56 346Z" fill="#fff" opacity=".85"/>` : ""}
        ${S.sun === "low" ? sun : ""}${water}
        <path d="M-10 448Q128 404 256 430T522 440V522H-10Z" fill="url(#${id}gr)"/>
        ${trees}
        <g transform="translate(256 462) scale(.98)">${stabbur({ snow: S.snow, lights: S.lights })}</g>
        ${flowers}${flakes}${leaves}
        ${S.star ? sparkle(420, 96, 24) : ""}
        <rect width="512" height="512" fill="url(#${id}sh)"/>
      </g>
      ${round ? `<rect x="1.5" y="1.5" width="509" height="509" rx="${round - 1}" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3"/>` : ""}
    </svg>`;
  }

  // ---- the homepage banner, 400 x 230 (fjord village at night, aurora overhead) ----
  function hero() {
    const r = rnd(3); let stars = "";
    for (let i = 0; i < 46; i++) { const x = (r() * 400).toFixed(0), y = (r() * 120).toFixed(0), s = (.5 + r() * 1.1).toFixed(1); stars += `<circle class="${i % 4 ? "" : "ws-tw"}" style="animation-delay:${(r() * 4).toFixed(1)}s" cx="${x}" cy="${y}" r="${s}" fill="#fff" opacity="${(.5 + r() * .5).toFixed(2)}"/>`; }
    const cottage = (x, y, s, roof, wall) => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle cx="0" cy="-22" r="34" fill="${GOLD}" opacity=".16"/>
      <rect x="-30" y="-44" width="60" height="44" fill="${wall}"/><path d="M-30 -30h60M-30 -16h60" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
      <path d="M-40 -42L0 -74L40 -42Z" fill="${roof}"/><path d="M-44 -40L0 -78L44 -40" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="16" y="-86" width="9" height="18" fill="#5a3a26"/><rect x="-20" y="-34" width="14" height="13" rx="2" fill="${GOLD}"/><rect x="4" y="-30" width="12" height="30" rx="2" fill="#ffb347"/></g>`;
    return `<svg class="hub-art ws-hero" viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b26"/><stop offset=".55" stop-color="#1b2160"/><stop offset="1" stop-color="#4a3a86"/></linearGradient>
        <linearGradient id="haur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3ee0a1" stop-opacity="0"/><stop offset=".3" stop-color="#3ee0a1" stop-opacity=".85"/><stop offset=".65" stop-color="#5fd0ff" stop-opacity=".55"/><stop offset="1" stop-color="#9b7dff" stop-opacity="0"/></linearGradient>
        <linearGradient id="haur2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b7dff" stop-opacity="0"/><stop offset=".55" stop-color="#b48cff" stop-opacity=".65"/><stop offset="1" stop-color="#3ee0a1" stop-opacity="0"/></linearGradient>
        <linearGradient id="hwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3480"/><stop offset="1" stop-color="#151a4a"/></linearGradient>
        <linearGradient id="hsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5f8ff"/><stop offset="1" stop-color="#b8c3ea"/></linearGradient>
        <linearGradient id="hmt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5aa6"/><stop offset="1" stop-color="#2c2d6c"/></linearGradient>
        <linearGradient id="hmt2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a84"/><stop offset="1" stop-color="#1c1e52"/></linearGradient>
        <filter id="hblur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
        <radialGradient id="hmoon"><stop offset="0" stop-color="#fff6dc" stop-opacity=".5"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="230" fill="url(#hsky)"/>${stars}
      <g class="kw-aur" filter="url(#hblur)"><path d="M-30 82C60 28 130 104 210 58S340 18 430 52L430 82C340 50 280 116 206 96S60 84 -30 122Z" fill="url(#haur)"/><path d="M-30 50C90 18 160 72 240 36S360 10 430 26L430 44C360 28 290 78 230 62S90 48 -30 74Z" fill="url(#haur2)"/></g>
      <circle cx="56" cy="40" r="26" fill="url(#hmoon)"/><path d="M62 26a15 15 0 1 0 0 28a12 12 0 1 1 0-28z" fill="#fff3c9"/>
      ${sparkle(338, 30, 9)}
      <path d="M0 150L38 112L62 126L104 88L150 136L190 124L214 140L236 120L276 96L318 132L352 108L400 138V176H0Z" fill="url(#hmt)"/>
      <path d="M104 88L118 102L110 104L104 98L96 106L90 104ZM276 96L292 112L282 112L276 106L268 114L262 110ZM352 108L364 120L354 120L346 116Z" fill="#eef2ff" opacity=".9"/>
      <path d="M0 162L52 134L96 156L140 140L170 160H230L262 138L312 158L360 140L400 158V180H0Z" fill="url(#hmt2)"/>
      <rect x="0" y="168" width="400" height="20" fill="url(#hwater)"/>
      <g stroke-linecap="round" opacity=".8"><path d="M60 174h40M180 178h44M300 175h36" stroke="#5fd0ff" stroke-width="1.6" opacity=".45"/><path d="M196 172v12M206 174v10" stroke="${GOLD}" stroke-width="2" opacity=".55"/><path d="M84 182h22M128 176h12M330 182h18" stroke="#fff" stroke-width="1.2" opacity=".35"/></g>
      <path d="M-10 196Q60 176 140 186T290 182T410 188V240H-10Z" fill="url(#hsnow)"/>
      ${cottage(92, 198, .62, "#c8102e", "#e9dcc4")}${cottage(312, 196, .58, "#1f7a55", "#e3d6bd")}
      ${pine(30, 206, .42, true)}${pine(56, 212, .3, true)}${pine(366, 204, .45, true)}${pine(388, 214, .32, true)}${pine(146, 208, .26, true)}${pine(262, 206, .28, true)}
      <g transform="translate(204 210) scale(.36)">${stabbur({ snow: true, lights: new Date().getMonth() === 11 })}</g>
      <path d="M-10 214Q110 202 210 212T410 208V240H-10Z" fill="#fff" opacity=".9"/>
      <g fill="#ffd166"><circle cx="160" cy="214" r="2.2"/><circle cx="250" cy="214" r="2.2"/></g><g fill="#ffd166" opacity=".25"><circle cx="160" cy="214" r="6"/><circle cx="250" cy="214" r="6"/></g>
      <g class="kw-bub" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="13" fill="#1d2357">
        <g transform="translate(18 92)"><rect width="44" height="22" rx="11" fill="#fff"/><text x="22" y="15.5" text-anchor="middle">Hi!</text></g>
        <g transform="translate(262 70)"><rect width="50" height="22" rx="11" fill="#ffd166"/><text x="25" y="15.5" text-anchor="middle">Hola</text></g>
        <g transform="translate(120 58)"><rect width="66" height="22" rx="11" fill="#fff"/><text x="33" y="15.5" text-anchor="middle">Bonjour</text></g>
        <g transform="translate(318 104)"><rect width="48" height="22" rx="11" fill="#3ee0a1"/><text x="24" y="15.5" text-anchor="middle">Ciao</text></g>
      </g>
    </svg>`;
  }

  window.WS_SEASONS = Object.keys(SEASONS);
  window.wsLogo = logo; window.wsHero = hero;
  window.wsLogoURL = (season, o) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(logo(season, o));

  // swap the old banner for the new one, if the homepage is on this page
  const old = document.querySelector("#hub .hub-art");
  if (old) old.outerHTML = hero();
})();
