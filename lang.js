// ===== Language packs: one engine, many languages. =====
// The Norwegian data in words.js is the base: every word has an id, a set (cat), a group (sub) and a picture.
// A pack (lang/xx.js) swaps in its own word, sound guide and hook per id, removes what doesn't exist in that
// language, replaces the Norse culture sets with its own country's culture, and renames sets and groups.
// Pictures stay tied to the base word (w.src), so every language reuses the same checked photos and cartoons.

const LANG = (() => { try { const l = localStorage.getItem("hjem.lang"); return LANG_META_IDS().includes(l) ? l : "no"; } catch (e) { return "no"; } })();
// The four "I speak / I am learning / what is it called in / how do you say it in ___" phrases name the language being learned.
const NO_ONLY_HOL = new Set(["mai17", "sankthans", "nyttaar"]);
const LEARN_PHRASES = new Set(["jeg snakker litt norsk", "jeg lærer norsk", "hva heter det på norsk?", "hvordan sier man det på norsk?"]);
function LANG_META_IDS() { return ["no", "fr", "es", "de", "it", "ja", "pt", "nl", "ro", "ru", "sv", "ko"]; }

// Everything about a language that isn't a word: names, voice, greetings, look and feel.
const LANG_META = {
  no: {
    flag: "🇳🇴", name: "Norsk", en: "Norwegian", title: "Norsk Hjem", tagline: "Norwegian for Parent &amp; Child", speech: "nb-NO", voiceRe: /^(nb|no|nn)\b/i,
    hello: "Hei", greet: { morning: ["God morgen", "Good morning"], day: ["God dag", "Good day"], evening: ["God kveld", "Good evening"] },
    goodjob: ["Bra jobba", "Good job"], right: "Riktig", notquite: "Ikke helt", passed: "Bestått", practice: "Øving",
    levels: [["🌱", "Frø", "Seed"], ["🌿", "Spire", "Sprout"], ["🌳", "Tre", "Tree"], ["🌌", "Yggdrasil", "World Tree"]],
    chapters: { first: ["Første steg", "First steps"], home: ["Hjemme", "At home"], out: ["Ute i verden", "Out & about"], nature: ["Naturen", "Nature & seasons"], free: ["Fritid", "Free time"], saga: ["Sagaen", "The saga"], adult: ["Bare voksne", "Adults only"] },
    motto: ["✶ Hei · Norsk Hjem ✶", "Hello · Norwegian Home"], sample: "Hei! Jeg snakker norsk.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Norsk bokmål</b>.",
    soundGuide: "<li><b>uh</b> is Norwegian ø (like \"fur\" without the r) · <b>ew</b> is Norwegian y (say \"ee\" with rounded lips)</li>",
    theme: "nordic",
  },
  fr: {
    flag: "🇫🇷", name: "Français", en: "French", title: "Maison Française", tagline: "French for Parent &amp; Child", speech: "fr-FR", voiceRe: /^fr\b/i,
    hello: "Salut", greet: { morning: ["Bonjour", "Good morning"], day: ["Bonjour", "Good day"], evening: ["Bonsoir", "Good evening"] },
    goodjob: ["Bravo", "Well done"], right: "C'est juste", notquite: "Pas tout à fait", passed: "Réussi", practice: "Entraînement",
    levels: [["🌱", "Graine", "Seed"], ["🌿", "Pousse", "Sprout"], ["🌳", "Arbre", "Tree"], ["🌳", "Chêne", "Mighty oak"]],
    chapters: { first: ["Premiers pas", "First steps"], home: ["À la maison", "At home"], out: ["En ville", "Out & about"], nature: ["La nature", "Nature & seasons"], free: ["Temps libre", "Free time"], saga: ["Légendes et histoire", "Legends & history"], adult: ["Pour adultes", "Adults only"] },
    motto: ["✦ Liberté · Égalité · Fraternité ✦", "Liberty · Equality · Fraternity"], sample: "Bonjour ! Je parle français.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Français (France)</b>.",
    soundGuide: "<li><b>uh</b> is the soft French e (le) · <b>ü</b> is French u (say \"ee\" with rounded lips) · <b>(n)</b> means a nasal sound: let the air go through your nose</li>",
    theme: "french",
  },
  es: {
    flag: "🇪🇸", name: "Español", en: "Spanish", title: "Casa Española", tagline: "Spanish for Parent &amp; Child", speech: "es-ES", voiceRe: /^es\b/i,
    hello: "Hola", greet: { morning: ["Buenos días", "Good morning"], day: ["Buenas tardes", "Good afternoon"], evening: ["Buenas noches", "Good evening"] },
    goodjob: ["¡Muy bien", "Very good"], right: "¡Correcto", notquite: "Casi", passed: "Aprobado", practice: "Práctica",
    levels: [["🌱", "Semilla", "Seed"], ["🌿", "Brote", "Sprout"], ["🌳", "Árbol", "Tree"], ["🫒", "Olivo", "Olive tree"]],
    chapters: { first: ["Primeros pasos", "First steps"], home: ["En casa", "At home"], out: ["Por ahí", "Out & about"], nature: ["La naturaleza", "Nature & seasons"], free: ["Tiempo libre", "Free time"], saga: ["Leyendas e historia", "Legends & history"], adult: ["Solo adultos", "Adults only"] },
    motto: ["✦ Plus Ultra ✦", "Further beyond"], sample: "¡Hola! Hablo español.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Español (España)</b>.",
    soundGuide: "<li><b>th</b> is the Spain z/ce/ci sound (like \"think\"). In <b>Mexico</b> and the US it is a plain <b>s</b>, and both are correct · <b>kh</b> is the throaty j/ge/gi sound · <b>rr</b> means a rolled r · <b>h</b> in Spanish words is always silent · 🇲🇽 marks the word Mexico uses</li>",
    theme: "spanish",
  },
  de: {
    flag: "🇩🇪", name: "Deutsch", en: "German", title: "Deutsch Daheim", tagline: "German for Parent &amp; Child", speech: "de-DE", voiceRe: /^de\b/i,
    hello: "Hallo", greet: { morning: ["Guten Morgen", "Good morning"], day: ["Guten Tag", "Good day"], evening: ["Guten Abend", "Good evening"] },
    goodjob: ["Gut gemacht", "Good job"], right: "Richtig", notquite: "Fast", passed: "Geschafft", practice: "Üben",
    levels: [["🌱", "Samen", "Seed"], ["🌿", "Spross", "Sprout"], ["🌳", "Baum", "Tree"], ["🌳", "Eiche", "Mighty oak"]],
    chapters: { first: ["Erste Schritte", "First steps"], home: ["Zuhause", "At home"], out: ["Unterwegs", "Out & about"], nature: ["Die Natur", "Nature & seasons"], free: ["Freizeit", "Free time"], saga: ["Sagen und Geschichte", "Legends & history"], adult: ["Nur für Erwachsene", "Adults only"] },
    motto: ["❖ Einigkeit und Recht und Freiheit ❖", "Unity and justice and freedom"], sample: "Hallo! Ich spreche Deutsch.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Deutsch (Deutschland)</b>.",
    soundGuide: "<li><b>ü</b> is German ü (say \"ee\" with rounded lips) · <b>uh</b> is German ö · <b>kh</b> is the throaty ch in Bach · <b>ts</b> is German z</li>",
    theme: "german",
  },
  it: {
    flag: "🇮🇹", name: "Italiano", en: "Italian", title: "L'Italiano a Casa", tagline: "Italian for Parent &amp; Child", speech: "it-IT", voiceRe: /^it\b/i,
    hello: "Ciao", greet: { morning: ["Buongiorno", "Good morning"], day: ["Buon pomeriggio", "Good afternoon"], evening: ["Buonasera", "Good evening"] },
    goodjob: ["Bravo", "Well done"], right: "Esatto", notquite: "Quasi", passed: "Superato", practice: "Esercizio",
    levels: [["🌱", "Seme", "Seed"], ["🌿", "Germoglio", "Sprout"], ["🌳", "Albero", "Tree"], ["🫒", "Ulivo", "Olive tree"]],
    chapters: { first: ["Primi passi", "First steps"], home: ["In casa", "At home"], out: ["Fuori nel mondo", "Out & about"], nature: ["La natura", "Nature & seasons"], free: ["Tempo libero", "Free time"], saga: ["Leggende e storia", "Legends & history"], adult: ["Solo adulti", "Adults only"] },
    motto: ["❦ Chi va piano va sano e va lontano ❦", "Slow and steady goes far"], sample: "Ciao! Parlo italiano.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Italiano (Italia)</b>.",
    soundGuide: "<li><b>rr</b> means a rolled r · double letters are held a little longer · <b>ch</b> is the c in cena, <b>k</b> the c in casa</li>",
    theme: "italian",
  },
  ja: {
    flag: "🇯🇵", name: "日本語", en: "Japanese", title: "おうちで日本語", tagline: "Japanese for Parent &amp; Child", speech: "ja-JP", voiceRe: /^ja\b/i,
    hello: "こんにちは", logoHello: "やあ", greet: { morning: ["おはようございます", "Good morning"], day: ["こんにちは", "Good afternoon"], evening: ["こんばんは", "Good evening"] },
    goodjob: ["よくできました", "Well done"], right: "せいかい", notquite: "おしい", passed: "ごうかく", practice: "れんしゅう",
    levels: [["🌱", "種", "Seed"], ["🌿", "芽", "Sprout"], ["🌳", "木", "Tree"], ["🌸", "桜", "Cherry tree"]],
    chapters: { first: ["はじめの一歩", "First steps"], home: ["おうち", "At home"], out: ["おでかけ", "Out & about"], nature: ["しぜん", "Nature & seasons"], free: ["あそび", "Free time"], saga: ["むかしばなし", "Legends & history"], adult: ["おとなだけ", "Adults only"] },
    motto: ["❀ 七転び八起き ❀", "Fall seven times, stand up eight"], sample: "こんにちは！日本語を話します。",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>日本語 (日本)</b>.",
    soundGuide: "<li>The sound guide is <b>romaji</b>, Japanese in English letters. Vowels are always <b>a</b> 'ah', <b>i</b> 'ee', <b>u</b> 'oo', <b>e</b> 'eh', <b>o</b> 'oh'.</li><li><b>ō</b> and <b>ū</b> are held twice as long · <b>r</b> is a light tap between r and l · keep every syllable even, with no strong stress.</li><li>The small kana line shows how the word is read; the voice reads from it.</li>",
    theme: "japanese",
  },
  pt: {
    flag: "🇧🇷", name: "Português", en: "Portuguese", title: "Português em Casa", tagline: "Portuguese for Parent &amp; Child · Brazil &amp; Portugal", speech: "pt-BR", voiceRe: /^pt\b/i,
    hello: "Olá", greet: { morning: ["Bom dia", "Good morning"], day: ["Boa tarde", "Good afternoon"], evening: ["Boa noite", "Good evening"] },
    goodjob: ["Muito bem", "Well done"], right: "Certo", notquite: "Quase", passed: "Conseguiu", practice: "Praticar",
    levels: [["🌱", "Semente", "Seed"], ["🌿", "Broto", "Sprout"], ["🌳", "Árvore", "Tree"], ["🌸", "Ipê", "Flowering ipê tree"]],
    chapters: { first: ["Primeiros passos", "First steps"], home: ["Em casa", "At home"], out: ["Por aí", "Out & about"], nature: ["A natureza", "Nature & seasons"], free: ["Tempo livre", "Free time"], saga: ["Lendas e história", "Legends & history"], adult: ["Só para adultos", "Adults only"] },
    motto: ["✿ Devagar se vai ao longe ✿", "Slowly you go far"], sample: "Olá! Eu falo português.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Português (Brasil)</b>.",
    soundGuide: "<li><b>ão</b> and <b>õe</b> are said through the nose · <b>nh</b> is the ny in canyon · <b>lh</b> is the lli in million · in Brazil an r at the start is like an English h</li>",
    theme: "portuguese",
  },
  nl: {
    flag: "🇳🇱", name: "Nederlands", en: "Dutch", title: "Nederlands Thuis", tagline: "Dutch for Parent &amp; Child", speech: "nl-NL", voiceRe: /^nl\b/i,
    hello: "Hallo", greet: { morning: ["Goedemorgen", "Good morning"], day: ["Goedemiddag", "Good afternoon"], evening: ["Goedenavond", "Good evening"] },
    goodjob: ["Goed gedaan", "Well done"], right: "Goed", notquite: "Bijna", passed: "Gehaald", practice: "Oefenen",
    levels: [["🌱", "Zaadje", "Seed"], ["🌿", "Kiemplant", "Sprout"], ["🌳", "Boom", "Tree"], ["🌷", "Tulp", "Tulip in bloom"]],
    chapters: { first: ["Eerste stapjes", "First steps"], home: ["Thuis", "At home"], out: ["Op pad", "Out & about"], nature: ["De natuur", "Nature & seasons"], free: ["Vrije tijd", "Free time"], saga: ["Sagen en geschiedenis", "Legends & history"], adult: ["Alleen voor volwassenen", "Adults only"] },
    motto: ["✿ Oost west, thuis best ✿", "East, west, home is best"], sample: "Hallo! Ik spreek Nederlands.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Nederlands (Nederland)</b>.",
    soundGuide: "<li><b>kh</b> is the throaty Dutch g/ch, like Scottish loch · <b>ui</b> is like \"ow\" with rounded lips · <b>ij</b> and <b>ei</b> sound like \"eye\" · <b>oe</b> is \"oo\"</li>",
    theme: "dutch",
  },
  ro: {
    flag: "🇷🇴", name: "Română", en: "Romanian", title: "Română Acasă", tagline: "Romanian for Parent &amp; Child", speech: "ro-RO", voiceRe: /^ro\b/i,
    hello: "Bună", greet: { morning: ["Bună dimineața", "Good morning"], day: ["Bună ziua", "Good afternoon"], evening: ["Bună seara", "Good evening"] },
    goodjob: ["Bravo", "Well done"], right: "Corect", notquite: "Aproape", passed: "Reușit", practice: "Exersează",
    levels: [["🌱", "Sămânță", "Seed"], ["🌿", "Mlădiță", "Sprout"], ["🌳", "Copac", "Tree"], ["🌻", "Floarea-soarelui", "Sunflower"]],
    chapters: { first: ["Primii pași", "First steps"], home: ["Acasă", "At home"], out: ["Prin lume", "Out & about"], nature: ["Natura", "Nature & seasons"], free: ["Timp liber", "Free time"], saga: ["Legende și istorie", "Legends & history"], adult: ["Doar pentru adulți", "Adults only"] },
    motto: ["✿ Acasă e cel mai bine ✿", "Home is best"], sample: "Bună! Eu vorbesc românește.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Română (România)</b>.",
    soundGuide: "<li><b>ă</b> is a soft 'uh' · <b>â</b> and <b>î</b> are a deeper 'uh' from the throat · <b>ș</b> is 'sh' · <b>ț</b> is 'ts' · <b>ce/ci</b> = 'che/chee', <b>che/chi</b> = 'ke/kee'</li>",
    theme: "romanian",
  },
  ru: {
    flag: "🇷🇺", name: "Русский", en: "Russian", title: "Русский дома", tagline: "Russian for Parent &amp; Child", speech: "ru-RU", voiceRe: /^ru\b/i,
    hello: "Привет", greet: { morning: ["Доброе утро", "Good morning"], day: ["Добрый день", "Good afternoon"], evening: ["Добрый вечер", "Good evening"] },
    goodjob: ["Молодец", "Well done"], right: "Верно", notquite: "Почти", passed: "Сдано", practice: "Практика",
    levels: [["🌱", "Семечко", "Seed"], ["🌿", "Росток", "Sprout"], ["🌳", "Дерево", "Tree"], ["🌳", "Берёза", "Birch tree"]],
    chapters: { first: ["Первые шаги", "First steps"], home: ["Дома", "At home"], out: ["В городе", "Out & about"], nature: ["Природа", "Nature & seasons"], free: ["Свободное время", "Free time"], saga: ["Сказки и история", "Fairy tales & history"], adult: ["Только для взрослых", "Adults only"] },
    motto: ["✿ В гостях хорошо, а дома лучше ✿", "Visiting is nice, but home is better"], sample: "Привет! Я говорю по-русски.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Русский (Россия)</b>.",
    soundGuide: "<li>Capital letters show the <b>stressed</b> syllable; unstressed <b>o</b> sounds like 'uh' · <b>ы</b> is a deep 'i' · <b>х</b> is the throaty 'kh' · <b>ь</b> softens the sound before it</li>",
    theme: "russian",
  },
  sv: {
    flag: "🇸🇪", name: "Svenska", en: "Swedish", title: "Svenska Hemma", tagline: "Swedish for Parent &amp; Child", speech: "sv-SE", voiceRe: /^sv\b/i,
    hello: "Hej", greet: { morning: ["God morgon", "Good morning"], day: ["God eftermiddag", "Good afternoon"], evening: ["God kväll", "Good evening"] },
    goodjob: ["Bra jobbat", "Well done"], right: "Rätt", notquite: "Nästan", passed: "Klart", practice: "Öva",
    levels: [["🌱", "Frö", "Seed"], ["🌿", "Grodd", "Sprout"], ["🌳", "Träd", "Tree"], ["🌼", "Midsommarblomster", "Midsummer flower"]],
    chapters: { first: ["Första stegen", "First steps"], home: ["Hemma", "At home"], out: ["Ute i världen", "Out & about"], nature: ["Naturen", "Nature & seasons"], free: ["Fritid", "Free time"], saga: ["Sagor och historia", "Legends & history"], adult: ["Bara för vuxna", "Adults only"] },
    motto: ["✿ Lagom är bäst ✿", "Just enough is best"], sample: "Hej! Jag pratar svenska.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>Svenska (Sverige)</b>.",
    soundGuide: "<li><b>å</b> is 'oh' · <b>ä</b> is 'eh' · <b>ö</b> is like the 'ur' in fur · <b>sj</b>, <b>stj</b> and <b>skj</b> make a breathy 'sh' · <b>k</b> and <b>tj</b> before e, i, y, ä, ö are a soft 'sh'</li>",
    theme: "swedish",
  },
  ko: {
    flag: "🇰🇷", name: "한국어", en: "Korean", title: "우리집 한국어", tagline: "Korean for Parent &amp; Child", speech: "ko-KR", voiceRe: /^ko\b/i,
    hello: "안녕하세요", logoHello: "안녕", greet: { morning: ["좋은 아침이에요", "Good morning"], day: ["안녕하세요", "Hello"], evening: ["안녕하세요", "Good evening"] },
    goodjob: ["잘했어요", "Well done"], right: "맞아요", notquite: "거의", passed: "통과", practice: "연습",
    levels: [["🌱", "씨앗", "Seed"], ["🌿", "새싹", "Sprout"], ["🌳", "나무", "Tree"], ["🌺", "무궁화", "Rose of Sharon"]],
    chapters: { first: ["첫걸음", "First steps"], home: ["집에서", "At home"], out: ["밖에서", "Out & about"], nature: ["자연", "Nature & seasons"], free: ["여가", "Free time"], saga: ["전설과 역사", "Legends & history"], adult: ["어른 전용", "Adults only"] },
    motto: ["✿ 천 리 길도 한 걸음부터 ✿", "A thousand-mile road starts with one step"], sample: "안녕하세요! 저는 한국어를 해요.",
    voiceFix: "Settings → General management → Text-to-speech → pick <b>Google</b> → ⚙️ → Install voice data → <b>한국어 (대한민국)</b>.",
    soundGuide: "<li>Hangul is read one block (syllable) at a time · <b>eo</b> is 'uh' as in up, <b>eu</b> is 'uh' with flat lips · doubled letters like <b>kk, tt, pp, ss, jj</b> are tense, with no puff of air · sounds change next to each other, and the guide shows the real sound</li>",
    theme: "korean",
  },
};
const LM = LANG_META[LANG];
document.documentElement.lang = LANG === "no" ? "nb" : LANG;
document.documentElement.dataset.lang = LANG;

