// ===== "How <language> works": five plain grammar basics per language (shown in Help) =====
const GRAMMAR = {
  no: [
    "<b>Two genders (often three).</b> Most nouns are <i>en</i> (en bil, a car) or <i>et</i> (et hus, a house). Some can also be <i>ei</i> (ei jente, a girl), but <i>en</i> always works too.",
    "<b>\"The\" goes on the end.</b> bil → <i>bilen</i> (the car), hus → <i>huset</i> (the house).",
    "<b>Verbs don't change for the person.</b> jeg <i>er</i>, du <i>er</i>, vi <i>er</i>: I am, you are, we are.",
    "<b>The verb comes second.</b> <i>I dag spiser vi fisk</i>: today eat we fish. Questions start with the verb: <i>Spiser du?</i>",
    "<b>Polite is easy.</b> Use <i>du</i> (you) with everyone. Say <i>takk</i> often: takk for maten (thanks for the food)."
  ],
  fr: [
    "<b>Every noun is masculine or feminine.</b> <i>le</i> chat (m), <i>la</i> maison (f), <i>l'</i> before a vowel. Learn each word with its le/la.",
    "<b>Plural is les.</b> les chats, les maisons. The final -s is usually silent.",
    "<b>Adjectives agree and usually come after:</b> un chat noir, une voiture noire.",
    "<b>Verbs change for the person.</b> je suis, tu es, il/elle est (I am, you are, he/she is).",
    "<b>Tu or vous.</b> <i>Tu</i> for family, friends and children; <i>vous</i> for strangers and polite talk. Bonjour + vous is always safe."
  ],
  es: [
    "<b>Every noun is masculine or feminine.</b> <i>el</i> perro (m), <i>la</i> casa (f). Most -o words are masculine, most -a words feminine.",
    "<b>Plural adds -s or -es:</b> los perros, las casas, los animales.",
    "<b>Adjectives agree and usually come after:</b> el gato negro, la casa blanca.",
    "<b>Two verbs for \"to be\":</b> <i>ser</i> for what something is (soy alto), <i>estar</i> for how or where it is now (estoy cansado).",
    "<b>Tú or usted.</b> <i>Tú</i> with friends and family. <i>Usted</i> is polite; it is used more in Mexico than in Spain. In Latin America <i>ustedes</i> means \"you all\"; Spain also uses <i>vosotros</i>."
  ],
  de: [
    "<b>Three genders:</b> <i>der</i> Hund (m), <i>die</i> Katze (f), <i>das</i> Haus (n). Learn each noun with der/die/das.",
    "<b>All nouns start with a capital letter:</b> der Apfel, die Schule.",
    "<b>Plural is always die,</b> but the ending varies: der Hund → die Hunde, das Haus → die Häuser.",
    "<b>The verb comes second;</b> in longer sentences the last verb goes to the end: <i>Ich habe Hunger</i>, <i>Ich will Kuchen essen</i>.",
    "<b>Du or Sie.</b> <i>Du</i> for family, friends and children; <i>Sie</i> (with a capital S) for strangers and polite talk."
  ],
  it: [
    "<b>Every noun is masculine or feminine.</b> <i>il</i> gatto (m), <i>la</i> casa (f). Most -o words are masculine, most -a words feminine.",
    "<b>Plural changes the ending:</b> -o → -i (gatto → gatti), -a → -e (casa → case), and il/la become i/le.",
    "<b>Adjectives agree and usually come after:</b> il gatto nero, la casa bianca.",
    "<b>You often drop \"I\" and \"you\":</b> the verb ending shows who. <i>Parlo</i> = I speak, <i>parli</i> = you speak.",
    "<b>Tu or Lei.</b> <i>Tu</i> for family, friends and children; <i>Lei</i> for strangers and polite talk. Every letter is said, so what you read is what you say."
  ],
  ja: [
    "<b>Three scripts.</b> Hiragana (ひらがな) for grammar and native words, katakana (カタカナ) for borrowed words, kanji (漢字) for meaning. Start with hiragana.",
    "<b>The verb comes last.</b> わたしは りんごを たべます: I apple eat.",
    "<b>Particles mark each part.</b> は (wa) = the topic, を (o) = the thing acted on, に (ni) = to/at, の (no) = 's. トイレ<b>は</b>どこですか: where is the toilet?",
    "<b>No a/the and no plurals.</b> りんご is an apple, the apple or apples. Context tells you which.",
    "<b>Polite style first.</b> Ending verbs with です/ます is polite and always safe. Casual forms are for family and friends. Questions add か at the end."
  ]
};
GRAMMAR.pt = null; GRAMMAR.nl = null; // added with those languages
GRAMMAR.sv = [
  "<b>Two genders.</b> Nouns are <i>en</i> (en katt, a cat) or <i>ett</i> (ett hus, a house). Most are en; learn each word with its en or ett.",
  "<b>\"The\" goes on the end.</b> katt → <i>katten</i> (the cat), hus → <i>huset</i> (the house).",
  "<b>Verbs don't change for the person.</b> jag <i>är</i>, du <i>är</i>, vi <i>är</i>: I am, you are, we are.",
  "<b>The verb comes second.</b> <i>I dag äter vi fisk</i>: today eat we fish. Questions start with the verb: <i>Äter du?</i>",
  "<b>Polite is easy.</b> Use <i>du</i> (you) with everyone. Say <i>tack</i> often, and <i>tack för maten</i> after a meal."
];
GRAMMAR.ko = [
  "<b>Blocks, not letters in a row.</b> Each syllable is one block: ㄱ + ㅏ = 가. Read block by block: 고양이 = go-yang-i (cat).",
  "<b>The verb comes last.</b> 저는 사과를 먹어요: I an-apple eat. Small endings (particles) show who does what: 는/은 marks the topic, 를/을 the object.",
  "<b>No \"a\" or \"the\", and often no \"I\" or \"you\".</b> 사과 is apple, an apple or the apple. If it's clear who you mean, leave the person out.",
  "<b>Politeness lives in the ending.</b> 먹어요 (polite, everyday) vs 먹어 (casual, with family and friends). With adults you don't know, use the -요 form.",
  "<b>Questions just rise.</b> 먹어요. (I eat.) → 먹어요? (Do you eat?) Same words, your voice goes up at the end."
];

function fillGrammar() {
  const g = GRAMMAR[LANG], box = document.getElementById("grammarBox");
  if (!box) return;
  if (!g) { box.hidden = true; return; }
  box.hidden = false;
  box.querySelector("summary").textContent = "How " + LM.en + " works";
  box.querySelector("ul").innerHTML = g.map(x => "<li>" + x + "</li>").join("");
}
