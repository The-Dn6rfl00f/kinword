// Magnus the ram: Wordstave's mascot (white wool, black curled horns, red scarf). Named after the boy this app was made for.
// mascot(pose) returns an SVG string. Poses: "hi" (wave), "cheer" (jump), "think", "sleep", "sad" (gentle, never scolding).
(() => {
  const W = "#ffffff", WS = "#e7e9f2", INK = "#1c1d2b", HORN = "#23232e", HORN2 = "#4a4a5c", PINK = "#ff9db2", RED = "#d7263d";
  const wool = (cx, cy, r, n, f, seed) => { let s = "", k = seed; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; k = (k * 16807) % 2147483647; const rr = r * (0.9 + (k % 100) / 500); s += `<circle cx="${(cx + Math.cos(a) * r * .82).toFixed(1)}" cy="${(cy + Math.sin(a) * r * .72).toFixed(1)}" r="${(rr * .42).toFixed(1)}" fill="${f}"/>`; } return s; };
  // Strong ram horns (2026-12-10 revamp): thick at the head, tapering to a curled tip, with growth ridges.
  const horn = (x, flip) => { const seg = [["M0 0 Q-8 -15 -21 -13", 15], ["M-21 -13 Q-38 -11 -38 5", 13.5], ["M-38 5 Q-38 24 -27 31", 11.5], ["M-27 31 Q-16 37 -11 27", 8.5], ["M-11 27 Q-8 18 -16 18", 5.5]];
    const ridge = [[-9, -12, -7, -4], [-18, -18, -19, -8], [-29, -14, -24, -6], [-41, 2, -32, 4], [-40, 16, -31, 13], [-33, 30, -26, 23], [-21, 36, -21, 28]];
    return `<g transform="translate(${x} 34) scale(${flip} 1)">` + seg.map(([d, w]) => `<path d="${d}" fill="none" stroke="${HORN}" stroke-width="${w}" stroke-linecap="round"/>`).join("") +
      `<path d="M-3 -6 Q-10 -15 -21 -15 Q-34 -14 -36 -2" fill="none" stroke="${HORN2}" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>` +
      ridge.map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#3a3a4a" stroke-width="1.6" stroke-linecap="round"/>`).join("") + `</g>`; };
  // Scarf in each country's own colors (main, stripe). Only Norway keeps a hat: the knit lue is everyday winter wear there.
  const SCARF = { no: ["#d7263d", "#ffffff"], fr: ["#1f4fa8", "#ffffff"], es: ["#c60b1e", "#ffc400"], de: ["#1d1d1d", "#ffce00"], it: ["#008c45", "#ffffff"], ja: ["#ffffff", "#bc002d"], pt: ["#009b3a", "#fedf00"], nl: ["#ff7f00", "#21468b"], ro: ["#002b7f", "#fcd116"], ru: ["#b71c1c", "#f9a825"], sv: ["#006aa7", "#fecc00"], ko: ["#ffffff", "#cd2e3a"] };
  const HAT = {
    no: `<path d="M44 26 q20 -26 40 0z" fill="#c8102e"/><rect x="42" y="23" width="44" height="7" rx="3.5" fill="#fff"/><path d="M50 23 h28" stroke="#1f3a8a" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="64" cy="4" r="5.5" fill="#fff"/>`,
    ja: `<rect x="41" y="25" width="46" height="7" rx="3" fill="#fff" stroke="#e6e6ee"/><circle cx="64" cy="28.5" r="3.2" fill="#bc002d"/><path d="M86 28 l9 -4 M86 30 l8 4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
  };
  const PROP = {
    // things each country loves and is proud of (held on that language's home screen)
    pride_no: `<g transform="translate(92 86) rotate(-10)"><path d="M0 12 C-16 2 -14 -12 -6 -12 C-2 -12 0 -9 0 -7 C0 -9 2 -12 6 -12 C14 -12 16 2 0 12z" fill="#e8b04a" stroke="#b9802a" stroke-width="1.5"/><path d="M-9 -4 h18 M-8 2 h16 M-4 -10 v18 M4 -10 v18" stroke="#c98d33" stroke-width="1.1"/></g>`,
    pride_fr: `<g transform="translate(92 88) rotate(-15)"><path d="M-14 2 q14 -18 28 0 q-6 6 -14 6 q-8 0 -14 -6z" fill="#d99a3d" stroke="#a96a22" stroke-width="1.5"/><path d="M-6 -6 q2 6 0 12 M0 -8 v15 M6 -6 q-2 6 0 12" stroke="#a96a22" stroke-width="1.3" fill="none"/></g>`,
    pride_es: `<g transform="translate(92 86) rotate(20)"><rect x="-1.8" y="-22" width="3.6" height="18" rx="1.5" fill="#6b3a20"/><circle cy="2" r="8" fill="#d48a3a"/><circle cy="-6" r="6" fill="#d48a3a"/><circle cy="1" r="2.6" fill="#3a2210"/><path d="M-1 -22 v26 M1 -22 v26" stroke="#f4e6c8" stroke-width=".5"/></g>`,
    pride_de: `<g transform="translate(92 86)"><path d="M0 -12 c-12 0 -14 12 -6 14 c6 1 8 -8 6 -14 c-2 6 0 15 6 14 c8 -2 6 -14 -6 -14z M-6 2 l-6 8 M6 2 l6 8" fill="none" stroke="#8a4b1d" stroke-width="4.5" stroke-linecap="round"/><circle cx="-5" cy="-7" r=".9" fill="#fff"/><circle cx="4" cy="-4" r=".9" fill="#fff"/><circle cx="0" cy="3" r=".9" fill="#fff"/></g>`,
    pride_it: `<g transform="translate(92 86)"><path d="M-7 -2 l7 18 l7 -18z" fill="#e0a85a" stroke="#b07a32" stroke-width="1.2"/><path d="M-4 3 l7 -4 M-2 8 l5 -3" stroke="#b07a32" stroke-width="1"/><circle cy="-6" r="7.5" fill="#f6c9d6"/><circle cx="-4" cy="-11" r="5.5" fill="#bfe3c0"/><circle cx="4" cy="-11" r="5.5" fill="#fff3c4"/></g>`,
    pride_pt: `<g transform="translate(92 88)"><circle r="10" fill="#fff" stroke="#2a2a2a" stroke-width="1.4"/><path d="M0 -4 l4 3 -1.5 4.5 h-5 l-1.5 -4.5z" fill="#2a2a2a"/><path d="M0 -4 v-6 M4 -1 l6 -2 M2.5 3.5 l4 5 M-2.5 3.5 l-4 5 M-4 -1 l-6 -2" stroke="#2a2a2a" stroke-width="1.2"/></g>`,
    pride_ro: `<g transform="translate(92 84)"><path d="M-8 -10 C-2 -4 2 -14 8 -8 C2 -2 -2 6 -8 0" stroke="#d32f2f" stroke-width="2.2" fill="none"/><path d="M-8 -6 C-2 0 2 -10 8 -4" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M0 -2 v12" stroke="#d32f2f" stroke-width="1.4"/><path d="M0 10 c-5 -2 -6 4 0 8 c6 -4 5 -10 0 -8z" fill="#e53935" stroke="#2a2a2a" stroke-width=".8"/></g>`,
    pride_sv: `<g transform="translate(92 84)"><path d="M-9 4 C-9 -4 -6 -8 -2 -8 L0 -14 C3 -14 5 -11 4 -8 C8 -8 10 -4 9 0 L9 10 H5 V4 H-5 V10 H-9Z" fill="#c62828" stroke="#2a2a2a" stroke-width=".8"/><path d="M-6 0 c2 -2 4 -2 6 0 M1 0 c2 -2 4 -2 6 0" stroke="#fecc00" stroke-width="1.2" fill="none"/><circle cx="1.5" cy="-10" r=".9" fill="#fff"/></g>`,
    pride_ko: `<g transform="translate(92 82)"><rect x="-8" y="-12" width="16" height="20" fill="#fff" stroke="#2a2a2a" stroke-width=".9"/><circle cx="0" cy="-2" r="3.6" fill="#fdf3e4" stroke="#2a2a2a" stroke-width=".7"/><path d="M-8 -12 H8 V-8 H-8Z" fill="#cd2e3a"/><path d="M0 8 C-3 14 3 16 0 22" stroke="#2a2a2a" stroke-width=".8" fill="none"/></g>`,
    pride_ru: `<g transform="translate(92 84)"><path d="M0 -14 c-6 0 -8 5 -7 9 c-4 3 -5 9 -4 14 c1 5 5 8 11 8 c6 0 10 -3 11 -8 c1 -5 0 -11 -4 -14 c1 -4 -1 -9 -7 -9z" fill="#c62828" stroke="#2a2a2a" stroke-width="1"/><circle cx="0" cy="-7" r="4.2" fill="#f7dcc8" stroke="#2a2a2a" stroke-width=".8"/><path d="M-6 6 c3 3 9 3 12 0" stroke="#f9a825" stroke-width="2" fill="none"/><circle cx="0" cy="10" r="2.2" fill="#f9a825"/></g>`,
    pride_nl: `<g transform="translate(92 84)"><path d="M0 2 v18" stroke="#2f7d32" stroke-width="2.5"/><path d="M0 14 q-8 -2 -9 -9 q7 1 9 7z" fill="#3f9b45"/><path d="M-7 -8 q0 12 7 12 q7 0 7 -12 l-3.5 4 -3.5 -6 -3.5 6z" fill="#ff5a3c"/></g>`,
    pride_ja: `<g transform="translate(93 84)"><path d="M-15 -2 l13 -9 l3 13z" fill="#e8475f"/><path d="M15 -12 l-14 3 l1 11z" fill="#c41e3a"/><path d="M-2 -9 l3 11 l-6 8 z" fill="#a3172e"/><path d="M-15 -2 l-4 -7 l3 8z" fill="#c41e3a"/><path d="M1 2 l-5 8 h11z" fill="#ff8fa3"/></g>`,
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
    const armL = pose === "hi" ? `<path d="M34 92 q-12 -8 -10 -22" stroke="${WS}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="24" cy="68" r="5" fill="${INK}"/>`
      : pose === "cheer" ? `<path d="M36 88 q-14 -10 -14 -26" stroke="${WS}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="22" cy="60" r="5" fill="${INK}"/>` : "";
    const armR = pose === "cheer" ? `<path d="M92 88 q14 -10 14 -26" stroke="${WS}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="106" cy="60" r="5" fill="${INK}"/>`
      : pose === "think" ? `<path d="M88 96 q8 -10 -6 -24" stroke="${WS}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="80" cy="72" r="5" fill="${INK}"/>` : "";
    const extra = pose === "sleep" ? `<text x="96" y="30" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="14" fill="#7d6cff">z</text><text x="106" y="18" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="10" fill="#7d6cff">z</text>`
      : pose === "think" ? `<circle cx="100" cy="26" r="7" fill="#fff" stroke="${WS}"/><text x="100" y="30.5" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="11" fill="${INK}">?</text>`
      : pose === "cheer" ? `<path d="M18 30 l2 5 5 .5 -4 3 1.5 5 -4.5 -3 -4.5 3 1.5 -5 -4 -3 5 -.5z" fill="#ffd166"/><path d="M110 24 l1.6 4 4 .4 -3 2.4 1 4 -3.6 -2.3 -3.6 2.3 1 -4 -3 -2.4 4 -.4z" fill="#ffd166"/>` : "";
    return `<svg class="magnus m-${pose}" viewBox="0 0 128 128" width="${size}" height="${size}" role="img" aria-label="Magnus the ram"><title>Magnus the ram</title>
      <ellipse cx="64" cy="120" rx="30" ry="5" fill="#000" opacity=".12"/>
      <g class="m-body">
        <rect x="43" y="102" width="13" height="16" rx="5" fill="${WS}"/><rect x="72" y="102" width="13" height="16" rx="5" fill="${WS}"/><rect x="42" y="112" width="15" height="7" rx="3" fill="${INK}"/><rect x="71" y="112" width="15" height="7" rx="3" fill="${INK}"/>
        ${wool(64, 92, 34, 12, WS, 7)}<ellipse cx="64" cy="92" rx="31" ry="21" fill="${W}"/>${wool(64, 90, 25, 10, W, 3)}<path d="M57 92 q7 9 14 0 q-3 6 -7 6 q-4 0 -7 -6z" fill="${WS}"/>
        ${(() => { const c = SCARF[lang] || SCARF.no; return `<path d="M44 80 q20 12 40 0 l-2 9 q-18 9 -36 0z" fill="${c[0]}" stroke="${c[0] === "#ffffff" ? "#d9dbe6" : "none"}"/><path d="M47 85 q17 8 34 0" stroke="${c[1]}" stroke-width="2.2" fill="none"/><path d="M76 84 l6 16 -8 -2z" fill="${c[0]}"/><path d="M77.5 91 l3.5 1" stroke="${c[1]}" stroke-width="2"/>`; })()}
        ${armL}${armR}
        <g class="m-head">
          ${wool(64, 38, 26, 10, WS, 11)}${wool(64, 36, 22, 9, W, 5)}
          <ellipse cx="38" cy="58" rx="10" ry="6" fill="${W}" transform="rotate(-25 38 58)"/><ellipse cx="90" cy="58" rx="10" ry="6" fill="${W}" transform="rotate(25 90 58)"/>
          <ellipse cx="38" cy="58" rx="5" ry="2.6" fill="${PINK}" transform="rotate(-25 38 58)" opacity=".7"/><ellipse cx="90" cy="58" rx="5" ry="2.6" fill="${PINK}" transform="rotate(25 90 58)" opacity=".7"/>
          ${horn(46, 1)}${horn(82, -1)}
          <ellipse cx="64" cy="58" rx="22" ry="21" fill="#fffaf2"/>
          ${pose === "sleep" || pose === "sad" ? "" : `<path d="M46 45.5 q6 -2.5 12 1.5 M82 45.5 q-6 -2.5 -12 1.5" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`}${eyes}<ellipse cx="46" cy="64" rx="4.5" ry="3" fill="${PINK}" opacity=".75"/><ellipse cx="82" cy="64" rx="4.5" ry="3" fill="${PINK}" opacity=".75"/>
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
    () => "Turn your phone sideways to see more pictures at once.",
    () => "Tap 🔊 twice quickly to hear a word slowly. 🐢",
    () => "Not sure how to say a word? The blue guide under it spells out the sounds. The CAPITAL part is said strongest.",
    () => "Picture match on Hard is fast. Think you can beat it?",
    () => "Every word you learn is a little magic."
  ];
  window.magnusTip = () => TIPS[Math.floor(Math.random() * TIPS.length)]();
  // where Magnus appears, what he holds, and what he says
  const SPOTS = {
    home: ["hi", "", true],
    adultHub: ["think", "book", ["Pick a set, or mix them all!", "Each set is split into groups. Tap a group's title to fold it away.", "Tap 🔊 next to any word to hear it."]],
    childCats: ["cheer", "balloon", ["Tap a picture with me!", "Point at the picture and say the word together.", "Pick a set with pictures you both like."]],
    duel: ["hi", "shield", ["Ready? Take turns. Best of luck!", "Pass the phone after each turn.", "Three right in a row scores double!"]],
    alpha: ["hi", "block", ["Let's learn the letters!", "Tap a letter to hear how it sounds.", "Every letter comes with a word that starts with it."]],
    settings: ["hi", "cup", ["Thanks for being here.", "No voice? The steps under Voice show how to add one.", "A slower speed helps with brand-new sounds."]],
    practice: ["think", "book", ["Pick a game. I'll cheer you on!", "Choose your sets first, then a game.", "Picture match on Hard is fast. Think you can beat it?"]]
  };
  // a cheer in each language, said out loud when you tap Magnus: [native, English]
  const CHEERS = {
    no: [["Heia!", "Go for it!"], ["Bra jobba!", "Good job!"], ["Ha det gøy!", "Have fun!"]],
    fr: [["Allez !", "Come on!"], ["Bravo !", "Well done!"], ["On y va !", "Let's go!"]],
    es: [["¡Vamos!", "Let's go!"], ["¡Muy bien!", "Very good!"], ["¡Ánimo!", "You can do it!"]],
    de: [["Los geht's!", "Let's go!"], ["Super gemacht!", "Well done!"], ["Weiter so!", "Keep it up!"]],
    it: [["Andiamo!", "Let's go!"], ["Bravissimo!", "Very well done!"], ["Forza!", "Come on!"]],
    pt: [["Vamos lá!", "Let's go!"], ["Muito bem!", "Very good!"], ["Arrasou!", "You nailed it!"]],
    nl: [["Hup!", "Go!"], ["Goed zo!", "Well done!"], ["Lekker bezig!", "Doing great!"]],
    ja: [["がんばって！", "Do your best!"], ["すごい！", "Amazing!"], ["やったね！", "You did it!"]],
    ro: [["Hai!", "Come on!"], ["Bravo!", "Well done!"], ["Super!", "Great!"]],
    ru: [["Давай!", "Come on!"], ["Молодец!", "Well done!"], ["Отлично!", "Excellent!"]],
    sv: [["Heja!", "Go for it!"], ["Bra jobbat!", "Well done!"], ["Toppen!", "Great!"]],
    ko: [["화이팅!", "You can do it!"], ["잘했어요!", "Well done!"], ["최고!", "The best!"]]
  };
  // what Magnus holds on each language's home screen, and why
  const PRIDE = { no: "Norwegians love heart-shaped waffles (vafler)!", fr: "A fresh croissant from the boulangerie. Miam!", es: "The guitar is loved in Spain and Mexico alike.", de: "A warm Brezel from the bakery!", it: "Gelato! Italians take it very seriously.", pt: "Futebol! A big love in Brazil and Portugal alike.", nl: "Tulips! The Netherlands grows billions of them every spring.", ro: "A mărțișor! On 1 March Romanians give red-and-white charms to welcome spring.", ru: "A matryoshka! Little painted dolls that nest one inside another.", sv: "A Dala horse! Painted red wooden horses from Dalarna are a Swedish favorite.", ko: "A Korean shield kite (방패연)! Families fly kites together at New Year.", ja: "An origami crane (折り鶴): a wish for peace and luck." };
  const curLang = () => (typeof LANG !== "undefined" && !(document.getElementById("hub") && !document.getElementById("hub").classList.contains("hidden"))) ? LANG : "";
  const propFor = spot => spot[1] || (CHEERS[curLang()] ? "pride_" + curLang() : "");
  const lineFor = (spot, el) => { if (spot[2] === true) return magnusTip(); const L = spot[2]; el && (el._k = ((el._k || 0) + 1) % L.length); return L[el ? el._k : 0]; };
  const place = id => {
    const sec = document.getElementById(id), spot = SPOTS[id];
    if (!sec || !spot || sec.classList.contains("hidden")) return;
    let el = sec.querySelector(":scope > .mag-spot");
    if (!el) { el = document.createElement("div"); el.className = "mag-spot"; el.setAttribute("role", "button"); el.tabIndex = 0;
      const top = sec.querySelector(":scope > .top"); (top ? top.nextSibling : sec.firstChild) ? sec.insertBefore(el, top ? top.nextSibling : sec.firstChild) : sec.appendChild(el);
      el.onclick = () => { if (id === "home" && window.magnusTrick) return magnusTrick(el.querySelector(".mag-pic"), t => el.querySelector(".mag-say").textContent = t, propFor(spot), 64); const C = CHEERS[curLang()], c = C && C[Math.floor(Math.random() * C.length)]; el.querySelector(".mag-say").innerHTML = (c ? `<b class="mag-cheer">${c[0]}</b> <i>(${c[1]})</i> ` : "") + lineFor(spot, el); if (c && typeof speak === "function") speak(c[0]); el.querySelector(".mag-pic").innerHTML = mascot("cheer", 64, propFor(spot)); setTimeout(() => el.querySelector(".mag-pic").innerHTML = mascot(spot[0], 64, propFor(spot)), 1400); }; }
    const hr = new Date().getHours(), night = (hr >= 22 || hr < 5) && (id === "home" || id === "hub");
    const SLEEPY = ["*Yawn* It's late. One small word, then off to bed?", "Late night! Your words will still be here tomorrow.", "Sleepy time. Even two minutes counts tonight.", "Zzz… I'm resting my eyes. You did enough today."];
    el.innerHTML = `<span class="mag-pic" aria-hidden="true">${mascot(night ? "sleep" : spot[0], 64, propFor(spot))}</span><span class="mag-say">${night ? SLEEPY[Math.floor(Math.random() * SLEEPY.length)] : spot[2] === true ? (PRIDE[curLang()] && Math.random() < .5 ? PRIDE[curLang()] : magnusTip()) : spot[2][0]}</span>`;
  };
  const watch = () => Object.keys(SPOTS).forEach(id => { const s = document.getElementById(id); if (s) new MutationObserver(() => place(id)).observe(s, { attributes: true, attributeFilter: ["class"] }); place(id); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else setTimeout(watch, 0);
})();
// Magnus wanders a little now and then (transform only, so nothing on the page moves or shifts).
// Every 12 s one Magnus you can SEE does a move. Phone "reduce motion" = a small wiggle only; app Motion: Calm = none.
(function () {
  const MOVES = ["m-hop", "m-stroll", "m-peek", "m-wiggle", "m-twirl", "m-bounce"];
  const onScreen = p => { if (!p.offsetParent) return false; const r = p.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  window.magnusIdle = function () {
    if (document.hidden || document.documentElement.dataset.motion === "calm" || document.documentElement.classList.contains("calm")) return;
    if (document.querySelector(".celebrate")) return;
    const pics = [...document.querySelectorAll(".mag-pic, #hubMag")].filter(onScreen);
    const p = pics[Math.floor(Math.random() * pics.length)]; if (!p || p.dataset.moving) return;
    const gentle = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mv = gentle ? "m-gentle" : MOVES[Math.floor(Math.random() * MOVES.length)];
    p.dataset.moving = 1; p.classList.add(mv);
    setTimeout(() => { p.classList.remove(mv); delete p.dataset.moving; }, 2800);
  };
  setInterval(window.magnusIdle, 12000);
  setTimeout(window.magnusIdle, 3000); // a first little hello soon after a screen opens
})();
// Home-page tricks: each tap does the next of 5 tricks; every 6th tap is the special one.
(function () {
  const calm = () => document.documentElement.dataset.motion === "calm" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const L = () => (typeof LANG !== "undefined" && document.getElementById("hub") && document.getElementById("hub").classList.contains("hidden")) ? LANG : "";
  const HELLO = { "": "Hi!", no: "Hei!", fr: "Coucou !", es: "¡Hola!", de: "Hallo!", it: "Ciao!", ja: "やあ！", pt: "Oi!", nl: "Hoi!", ro: "Salut!", ru: "Привет!", sv: "Hej!", ko: "안녕!" };
  const WORDS = { "": ["Hi!", "Hei", "Hola", "Bonjour", "Hallo", "Ciao", "こんにちは", "Olá", "Hej"],
    no: ["Hei", "ÆØÅ", "Heia!", "Takk", "Kos", "Ja!"], fr: ["Bonjour", "Merci", "Bravo", "Oui !", "Super"], es: ["¡Hola!", "Gracias", "¡Olé!", "Sí", "Ñ"],
    de: ["Hallo", "Danke", "Super", "Ja!", "ÄÖÜ"], it: ["Ciao", "Grazie", "Bravo", "Sì", "Bello"], ja: ["こんにちは", "ありがとう", "すごい", "はい", "あいう"],
    pt: ["Olá", "Obrigado", "Oi", "Sim", "Ç"], nl: ["Hallo", "Dank je", "Hoi", "Ja!", "IJ"], ro: ["Bună", "Mulțumesc", "Salut", "Da!", "Ș"], ru: ["Привет", "Спасибо", "Да!", "Мир", "Ё"], sv: ["Hej", "Tack", "Hejsan", "Ja!", "Å"], ko: ["안녕", "감사해요", "네!", "한글", "ㄱ"] };
  const TRICKS = [
    { pose: "hi", cls: "m-wiggle", say: () => `${HELLO[L()] || "Hi!"} Nice to see you!`, ms: 1800 },
    { pose: "cheer", cls: "m-hop", say: () => "Jumping for joy!", ms: 1800 },
    { pose: "cheer", cls: "m-spin", say: () => "Wheee! A big spin!", ms: 1600 },
    { pose: "sleep", cls: "", say: () => "Zzz… oh! I was just resting my eyes.", ms: 2400 },
    { pose: "cheer", cls: "m-dance", say: () => "This is my happy dance!", ms: 2400 },
  ];
  function bubble(target, text) {
    let b = target.querySelector(".mag-pop"); if (!b) { b = document.createElement("span"); b.className = "mag-pop"; target.appendChild(b); }
    b.textContent = text; b.classList.remove("on"); void b.offsetWidth; b.classList.add("on");
    clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove("on"), 2600);
  }
  function burst(target, words) {
    if (calm()) return;
    const r = target.getBoundingClientRect();
    words.concat(["ᛗ"]).forEach((w, i) => {
      const e = document.createElement("span"); e.className = "mag-word" + (w === "ᛗ" ? " rune" : ""); e.textContent = w;
      const a = (Math.PI * 2 * i) / (words.length + 1);
      e.style.left = r.left + r.width / 2 + "px"; e.style.top = r.top + r.height / 2 + "px";
      e.style.setProperty("--dx", Math.cos(a) * 110 + "px"); e.style.setProperty("--dy", Math.sin(a) * 90 - 30 + "px");
      document.body.appendChild(e); setTimeout(() => e.remove(), 1900);
    });
  }
  window.magnusPop = bubble;
  // pic = element holding the SVG; say(text) shows his words; prop = what he holds
  window.magnusTrick = (pic, say, prop, size) => {
    const n = (+pic.dataset.taps || 0) + 1; pic.dataset.taps = n;
    const special = n % 6 === 0;
    const t = special ? { pose: "cheer", cls: "m-flip", ms: 2600 } : TRICKS[(n - 1) % 6];
    pic.innerHTML = mascot(t.pose, size, prop);
    pic.classList.remove("m-wiggle", "m-hop", "m-spin", "m-dance", "m-flip", "m-stroll", "m-peek");
    if (t.cls && !calm()) { pic.classList.remove(t.cls); void pic.offsetWidth; pic.classList.add(t.cls); setTimeout(() => pic.classList.remove(t.cls), t.ms); }
    if (special) {
      say("🎉 You found my secret trick! Look for my rune ᛗ, it means family.");
      burst(pic, WORDS[L()] || WORDS[""]);
      if (typeof speak === "function" && L()) speak((({ no: "Hurra!", fr: "Hourra !", es: "¡Hurra!", de: "Hurra!", it: "Evviva!", ja: "ばんざい！", pt: "Viva!", nl: "Hoera!", ro: "Ura!", ru: "Ура!", sv: "Hurra!", ko: "야호!" })[L()]));
    } else say(t.say());
    clearTimeout(pic._back); pic._back = setTimeout(() => { pic.innerHTML = mascot("hi", size, prop); }, t.ms + 200);
  };
})();

