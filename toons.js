// Norsk Hjem cartoons: one consistent, Norwegian-flavored illustration set drawn in code.
// No photos of real people; Marius-knit sweaters, bunad red, nisse caps, Viking helmets.
(() => {
// Skin follows the people of each language: Norway/France/Germany light, Italy olive, Spain + Mexico warm tan, Japan light-warm.
const SKIN_BY_LANG = { es: ["#d6a273", "#c08a5c"], it: ["#ebc49d", "#dcad84"], ja: ["#f4d5b8", "#e7bf9c"], pt: ["#e6b48c", "#d39c74"] };
const SK = (SKIN_BY_LANG[typeof LANG !== "undefined" ? LANG : ""] || ["#f7dcc8"])[0], SK2 = (SKIN_BY_LANG[typeof LANG !== "undefined" ? LANG : ""] || [0, "#eec3a8"])[1], BL = "#e9c46a", RH = "#c8693a", GR = "#d8d8d8", BR = "#7a5235", DK = "#2a2a2a",
  RED = "#c8102e", NAVY = "#22385e", GRN = "#2f6f4f", MUS = "#d9a132", CREAM = "#f4eee3", WH = "#fff", GOLD = "#e9b949";
const S = (inner, bg = CREAM) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" rx="16" fill="${bg}"/>${inner}</svg>`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---------- people ----------
const P = {
  mom: { hair: "long", hc: BL, sw: RED }, dad: { hair: "short", hc: BL, sw: NAVY, beard: 1 },
  woman: { hair: "long", hc: RH, sw: GRN }, man: { hair: "short", hc: BR, sw: MUS },
  redw: { hair: "long", hc: RH, sw: NAVY }, redm: { hair: "short", hc: RH, sw: GRN, beard: 1 },
  gma: { hair: "bun", hc: GR, sw: GRN, glasses: 1 }, gpa: { hair: "short", hc: GR, sw: BR, glasses: 1, mus: 1 },
  boy: { kid: 1, hair: "short", hc: BL, sw: RED }, girl: { kid: 1, hair: "pig", hc: BL, sw: GRN },
  boy2: { kid: 1, hair: "short", hc: RH, sw: NAVY }, girl2: { kid: 1, hair: "pig", hc: RH, sw: MUS },
  baby: { baby: 1 }, viking: { hair: "long", hc: RH, sw: BR, beard: 1, hat: "viking" },
};
// French and Spanish families get their own look: darker hair, home-country colours (Norway stays blond with bunad red)
if (typeof LANG !== "undefined" && LANG !== "no") {
  const DK = (LANG === "ja" || LANG === "ko") ? "#1c1a1a" : "#3b2416", CH = (LANG === "ja" || LANG === "ko") ? "#2b2422" : LANG === "es" ? "#2e1c12" : "#5a3a22";
  const SW = LANG === "fr" ? [NAVY, RED, "#f4f1ea", NAVY] : LANG === "de" ? ["#2b2b2b", "#dd0000", "#ffce00", "#2b2b2b"] : LANG === "it" ? ["#009246", "#f4f5f0", "#ce2b37", "#009246"] : LANG === "ja" ? ["#bc002d", "#f4f1ea", "#1f3a5f", "#bc002d"] : LANG === "pt" ? ["#009b3a", "#fedf00", "#002776", "#009b3a"] : LANG === "nl" ? ["#ff7f00", "#f4f1ea", "#21468b", "#ff7f00"] : LANG === "ro" ? ["#f4f1ea", "#c62828", "#1a1a1a", "#c62828"] : LANG === "ru" ? ["#b71c1c", "#f9a825", "#1a1a1a", "#b71c1c"] : [RED, GOLD, RED, "#1f6b3a"];
  Object.values(P).forEach((o, i) => { if (o.hc === BL || o.hc === RH) o.hc = i % 2 ? DK : CH; if (o.sw && o.hc !== GR) o.sw = SW[i % SW.length]; });
}
const band = sw => { if (typeof LANG !== "undefined" && LANG !== "no") return ""; const d = sw === RED ? NAVY : RED; let s = `<path d="M20 80H80L82 87H18Z" fill="${WH}"/>`;
  for (let x = 25; x <= 75; x += 8) s += `<path d="M${x} 81.2l2.3 2.3-2.3 2.3-2.3-2.3z" fill="${d}"/>`; return s; };
const HATS = {
  nisse: `<path d="M30 36Q44 6 78 22L70 36Z" fill="${RED}"/><rect x="28" y="32" width="44" height="7" rx="3.5" fill="${WH}"/><circle cx="78" cy="22" r="5" fill="${WH}"/>`,
  crown: `<path d="M33 31V17l8.5 7L50 13l8.5 11L67 17v14Z" fill="${GOLD}" stroke="#b8860b"/><circle cx="50" cy="26" r="2" fill="${RED}"/>`,
  viking: `<path d="M29 41C29 17 71 17 71 41Z" fill="#9aa3a6"/><rect x="28" y="36" width="44" height="5" fill="#a8743a"/><rect x="48" y="37" width="4" height="12" rx="1" fill="#8a9396"/>`,
  chef: `<rect x="36" y="22" width="28" height="11" fill="${WH}" stroke="#ddd"/><circle cx="40" cy="18" r="8" fill="${WH}"/><circle cx="50" cy="13" r="9" fill="${WH}"/><circle cx="60" cy="18" r="8" fill="${WH}"/>`,
  police: `<path d="M30 33C32 19 68 19 70 33Z" fill="${NAVY}"/><rect x="28" y="31" width="44" height="5" rx="2" fill="#151515"/><circle cx="50" cy="26" r="3" fill="${GOLD}"/>`,
  pilot: `<path d="M30 33C32 19 68 19 70 33Z" fill="${NAVY}"/><rect x="30" y="28" width="40" height="3" fill="${GOLD}"/><rect x="28" y="31" width="44" height="5" rx="2" fill="#151515"/>`,
  fire: `<path d="M29 37C29 15 71 15 71 37Z" fill="${RED}"/><rect x="24" y="35" width="52" height="5" rx="2.5" fill="#a00d24"/><circle cx="50" cy="27" r="4.5" fill="${GOLD}"/>`,
  nurse: `<path d="M37 30h26l-3-9H40z" fill="${WH}" stroke="#ccc"/><path d="M50 22v6M47 25h6" stroke="${RED}" stroke-width="2"/>`,
  grad: `<path d="M24 25L50 15l26 10-26 10z" fill="#222"/><rect x="38" y="28" width="24" height="7" fill="#222"/><path d="M74 26v12" stroke="${GOLD}" stroke-width="1.5"/>`,
  beanie: `<path d="M30 37C30 15 70 15 70 37Z" fill="${RED}"/><rect x="29" y="31" width="42" height="7" rx="2" fill="${WH}"/><path d="M36 33l2 2-2 2-2-2zM46 33l2 2-2 2-2-2zM56 33l2 2-2 2-2-2zM66 33l2 2-2 2-2-2z" fill="${RED}"/><circle cx="50" cy="15" r="5" fill="${WH}"/>`,
  hard: `<path d="M30 37C30 17 70 17 70 37Z" fill="#f2c230"/><rect x="25" y="35" width="50" height="4" rx="2" fill="${MUS}"/>`,
  cap: `<path d="M30 34C32 22 66 20 70 32L80 35H30Z" fill="#6d5a45"/>`,
  sou: `<path d="M30 37C30 18 70 18 70 37Z" fill="#f2c230"/><path d="M23 37Q50 45 78 38L80 43Q50 51 21 41Z" fill="#e0b020"/>`,
  beret: `<ellipse cx="47" cy="25" rx="20" ry="7" fill="${RED}"/><circle cx="47" cy="18" r="2" fill="${RED}"/>`,
  army: `<path d="M28 39C28 16 72 16 72 39Z" fill="#5b6b3a"/><rect x="26" y="36" width="48" height="4" rx="2" fill="#4a5830"/>`,
  halo: `<ellipse cx="50" cy="15" rx="14" ry="4" fill="none" stroke="${GOLD}" stroke-width="3"/>`,
  bear: `<path d="M27 47C25 17 75 17 73 47L70 41C66 30 34 30 30 41Z" fill="#6b4a2b"/><circle cx="33" cy="22" r="6" fill="#6b4a2b"/><circle cx="67" cy="22" r="6" fill="#6b4a2b"/>`,
  bride: `<path d="M34 30V20l5 5 5-7 6 7 6-7 5 7 5-5v10Z" fill="${GOLD}" stroke="#b8860b"/><circle cx="39" cy="31" r="1.6" fill="${GOLD}"/><circle cx="50" cy="31" r="1.6" fill="${GOLD}"/><circle cx="61" cy="31" r="1.6" fill="${GOLD}"/>`,
  tophat: `<rect x="36" y="9" width="28" height="22" rx="2" fill="#222"/><rect x="28" y="29" width="44" height="4" rx="2" fill="#222"/>`,
};
const PROPS = {
  stetho: `<path d="M41 72q-2 12 9 14q11-2 9-14" fill="none" stroke="#555" stroke-width="2"/><circle cx="50" cy="87" r="3.2" fill="#888"/>`,
  tooth: `<path d="M74 72c4-3 9-3 11 0 2 3 1 8-1 13-1 3-3 3-4 0l-1-3-1 3c-1 3-3 3-4 0-2-5-3-10 0-13z" fill="${WH}" stroke="#8ab" stroke-width="1.2"/>`,
  wrench: `<path d="M72 96l13-13" stroke="#8a9396" stroke-width="5" stroke-linecap="round"/><circle cx="87" cy="80" r="5" fill="none" stroke="#8a9396" stroke-width="3"/>`,
  brush: `<path d="M70 96l15-17" stroke="#a8743a" stroke-width="3.5" stroke-linecap="round"/><path d="M85 79l4-5 3 3-5 4z" fill="${RED}"/>`,
  note: `<path d="M84 66v20" stroke="${DK}" stroke-width="2.5"/><ellipse cx="80" cy="87" rx="5" ry="3.5" fill="${DK}"/><path d="M84 66q8 2 8 9" stroke="${DK}" stroke-width="2.5" fill="none"/><path d="M14 60v14" stroke="${DK}" stroke-width="2"/><ellipse cx="11" cy="75" rx="4" ry="3" fill="${DK}"/>`,
  fish: `<path d="M66 88q11-10 22 0q-11 10-22 0z" fill="#8fb8c9"/><path d="M88 88l7-5v10z" fill="#8fb8c9"/><circle cx="71" cy="87" r="1.4" fill="${DK}"/>`,
  scissors: `<circle cx="76" cy="90" r="4" fill="none" stroke="${RED}" stroke-width="2.5"/><circle cx="86" cy="90" r="4" fill="none" stroke="${RED}" stroke-width="2.5"/><path d="M78 87l10-16M84 87L74 71" stroke="#8a9396" stroke-width="2.5"/>`,
  book: `<path d="M66 78h13v16H66z" fill="${RED}"/><path d="M79 78h13v16H79z" fill="#a00d24"/><path d="M79 78v16" stroke="${WH}"/>`,
  bread: `<ellipse cx="80" cy="88" rx="13" ry="7" fill="#c98a4b"/><path d="M73 85l3 4M79 84l3 4M85 85l3 4" stroke="#8a5a2b" stroke-width="1.5"/>`,
  flask: `<path d="M77 70h8v6l7 15a3 3 0 0 1-3 4H74a3 3 0 0 1-3-4l6-15z" fill="#bfe3d0" stroke="#4a8" stroke-width="1.2"/><path d="M73 88h18" stroke="#4a8"/>`,
  letter: `<rect x="68" y="78" width="24" height="16" rx="2" fill="${WH}" stroke="#bbb"/><path d="M68 79l12 9 12-9" fill="none" stroke="${RED}" stroke-width="1.5"/>`,
  tray: `<ellipse cx="80" cy="76" rx="13" ry="3" fill="#bfc5c7"/><path d="M75 75v-6h8v6" fill="${WH}" stroke="#bbb"/>`,
  fork: `<path d="M82 66v30" stroke="#a8743a" stroke-width="3"/><path d="M76 66v8M82 66v8M88 66v8M76 74h12" stroke="#8a9396" stroke-width="2"/>`,
  plate: `<circle cx="80" cy="86" r="11" fill="${WH}" stroke="#ccc"/><circle cx="80" cy="86" r="6" fill="#e8a95b"/><path d="M95 76v20" stroke="#8a9396" stroke-width="2"/>`,
  cup: `<path d="M71 80h15v10a5 5 0 0 1-5 5h-5a5 5 0 0 1-5-5z" fill="${WH}" stroke="#bbb"/><path d="M86 83q5 0 5 4t-5 4" fill="none" stroke="#bbb" stroke-width="2"/><path d="M76 76q-2-3 0-6M81 76q-2-3 0-6" stroke="#bbb" fill="none"/>`,
  zzz: `<text x="68" y="30" font-family="system-ui" font-size="11" font-weight="800" fill="#6b7fb0">z</text><text x="76" y="22" font-family="system-ui" font-size="14" font-weight="800" fill="#6b7fb0">z</text><text x="85" y="13" font-family="system-ui" font-size="17" font-weight="800" fill="#6b7fb0">Z</text>`,
  heart: `<path d="M84 72c-3-5-11-3-9 3 1 4 9 9 9 9s8-5 9-9c2-6-6-8-9-3z" fill="#d42a3c"/>`,
  ball: `<circle cx="82" cy="86" r="10" fill="${RED}"/><path d="M72 86h20M82 76v20" stroke="${WH}" stroke-width="2.5"/>`,
  crayon: `<path d="M70 95l16-20 5 4-16 20z" fill="${RED}"/><path d="M86 75l3-5 3 7z" fill="#f2c4a0"/>`,
  motion: `<path d="M5 58h12M3 68h14M5 78h12" stroke="#b9b2a5" stroke-width="3" stroke-linecap="round"/>`,
  shield: `<circle cx="80" cy="84" r="13" fill="${RED}"/><path d="M80 71v26M67 84h26" stroke="${GOLD}" stroke-width="3"/><circle cx="80" cy="84" r="3" fill="#8a9396"/>`,
  bag: `<path d="M70 80h20l-2 16H72z" fill="${GOLD}"/><path d="M75 80q0-7 5-7t5 7" fill="none" stroke="#8a6a20" stroke-width="2"/>`,
  camera: `<rect x="68" y="78" width="24" height="16" rx="3" fill="#333"/><circle cx="80" cy="86" r="5" fill="#8fb8c9" stroke="${WH}" stroke-width="1.5"/><rect x="72" y="75" width="7" height="4" fill="#333"/>`,
  suitcase: `<rect x="68" y="78" width="24" height="18" rx="3" fill="${RED}"/><path d="M75 78v-4h10v4" fill="none" stroke="#7a0a1c" stroke-width="2"/><path d="M68 85h24" stroke="#7a0a1c"/>`,
  backpack: `<rect x="66" y="72" width="16" height="22" rx="5" fill="${GRN}"/><rect x="69" y="82" width="10" height="8" rx="2" fill="#255a40"/>`,
  tie: `<path d="M50 72l-3 4 3 16 3-16z" fill="${RED}"/>`,
  hammer: `<path d="M72 96l12-16" stroke="#a8743a" stroke-width="4" stroke-linecap="round"/><path d="M78 74l12 8-3 4-12-8z" fill="#8a9396"/>`,
  bolt: `<path d="M84 68l-10 14h7l-4 14 12-17h-7l4-11z" fill="${GOLD}" stroke="#b8860b"/>`,
  clip: `<rect x="70" y="74" width="20" height="22" rx="2" fill="#c9a06a"/><rect x="73" y="78" width="14" height="15" fill="${WH}"/><path d="M75 82h10M75 86h10M75 90h7" stroke="#999"/>`,
  paw: `<circle cx="80" cy="88" r="5" fill="#a8743a"/><circle cx="73" cy="81" r="2.5" fill="#a8743a"/><circle cx="78" cy="78" r="2.5" fill="#a8743a"/><circle cx="84" cy="78" r="2.5" fill="#a8743a"/><circle cx="88" cy="82" r="2.5" fill="#a8743a"/>`,
  skis: `<path d="M64 98L90 66M72 98L96 70" stroke="${RED}" stroke-width="3.5" stroke-linecap="round"/>`,
  rod: `<path d="M64 96L92 50" stroke="#a8743a" stroke-width="2.5"/><path d="M92 50q4 20 0 34" stroke="#888" fill="none"/><path d="M89 84q6 6 6 2" stroke="#888" fill="none"/>`,
  bow: `<path d="M72 64q22 20 0 40" fill="none" stroke="#a8743a" stroke-width="3"/><path d="M72 64v40" stroke="#ddd"/>`,
  ring: `<circle cx="82" cy="86" r="7" fill="none" stroke="${GOLD}" stroke-width="3"/><path d="M79 78l3-4 3 4z" fill="#bfe3ff"/>`,
  flower: `<circle cx="82" cy="80" r="4" fill="${GOLD}"/><circle cx="82" cy="73" r="4" fill="#e85d75"/><circle cx="88" cy="78" r="4" fill="#e85d75"/><circle cx="86" cy="85" r="4" fill="#e85d75"/><circle cx="78" cy="85" r="4" fill="#e85d75"/><circle cx="76" cy="78" r="4" fill="#e85d75"/><path d="M82 88v10" stroke="${GRN}" stroke-width="2"/>`,
  house: `<path d="M68 82l12-10 12 10v14H68z" fill="${RED}"/><path d="M66 83l14-12 14 12" fill="none" stroke="#5a3a2a" stroke-width="2.5"/><rect x="77" y="87" width="6" height="9" fill="${WH}"/>`,
};
const person = (o) => {
  const sw = o.coat ? WH : o.sw, eyes = o.sleep ? `<path d="M40 45q3 2 6 0M54 45q3 2 6 0" stroke="${DK}" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : `<circle cx="43" cy="45" r="2.4" fill="${DK}"/><circle cx="57" cy="45" r="2.4" fill="${DK}"/>`;
  let s = "";
  if (o.hat === "halo") s += `<path d="M30 78q-24-10-22-34q14 6 20 26zM70 78q24-10 22-34q-14 6-20 26z" fill="${WH}" stroke="#ddd"/>`;
  if (o.hair === "long") s += `<path d="M29 44C27 22 73 22 71 44L73 68C66 72 61 67 60 62H40C39 67 34 72 27 68Z" fill="${o.hc}"/>`;
  if (o.hair === "bun") s += `<circle cx="50" cy="21" r="8" fill="${o.hc}"/>`;
  s += `<path d="M17 100C17 80 30 71 50 71S83 80 83 100Z" fill="${sw}"/>` + (o.coat ? `<path d="M50 72l-6 28M50 72l6 28" stroke="#ccc" stroke-width="1.5"/>` : band(sw));
  s += `<rect x="44" y="58" width="12" height="15" rx="4" fill="${SK2}"/><circle cx="31" cy="46" r="4.5" fill="${SK}"/><circle cx="69" cy="46" r="4.5" fill="${SK}"/><circle cx="50" cy="43" r="19" fill="${SK}"/>`;
  if (o.hair === "pig") s += `<circle cx="27" cy="52" r="7" fill="${o.hc}"/><circle cx="73" cy="52" r="7" fill="${o.hc}"/><circle cx="31" cy="47" r="2" fill="${RED}"/><circle cx="69" cy="47" r="2" fill="${RED}"/>`;
  if (o.hair && o.hair !== "none") s += `<path d="M31 42C30 25 41 21 50 21S70 25 69 42C66 33 59 30 50 30S35 33 31 42Z" fill="${o.hc}"/>`;
  if (o.hair === "long") s += `<path d="M31 42C31 30 40 25 47 25L40 36Z" fill="${o.hc}"/>`;
  const bd = o.beard && !(typeof LANG !== "undefined" && (LANG === "ja" || LANG === "ko") && o.hat !== "viking");
  if (bd) s += `<path d="M32 47C33 62 43 67 50 67S67 62 68 47C64 55 58 58 50 58S36 55 32 47Z" fill="${o.hc}"/>`;
  s += eyes + `<circle cx="38" cy="51" r="3.2" fill="#f4a5a0" opacity=".55"/><circle cx="62" cy="51" r="3.2" fill="#f4a5a0" opacity=".55"/>`;
  s += `<path d="M44 52Q50 57 56 52" stroke="${bd ? "#6b3a20" : DK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if (o.mus) s += `<path d="M42 52.5Q50 47 58 52.5Q50 55 42 52.5Z" fill="${o.hc}"/>`;
  if (o.glasses) s += `<g fill="none" stroke="#3a3a3a" stroke-width="1.6"><circle cx="43" cy="45" r="5"/><circle cx="57" cy="45" r="5"/><path d="M48 45h4"/></g>`;
  if (o.hat && HATS[o.hat]) s += HATS[o.hat];
  (o.props || []).forEach(p => s += PROPS[p] || "");
  return s;
};
const babyG = () => `<path d="M24 100C24 82 34 74 50 74S76 82 76 100Z" fill="#f3c6d3"/><circle cx="50" cy="50" r="24" fill="${SK}"/><path d="M47 27q3-6 6 0" stroke="${BL}" stroke-width="3" fill="none"/><circle cx="42" cy="50" r="2.6" fill="${DK}"/><circle cx="58" cy="50" r="2.6" fill="${DK}"/><circle cx="36" cy="57" r="3.5" fill="#f4a5a0" opacity=".6"/><circle cx="64" cy="57" r="3.5" fill="#f4a5a0" opacity=".6"/><circle cx="50" cy="61" r="5" fill="#8fc7e8"/><rect x="45" y="58" width="10" height="3" rx="1.5" fill="#5aa6d6"/>`;
const one = (spec) => { const [k, ...mods] = spec.split("."); const o = { ...(P[k] || P.man), props: [] };
  mods.forEach(m => { if (HATS[m]) o.hat = m; else if (PROPS[m]) o.props.push(m); else if (m === "sleep") { o.sleep = 1; o.props.push("zzz"); }
    else if (m === "coat") o.coat = 1; else if (m === "noprop") o.props = []; else if (P[m]) Object.assign(o, P[m]); });
  return o; };
const g = (inner, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const draw = o => o.baby ? babyG() : person(o);
const ppl = (str) => {
  const [list, ...extra] = str.split("!"); const os = list.split("+").map(one); let s = "";
  if (os.length === 1) { const o = os[0]; s = o.kid ? g(draw(o), 11, 20, .78) : o.baby ? g(draw(o), 8, 14, .84) : g(draw(o), 0, 0, 1); }
  else if (os.length === 2) {
    const [a, b] = os, sa = a.kid ? .6 : a.baby ? .5 : .74, sb = b.kid ? .6 : b.baby ? .5 : .74;
    s = g(draw(a), -8, 100 - 100 * sa, sa) + g(draw(b), 100 - 100 * sb + 8, 100 - 100 * sb, sb);
  } else { const [a, b, c] = os; s = g(draw(a), -12, 30, .7) + g(draw(b), 42, 30, .7) + g(draw(c), 26, 50, .5); }
  extra.forEach(e => { if (e === "heart") s += `<path d="M50 20c-4-7-15-4-12 4 1 5 12 12 12 12s11-7 12-12c3-8-8-11-12-4z" fill="#d42a3c"/>`;
    if (e === "hearts") s += `<path d="M50 14c-3-5-11-3-9 3 1 4 9 9 9 9s8-5 9-9c2-6-6-8-9-3z" fill="#d42a3c"/><path d="M30 22c-2-3-7-2-6 2 1 2 6 6 6 6s5-4 6-6c1-4-4-5-6-2z" fill="#e85d75"/><path d="M70 22c-2-3-7-2-6 2 1 2 6 6 6 6s5-4 6-6c1-4-4-5-6-2z" fill="#e85d75"/>`;
    if (e === "shake") s += `<path d="M30 92Q40 82 48 84" stroke="#9a2a1a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M72 92Q62 82 54 84" stroke="${NAVY}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="51" cy="84" rx="7" ry="5" fill="${SK}" stroke="${SK2}" stroke-width="1.5"/><path d="M47 82v4M51 81v5M55 82v4" stroke="${SK2}" stroke-width="1"/>`;
    if (e === "hands") s += `<circle cx="50" cy="86" r="5" fill="${SK}" stroke="${SK2}"/>`;
    if (e === "house") s += `<path d="M38 30l12-12 12 12v14H38z" fill="${RED}" opacity=".95"/><path d="M35 31l15-15 15 15" fill="none" stroke="#5a3a2a" stroke-width="3"/>`; });
  return S(s, "#e8f1ec");
};

// ---------- faces (feelings) ----------
const face = (str) => {
  const [ey, mo, br, ...ex] = str.split(","); let s = "";
  const tint = ex.includes("cold") ? "#d6ecf7" : ex.includes("hot") ? "#f8c6b0" : ex.includes("sick") ? "#e6efc9" : SK;
  s += `<circle cx="17" cy="56" r="7" fill="${tint}"/><circle cx="83" cy="56" r="7" fill="${tint}"/><circle cx="50" cy="54" r="36" fill="${tint}"/><path d="M16 50C10 8 90 8 84 50C80 34 68 30 50 30S20 34 16 50Z" fill="${BL}"/><path d="M40 30q6 8 16 2" stroke="${BL}" stroke-width="7" stroke-linecap="round"/>`;
  const E = { dot: `<circle cx="38" cy="50" r="4" fill="${DK}"/><circle cx="62" cy="50" r="4" fill="${DK}"/>`,
    happy: `<path d="M32 52q6-8 12 0M56 52q6-8 12 0" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    closed: `<path d="M32 50q6 6 12 0M56 50q6 6 12 0" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    wide: `<circle cx="38" cy="50" r="7" fill="${WH}" stroke="${DK}" stroke-width="2"/><circle cx="62" cy="50" r="7" fill="${WH}" stroke="${DK}" stroke-width="2"/><circle cx="38" cy="51" r="3" fill="${DK}"/><circle cx="62" cy="51" r="3" fill="${DK}"/>`,
    heart: `<path d="M38 46c-2-4-9-3-8 2 1 3 8 8 8 8s7-5 8-8c1-5-6-6-8-2zM62 46c-2-4-9-3-8 2 1 3 8 8 8 8s7-5 8-8c1-5-6-6-8-2z" fill="#d42a3c"/>`,
    half: `<circle cx="38" cy="51" r="4" fill="${DK}"/><circle cx="62" cy="51" r="4" fill="${DK}"/><path d="M32 49h12M56 49h12" stroke="${tint}" stroke-width="5"/><path d="M32 50h12M56 50h12" stroke="${DK}" stroke-width="2"/>`,
    star: `<path d="M38 43l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5zM62 43l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="${GOLD}"/>`,
    side: `<circle cx="42" cy="50" r="4" fill="${DK}"/><circle cx="66" cy="50" r="4" fill="${DK}"/>` };
  const M = { smile: `<path d="M38 66q12 10 24 0" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    big: `<path d="M35 63q15 2 30 0q-2 16-15 16t-15-16z" fill="#7a2a2a"/><path d="M40 72q10-5 20 0q-4 7-10 7t-10-7z" fill="#e8737a"/>`,
    frown: `<path d="M38 72q12-10 24 0" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    o: `<ellipse cx="50" cy="70" rx="6" ry="8" fill="#7a2a2a"/>`, flat: `<path d="M39 69h22" stroke="${DK}" stroke-width="3.5" stroke-linecap="round"/>`,
    wavy: `<path d="M37 70q4-4 8 0t8 0 8 0" stroke="${DK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    teeth: `<rect x="37" y="64" width="26" height="10" rx="5" fill="${WH}" stroke="${DK}" stroke-width="2.5"/><path d="M45 64v10M50 64v10M55 64v10" stroke="${DK}" stroke-width="1.2"/>`,
    tongue: `<path d="M38 65q12 8 24 0" stroke="${DK}" stroke-width="3" fill="none"/><path d="M53 68q1 9 6 9t5-9z" fill="#e8737a"/>`,
    yawn: `<ellipse cx="50" cy="70" rx="9" ry="11" fill="#7a2a2a"/>`, small: `<path d="M44 68q6 4 12 0" stroke="${DK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    smirk: `<path d="M40 70q10 2 20-6" stroke="${DK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` };
  const B = { angry: `<path d="M30 38l14 6M70 38l-14 6" stroke="${DK}" stroke-width="3.5" stroke-linecap="round"/>`,
    worried: `<path d="M31 42l13-5M69 42l-13-5" stroke="${DK}" stroke-width="3" stroke-linecap="round"/>`,
    up: `<path d="M31 38q7-5 13 0M56 38q7-5 13 0" stroke="${DK}" stroke-width="3" fill="none" stroke-linecap="round"/>`, no: "" };
  s += (E[ey] || E.dot) + (M[mo] || M.smile) + (B[br] || "");
  if (!ex.includes("noblush")) s += `<circle cx="28" cy="62" r="5" fill="#f4a5a0" opacity="${ex.includes("blush") ? .95 : .45}"/><circle cx="72" cy="62" r="5" fill="#f4a5a0" opacity="${ex.includes("blush") ? .95 : .45}"/>`;
  if (ex.includes("tear")) s += `<path d="M64 56q-4 7 0 10q4-3 0-10z" fill="#6fb6e8"/>`;
  if (ex.includes("tears")) s += `<path d="M34 56q-4 9 0 13q4-4 0-13zM66 56q-4 9 0 13q4-4 0-13z" fill="#6fb6e8"/>`;
  if (ex.includes("sweat")) s += `<path d="M76 30q-5 8 0 11q5-3 0-11z" fill="#6fb6e8"/>`;
  if (ex.includes("zzz")) s += PROPS.zzz;
  if (ex.includes("cold")) s += `<path d="M10 20l6 6M16 20l-6 6M13 18v10M8 23h10M84 78l5 5M89 78l-5 5M86.5 76v9M82 80.5h9" stroke="#6fb6e8" stroke-width="1.8"/>`;
  if (ex.includes("hot")) s += `<circle cx="86" cy="16" r="9" fill="${GOLD}"/>`;
  if (ex.includes("sick")) s += `<rect x="58" y="70" width="26" height="4" rx="2" fill="${WH}" stroke="#bbb" transform="rotate(-20 58 72)"/><circle cx="58" cy="73" r="3" fill="${RED}"/>`;
  if (ex.includes("bandage")) s += `<rect x="54" y="28" width="22" height="9" rx="3" fill="#f2d1a8" transform="rotate(25 65 32)"/>`;
  if (ex.includes("q")) s += `<text x="76" y="26" font-family="system-ui" font-size="24" font-weight="900" fill="${RED}">?</text>`;
  if (ex.includes("spark")) s += `<path d="M84 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="${GOLD}"/><path d="M14 74l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="${GOLD}"/>`;
  if (ex.includes("hands")) s += `<circle cx="30" cy="80" r="8" fill="${tint}" stroke="${SK2}"/><circle cx="70" cy="80" r="8" fill="${tint}" stroke="${SK2}"/>`;
  if (ex.includes("cover")) s += `<rect x="26" y="40" width="22" height="16" rx="8" fill="${tint}" stroke="${SK2}"/><rect x="52" y="40" width="22" height="16" rx="8" fill="${tint}" stroke="${SK2}"/>`;
  if (ex.includes("muscle")) s += `<path d="M76 92q-4-14 6-18q8 2 6 10q8-2 8 8z" fill="${tint}" stroke="${SK2}"/>`;
  if (ex.includes("cape")) s += `<path d="M14 92q4-12 14-14l-4 18z" fill="${RED}"/><path d="M86 92q-4-12-14-14l4 18z" fill="${RED}"/>`;
  if (ex.includes("cocoa")) s += `<path d="M70 78h16v10a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5z" fill="${RED}"/><path d="M86 81q5 0 5 4t-5 4" fill="none" stroke="${RED}" stroke-width="2"/><path d="M75 74q-2-3 0-6M81 74q-2-3 0-6" stroke="#b9b2a5" fill="none" stroke-width="1.5"/>`;
  if (ex.includes("clover")) s += `<g fill="${GRN}"><circle cx="84" cy="80" r="4"/><circle cx="90" cy="80" r="4"/><circle cx="84" cy="86" r="4"/><circle cx="90" cy="86" r="4"/></g><path d="M87 89l2 8" stroke="${GRN}" stroke-width="2"/>`;
  if (ex.includes("medal")) s += `<path d="M78 66l4 10 4-10" fill="none" stroke="${RED}" stroke-width="3"/><circle cx="82" cy="82" r="7" fill="${GOLD}" stroke="#b8860b"/>`;
  if (ex.includes("drink")) s += `<rect x="72" y="72" width="14" height="22" rx="3" fill="#bfe3ff" stroke="#8ab"/><path d="M80 72l4-10" stroke="${RED}" stroke-width="2"/>`;
  if (ex.includes("food")) s += `<circle cx="82" cy="84" r="11" fill="${WH}" stroke="#ccc"/><circle cx="82" cy="84" r="6" fill="#e8a95b"/>`;
  if (ex.includes("alien")) s = `<circle cx="50" cy="54" r="34" fill="#9be08f"/><path d="M38 22l-6-12M62 22l6-12" stroke="#6cc35e" stroke-width="3"/><circle cx="32" cy="10" r="4" fill="#6cc35e"/><circle cx="68" cy="10" r="4" fill="#6cc35e"/><ellipse cx="38" cy="50" rx="9" ry="12" fill="${DK}"/><ellipse cx="62" cy="50" rx="9" ry="12" fill="${DK}"/><circle cx="35" cy="45" r="2.5" fill="${WH}"/><circle cx="59" cy="45" r="2.5" fill="${WH}"/><path d="M40 72q10 7 20 0" stroke="${DK}" stroke-width="3" fill="none"/>`;
  return S(s, "#fbf3e6");
};

// ---------- body diagram ----------
const BODY = `<path d="M37 30h26l4 30H33z" fill="${RED}"/>${band(RED).replace(/M20 80H80L82 87H18Z/, "M35 40H65L66 45H34Z").replace(/M(\d+) 81\.2/g, (m, x) => `M${35 + (x - 25) * .6} 40.5`).replace(/l2\.3 2\.3-2\.3 2\.3-2\.3-2\.3z/g, "l1.6 1.6-1.6 1.6-1.6-1.6z")}
<rect x="28" y="31" width="9" height="27" rx="4.5" fill="${RED}"/><rect x="63" y="31" width="9" height="27" rx="4.5" fill="${RED}"/><circle cx="32.5" cy="61" r="4.5" fill="${SK}"/><circle cx="67.5" cy="61" r="4.5" fill="${SK}"/>
<rect x="38" y="58" width="10" height="30" rx="4" fill="${NAVY}"/><rect x="52" y="58" width="10" height="30" rx="4" fill="${NAVY}"/><ellipse cx="42" cy="91" rx="7" ry="4" fill="#5a3a2a"/><ellipse cx="58" cy="91" rx="7" ry="4" fill="#5a3a2a"/>
<rect x="46" y="25" width="8" height="7" fill="${SK2}"/><circle cx="50" cy="16" r="11" fill="${SK}"/><path d="M39 15C39 5 61 5 61 15C58 10 54 9 50 9S42 10 39 15Z" fill="${BL}"/><circle cx="46" cy="16" r="1.4" fill="${DK}"/><circle cx="54" cy="16" r="1.4" fill="${DK}"/><path d="M46.5 20q3.5 2.5 7 0" stroke="${DK}" stroke-width="1.3" fill="none"/>`;
const ringAt = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 2}" fill="none" stroke="${WH}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${r + 2}" fill="none" stroke="#e8890c" stroke-width="3"/>`;
const PARTS = { hode: [50, 15, 12], hals: [50, 28, 5], skulder: [33, 33, 6], arm: [32.5, 44, 8], albue: [32.5, 46, 4], hånd: [32.5, 61, 6], finger: [32.5, 64, 4],
  tommel: [29, 60, 3.5], mage: [50, 50, 7], rygg: [50, 42, 10], kne: [43, 73, 5], fot: [42, 91, 7], tå: [37, 91, 4], ben: [43, 74, 13], hæl: [47, 92, 4],
  hud: [67.5, 44, 7], bryst: [50, 37, 7], ankel: [43, 86, 4], lår: [43, 64, 6], navle: [50, 53, 3.5], kropp: [50, 50, 44], nakke: [50, 27, 5], negl: [32.5, 65, 3] };
const FPARTS = { øye: [38, 50, 9], øre: [17, 56, 8], nese: [50, 61, 6], munn: [50, 71, 9], tann: [50, 69, 9], tunge: [52, 72, 8], hår: [50, 30, 14], kinn: [28, 63, 8],
  haka: [50, 86, 7], panne: [50, 38, 9], leppe: [50, 70, 8], øyebryn: [38, 40, 8], ansikt: [50, 54, 38] };
const body = k => { if (FPARTS[k]) { const f = face(k === "tann" ? "dot,teeth,no" : k === "tunge" ? "dot,tongue,no" : k === "øyebryn" ? "dot,smile,up" : "dot,smile,no");
    return f.replace("</svg>", `<path d="M44 58l3 4h6" stroke="#c99" stroke-width="2" fill="none"/>${ringAt(...FPARTS[k])}</svg>`); }
  return S(BODY + ringAt(...PARTS[k]), "#fbf3e6"); };

// ---------- objects ----------
const O = {
  star: `<path d="M50 14l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z" fill="${GOLD}" stroke="#c99a1a" stroke-width="2"/>`,
  sun: `<g stroke="${GOLD}" stroke-width="5" stroke-linecap="round"><path d="M50 10v10M50 80v10M10 50h10M80 50h10M22 22l7 7M71 71l7 7M22 78l7-7M71 29l7-7"/></g><circle cx="50" cy="50" r="20" fill="${GOLD}"/>`,
  shoot: `<path d="M16 76L58 40" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" opacity=".45"/><path d="M24 84L60 52" stroke="${GOLD}" stroke-width="3" stroke-linecap="round" opacity=".35"/><path d="M68 18l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="${GOLD}"/>`,
  door: `<rect x="28" y="12" width="44" height="80" rx="3" fill="${RED}"/><rect x="34" y="18" width="32" height="30" rx="2" fill="#a00d24"/><rect x="34" y="54" width="32" height="32" rx="2" fill="#a00d24"/><circle cx="64" cy="54" r="3" fill="${GOLD}"/><rect x="22" y="90" width="56" height="4" fill="#5a3a2a"/>`,
  window: `<rect x="20" y="16" width="60" height="64" rx="3" fill="#bfe3ff" stroke="${WH}" stroke-width="7"/><path d="M50 16v64M20 48h60" stroke="${WH}" stroke-width="6"/><rect x="14" y="80" width="72" height="6" rx="2" fill="${WH}"/><path d="M14 16q8 30 6 64M86 16q-8 30-6 64" stroke="${RED}" stroke-width="5" fill="none" opacity=".8"/>`,
  lamp: `<path d="M34 18h32l10 26H24z" fill="${GOLD}"/><path d="M50 44v40" stroke="#5a3a2a" stroke-width="4"/><ellipse cx="50" cy="88" rx="16" ry="4" fill="#5a3a2a"/><path d="M34 52q16 10 32 0" stroke="#ffe7a0" stroke-width="3" fill="none" opacity=".8"/>`,
  ladder: `<path d="M34 8v88M66 8v88" stroke="#a8743a" stroke-width="6" stroke-linecap="round"/><path d="M34 20h32M34 38h32M34 56h32M34 74h32M34 90h32" stroke="#c98a4b" stroke-width="5"/>`,
  broom: `<path d="M62 8L44 60" stroke="#a8743a" stroke-width="5" stroke-linecap="round"/><path d="M36 56l20 7-6 30q-18-4-26-12z" fill="${GOLD}"/><path d="M38 62l14 5" stroke="${RED}" stroke-width="3"/>`,
  box: `<path d="M18 38l32-14 32 14v40L50 92 18 78z" fill="#c98a4b"/><path d="M18 38l32 14 32-14M50 52v40" stroke="#8a5a2b" stroke-width="2" fill="none"/><path d="M34 31l32 14v12" stroke="${RED}" stroke-width="4" fill="none"/>`,
  bell: `<path d="M50 18c-16 0-22 14-22 30v14l-6 8h56l-6-8V48c0-16-6-30-22-30z" fill="${GOLD}" stroke="#c99a1a" stroke-width="2"/><circle cx="50" cy="76" r="6" fill="#c99a1a"/><path d="M38 14q12 10 24 0" stroke="${RED}" stroke-width="5" fill="none"/>`,
  pc: `<rect x="14" y="16" width="72" height="48" rx="4" fill="#333"/><rect x="18" y="20" width="64" height="40" fill="#8fc7e8"/><path d="M30 46l12-12 10 10 8-6 12 12H30z" fill="#4a8"/><rect x="44" y="64" width="12" height="8" fill="#555"/><rect x="18" y="76" width="64" height="10" rx="3" fill="#ddd"/><path d="M24 81h52" stroke="#bbb" stroke-dasharray="3 2"/>`,
  screen: `<rect x="12" y="18" width="76" height="50" rx="4" fill="#333"/><rect x="16" y="22" width="68" height="42" fill="#8fc7e8"/><path d="M26 54l14-16 12 12 10-7 14 11z" fill="#4a8"/><rect x="44" y="68" width="12" height="10" fill="#555"/><rect x="32" y="78" width="36" height="5" rx="2" fill="#555"/>`,
  plug: `<rect x="36" y="20" width="28" height="30" rx="6" fill="${WH}" stroke="#bbb" stroke-width="2"/><path d="M44 20V8M56 20V8" stroke="#8a9396" stroke-width="4" stroke-linecap="round"/><path d="M50 50q0 20-20 30t-10 14" stroke="#555" stroke-width="4" fill="none"/>`,
  tablet: `<rect x="22" y="12" width="56" height="78" rx="7" fill="#333"/><rect x="27" y="18" width="46" height="62" rx="2" fill="#8fc7e8"/><circle cx="50" cy="85" r="2.5" fill="#777"/><path d="M34 60l10-12 8 8 6-5 10 9z" fill="#4a8"/>`,
  cable: `<path d="M20 70q0-30 30-30t30 30" fill="none" stroke="#555" stroke-width="5"/><rect x="12" y="68" width="16" height="20" rx="3" fill="#ddd" stroke="#999"/><rect x="72" y="68" width="16" height="20" rx="3" fill="#ddd" stroke="#999"/><rect x="16" y="86" width="8" height="6" fill="#8a9396"/><rect x="76" y="86" width="8" height="6" fill="#8a9396"/>`,
  heart: `<path d="M50 32c-9-16-36-10-30 10 4 14 30 32 30 32s26-18 30-32c6-20-21-26-30-10z" fill="#d42a3c"/><path d="M30 38q2-8 10-8" stroke="${WH}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`,
  home: `<path d="M18 50L50 22l32 28v40H18z" fill="${RED}"/><path d="M12 54L50 20l38 34" stroke="#5a3a2a" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="42" y="64" width="16" height="26" fill="${WH}"/><path d="M50 50c-3-5-11-3-9 3 1 4 9 8 9 8s8-4 9-8c2-6-6-8-9-3z" fill="${WH}"/>`,
  beach: `<rect x="0" y="0" width="100" height="56" rx="16" fill="#bfe3ff"/><circle cx="76" cy="22" r="10" fill="${GOLD}"/><path d="M0 56h100v14H0z" fill="#4f8fb8"/><path d="M0 70q50-10 100 0v14a16 16 0 0 1-16 16H16A16 16 0 0 1 0 84z" fill="#ead39c"/><path d="M30 80V50" stroke="#8a5a2b" stroke-width="2"/><path d="M12 52q18-14 36 0z" fill="${RED}"/>`,
  ski: `<path d="M30 94L44 8M56 94L70 8" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><path d="M38 50h10M64 50h-10" stroke="#222" stroke-width="5"/><path d="M18 90L36 20M82 90L64 20" stroke="#8a9396" stroke-width="2.5"/>`,
  tent: `<path d="M50 18L14 84h72z" fill="#e8742a"/><path d="M50 18L40 84h20z" fill="#b8521a"/><path d="M50 18v-8" stroke="#5a3a2a" stroke-width="3"/><path d="M6 86h88" stroke="#4a8" stroke-width="5" stroke-linecap="round"/>`,
  snowball: `<circle cx="50" cy="54" r="30" fill="${WH}" stroke="#c9dfee" stroke-width="3"/><circle cx="40" cy="44" r="5" fill="#eef6fb"/><path d="M80 18l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#9cc9e8"/><path d="M18 20l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#9cc9e8"/>`,
  shorts: `<path d="M22 22h56l6 56H58l-8-30-8 30H16z" fill="${NAVY}"/><rect x="22" y="22" width="56" height="8" fill="${RED}"/>`,
  bib: `<path d="M32 18q18 14 36 0l6 6q-4 8-8 10v40a10 10 0 0 1-10 10H44a10 10 0 0 1-10-10V34q-4-2-8-10z" fill="#f3c6d3"/><path d="M50 50c-3-5-11-3-9 3 1 4 9 8 9 8s8-4 9-8c2-6-6-8-9-3z" fill="${WH}"/>`,
  rainpants: `<path d="M26 14h48l4 74H56l-6-46-6 46H22z" fill="#f2c230"/><path d="M34 14v-6M66 14v-6" stroke="#e0b020" stroke-width="4"/>`,
  briefs: `<path d="M18 30h64l-6 22q-16 4-20 24h-12q-4-20-20-24z" fill="#9cc9e8"/><rect x="18" y="30" width="64" height="7" fill="${WH}"/>`,
  coat: `<path d="M34 14h32l18 16-6 10-8-6v56H30V34l-8 6-6-10z" fill="#7a5235"/><path d="M50 14v76" stroke="#5a3a2a" stroke-width="2"/><circle cx="46" cy="40" r="2" fill="${GOLD}"/><circle cx="46" cy="56" r="2" fill="${GOLD}"/><circle cx="46" cy="72" r="2" fill="${GOLD}"/>`,
  marius: `<path d="M30 14h40l20 18-8 12-8-6v52H26V38l-8 6-8-12z" fill="${NAVY}"/><path d="M26 30h48v12H26z" fill="${WH}"/><path d="M32 32l3 4-3 4-3-4zM42 32l3 4-3 4-3-4zM52 32l3 4-3 4-3-4zM62 32l3 4-3 4-3-4zM72 32l3 4-3 4-3-4z" fill="${RED}"/><path d="M26 76h48v6H26z" fill="${RED}"/><path d="M42 14q8 8 16 0" stroke="${WH}" stroke-width="3" fill="none"/>`,
  sweater: `<path d="M30 14h40l20 18-8 12-8-6v52H26V38l-8 6-8-12z" fill="${GRN}"/><path d="M42 14q8 8 16 0" stroke="#255a40" stroke-width="3" fill="none"/><path d="M26 84h48" stroke="#255a40" stroke-width="4"/>`,
  dress: `<path d="M40 12h20l2 18 20 60H18l20-60z" fill="${RED}"/><path d="M28 70h44" stroke="${WH}" stroke-width="5"/><path d="M32 74l3 3-3 3-3-3zM44 74l3 3-3 3-3-3zM56 74l3 3-3 3-3-3zM68 74l3 3-3 3-3-3z" fill="${GOLD}"/>`,
  pants: `<path d="M28 10h44l4 82H56l-6-50-6 50H24z" fill="#4a5f7a"/><rect x="28" y="10" width="44" height="7" fill="#3a4c63"/>`,
  raincoat: `<path d="M34 14h32l18 16-6 10-8-6v56H30V34l-8 6-6-10z" fill="#f2c230"/><path d="M38 14q12-12 24 0" fill="#e0b020"/><path d="M50 18v72" stroke="#c99a1a" stroke-width="2"/>`,
  tshirt: `<path d="M32 16h36l22 16-10 12-10-6v52H30V38l-10 6-10-12z" fill="#e85d75"/><path d="M42 16q8 8 16 0" stroke="#c84060" stroke-width="3" fill="none"/>`,
  skirt: `<path d="M34 24h32l18 62H16z" fill="${GRN}"/><rect x="34" y="18" width="32" height="8" fill="#255a40"/><path d="M22 74h56" stroke="${GOLD}" stroke-width="3"/>`,
  pyjamas: `<path d="M32 12h36l22 16-10 12-10-6v24H30V34l-10 6-10-12z" fill="#9cc9e8"/><path d="M30 58h40l4 34H54l-4-24-4 24H26z" fill="#7fb3d9"/><path d="M40 28l1.5 3h3l-2.5 2 1 3-3-2-3 2 1-3-2.5-2h3zM58 40l1.5 3h3l-2.5 2 1 3-3-2-3 2 1-3-2.5-2h3z" fill="${GOLD}"/>`,
  hoodie: `<path d="M32 22h36l22 14-10 12-10-6v48H30V42l-10 6-10-12z" fill="#6d5a45"/><path d="M36 22q14-20 28 0q-14 10-28 0z" fill="#5a4a38"/><path d="M44 30v12M56 30v12" stroke="${WH}" stroke-width="2"/><rect x="38" y="62" width="24" height="12" rx="3" fill="#5a4a38"/>`,
  sunglasses: `<path d="M10 40h80" stroke="#222" stroke-width="4"/><path d="M14 40h30q0 22-15 22T14 40zM56 40h30q0 22-15 22T56 40z" fill="#222"/><path d="M20 46q4-3 8-2M62 46q4-3 8-2" stroke="#666" stroke-width="2" fill="none"/>`,
  hanger: `<path d="M50 20q-6 0-6-6t6-6 6 6l-6 10L14 44h72z" fill="none" stroke="#8a9396" stroke-width="3"/><path d="M18 46h64l-6 44H24z" fill="${RED}"/><path d="M18 46h64v10H18z" fill="${WH}"/>`,
  keyboard: `<rect x="8" y="34" width="84" height="36" rx="5" fill="#ddd" stroke="#999" stroke-width="2"/><g fill="#fff" stroke="#aaa">${[0,1,2].map(r => [0,1,2,3,4,5,6,7,8].map(c => `<rect x="${13 + c * 8.6}" y="${39 + r * 8.5}" width="7" height="7" rx="1.5"/>`).join("")).join("")}</g><rect x="28" y="64" width="44" height="3" rx="1.5" fill="#aaa"/>`,
  envelope: `<rect x="12" y="24" width="76" height="52" rx="5" fill="${WH}" stroke="#bbb" stroke-width="2"/><path d="M12 28l38 28 38-28" fill="none" stroke="${RED}" stroke-width="3"/><circle cx="80" cy="24" r="9" fill="${RED}"/><text x="80" y="28.5" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="800" fill="${WH}">@</text>`,
  chat: `<path d="M14 18h72a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H42l-16 14 3-14H14a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#4a8"/><circle cx="34" cy="43" r="5" fill="${WH}"/><circle cx="50" cy="43" r="5" fill="${WH}"/><circle cx="66" cy="43" r="5" fill="${WH}"/>`,
  lock: `<path d="M34 44V32a16 16 0 0 1 32 0v12" fill="none" stroke="#8a9396" stroke-width="7"/><rect x="24" y="44" width="52" height="42" rx="7" fill="${GOLD}"/><text x="50" y="72" text-anchor="middle" font-family="system-ui" font-size="18" font-weight="900" fill="#7a5a10">•••</text>`,
  globe: `<circle cx="50" cy="50" r="36" fill="#8fc7e8" stroke="#4f8fb8" stroke-width="3"/><path d="M14 50h72M50 14q-20 36 0 72M50 14q20 36 0 72M20 30h60M20 70h60" stroke="#4f8fb8" stroke-width="2" fill="none"/>`,
  refresh: `<path d="M74 40a26 26 0 1 0 2 22" fill="none" stroke="#4a8" stroke-width="8" stroke-linecap="round"/><path d="M80 22v22H58z" fill="#4a8"/>`,
  save: `<path d="M50 14v46" stroke="#4a8" stroke-width="9" stroke-linecap="round"/><path d="M30 44l20 22 20-22" fill="none" stroke="#4a8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><rect x="18" y="76" width="64" height="10" rx="5" fill="#2f6f4f"/>`,
  video: `<rect x="12" y="20" width="76" height="56" rx="8" fill="#333"/><path d="M42 34v28l24-14z" fill="${WH}"/><rect x="12" y="80" width="76" height="5" rx="2.5" fill="#ccc"/><rect x="12" y="80" width="30" height="5" rx="2.5" fill="${RED}"/>`,
  music: `<path d="M38 70V22l40-8v48" fill="none" stroke="${DK}" stroke-width="5"/><ellipse cx="30" cy="72" rx="10" ry="7" fill="${DK}"/><ellipse cx="70" cy="64" rx="10" ry="7" fill="${DK}"/><path d="M38 32l40-8" stroke="${DK}" stroke-width="7"/>`,
  picture: `<rect x="14" y="18" width="72" height="62" rx="3" fill="#a8743a"/><rect x="20" y="24" width="60" height="50" fill="#bfe3ff"/><path d="M20 74l20-26 12 14 10-10 18 22z" fill="#4f7f6f"/><path d="M34 52l6-8 6 8z" fill="${WH}"/><circle cx="66" cy="36" r="6" fill="${GOLD}"/>`,
  virus: `<g stroke="#4a8" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a => `<path d="M50 50L${(50 + 36 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(50 + 36 * Math.sin(a * Math.PI / 180)).toFixed(1)}"/>`).join("")}</g>${[0,45,90,135,180,225,270,315].map(a => `<circle cx="${(50 + 37 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(50 + 37 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="4" fill="#2f8f5f"/>`).join("")}<circle cx="50" cy="50" r="22" fill="#9be08f"/><circle cx="43" cy="46" r="3" fill="${DK}"/><circle cx="57" cy="46" r="3" fill="${DK}"/><path d="M42 58q8-6 16 0" stroke="${DK}" stroke-width="2.5" fill="none"/>`,
  speaker: `<path d="M18 40h14l18-16v52L32 60H18z" fill="#555"/><path d="M60 36q8 14 0 28M70 28q14 22 0 44M80 20q20 30 0 60" stroke="#4a8" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  dipper: `<rect width="100" height="100" rx="16" fill="#14213d"/><g fill="${WH}">${[[16,30],[30,26],[44,32],[56,40],[60,62],[82,64],[84,44]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g><path d="M16 30L30 26 44 32 56 40 60 62 82 64 84 44 56 40" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity=".7"/>`,
  apple: `<path d="M50 16v18" stroke="#5a3a2a" stroke-width="3"/><path d="M50 34c-12-8-28 0-24 18 3 14 14 20 24 16 10 4 21-2 24-16 4-18-12-26-24-18z" fill="${RED}"/><path d="M50 22q10-8 16-2" stroke="${GRN}" stroke-width="5" fill="none"/><path d="M50 74v14M42 82l8 8 8-8" stroke="#8a9396" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  countdown: `<circle cx="50" cy="50" r="36" fill="${WH}" stroke="${RED}" stroke-width="5"/><text x="50" y="58" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="900" fill="${RED}">10…1</text>`,
  sled: `<path d="M14 70h66q10 0 10-10" fill="none" stroke="#5a3a2a" stroke-width="4" stroke-linecap="round"/><rect x="18" y="44" width="56" height="12" rx="3" fill="${RED}"/><path d="M26 56v14M66 56v14M24 44V30h10" stroke="#a8743a" stroke-width="4" fill="none"/><path d="M6 86q50-10 88 0" stroke="#c9dfee" stroke-width="5" fill="none"/>`,
  scooter: `<circle cx="24" cy="80" r="9" fill="#333"/><circle cx="76" cy="80" r="9" fill="#333"/><path d="M24 76h46l6-56" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><path d="M66 20h20" stroke="#333" stroke-width="5" stroke-linecap="round"/>`,
  kayak: `<rect x="0" y="62" width="100" height="38" rx="0" fill="#4f8fb8"/><path d="M8 60q42 12 84 0q-42-10-84 0z" fill="#e8742a"/><ellipse cx="50" cy="58" rx="9" ry="3" fill="#333"/><path d="M22 36l56 40" stroke="#a8743a" stroke-width="3"/><path d="M16 32l10 4-4 4zM84 80l-10-4 4-4z" fill="#333"/>`,
  rowboat: `<rect x="0" y="64" width="100" height="36" fill="#4f8fb8"/><path d="M12 56h76l-10 16H22z" fill="#a8743a"/><path d="M12 56h76" stroke="#7a5235" stroke-width="3"/><path d="M30 40l-14 34M70 40l14 34" stroke="#c98a4b" stroke-width="3"/>`,
  board: `<rect x="10" y="44" width="80" height="14" rx="7" fill="${RED}"/><circle cx="26" cy="64" r="6" fill="#333"/><circle cx="74" cy="64" r="6" fill="#333"/>`,
  football: `<circle cx="50" cy="50" r="34" fill="${WH}" stroke="#333" stroke-width="2.5"/><path d="M50 36l13 9-5 16H42l-5-16z" fill="#333"/><path d="M50 36V18M63 45l15-6M58 61l9 14M42 61l-9 14M37 45l-15-6" stroke="#333" stroke-width="2"/>`,
  poles: `<path d="M34 10L28 90M66 10L72 90" stroke="#8a9396" stroke-width="4" stroke-linecap="round"/><rect x="30" y="8" width="8" height="16" rx="3" fill="#222"/><rect x="62" y="8" width="8" height="16" rx="3" fill="#222"/><circle cx="29" cy="84" r="6" fill="none" stroke="#222" stroke-width="2.5"/><circle cx="71" cy="84" r="6" fill="none" stroke="#222" stroke-width="2.5"/>`,
  lotion: `<rect x="34" y="30" width="32" height="60" rx="8" fill="${GOLD}"/><rect x="42" y="14" width="16" height="16" rx="3" fill="${RED}"/><circle cx="50" cy="56" r="10" fill="${WH}"/><path d="M50 48v16M42 56h16" stroke="${GOLD}" stroke-width="3"/>`,
  tub: `<path d="M10 46h80v10a28 28 0 0 1-28 28H38a28 28 0 0 1-28-28z" fill="${WH}" stroke="#bbb" stroke-width="2"/><path d="M24 46V22a8 8 0 0 1 16 0" fill="none" stroke="#8a9396" stroke-width="4"/>${[[30,40,7],[44,36,9],[60,40,7],[72,38,5],[52,28,4]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dff1fb" stroke="#9cc9e8"/>`).join("")}<path d="M28 84l-4 8M72 84l4 8" stroke="#bbb" stroke-width="3"/>`,
  soap: `<rect x="22" y="50" width="56" height="30" rx="12" fill="#f3c6d3"/>${[[34,40,8],[52,32,10],[70,40,7],[62,20,5],[40,22,5]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dff1fb" stroke="#9cc9e8"/>`).join("")}`,
  basket: `<path d="M16 44h68l-8 42H24z" fill="#c98a4b"/><path d="M16 44h68" stroke="#8a5a2b" stroke-width="4"/><path d="M30 50l4 32M44 50l2 32M58 50l-2 32M70 50l-4 32" stroke="#8a5a2b" stroke-width="2"/><circle cx="36" cy="38" r="8" fill="${RED}"/><rect x="48" y="26" width="16" height="16" rx="2" fill="${GOLD}"/>`,
  eye: `<path d="M8 50q42-40 84 0q-42 40-84 0z" fill="${WH}" stroke="${DK}" stroke-width="3"/><circle cx="50" cy="50" r="15" fill="#4f8fb8"/><circle cx="50" cy="50" r="7" fill="${DK}"/><circle cx="45" cy="45" r="3" fill="${WH}"/>`,
  ear: `<path d="M60 20c-22-4-34 12-32 30 1 10 8 14 10 22 2 10 14 14 20 4" fill="${SK}" stroke="${SK2}" stroke-width="3"/><path d="M50 36c-8 0-10 10-4 14 4 3 2 8-2 8" fill="none" stroke="${SK2}" stroke-width="3"/><path d="M72 36q8 14 0 28M80 28q14 22 0 44" stroke="#4a8" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  // each country's real stop sign (v134): Brazil PARE, Korea 정지, Japan a red triangle with 止まれ; Europe and Russia say STOP
  stop: (typeof LANG !== "undefined" && LANG === "ja")
    ? `<path d="M10 16H90L50 88z" fill="#d62828" stroke="${WH}" stroke-width="4" stroke-linejoin="round"/><text x="50" y="44" text-anchor="middle" font-family="system-ui" font-size="17" font-weight="900" fill="${WH}">止まれ</text>`
    : `<path d="M34 10h32l24 24v32L66 90H34L10 66V34z" fill="${RED}" stroke="${WH}" stroke-width="4"/><text x="50" y="58" text-anchor="middle" font-family="system-ui" font-size="22" font-weight="900" fill="${WH}">${({ pt: "PARE", ko: "정지" })[typeof LANG !== "undefined" ? LANG : ""] || "STOP"}</text>`,
  plus: `<circle cx="50" cy="50" r="36" fill="#4a8"/><path d="M50 30v40M30 50h40" stroke="${WH}" stroke-width="10" stroke-linecap="round"/>`,
  check: `<circle cx="50" cy="50" r="36" fill="#4a8"/><path d="M32 52l12 12 24-26" fill="none" stroke="${WH}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  hand: `<path d="M36 90V48l-8-12c-3-5 3-9 7-5l7 9V18c0-6 8-6 8 0v22-28c0-6 8-6 8 0v28-22c0-6 8-6 8 0v24-14c0-6 8-6 8 0v34c0 14-10 28-24 28z" fill="${SK}" stroke="${SK2}" stroke-width="2.5"/>`,
  thumb: `<path d="M28 50h12l12-26c4-8 14-4 12 4l-4 14h18c6 0 8 6 6 10l-8 26c-1 4-4 6-8 6H40V50" fill="${SK}" stroke="${SK2}" stroke-width="2.5"/><rect x="18" y="48" width="18" height="40" rx="3" fill="#4a8"/>`,
  thumbdown: `<g transform="rotate(180 50 50)"><path d="M28 50h12l12-26c4-8 14-4 12 4l-4 14h18c6 0 8 6 6 10l-8 26c-1 4-4 6-8 6H40V50" fill="${SK}" stroke="${SK2}" stroke-width="2.5"/><rect x="18" y="48" width="18" height="40" rx="3" fill="${RED}"/></g>`,
  lunch: `<path d="M18 44h64l-6 40H24z" fill="#efe6d6" stroke="#c9b99a" stroke-width="2"/><path d="M22 52h56" stroke="#c9b99a"/><path d="M28 36q22-14 44 0v10H28z" fill="#e9c49a"/><path d="M28 44h44" stroke="#7fb35a" stroke-width="5"/><path d="M28 40h44" stroke="#f2c230" stroke-width="3"/>`,
  cake: `<rect x="20" y="46" width="60" height="36" rx="4" fill="#f3c6d3"/><path d="M20 58q10 8 20 0t20 0 20 0" stroke="${WH}" stroke-width="5" fill="none"/><path d="M36 46V32M50 46V30M64 46V32" stroke="#9cc9e8" stroke-width="4"/><path d="M36 26q3 4 0 6q-3-2 0-6zM50 24q3 4 0 6q-3-2 0-6zM64 26q3 4 0 6q-3-2 0-6z" fill="${GOLD}"/>`,
  sundown: `<circle cx="50" cy="60" r="18" fill="${GOLD}"/>`,
  manger: `<path d="M22 56h56l-8 26H30z" fill="#a8743a"/><path d="M22 56l-6 30M78 56l6 30" stroke="#7a5235" stroke-width="4"/><path d="M26 56q24-16 48 0" fill="${GOLD}"/><circle cx="50" cy="46" r="9" fill="${SK}"/><path d="M42 54q8 6 16 0" fill="${WH}"/><path d="M50 10l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="${GOLD}"/>`,
  tree: `<path d="M50 10L24 44h12L18 68h16L14 88h72L66 68h16L64 44h12z" fill="${GRN}"/><rect x="45" y="86" width="10" height="10" fill="#7a5235"/><path d="M50 4l2.5 6 6 .5-4.5 4 1.5 6-5.5-3.5-5.5 3.5 1.5-6-4.5-4 6-.5z" fill="${GOLD}"/><circle cx="40" cy="58" r="3" fill="${RED}"/><circle cx="60" cy="74" r="3" fill="${RED}"/><circle cx="54" cy="40" r="3" fill="${RED}"/>`,
  carol: `<path d="M50 14L30 46h10L24 70h16L18 90h40" fill="${GRN}"/><path d="M62 70V30l26-6v40" fill="none" stroke="${DK}" stroke-width="4"/><ellipse cx="56" cy="72" rx="7" ry="5" fill="${DK}"/><ellipse cx="82" cy="66" rx="7" ry="5" fill="${DK}"/>`,
  julaften: `<rect width="100" height="100" rx="16" fill="#14213d"/><path d="M50 10l3 9 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z" fill="${GOLD}"/><path d="M14 90V62l18-14 18 14v28zM50 90V58l20-16 20 16v32z" fill="${RED}"/><rect x="22" y="70" width="8" height="8" fill="${GOLD}"/><rect x="62" y="64" width="8" height="8" fill="${GOLD}"/><rect x="74" y="64" width="8" height="8" fill="${GOLD}"/><path d="M0 90h100v-4H0z" fill="${WH}"/>`,
  nissehue: `<path d="M22 76Q40 10 84 32L74 76Z" fill="${RED}"/><rect x="16" y="70" width="68" height="14" rx="7" fill="${WH}"/><circle cx="84" cy="32" r="9" fill="${WH}"/>`,
  yggdrasil: `<path d="M44 92V58q-20 8-30-2M56 92V58q20 8 30-2M44 92q-14 4-24 0M56 92q14 4 24 0" stroke="#7a5235" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="43" y="40" width="14" height="52" fill="#7a5235"/><circle cx="50" cy="32" r="24" fill="${GRN}"/><circle cx="30" cy="40" r="14" fill="#3f8a63"/><circle cx="70" cy="40" r="14" fill="#3f8a63"/><circle cx="50" cy="16" r="12" fill="#3f8a63"/><circle cx="62" cy="26" r="3" fill="${GOLD}"/><circle cx="38" cy="30" r="3" fill="${GOLD}"/>`,
  asgard: `<rect width="100" height="100" rx="16" fill="#bfe3ff"/><path d="M8 90q30-60 84 0" fill="none" stroke="${RED}" stroke-width="4"/><path d="M14 90q28-50 72 0" fill="none" stroke="${GOLD}" stroke-width="4"/><path d="M20 90q24-40 60 0" fill="none" stroke="#4a8" stroke-width="4"/><ellipse cx="50" cy="44" rx="34" ry="10" fill="${WH}"/><path d="M30 42V22h6v-6h6v6h4V12h8v10h4v-6h6v6h6v20z" fill="${GOLD}" stroke="#b8860b"/>`,
  midgard: `<circle cx="50" cy="50" r="26" fill="#8fc7e8"/><path d="M38 38q8-4 12 4t10 2M34 56q10 0 14 8M58 58q6-4 10 2" stroke="#4a8" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="50" r="38" fill="none" stroke="#3f8a63" stroke-width="7" stroke-dasharray="3 0"/><circle cx="50" cy="12" r="6" fill="#3f8a63"/><circle cx="52" cy="11" r="1.5" fill="${GOLD}"/>`,
  sword: `<path d="M50 8l7 10v54h-14V18z" fill="#c9d1d4" stroke="#8a9396" stroke-width="1.5"/><rect x="30" y="72" width="40" height="7" rx="3" fill="#a8743a"/><rect x="46" y="79" width="8" height="12" fill="#5a3a2a"/><circle cx="50" cy="94" r="4" fill="${GOLD}"/>`,
  pacifier: `<circle cx="50" cy="50" r="10" fill="#f3c6d3"/><ellipse cx="50" cy="56" rx="26" ry="12" fill="#9cc9e8"/><circle cx="50" cy="56" r="7" fill="#5aa6d6"/><circle cx="50" cy="80" r="10" fill="none" stroke="#5aa6d6" stroke-width="4"/>`,
  puzzle: `<path d="M20 20h22a8 8 0 1 1 16 0h22v22a8 8 0 1 0 0 16v22H58a8 8 0 1 0-16 0H20V58a8 8 0 1 1 0-16z" fill="#4a8" stroke="#2f6f4f" stroke-width="2.5"/>`,
  sandbox: `<path d="M10 60h80v24H10z" fill="#a8743a"/><path d="M14 62h72v10q-36-12-72 0z" fill="#ead39c"/><path d="M30 46h14l-2 16H32z" fill="${RED}"/><path d="M33 46q4-8 8 0" stroke="${RED}" stroke-width="2" fill="none"/><path d="M62 62l10-22" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/><ellipse cx="73" cy="38" rx="5" ry="7" fill="${GOLD}"/>`,
  kindergarten: `<path d="M18 50L50 24l32 26v38H18z" fill="${GOLD}"/><path d="M12 54L50 22l38 32" stroke="${RED}" stroke-width="6" fill="none"/><rect x="42" y="66" width="16" height="22" fill="${RED}"/><circle cx="32" cy="62" r="5" fill="${WH}"/><circle cx="68" cy="62" r="5" fill="${WH}"/>`,
  farm: `<rect x="0" y="66" width="100" height="34" fill="#7fb35a"/><path d="M20 70V44l22-16 22 16v26z" fill="${RED}"/><path d="M14 46l28-22 28 22" stroke="${WH}" stroke-width="4" fill="none"/><rect x="34" y="52" width="16" height="18" fill="${WH}"/><path d="M34 52l16 18M50 52L34 70" stroke="${RED}" stroke-width="2"/>`,
  clothesline: `<path d="M6 24h88" stroke="#8a9396" stroke-width="2"/><path d="M14 24h24l4 8-6 2v28H18V34l-6-2z" fill="${RED}"/><path d="M52 24h14l2 40H50z" fill="${NAVY}"/><path d="M74 24h16l6 34H70z" fill="${GRN}"/>`,
  swim: `<rect width="100" height="100" rx="16" fill="#bfe3ff"/><circle cx="46" cy="50" r="13" fill="#f7dcc8"/><path d="M33 47C32 34 60 34 59 47Z" fill="${RED}"/><circle cx="42" cy="51" r="1.8" fill="${DK}"/><circle cx="51" cy="51" r="1.8" fill="${DK}"/><path d="M62 52q10-16 20-8" stroke="#f7dcc8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 62q12-8 25 0t25 0 25 0 25 0v38H0z" fill="#4f8fb8"/><path d="M0 74q12-6 25 0t25 0 25 0 25 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`,
  bowo: `<path d="M34 10q46 40 0 80" fill="none" stroke="#a8743a" stroke-width="6" stroke-linecap="round"/><path d="M34 10v80" stroke="#ddd" stroke-width="1.5"/><path d="M18 50h62" stroke="#7a5235" stroke-width="3"/><path d="M80 50l-10-6v12z" fill="#8a9396"/><path d="M18 50l-6-5M18 50l-6 5" stroke="${RED}" stroke-width="3"/>`,
};
const obj = k => S(O[k] || "", k === "dipper" || k === "julaften" || k === "asgard" ? "#14213d" : CREAM);

// ---------- colors, shapes, numbers, calendar, sky, weather, flags ----------
const col = hex => S(`<path d="M50 12c22 0 38 16 38 34 0 12-10 16-18 16-6 0-8 4-6 10 2 8-4 16-14 16-22 0-38-18-38-38S28 12 50 12z" fill="${hex}" stroke="${hex === "#ffffff" ? "#cfcfcf" : "rgba(0,0,0,.12)"}" stroke-width="2"/><circle cx="34" cy="38" r="6" fill="${CREAM}"/><circle cx="54" cy="28" r="5" fill="${CREAM}"/><path d="M40 30q4-6 10-7" stroke="#fff" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`);
const rainbow = () => S(["#d42a3c", "#f08a24", "#f2c230", "#2f9e5b", "#2f6fd6", "#8b5cc4"].map((c, i) => `<circle cx="${22 + (i % 3) * 28}" cy="${34 + Math.floor(i / 3) * 32}" r="12" fill="${c}"/>`).join(""));
const SH = {
  circle: `<circle cx="50" cy="50" r="34" fill="none" stroke="C" stroke-width="10"/>`, triangle: `<path d="M50 14L88 84H12z" fill="C"/>`,
  star: O.star.replace(GOLD, "C"), heart: O.heart.replace("#d42a3c", "C"),
  stripe: `<g fill="C">${[0, 1, 2, 3, 4].map(i => `<rect x="${12 + i * 16}" y="14" width="8" height="72" rx="3"/>`).join("")}</g>`,
  dot: `<g fill="C">${[[26, 26], [50, 26], [74, 26], [26, 50], [50, 50], [74, 50], [26, 74], [50, 74], [74, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g>`,
  cross: `<path d="M24 24l52 52M76 24L24 76" stroke="C" stroke-width="13" stroke-linecap="round"/>`,
  sphere: `<defs><radialGradient id="sg" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="C"/></radialGradient></defs><circle cx="50" cy="50" r="34" fill="url(#sg)"/>`,
  cube: `<path d="M50 14l34 16v40L50 86 16 70V30z" fill="C"/><path d="M16 30l34 16 34-16M50 46v40" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><path d="M50 14l34 16-34 16-34-16z" fill="#fff" opacity=".25"/>`,
  line: `<path d="M14 50h72" stroke="C" stroke-width="10" stroke-linecap="round"/>`, arrow: `<path d="M14 50h60M56 30l22 20-22 20" stroke="C" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  diamond: `<path d="M50 10l34 40-34 40-34-40z" fill="C"/>`, crescent: `<path d="M64 14a38 38 0 1 0 0 72a30 30 0 1 1 0-72z" fill="C"/>`,
  cylinder: `<path d="M24 26v48a26 10 0 0 0 52 0V26" fill="C"/><ellipse cx="50" cy="26" rx="26" ry="10" fill="#fff" opacity=".5" stroke="C" stroke-width="3"/>`,
  cone: `<path d="M50 12L78 76a28 10 0 0 1-56 0z" fill="C"/><ellipse cx="50" cy="76" rx="28" ry="10" fill="#fff" opacity=".3"/>`,
};
const shp = (k, c) => S(SH[k].replace(/C/g, c || "#c8102e"));
const num = (n, dots) => { let s = `<text x="50" y="${dots ? 62 : 68}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="900" font-size="${String(n).length > 3 ? 34 : String(n).length > 2 ? 44 : 58}" fill="#c8102e">${n}</text>`;
  if (dots) for (let i = 0; i < dots; i++) s += `<circle cx="${50 - (Math.min(dots, 5) - 1) * 6 + (i % 5) * 12}" cy="${78 + Math.floor(i / 5) * 10}" r="4" fill="#22385e"/>`;
  return S(`<path d="M10 12h80" stroke="#e9b949" stroke-width="3" opacity=".6"/>` + s); };
const cal = (head, hi, extra = "") => { let s = `<rect x="14" y="14" width="72" height="74" rx="8" fill="${WH}" stroke="#ddd" stroke-width="2"/><path d="M14 22a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v12H14z" fill="${RED}"/><text x="50" y="30" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="900" fill="${WH}">${head}</text>`;
  if (hi === "month") for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) s += `<rect x="${19 + c * 9.2}" y="${40 + r * 9}" width="7" height="7" rx="1.5" fill="#e8e1d4"/>`;
  else if (hi === "year") for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += `<rect x="${20 + c * 15.5}" y="${42 + r * 14}" width="12" height="11" rx="2" fill="${(r * 4 + c) % 3 ? "#e8e1d4" : "#f2c4a0"}"/>`;
  else for (let c = 0; c < 7; c++) s += `<rect x="${19 + c * 9.2}" y="52" width="7.4" height="18" rx="2" fill="${hi === "all" || hi === c ? "#c8102e" : "#e8e1d4"}"/>`;
  return S(s + extra); };
const clock = () => S(`<circle cx="50" cy="50" r="36" fill="${WH}" stroke="#22385e" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx="${(50 + 29 * Math.cos(i * Math.PI / 6)).toFixed(1)}" cy="${(50 + 29 * Math.sin(i * Math.PI / 6)).toFixed(1)}" r="2" fill="#22385e"/>`).join("")}<path d="M50 50V28M50 50l14 8" stroke="#c8102e" stroke-width="4" stroke-linecap="round"/>`);
const sky = k => { const C = { morning: ["#ffd9a0", "#f6a07a", "sun", 62], evening: ["#6b5ea7", "#e98a6b", "sun", 66], night: ["#0f1c33", "#22385e", "moon", 0], day: ["#9fd0f5", "#dceefb", "sun", 30] }[k];
  let s = `<defs><linearGradient id="sk${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient></defs><rect width="100" height="100" rx="16" fill="url(#sk${k})"/>`;
  if (C[2] === "sun") s += `<circle cx="50" cy="${C[3]}" r="14" fill="${GOLD}"/>`;
  else s += `<path d="M10 30q20-14 40-2t40-8" stroke="#3fcf7f" stroke-width="6" fill="none" opacity=".55"/><path d="M68 18a12 12 0 1 0 8 20a10 10 0 1 1-8-20z" fill="#f6f1d0"/>${[[16, 14], [30, 40], [86, 50], [44, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join("")}`;
  s += `<path d="M0 70l22-20 16 12 18-22 20 18 24-10v52H0z" fill="${k === "night" ? "#0b1424" : "#2b4a4a"}"/><path d="M0 84q50-6 100 0v0H0z" fill="#16323a"/>`;
  return S(s, C[0]); };
const wx = k => { const cloud = (x, y, c = "#fff") => `<path d="M${x} ${y}a12 12 0 0 1 4-23 16 16 0 0 1 30-4 12 12 0 0 1 12 27z" fill="${c}"/>`;
  const W = { sun: O.sun, rain: cloud(22, 52, "#e6edf2") + `<path d="M32 62l-4 10M46 62l-4 10M60 62l-4 10M40 76l-4 10M54 76l-4 10" stroke="#4f8fb8" stroke-width="4" stroke-linecap="round"/>`,
    wind: `<path d="M12 36h50a10 10 0 1 0-10-10M12 54h66a10 10 0 1 1-10 10M12 72h34" stroke="#7fb3d9" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    thunder: cloud(22, 50, "#9aa7b4") + `<path d="M52 52l-12 18h10l-6 18 18-24H52l6-12z" fill="${GOLD}"/>`,
    mixed: `<circle cx="62" cy="36" r="16" fill="${GOLD}"/>` + cloud(18, 70), puddle: `<ellipse cx="50" cy="74" rx="38" ry="10" fill="#7fb3d9"/><ellipse cx="50" cy="74" rx="20" ry="4" fill="none" stroke="#fff" stroke-width="2"/>` + `<path d="M50 20q-8 14 0 18q8-4 0-18z" fill="#4f8fb8"/>` };
  return S(W[k], "#dceefb"); };
const FL = { no: `<rect x="8" y="20" width="84" height="60" rx="4" fill="#ba0c2f"/><path d="M8 50h84M38 20v60" stroke="#fff" stroke-width="16"/><path d="M8 50h84M38 20v60" stroke="#00205b" stroke-width="8"/>`,
  is: `<rect x="8" y="20" width="84" height="60" rx="4" fill="#02529c"/><path d="M8 50h84M38 20v60" stroke="#fff" stroke-width="16"/><path d="M8 50h84M38 20v60" stroke="#dc1e35" stroke-width="8"/>`,
  gl: `<rect x="8" y="20" width="84" height="60" rx="4" fill="#fff" stroke="#ddd"/><rect x="8" y="50" width="84" height="30" fill="#d00c33"/><path d="M24 50a16 16 0 0 1 32 0z" fill="#d00c33"/><path d="M24 50a16 16 0 0 0 32 0z" fill="#fff"/>`,
  us: `<rect x="8" y="20" width="84" height="60" rx="4" fill="#fff"/>${[0, 2, 4, 6].map(i => `<rect x="8" y="${20 + i * 8.6}" width="84" height="8.6" fill="#b22234"/>`).join("")}<rect x="8" y="20" width="38" height="30" fill="#3c3b6e"/>` };
const flag = k => S(FL[k] + `<path d="M8 20v66" stroke="#5a3a2a" stroke-width="4"/>`);

// ---------- word card (for phrases and abstract words) ----------
const lines = (t, max) => { const out = []; let cur = ""; t.split(" ").forEach(w => { if ((cur + " " + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); if (cur) out.push(cur); return out; };
const bubble = (text, c) => { const L = lines(text, text.length > 30 ? 15 : 11).slice(0, 4), m = Math.max(...L.map(l => l.length)), fs = Math.max(9, Math.min(17, 78 / (0.58 * m)));
  const y0 = 46 - (L.length - 1) * fs * .6;
  return S(`<rect width="100" height="100" rx="16" fill="${c}"/><path d="M0 84h100v4H0z" fill="#fff" opacity=".22"/>${[10, 24, 38, 52, 66, 80].map(x => `<path d="M${x} 92l3 3-3 3-3-3z" fill="#fff" opacity=".35"/>`).join("")}<path d="M16 14h68a10 10 0 0 1 10 10v38a10 10 0 0 1-10 10H44l-16 12 3-12H16A10 10 0 0 1 6 62V24a10 10 0 0 1 10-10z" fill="#fff"/>` +
    L.map((l, i) => `<text x="50" y="${(y0 + i * fs * 1.2 + fs * .35).toFixed(1)}" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="800" font-size="${fs.toFixed(1)}" fill="#1e2622">${esc(l)}</text>`).join(""), c); };
const gist = en => { let t = en.split(" / ")[0].replace(/\s*\(.*?\)\s*/g, " ").trim(); return t.charAt(0).toUpperCase() + t.slice(1); };

// ---------- the map: word → picture ----------
const T = {
  // people & family
  mamma: "p:mom", mor: "p:mom", pappa: "p:dad", far: "p:dad", bror: "p:boy", søster: "p:girl", gutt: "p:boy", jente: "p:girl", barn: "p:boy+girl", baby: "p:baby",
  bestefar: "p:gpa", bestemor: "p:gma", farfar: "p:gpa", farmor: "p:gma", morfar: "p:gpa.cap", mormor: "p:gma.redw.gma", onkel: "p:redm", tante: "p:redw",
  fetter: "p:boy2", kusine: "p:girl2", niese: "p:girl2", nevø: "p:boy2", søsken: "p:boy+girl", tvillinger: "p:girl+girl", foreldre: "p:mom+dad",
  besteforeldre: "p:gma+gpa", barnebarn: "p:gpa+baby", sønn: "p:dad+boy", datter: "p:dad+girl", storebror: "p:boy+baby", lillebror: "p:girl+baby",
  storesøster: "p:girl+baby", lillesøster: "p:boy+baby", familie: "p:dad+mom+boy", svigermor: "p:gma.woman", nabo: "p:man.house", gjest: "p:woman.suitcase",
  menneske: "p:man+woman", folk: "p:man+woman+girl", mann: "p:man", kone: "p:woman.ring", kjæreste: "p:man+woman!heart", venn: "p:boy+girl2", bestevenn: "p:boy+girl!heart",
  brannmann: "p:man.fire", politi: "p:woman.police", bonde: "p:man.cap.noprop", pilot: "p:man.pilot", mekaniker: "p:man.cap.wrench", forsker: "p:woman.coat.flask",
  kunstner: "p:man.beret.brush", sanger: "p:woman.note", tannlege: "p:woman.coat.tooth", sykepleier: "p:woman.nurse.stetho", fisker: "p:redm.sou.fish",
  soldat: "p:man.army", frisør: "p:woman.scissors", baker: "p:man.chef.bread", lege: "p:man.coat.stetho", lærer: "p:woman.book", kokk: "p:man.chef.plate",
  postbud: "p:man.police.letter", snekker: "p:man.hard.hammer", elektriker: "p:woman.hard.bolt", dyrlege: "p:woman.coat.paw", servitør: "p:man.tray", ingeniør: "p:woman.hard.clip",
  sjef: "p:man.tie", kollega: "p:man.tie+woman", kunde: "p:woman.bag", turist: "p:man.camera", elev: "p:boy.book", student: "p:woman.grad",
  konge: "p:dad.crown", dronning: "p:mom.crown", viking: "p:viking", kriger: "p:viking.shield", berserk: "p:redm.bear", skjoldmøy: "p:redw.viking.shield",
  Sif: "p:mom.crown", Ull: "p:man.beanie.bow", nisse: "p:gpa.nisse.noprop", engel: "p:girl.halo",
  // love
  klem: "p:mom+girl!hearts", "god klem": "p:dad+boy!hearts", kyss: "p:mom+baby!heart", "holde hender": "p:boy+girl!hands", bryllup: "p:dad.tophat+mom.bride!heart",
  "pappa elsker deg": "p:dad+boy!heart", "mamma elsker deg": "p:mom+girl!heart", "gutten min": "p:dad+boy", "jenta mi": "p:mom+girl", kose: "p:mom+baby!hearts",
  smil: "f:happy,big,no", "hyggelig å møte deg": "p:gpa.nisse.noprop+dad!shake", "jeg er glad i deg": "p:mom+boy!heart", sammen: "p:dad+mom+girl!heart",
  // kids & daily actions
  leke: "p:boy.ball", hoppe: "p:girl.motion", løpe: "p:boy.motion", tegne: "p:girl.crayon", synge: "p:girl.note", danse: "p:girl2.note.motion", klatre: "o:ladder",
  gjemsel: "f:dot,smile,no,cover", sove: "p:man.sleep", spise: "p:boy.plate", drikke: "p:girl.cup", gå: "p:man.backpack.motion", "stå opp": "k:morning", våkne: "k:morning",
  bade: "o:tub", "kle på deg": "o:clothesline", "vaske hendene": "o:soap", rydde: "o:basket", se: "o:eye", høre: "o:ear", stopp: "o:stop", mer: "o:plus", ferdig: "o:check",
  ja: "o:thumb", nei: "o:thumbdown", vent: "o:hand", sitt: "p:girl", barnehage: "o:kindergarten", sandkasse: "o:sandbox", puslespill: "o:puzzle", smokk: "o:pacifier",
  // feelings (drawn faces)
  glad: "f:happy,smile,no", trøtt: "f:half,yawn,no,zzz", rolig: "f:closed,small,no", sulten: "f:dot,tongue,no,food", "lei seg": "f:dot,frown,worried,tear",
  sint: "f:dot,frown,angry", redd: "f:wide,wavy,worried,sweat", overrasket: "f:wide,o,up", tørst: "f:dot,o,no,drink", syk: "f:half,flat,worried,sick",
  stolt: "f:happy,smile,up,medal", morsom: "f:closed,big,no,tears", sjenert: "f:side,small,no,blush", spent: "f:star,big,up,spark", vondt: "f:dot,frown,worried,bandage",
  varm: "f:dot,o,no,hot,sweat", kald: "f:dot,wavy,worried,cold", forelsket: "f:heart,smile,no,blush", nervøs: "f:dot,teeth,worried,sweat", forvirret: "f:side,wavy,up,q",
  flau: "f:side,small,worried,blush", frisk: "f:happy,big,no,muscle", modig: "f:dot,smirk,angry,cape", koselig: "f:closed,smile,no,cocoa", "kjeder meg": "f:half,flat,no",
  mett: "f:closed,smile,no,food", sliten: "f:half,frown,worried,sweat", trist: "f:dot,frown,worried", ensom: "f:side,frown,worried", fornøyd: "f:happy,smile,no",
  bekymret: "f:dot,wavy,worried", sur: "f:dot,flat,angry", heldig: "f:happy,big,no,clover", våken: "f:wide,smile,up", gråte: "f:closed,frown,worried,tears",
  le: "f:closed,big,no", lykkelig: "f:happy,big,no,spark", snill: "f:happy,smile,no,blush", romvesen: "f:dot,smile,no,alien",
  // body
  hode: "b:hode", hals: "b:hals", skulder: "b:skulder", arm: "b:arm", albue: "b:albue", hånd: "b:hånd", finger: "b:finger", tommel: "b:tommel", mage: "b:mage",
  rygg: "b:rygg", kne: "b:kne", fot: "b:fot", tå: "b:tå", ben: "b:ben", hæl: "b:hæl", hud: "b:hud", bryst: "b:bryst", ankel: "b:ankel", lår: "b:lår", navle: "b:navle",
  nakke: "b:nakke", negl: "b:negl", øye: "b:øye", øre: "b:øre", nese: "b:nese", munn: "b:munn", tann: "b:tann", tunge: "b:tunge", hår: "b:hår", kinn: "b:kinn",
  haka: "b:haka", panne: "b:panne", leppe: "b:leppe", øyebryn: "b:øyebryn", ansikt: "b:ansikt", skjegg: "p:redm",
  // clothes
  ullgenser: "o:marius", genser: "o:sweater", kjole: "o:dress", bukse: "o:pants", regntøy: "o:raincoat", regnjakke: "o:raincoat", "t-skjorte": "o:tshirt", skjørt: "o:skirt",
  pysj: "o:pyjamas", hette: "o:hoodie", solbriller: "o:sunglasses", shorts: "o:shorts", smekke: "o:bib", regnbukse: "o:rainpants", undertøy: "o:briefs", truse: "o:briefs",
  frakk: "o:coat", klær: "o:hanger",
  // objects & tech
  stjerne: "o:star", sol: "o:sun", stjerneskudd: "o:shoot", dør: "o:door", vindu: "o:window", lampe: "o:lamp", stige: "o:ladder", kost: "o:broom", pakke: "o:box",
  bjelle: "o:bell", datamaskin: "o:pc", skjerm: "o:screen", lader: "o:plug", nettbrett: "o:tablet", kabel: "o:cable", hjerte: "o:heart", hjem: "o:home", strand: "o:beach",
  ski: "o:ski", telt: "o:tent", snøball: "o:snowball", tastatur: "o:keyboard", "e-post": "o:envelope", melding: "o:chat", passord: "o:lock", internett: "o:globe",
  oppdatering: "o:refresh", lagre: "o:save", video: "o:video", musikk: "o:music", bilde: "o:picture", virus: "o:virus", lyd: "o:speaker", stjernebilde: "o:dipper",
  tyngdekraft: "o:apple", nedtelling: "o:countdown", akebrett: "o:sled", akebakke: "o:sled", sparkesykkel: "o:scooter", kajakk: "o:kayak", ro: "o:rowboat",
  skateboard: "o:board", fotball: "o:football", skistaver: "o:poles", solkrem: "o:lotion", matpakke: "o:lunch", julaften: "o:julaften", "god jul": "o:tree",
  julesang: "o:carol", krybbe: "o:manger", nissehue: "o:nissehue", Yggdrasil: "o:yggdrasil", Åsgard: "o:asgard", Midgard: "o:midgard", kjærlighet: "o:heart",
  elske: "o:heart", "gratulerer med dagen!": "o:cake", bursdag: "o:cake", gård: "o:farm", app: "o:tablet", bue: "o:bowo",
  tur: "p:man.beanie.backpack", fiske: "p:redm.sou.rod", langrenn: "p:woman.beanie.skis", skihopp: "p:boy.beanie.skis.motion", svømme: "o:swim", sykkeltur: "p:man.beanie.motion",
  // weather & sky
  regn: "w:rain", vind: "w:wind", torden: "w:thunder", vær: "w:mixed", solskinn: "w:sun", pytt: "w:puddle",
  morgen: "k:morning", "god morgen": "k:morning", kveld: "k:evening", "god kveld": "k:evening", natt: "k:night", "god natt": "k:night", "sov godt": "k:night", "ha en fin dag": "k:day",
  // flags
  Norge: "g:no", Island: "g:is", Grønland: "g:gl", "jeg kommer fra USA": "g:us",
  // colors
  rød: "c:#d42a3c", blå: "c:#2f6fd6", gul: "c:#f2c230", grønn: "c:#2f9e5b", oransje: "c:#f08a24", lilla: "c:#8b5cc4", brun: "c:#8a5a3b", svart: "c:#1d1d1d",
  hvit: "c:#ffffff", beige: "c:#e8d6b3", lyseblå: "c:#9fd0f5", mørkeblå: "c:#1f3a7a", rosa: "c:#f29bb8", grå: "c:#9a9a9a", turkis: "c:#2ec4b6", farge: "c:rainbow",
  // shapes
  sirkel: "s:circle", trekant: "s:triangle", stjerneform: "s:star", hjerteform: "s:heart", stripe: "s:stripe", prikk: "s:dot", kryss: "s:cross", kule: "s:sphere",
  kube: "s:cube", linje: "s:line", pil: "s:arrow", diamant: "s:diamond", halvmåne: "s:crescent", sylinder: "s:cylinder", kjegle: "s:cone",
  // numbers & time
  en: "n:1:1", ett: "n:1:1", to: "n:2:2", tre: "n:3:3", fire: "n:4:4", fem: "n:5:5", seks: "n:6:6", syv: "n:7:7", åtte: "n:8:8", ni: "n:9:9", ti: "n:10:10",
  elleve: "n:11", tolv: "n:12", tretten: "n:13", femten: "n:15", tjue: "n:20", tretti: "n:30", hundre: "n:100", tusen: "n:1000",
  mandag: "d:MAN:0", tirsdag: "d:TIR:1", onsdag: "d:ONS:2", torsdag: "d:TOR:3", fredag: "d:FRE:4", lørdag: "d:LØR:5", søndag: "d:SØN:6",
  "i dag": "d:I DAG:3", "i morgen": "d:I MORGEN:4", "i går": "d:I GÅR:2", uke: "d:UKE:all", måned: "d:MÅNED:month", år: "d:ÅR:year", time: "x:clock",
};
const KEEP_PHOTO = new Set(["konge", "dronning"]); // crown & tiara photos read better than a drawing
// calendar labels in the learner's own language (v134: Portuguese and others showed Norwegian LØR / SØN / I GÅR / MÅNED)
const NO_DAYS = ["MAN", "TIR", "ONS", "TOR", "FRE", "LØR", "SØN"];
const calHead = (a, w) => { if (typeof LANG === "undefined" || LANG === "no" || !w) return a;
  if (!NO_DAYS.includes(a)) return "";   // today / tomorrow / week / month / year: the drawing shows it, no Norwegian text
  const s = String(w.no).replace(/^(le |la |el |der |die |das |il |lo |o |a |de |het |en |ett )/i, "").trim();
  return /[\u3040-\u9fff\uac00-\ud7af]/.test(s) ? s[0] : s.slice(0, 3).toUpperCase(); };
const render = (code, w) => { const [t, a, b] = code.split(":");
  switch (t) { case "p": return ppl(code.slice(2)); case "f": return face(code.slice(2)); case "b": return body(a); case "o": return obj(a);
    case "c": return a === "rainbow" ? rainbow() : col(a); case "s": return shp(a, typeof tone === "function" ? null : null); case "n": return num(a, b ? +b : 0);
    case "d": return cal(calHead(a, w), b === "all" || b === "month" || b === "year" ? b : +b, a === "I MORGEN" ? `<path d="M60 80h14l-5-5M74 80l-5 5" stroke="#22385e" stroke-width="2.5" fill="none"/>` : a === "I GÅR" ? `<path d="M40 80H26l5-5M26 80l5 5" stroke="#22385e" stroke-width="2.5" fill="none"/>` : "");
    case "x": return clock(); case "k": return sky(a); case "w": return wx(a); case "g": return flag(a); }
  return null; };
// ---------- clearer scenes for words a plain portrait can't show (2026-12-10) ----------
const kid = (k, x, y, s, mods = "") => g(draw(one(k + mods)), x, y, s);
const arm = (d, c, w = 8) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${SK}" stroke="${SK2}" stroke-width="1.2"/>`;
const sun = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}"/><g stroke="${GOLD}" stroke-width="2.5" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `<path d="M${x + c * (r + 3)} ${y + s * (r + 3)}L${x + c * (r + 8)} ${y + s * (r + 8)}"/>`; }).join("")}</g>`;
const heartAt = (x, y, k = 1, c = "#d42a3c") => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0c-3-5-11-3-9 3 1 4 9 9 9 9s8-5 9-9c2-6-6-8-9-3z" fill="${c}"/>`;
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="10" width="14" height="40" rx="3" fill="${BR}"/><circle cx="0" cy="0" r="22" fill="${GRN}"/><circle cx="-14" cy="10" r="14" fill="#3d8560"/><circle cx="14" cy="10" r="14" fill="#3d8560"/></g>`;
const hugScene = (a, b) => S(kid(a, 4, 2, .9) + kid(b, 30, 34, .62) +
  arm("M20 90Q22 70 44 72", P[a].sw, 9) + arm("M82 90Q80 70 58 72", P[a].sw, 9) + hand(46, 73) + hand(56, 73) + heartAt(82, 14, .9) + heartAt(18, 20, .6, "#e85d75"), "#e8f1ec");
const SCENE = {
  klem: () => hugScene("mom", "girl"), "god klem": () => hugScene("dad", "boy"), kose: () => hugScene("mom", "boy"), klemme: () => hugScene("dad", "girl"),
  kyss: () => S(g(draw({ ...P.mom, sleep: 1, props: [] }), -6, 8, .82) + g(babyG(), 42, 26, .66) + `<path d="M50 50q4 -3 7 0" stroke="#d42a3c" stroke-width="2.5" fill="none" stroke-linecap="round"/>` + heartAt(62, 18, .9) + heartAt(78, 30, .55, "#e85d75"), "#e8f1ec"),
  "holde hender": () => S(kid("boy", -6, 30, .7) + kid("girl", 36, 30, .7) + arm("M26 92Q38 98 47 90", RED, 7) + arm("M74 92Q62 98 53 90", GRN, 7) + hand(50, 89), "#e8f1ec"),
  spise: () => S(kid("boy", 11, 10, .78) + `<path d="M24 82h52q-4 16-26 16t-26-16z" fill="${WH}" stroke="#c9c2b5" stroke-width="2"/><path d="M28 83q22 6 44 0" stroke="#e9d9a8" stroke-width="5"/>` + arm("M70 96Q72 80 60 66", MUS, 3.5) + `<ellipse cx="58" cy="63" rx="5" ry="3.5" fill="#c9c2b5"/>`, "#fbeee0"),
  "kle på deg": () => S(`<path d="M14 30l10-8h14l10 8-6 8-4-3v24H24V35l-4 3z" fill="${RED}"/><path d="M20 52h24" stroke="${WH}" stroke-width="3"/><path d="M58 30h24l2 42h-11l-2-28-2 28H58z" fill="${NAVY}"/><path d="M40 78q10 8 20 0" stroke="#b9b2a5" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M56 76l4 2-2 4" stroke="#b9b2a5" stroke-width="3" fill="none" stroke-linecap="round"/>` + kid("girl", 28, 52, .48), "#fbeee0"),
  leke: () => S(kid("boy", 18, 6, .74) + `<rect x="6" y="78" width="16" height="16" rx="2" fill="${RED}"/><rect x="22" y="78" width="16" height="16" rx="2" fill="${MUS}"/><rect x="14" y="62" width="16" height="16" rx="2" fill="#4f8fb8"/><text x="22" y="74" font-size="11" font-weight="900" text-anchor="middle" fill="${WH}" font-family="system-ui">A</text>` + PROPS.ball, "#fbeee0"),
  barnehage: () => S(`<path d="M8 50l28-22 28 22v44H8z" fill="${MUS}"/><path d="M4 52l32-26 32 26" fill="none" stroke="${RED}" stroke-width="5" stroke-linejoin="round"/><rect x="28" y="70" width="16" height="24" fill="${RED}"/><rect x="14" y="56" width="10" height="10" fill="#bfe3ff"/><rect x="48" y="56" width="10" height="10" fill="#bfe3ff"/><path d="M70 94V58h8M78 58l16 36" stroke="#4f8fb8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 66h8M70 76h8M70 86h8" stroke="#4f8fb8" stroke-width="3"/>` + sun(84, 18, 7), "#e8f1ec"),
  gjemsel: () => S(kid("girl", 30, 26, .72) + tree(46, 34, 1.25) + `<rect x="0" y="94" width="100" height="6" fill="#9ccf8f"/>`, "#e8f1ec"),
  tur: () => S(`<path d="M0 70L28 36l20 22 16-16 36 44v14H0z" fill="#7a9e8a"/><path d="M28 36l-6 8 6-2 5 4z" fill="${WH}"/>` + kid("man", 30, 32, .66, ".beanie.backpack") + arm("M74 70L82 98", BR, 3), "#dcecf2"),
  "stå opp": () => wakeUp(), våkne: () => wakeUp(),
  sitt: () => sitScene(), sitte: () => sitScene(),
  kabel: () => S(`<path d="M14 74q10-30 30-14t30-20" stroke="#333" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="70" y="24" width="16" height="22" rx="3" fill="#555"/><rect x="73" y="14" width="10" height="11" fill="#bbb"/><path d="M76 17h1M79 17h1" stroke="#333" stroke-width="2"/><rect x="6" y="72" width="18" height="12" rx="2" fill="#555"/><path d="M8 84h6v8H8zM16 84h6v8h-6z" fill="#bbb"/>`),
  sykkeltur: () => S(kid("boy", 26, 2, .5, ".beanie") + `<g fill="none" stroke="#333" stroke-width="4"><circle cx="26" cy="76" r="16"/><circle cx="76" cy="76" r="16"/></g><path d="M26 76l16-24h26l8 24M42 52l10 24h-26M52 76l16-24M62 48h10M38 48h10" stroke="${RED}" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`, "#dcecf2"),
  "ha en fin dag": () => S(sun(50, 44, 22) + `<circle cx="43" cy="40" r="2.6" fill="${DK}"/><circle cx="57" cy="40" r="2.6" fill="${DK}"/><path d="M40 50q10 9 20 0" stroke="${DK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 92q12-12 24 0q12-12 24 0q12-12 24 0" stroke="#9ccf8f" stroke-width="6" fill="none"/>`, "#dcecf2"),
};
const wakeUp = () => S(`<rect x="62" y="8" width="30" height="26" rx="3" fill="#bfe3ff" stroke="${WH}" stroke-width="3"/>` + sun(77, 24, 6) + kid("girl", 18, 22, .62) + arm("M30 72L18 46", GRN, 7) + arm("M70 72L82 46", GRN, 7) + hand(17, 44) + hand(83, 44) + `<rect x="4" y="74" width="92" height="22" rx="6" fill="#e9b949"/><path d="M4 80h92" stroke="#c99a2e" stroke-width="2"/><rect x="0" y="62" width="8" height="38" rx="2" fill="${BR}"/>`, "#fbeee0");
const sitScene = () => S(`<rect x="22" y="22" width="8" height="74" rx="2" fill="${BR}"/><rect x="70" y="58" width="8" height="38" rx="2" fill="${BR}"/>` + kid("boy", 24, 16, .56) + `<rect x="16" y="72" width="66" height="9" rx="3" fill="#a8743a"/><rect x="22" y="80" width="7" height="18" fill="${BR}"/><rect x="70" y="80" width="7" height="18" fill="${BR}"/><path d="M34 76h14v18h-6v-12h-8z" fill="${NAVY}"/>`, "#fbeee0");

// ---- Number cards + time-of-day scenes (2026-12-10): a big numeral and counting dots, so a child can count along ----
(() => {
  const DOT = ["#c8102e", "#1f6b3a", "#e0a526", "#2b6cb0", "#8a4fbf"];
  const card = n => {
    let dots = "";
    if (n <= 20) for (let i = 0; i < n; i++) { const r = Math.floor(i / 5), c = i % 5; dots += `<circle cx="${22 + c * 14}" cy="${66 + r * 9}" r="4.2" fill="${DOT[Math.floor(i / 5) % 5]}"/>`; }
    const fs = n >= 100 ? 34 : n >= 10 ? 44 : 52, y = n <= 20 ? (n > 10 ? 50 : 56) : 66;
    return S(`<text x="50" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="${fs}" fill="#1d2b44">${n}</text>` + dots, "#fbf3e2");
  };
  const NUM = { en: 1, ett: 1, to: 2, tre: 3, fire: 4, fem: 5, seks: 6, syv: 7, sju: 7, "åtte": 8, ni: 9, ti: 10, elleve: 11, tolv: 12, tretten: 13, fjorten: 14, femten: 15, seksten: 16, sytten: 17, atten: 18, nitten: 19, tjue: 20, tretti: 30, hundre: 100 };
  Object.entries(NUM).forEach(([k, n]) => { if (!SCENE[k]) SCENE[k] = () => card(n); });
  window.KID_OK = new Set([...Object.keys(NUM), "morgen", "kveld", "natt"]);
  // A clear real photo makes an everyday word fine for Child mode. Not: myths, people, grown-up or abstract words.
  const NOT_KID = new Set(["julebord", "pub", "barberhøvel", "deodorant", "kreditkort", "minibank", "bompenger", "kontanter", "kvittering", "strøm", "mørketid", "nyttår", "nyttårsaften", "vår", "sommer", "høst", "tur", "gang", "rot", "lager", "kontakt", "perm", "vekt", "stål", "jern", "kobber", "sement", "beis", "sparkel", "maskinvare", "server", "atmosfære", "solutbrudd", "solenergi", "romferd", "storm", "frost", "ild", "pass", "Oslo", "Bergen", "Trondheim", "Betlehem", "advent", "bursdag", "vandring", "surfing", "fiske", "piknik"]);
  const KID_SETS_NO = new Set(["gods", "vikings", "creatures", "people", "bad", "love", "health", "emergency", "media", "looks"]);
  if (typeof PHOTOS !== "undefined" && typeof WORDS !== "undefined") WORDS.forEach(w => { const k = w.src || w.no; if ((PHOTOS[k] || (window.PIC_FIX && PIC_FIX.add && PIC_FIX.add[k])) && !NOT_KID.has(k) && !KID_SETS_NO.has(w.cat)) KID_OK.add(k); });
  const sky = (top, bot, body) => S(`<defs><linearGradient id="tg${top.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="100" height="100" rx="16" fill="url(#tg${top.slice(1)})"/>` + body, top);
  const hills = c => `<path d="M0 78 Q25 66 50 74 T100 70 V100 H0Z" fill="${c}"/>`;
  if (!SCENE.morgen) SCENE.morgen = () => sky("#ffd59a", "#fff3d6", `<circle cx="50" cy="74" r="16" fill="#f59e0b"/>` + [0, 1, 2, 3, 4].map(i => { const a = Math.PI * (0.15 + i * 0.175); return `<line x1="${50 - Math.cos(a) * 20}" y1="${74 - Math.sin(a) * 20}" x2="${50 - Math.cos(a) * 28}" y2="${74 - Math.sin(a) * 28}" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>`; }).join("") + hills("#7aa86a"));
  if (!SCENE.kveld) SCENE.kveld = () => sky("#e56b4e", "#f7b267", `<circle cx="62" cy="70" r="15" fill="#fde68a"/>` + hills("#4a5d3a"));
  if (!SCENE.natt) SCENE.natt = () => sky("#0e1a3a", "#24365f", `<path d="M66 20a14 14 0 1 0 10 24a11 11 0 1 1 -10 -24z" fill="#fde68a"/>` + [[20, 22], [34, 38], [18, 52], [48, 16], [84, 56], [40, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join("") + hills("#1b2a1f"));
})();

// ---- Redrawn Child pictures (2026-12-10, picture audit): family roles, teen numbers, body close-ups ----
(() => {
  const fade = s => `<g opacity=".28">${s}</g>`;
  const glow = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd66b" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e9a91a" stroke-width="2.5"/>`;
  const star = (x, y) => `<path transform="translate(${x} ${y})" d="M0-6l1.8 4 4.2.4-3.2 2.9 1 4.2L0 3.3-3.8 5.5l1-4.2-3.2-2.9 4.2-.4z" fill="#e9a91a"/>`;
  // one highlighted person in a small family: the word means the bright one
  const fam = (hi, others) => { const all = [...others.slice(0, 1), hi, ...others.slice(1)], n = all.length, w = 100 / n, s = n === 2 ? .56 : .46;
    let out = "", hx = 0;
    all.forEach((k, i) => { const x = i * w + (w - 100 * s) / 2, y = 100 - 100 * s - 4, pic = kid(k, x, y, s);
      if (k === hi) { hx = x + 50 * s; out = glow(hx, y + 44 * s, 28 * s) + out + pic; } else out += fade(pic); });
    return S(out + star(hx, 10), "#f3efe6"); };
  // grandparent above parent: the bright grandparent is "dad's mum" etc.
  const tree2 = (gp, parent) => S(glow(50, 30, 22) + kid(gp, 28, 2, .44) + `<path d="M50 48v10" stroke="#b9b2a5" stroke-width="3" stroke-dasharray="3 3"/>` + `<g opacity=".45">${kid(parent, 30, 54, .4)}</g>` + star(80, 12), "#f3efe6");
  Object.assign(SCENE, {
    bror: () => fam("boy", ["girl"]), "søster": () => fam("girl", ["boy"]), "søsken": () => S(glow(50, 70, 30) + kid("girl", -2, 46, .5) + kid("boy", 26, 40, .56) + kid("girl2", 54, 46, .5) + star(50, 12), "#f3efe6"),
    mor: () => fam("mom", ["dad", "girl"]), far: () => fam("dad", ["mom", "boy"]),
    farmor: () => tree2("gma", "dad"), farfar: () => tree2("gpa", "dad"), mormor: () => tree2("gma", "mom"), morfar: () => tree2("gpa", "mom"),
  });
  // teen numbers: the numeral, a bar of ten blocks, then the extra blocks ("ten and three")
  const teen = n => { const tens = Math.floor(n / 10), ones = n % 10; let s = `<text x="50" y="40" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="34" fill="#1d2b44">${n}</text>`;
    for (let r = 0; r < tens; r++) for (let i = 0; i < 10; i++) s += `<rect x="${10 + i * 8}" y="${50 + r * 11}" width="7" height="9" rx="1.5" fill="#2f6f4f"/>`;
    const y = 52 + tens * 11; for (let i = 0; i < ones; i++) s += `<rect x="${10 + i * 8}" y="${y}" width="7" height="9" rx="1.5" fill="#c8102e"/>`;
    return S(s, "#fbf3e2"); };
  Object.entries({ elleve: 11, tolv: 12, tretten: 13, fjorten: 14, femten: 15, seksten: 16, sytten: 17, atten: 18, nitten: 19, tretti: 30 }).forEach(([k, n]) => SCENE[k] = () => teen(n));
  // body close-ups: a big foot or leg with the part ringed
  const FOOT = `<path d="M50 98C36 98 32 86 32 76C32 62 26 52 26 42C26 34 34 32 50 32S76 34 76 44C76 56 68 64 68 78C68 90 62 98 50 98Z" fill="${SK}" stroke="${SK2}" stroke-width="2"/>` +
    [[33, 22, 8], [46, 16, 6.5], [57, 17, 5.6], [66, 21, 5], [73, 28, 4.4]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${SK}" stroke="${SK2}" stroke-width="1.6"/>`).join("");
  const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${WH}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e8890c" stroke-width="3.5"/>`;
  Object.assign(SCENE, {
    "tå": () => S(FOOT + ring(33, 22, 12), "#eaf2f6"),
    "hæl": () => S(FOOT + ring(50, 86, 15), "#eaf2f6"),
    kne: () => S(`<rect x="4" y="34" width="26" height="24" rx="5" fill="${NAVY}"/><path d="M28 36H64A10 10 0 0 1 64 56H28Z" fill="${SK}" stroke="${SK2}" stroke-width="2"/><path d="M56 52H74L70 88H58Z" fill="${SK}" stroke="${SK2}" stroke-width="2"/><path d="M54 86H74Q84 86 84 94H54Z" fill="#5a3a2a"/><rect x="0" y="94" width="100" height="6" fill="#c9d6dc"/>` + ring(64, 46, 13), "#eaf2f6"),
  });
  ["bror", "søster", "søsken", "mor", "far", "farmor", "farfar", "mormor", "morfar", "elleve", "tolv", "tretten", "fjorten", "femten", "seksten", "sytten", "atten", "nitten", "tretti", "tå", "hæl", "kne"].forEach(k => window.KID_OK && KID_OK.add(k));
  window.REDRAWN = new Set(["bror", "søster", "søsken", "mor", "far", "farmor", "farfar", "mormor", "morfar", "elleve", "tolv", "tretten", "fjorten", "femten", "seksten", "sytten", "atten", "nitten", "tretti", "tå", "hæl", "kne"]);
})();

window.toonFor = (w, toneColor) => { const k = w.src || w.no; if (KEEP_PHOTO.has(k)) return null; if (SCENE[k]) return SCENE[k](); const code = T[k]; if (code) return render(code, w); return null; };
window.wordCard = (w, toneColor) => bubble(w.no, w.cat === "bad" ? "#7a1a24" : toneColor || "#22385e");
window.toonCode = no => T[no];
window.coverToon = { phrases: () => ppl(LANG === "fr" ? "gpa.beret.noprop+dad!shake" : LANG === "es" ? "gpa.hat.noprop+woman!shake" : LANG === "de" || LANG === "it" ? "gpa.hat.noprop+dad!shake" : "gpa.nisse.noprop+dad!shake"), business: () => ppl("dad.tie.suitcase+woman.tie.clip") };
})();