function setLang(id) {
  if (!LANG_META[id] || id === LANG) return;
  try { localStorage.setItem("hjem.lang", id); sessionStorage.setItem("hjem.go", "home"); } catch (e) {}
  location.reload();
}

// ---------- apply a pack: called by lang/xx.js ----------
function HJEM_PACK(P) {
  const CULT = new Set(["gods", "vikings", "creatures", "bad"]);
  const keep = [];
  WORDS.forEach(w => {
    if (CULT.has(w.cat)) return;
    if (w.cat === "holidays" && NO_ONLY_HOL.has(w.sub)) return;      // 17th of May, Midsummer and New Year are Norway's; each language brings its own
    const t = P.words[w.id];
    if (!t) return;                                   // no natural word in this language: skip it
    w.src = w.no; w.no = t[0]; w.say = t[1]; w.hook = t[2] || ""; if (LEARN_PHRASES.has(w.src)) w.en = w.en.replace(/Norwegian/g, LANG_META[LANG].en); if (P.mx && P.mx[w.src]) w.mx = P.mx[w.src]; keep.push(w); // a Norwegian person stays Norwegian
  });
  // country-specific Christmas words join the jul set; culture sets replace the Norse ones
  (P.christmas || []).forEach((c, i) => keep.push({ id: LANG + ":jul:" + i, cat: "jul", sub: "local", no: c[0], en: c[1], say: c[2], hook: c[3], noChild: !c[5] }));
  // this language's own holidays: one folder per holiday, with clear emoji pictures for the Child side
  const HOL = P.holidays || { folders: [] };
  HOL.folders.forEach(f => f.words.forEach((c, i) => keep.push({ id: LANG + ":hol:" + f.id + ":" + i, cat: "holidays", sub: "h-" + f.id, no: c[0], en: c[1], say: c[2], hook: c[3], e: c[4] || "🎉", clearEmoji: !!c[4], noChild: !c[5] })));
  (P.culture || []).forEach(s => s.words.forEach((c, i) => keep.push({ id: LANG + ":" + s.id + ":" + i, cat: s.id, sub: c[0], no: c[1], en: c[2], say: c[3], hook: c[4], noChild: s.child === false })));
  (P.bad || []).forEach((c, i) => keep.push({ id: LANG + ":bad:" + i, cat: "bad", sub: c[0] === "strong" ? "strong" : c[0] === "medium" ? "insult" : "mild", no: c[1], en: c[2], say: c[3], hook: c[4], level: c[0] === "strong" ? 3 : c[0] === "medium" ? 2 : 1, noChild: true }));
  // two Norwegian words can share one translation: teach each word only once per set
  const once = new Set(), norm = s => String(s).toLowerCase().replace(/[!?.…¡¿。！？、\s]+$/g, "").replace(/\s+/g, " ").replace(/^(le |la |les |l'|el |los |las |der |die |das |il |lo |gli |i |o |a |de |het )/, "").trim();
  const uniq = keep.filter(w => { const k = w.cat + "|" + norm(w.no); if (once.has(k)) return false; once.add(k); return true; });
  WORDS.length = 0; uniq.forEach(w => WORDS.push(w));

  // sets: rename, drop the Norse ones, add this country's culture sets where Sagaen was
  const at = CATS.findIndex(c => CULT.has(c.id) && c.id !== "bad");
  const culture = (P.culture || []).map(s => ({ id: s.id, e: s.e, no: s.name[0], en: s.name[1], desc: s.desc, noChild: s.child === false }));
  for (let i = CATS.length - 1; i >= 0; i--) if (["gods", "vikings", "creatures"].includes(CATS[i].id)) CATS.splice(i, 1);
  CATS.splice(Math.max(0, at), 0, ...culture);
  CATS.forEach(c => { const s = P.sets && P.sets[c.id]; if (s) { c.no = s[0]; if (s[1]) c.desc = s[1]; } });
  // a set with no words in this language yet (still being translated) is hidden, not shown empty
  for (let i = CATS.length - 1; i >= 0; i--) if (!keep.some(w => w.cat === CATS[i].id)) CATS.splice(i, 1);
  const bad = CATS.find(c => c.id === "bad"); if (bad && P.badName) { bad.no = P.badName[0]; bad.desc = P.badName[1]; }
  // groups
  Object.keys(SUBS).forEach(k => { if (["gods", "vikings", "creatures"].includes(k)) delete SUBS[k]; });
  Object.entries(P.subs || {}).forEach(([cid, m]) => (SUBS[cid] || []).forEach(s => { if (m[s.id]) s.no = m[s.id]; }));
  if (P.christmas && P.christmas.length && SUBS.jul) SUBS.jul.unshift({ id: "local", no: P.christmasSub ? P.christmasSub[0] : "Traditions", en: P.christmasSub ? P.christmasSub[1] : "Local traditions" });
  if (SUBS.holidays) SUBS.holidays = HOL.folders.map(f => ({ id: "h-" + f.id, no: f.name[0], en: f.name[1], e: f.e })).concat(SUBS.holidays.filter(s => !NO_ONLY_HOL.has(s.id)));
  { const c = CATS.find(c => c.id === "holidays"); if (c) { if (HOL.set) { c.no = HOL.set[0]; c.desc = HOL.set[1].replace(/^Holidays: */i, ""); } else c.desc = "Birthdays, weddings and party wishes."; } }
  (P.culture || []).forEach(s => { SUBS[s.id] = s.subs.map(([id, no, en]) => ({ id, no, en })); });
  // keep only groups that still have words in this language
  Object.keys(SUBS).forEach(k => { const used = new Set(WORDS.filter(w => w.cat === k).map(w => w.sub)); SUBS[k] = SUBS[k].filter(s => used.has(s.id)); });
  window.KANA = P.kana || {}; WORDS.forEach(w => { if (KANA[w.no]) w.kana = KANA[w.no]; });
  const TILES = P.tiles || {}; WORDS.forEach(w => { if (TILES[w.no]) w.tiles = TILES[w.no]; }); // hand-checked word tiles (Japanese has no spaces)
  window.CULTURE_SETS = culture.map(c => c.id);
  window.PACK_PHOTOS = P.photos || {};
}
