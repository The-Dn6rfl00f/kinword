// Norsk Hjem word data. Sets (CATS) and words (WORDS). Edit here to add words.
// ---------- WORDS (version 1: 30 words, 5 sets) ----------
// adultOnly: true = never shown in Child mode and never in the mixed session.
const CATS = [
  { id: "tools",    e: "🧰", no: "Verktøy",    en: "Tools",          desc: "Screwdrivers, hammers and everything in the toolbox." },
  { id: "space",    e: "🚀", no: "Rommet",     en: "Space",          desc: "Rockets, stars, planets and astronauts." },
  { id: "jul",      e: "🎄", no: "Jul",        en: "Jul",            desc: "Norwegian Christmas: nisse, julebukk, gløgg and snow." },
  { id: "daily",    e: "👋", no: "Hverdag",    en: "Everyday",       desc: "Words you can say at home every single day." },
  { id: "feelings", e: "😊", no: "Følelser",   en: "Feelings",       desc: "Name the feeling. Good for calm time." },
  { id: "food",     e: "🍎", no: "Mat",        en: "Food",           desc: "Everyday food, from breakfast to Friday tacos." },
  { id: "tech",     e: "💻", no: "Teknologi",  en: "Technology",     desc: "Computers, phones and the internet, in Norwegian." },
  { id: "love",     e: "❤️", no: "Kjærlighet", en: "Love",           desc: "Hugs, family and every way to say I love you." },
  { id: "kids",     e: "🧸", no: "Barn",       en: "Children",       desc: "Play, toys, the playground and moving around." },
  { id: "family",   e: "👨‍👩‍👦", no: "Familie",    en: "Family",         desc: "Mamma, pappa, grandparents, brothers, sisters and pets." },
  { id: "people",   e: "🧑‍🚒", no: "Folk",       en: "People",         desc: "People you meet and their jobs: doctor, firefighter, king." },
  { id: "places",   e: "🗺️", no: "Steder",     en: "Places",         desc: "Home, town, and Norway's mountains and fjords." },
  { id: "things",   e: "🚗", no: "Ting",       en: "Things",         desc: "Everyday things: cars, trains, doors, toothbrushes." },
  { id: "gods",     e: "⚡", no: "Norrøne guder", en: "Old Norse gods", desc: "Odin, Tor, Loke, Frøya and the worlds of Norse myth. Tap a card in Adult mode for who they are." },
  { id: "vikings",  e: "⚔️", no: "Vikinger",   en: "Vikings",        desc: "Ships, shields, runes and famous Norwegians of the Viking Age (793–1066)." },
  { id: "baking",   e: "🧁", no: "Baking",     en: "Baking",         desc: "Waffles, buns and 'forsiktig!' near the oven." },
  { id: "phrases",  e: "💬", no: "Fraser",     en: "Common phrases", desc: "The phrases you'll use most in Norway.", noChild: true },
  { id: "bad",      e: "🤬", no: "Banneord",   en: "Bad words",      adultOnly: true,
    desc: "Adult mode only. Most Norwegian swearing is about the devil and hell, not body parts. 🌶️ mild · 🌶️🌶️ medium · 🌶️🌶️🌶️ very strong." },
];
const WORDS = [
  // tools
  { id:"skrutrekker", cat:"tools", e:"🪛", no:"skrutrekker", en:"screwdriver", hook:"Skru = screw, trekker = puller." },
  { id:"hammer", cat:"tools", e:"🔨", no:"hammer", en:"hammer", hook:"Same word! Free one." },
  { id:"verktoy", cat:"tools", e:"🧰", no:"verktøy", en:"tool / tools", hook:"Sounds like 'work-toy'. Tools are work toys." },
  { id:"sag", cat:"tools", e:"🪚", no:"sag", en:"saw", hook:"A saw makes the wood sag in the middle." },
  { id:"skiftenokkel", cat:"tools", e:"🔧", no:"skiftenøkkel", en:"wrench (adjustable)", hook:"Skifte = shift, nøkkel = key. A 'shifting key'." },
  { id:"skrue", cat:"tools", e:"🔩", no:"skrue", en:"screw", hook:"The skrutrekker pulls the skrue." },
  // space (his favorite outings)
  { id:"rakett", cat:"space", e:"🚀", no:"rakett", en:"rocket", hook:"Rakett ≈ rocket." },
  { id:"stjerne", cat:"space", e:"⭐", no:"stjerne", en:"star", hook:"Star → stjerne. Same start." },
  { id:"mane", cat:"space", e:"🌙", no:"måne", en:"moon", hook:"Måne ≈ moon. Say it slow: moh-neh." },
  { id:"sol", cat:"space", e:"☀️", no:"sol", en:"sun", hook:"Solar = sun. Sol." },
  { id:"planet", cat:"space", e:"🪐", no:"planet", en:"planet", hook:"Same word, Norwegian sound." },
  { id:"astronaut", cat:"space", e:"🧑‍🚀", no:"astronaut", en:"astronaut", hook:"Same word in English." },
  // jul (your non-Christian Jul: nisse/tomte, julebukk, gløgg)
  { id:"nisse", cat:"jul", e:"🎅", no:"nisse", en:"tomte / Jul elf", hook:"The Christmas elf. In Sweden it's a tomte." },
  { id:"julebukk", cat:"jul", e:"🐐", no:"julebukk", en:"Yule goat", hook:"Jul + bukk (billy goat). Often a straw goat." },
  { id:"glogg", cat:"jul", e:"☕", no:"gløgg", en:"mulled drink", hook:"Barnegløgg is the kids' one." },
  { id:"sno", cat:"jul", e:"❄️", no:"snø", en:"snow", hook:"Snow → snø. Drop the w." },
  { id:"juletre", cat:"jul", e:"🎄", no:"juletre", en:"Jul tree", hook:"Jul + tre (tree)." },
  { id:"pepperkake", cat:"jul", e:"🍪", no:"pepperkake", en:"gingerbread cookie", hook:"'Pepper cake'. Spicy cookie." },
  // daily life you say together
  { id:"hei", cat:"daily", e:"👋", no:"hei", en:"hi", hook:"Sounds like 'hi'. Easy start." },
  { id:"godmorgen", cat:"daily", e:"🌅", no:"god morgen", en:"good morning", hook:"Say it at breakfast every day." },
  { id:"takkformaten", cat:"daily", e:"🍽️", no:"takk for maten", en:"thanks for the food", hook:"Norwegians say it after every meal." },
  { id:"godnatt", cat:"daily", e:"😴", no:"god natt", en:"good night", hook:"Bedtime words. Natt = night." },
  { id:"jegelskerdeg", cat:"daily", e:"❤️", no:"jeg elsker deg", en:"I love you", hook:"Yai EL-sker dai. Say it at bedtime." },
  { id:"hadet", cat:"daily", e:"🚪", no:"ha det", en:"bye", hook:"Short for 'ha det bra' (have it good)." },
  // feelings (calm time words)
  { id:"glad", cat:"feelings", e:"😊", no:"glad", en:"happy", hook:"Glad = happy. Same idea as English." },
  { id:"trott", cat:"feelings", e:"🥱", no:"trøtt", en:"tired / sleepy", hook:"Trøtt before god natt." },
  { id:"rolig", cat:"feelings", e:"😌", no:"rolig", en:"calm", hook:"Calm time = rolig tid." },
  { id:"sulten", cat:"feelings", e:"😋", no:"sulten", en:"hungry", hook:"Sulten → then takk for maten." },
  { id:"leiseg", cat:"feelings", e:"😢", no:"lei seg", en:"sad", hook:"'Er du lei deg?' = are you sad?" },
  { id:"sint", cat:"feelings", e:"😠", no:"sint", en:"angry / mad", hook:"Sint sounds sharp, like being mad." },
];

// Version 2 words (2026-12-09): [set, picture, Norwegian, English, memory hook]. id = the Norwegian word.
const MORE = [
  // tools +10
  ["tools","📌","spiker","nail","Spike → spiker. The hammer hits it."],
  ["tools","🗜️","tang","pliers","Tang grabs tight, like a tongue twister."],
  ["tools","📏","målebånd","measuring tape","Måle = measure, bånd = band."],
  ["tools","🛠️","boremaskin","drill","Bore = drill a hole, maskin = machine."],
  ["tools","🧴","lim","glue","Lim sticks like slime."],
  ["tools","🪢","tau","rope","Tau: pull it taut."],
  ["tools","🪜","stige","ladder","You step up a stige."],
  ["tools","🪓","øks","axe","Sounds like 'ox': strong."],
  ["tools","🧲","magnet","magnet","Same word. Screwdrivers stick to it."],
  ["tools","⛑️","hjelm","helmet","Helmet → hjelm. Safety first."],
  // space +10
  ["space","🌍","jorden","the Earth","Jord = soil. Our home planet."],
  ["space","🌌","himmel","sky","Himmel = sky (and heaven)."],
  ["space","🛸","romskip","spaceship","Rom = space, skip = ship."],
  ["space","☄️","komet","comet","Same word, Norwegian sound."],
  ["space","🔭","teleskop","telescope","Same idea, ends in -skop."],
  ["space","🛰️","satellitt","satellite","Like the ones your work builds."],
  ["space","👽","romvesen","alien","Rom = space, vesen = creature."],
  ["space","🔴","Mars","Mars","The red planet. Same name."],
  ["space","🌠","stjerneskudd","shooting star","Stjerne + skudd (shot)."],
  ["space","🔟","nedtelling","countdown","Ned = down, telling = counting. Ti, ni, åtte…"],
  // jul +10
  ["jul","🎁","gave","gift / present","Someone gave you a gave."],
  ["jul","🕯️","lys","candle / light","Lys = light. Jul is the light festival."],
  ["jul","⛄","snømann","snowman","Snø + mann."],
  ["jul","🥣","risgrøt","rice porridge","The nisse gets a bowl with butter on top."],
  ["jul","🌟","julaften","Jul Eve (Dec 24)","Jul + aften (evening). The big night in Norway."],
  ["jul","🌨️","vinter","winter","Winter → vinter."],
  ["jul","🥶","kald","cold","Kald ≈ cold."],
  ["jul","🛷","akebrett","sled","Ake = to sled, brett = board."],
  ["jul","🦌","reinsdyr","reindeer","Rein + dyr (animal)."],
  ["jul","✨","god jul","happy Jul","What everyone says in December."],
  // daily +10
  ["daily","👍","ja","yes","Ja = yes. Like German."],
  ["daily","👎","nei","no","Nei ≈ nay."],
  ["daily","🙏","takk","thanks","Takk ≈ thanks."],
  ["daily","🥺","vær så snill","please","Literally 'be so kind'."],
  ["daily","😅","unnskyld","sorry / excuse me","Say it when you bump someone."],
  ["daily","🌆","god kveld","good evening","Kveld = evening."],
  ["daily","🛏️","sove","sleep","Sove, then god natt."],
  ["daily","🍴","spise","eat","Spise sounds like 'spicy'. Eat."],
  ["daily","🛁","bade","have a bath","Bade = bathe. Bath time."],
  ["daily","👕","kle på deg","get dressed","Every morning: 'Kle på deg!'"],
  // feelings +10
  ["feelings","😨","redd","scared","Redd: red in the face from fright."],
  ["feelings","😮","overrasket","surprised","Over + rasket: caught off guard."],
  ["feelings","🥤","tørst","thirsty","Thirst → tørst."],
  ["feelings","🤒","syk","sick","Syk ≈ sick."],
  ["feelings","🏅","stolt","proud","Stolt = proud. 'Jeg er stolt av deg.'"],
  ["feelings","😂","morsom","funny","Morsom = fun-some."],
  ["feelings","🙈","sjenert","shy","Sjenert = shy, hiding."],
  ["feelings","🤩","spent","excited","Spent before the rocket launch."],
  ["feelings","🤕","vondt","hurts / pain","'Det gjør vondt' = it hurts."],
  ["feelings","🥵","varm","hot / warm","Varm ≈ warm."],
  // food (new)
  ["food","🍎","eple","apple","Eple ≈ apple."],
  ["food","🍌","banan","banana","Banan: drop the last a."],
  ["food","🍞","brød","bread","Brød ≈ bread."],
  ["food","🧀","ost","cheese","Ost = cheese. Brunost is the brown one."],
  ["food","🥛","melk","milk","Melk ≈ milk."],
  ["food","💧","vann","water","Vann ≈ water."],
  ["food","🥚","egg","egg","Same word."],
  ["food","🍗","kylling","chicken","Kylling sounds like 'chickling'."],
  ["food","🐟","fisk","fish","Fisk ≈ fish."],
  ["food","🌮","taco","taco","Norway loves 'fredagstaco' (Friday taco)."],
  ["food","🍕","pizza","pizza","Same word."],
  ["food","🍜","nudler","noodles","Ramen night = nudler."],
  ["food","🍦","is","ice cream","Is = ice. Ice cream is just 'is'."],
  ["food","🍓","jordbær","strawberry","Jord (earth) + bær (berry)."],
  ["food","🥕","gulrot","carrot","Gul (yellow) + rot (root)."],
  ["food","🥩","kjøtt","meat","Kjøtt: your meat-forward family word."],
  // technology (new)
  ["tech","💻","datamaskin","computer","Data + maskin (machine)."],
  ["tech","📱","telefon","phone","Telefon ≈ telephone."],
  ["tech","🖥️","skjerm","screen","Skjerm = screen / shield."],
  ["tech","⌨️","tastatur","keyboard","Taste = key. Tastatur = all the keys."],
  ["tech","🖱️","mus","mouse","Mus = mouse (the animal too)."],
  ["tech","🔌","lader","charger","Lade = to charge."],
  ["tech","🔋","batteri","battery","Batteri ≈ battery."],
  ["tech","🌐","internett","internet","Same word, double t."],
  ["tech","🔐","passord","password","Pass + ord (word). Never share it."],
  ["tech","🤖","robot","robot","Same word."],
  ["tech","📷","kamera","camera","Kamera ≈ camera."],
  ["tech","🔊","lyd","sound","Lyd = sound. 'Skru opp lyden!'"],
  ["tech","🖨️","skriver","printer","Skrive = write. The machine that writes."],
  ["tech","🕸️","nettverk","network","Nett (net) + verk (work)."],
  ["tech","🛡️","sikkerhet","security","Sikker = safe."],
  ["tech","🔄","oppdatering","update","Opp + datering. Patch Tuesday."],
  // love (new)
  ["love","❤️","kjærlighet","love (the feeling)","The noun. 'Elske' is the verb."],
  ["love","💞","elske","to love","Jeg elsker deg = I love you."],
  ["love","🤗","klem","hug","Klem = a squeeze. Give one!"],
  ["love","😘","kyss","kiss","Kyss ≈ kiss."],
  ["love","💗","hjerte","heart","Hjerte ≈ heart."],
  ["love","👨‍👩‍👦","familie","family","Familie ≈ family."],
  ["love","💍","kone","wife","Kone = wife."],
  ["love","🧔","mann","husband / man","Mann = man and husband."],
  ["love","🤝","venn","friend","Venn ≈ friend."],
  ["love","🥹","jeg savner deg","I miss you","Savne = to miss someone."],
  ["love","🌸","du er fin","you're lovely","Fin = nice, pretty."],
  ["love","💛","jeg er glad i deg","I love you (warm, everyday)","Softer than 'elsker'. For family and friends."],
  ["love","💑","kjæreste","sweetheart / partner","Kjær = dear. The dearest one."],
  ["love","🫶","sammen","together","Sammen = together. Say it together."],
  ["love","🏆","du er best","you're the best","Du er best!"],
  ["love","🫂","god klem","big hug","Norwegians sign off messages with 'god klem'."],
  // children (new)
  ["kids","🧒","barn","child / kids","Barn = child. Not a farm building!"],
  ["kids","👦","gutt","boy","Gutt = boy."],
  ["kids","👧","jente","girl","Jente = girl."],
  ["kids","👶","baby","baby","Same word."],
  ["family","👩","mamma","mom","Mamma ≈ mama."],
  ["family","👨","pappa","dad","Pappa ≈ papa."],
  ["kids","🧸","bamse","teddy bear","Bamse = teddy. Cuddly."],
  ["kids","⚽","ball","ball","Same word."],
  ["kids","🤸","leke","play","'Skal vi leke?' = shall we play?"],
  ["kids","🛝","lekeplass","playground","Leke (play) + plass (place)."],
  ["kids","📖","bok","book","Bok ≈ book."],
  ["kids","🦘","hoppe","jump","Hoppe ≈ hop."],
  ["kids","🏃","løpe","run","Løpe ≈ lope."],
  ["kids","🖍️","tegne","draw","Tegne = draw. 'Tegn en rakett!'"],
  ["family","👴","bestefar","grandpa","Beste (best) + far (father)."],
  ["family","👵","bestemor","grandma","Beste (best) + mor (mother)."],
  ["kids","🪆","dukke","doll","Dukke ≈ dolly."],
  ["kids","🧱","klosser","building blocks","'Skal vi bygge med klosser?' = shall we build?"],
  ["kids","🧩","puslespill","puzzle","Pusle = fiddle, spill = game."],
  ["kids","🏫","barnehage","kindergarten / daycare","Barn (child) + hage (garden): a kids' garden."],
  // baking (new)
  ["baking","🌾","mel","flour","Mel = flour. 'Meal' as in oatmeal."],
  ["baking","🍬","sukker","sugar","Sukker ≈ sugar."],
  ["baking","🧈","smør","butter","Smør: smear it on bread."],
  ["baking","🫓","deig","dough","Deig ≈ dough."],
  ["baking","🔥","ovn","oven","Ovn ≈ oven."],
  ["baking","🎂","kake","cake","Kake ≈ cake."],
  ["baking","🥯","bolle","bun","Bolle = sweet bun (and also bowl)."],
  ["baking","🌰","kanel","cinnamon","Kanelboller = cinnamon buns."],
  ["baking","🧑‍🍳","bake","to bake","Same word: 'la oss bake!'"],
  ["baking","🥄","røre","stir / mix","Røre: stir the deig."],
  ["baking","🧇","vaffel","waffle","Norwegian waffles are heart-shaped."],
  ["baking","🍫","sjokolade","chocolate","Sjokolade ≈ chocolate."],
  ["baking","🟫","brunost","brown cheese","Brun (brown) + ost. Goes on waffles."],
  ["baking","⚠️","forsiktig","careful","Say it near the ovn: 'Forsiktig!'"],
  ["baking","👅","smake","taste","Smake = taste. 'Vil du smake?'"],
  ["baking","🪵","kjevle","rolling pin","Roll the deig flat with it."],
  // common phrases (new)
  ["phrases","🪪","jeg heter …","my name is …","Jeg heter … + your name."],
  ["phrases","❓","hva heter du?","what's your name?","Hva = what, heter = is called."],
  ["phrases","🗣️","snakker du engelsk?","do you speak English?","Snakke = speak."],
  ["phrases","🤷","jeg forstår ikke","I don't understand","Forstå = understand, ikke = not."],
  ["phrases","🔁","kan du gjenta?","can you repeat that?","Gjenta = repeat."],
  ["phrases","🚻","hvor er toalettet?","where's the toilet?","Hvor = where."],
  ["phrases","💰","hva koster det?","how much is it?","Koste = cost."],
  ["phrases","🤔","hvordan går det?","how's it going?","Literally 'how does it go?'"],
  ["phrases","👌","det går bra","it's going well / I'm fine","The answer to 'hvordan går det?'"],
  ["phrases","🌞","ha en fin dag","have a nice day","Fin dag = nice day."],
  ["phrases","🔜","vi ses!","see you!","Literally 'we see each other'."],
  ["phrases","🫤","jeg vet ikke","I don't know","Vet = know (like 'wit')."],
  ["phrases","✅","selvfølgelig","of course","Self-following: it follows by itself."],
  ["phrases","🤏","kanskje","maybe","Kanskje: 'can-sheh'."],
  ["phrases","🆘","hjelp!","help!","Hjelp ≈ help."],
  ["phrases","🔙","takk for sist","thanks for last time","Very Norwegian: said when you meet again."],
];
MORE.forEach(([cat, e, no, en, hook]) => WORDS.push({ id: no, cat, e, no, en, hook }));

// Bad words (2026-12-09), Adult mode only: [picture, Norwegian, English, hook, level 1-3, how it's used]
// Top 15 words, then top 10 phrases. Level: 1 = mild (near kids is OK), 2 = medium, 3 = very strong.
const BAD = [
  ["👹","faen","damn / f***","Faen = the devil. Norway's #1 swear.",2,"Everywhere among adults. Works alone as 'damn!'."],
  ["🔥","helvete","hell","From Old Norse: Hel was the Norse underworld.",2,"'Dra til helvete' = go to hell."],
  ["😈","satan","damn (Satan)","Same as English Satan.",2,"'Satan heller!' = damn it!"],
  ["💢","jævla","damn / bloody","Jævel = devil. Jævla = devil-ish.",2,"Goes before a word: 'jævla bra' = damn good."],
  ["💩","dritt","crap / shit","Dritt sounds like 'dirt'.",2,"'Det er dritt' = it's crap."],
  ["🎒","drittsekk","jerk / asshole","Dritt + sekk (bag).",2,"Insult for a person."],
  ["🍑","rasshøl","asshole","Rass (butt) + høl (hole).",3,"Strong insult."],
  ["😤","pokker","darn / heck","An old word for the devil. Grandma-safe.",1,"'Pokker heller!' = darn it!"],
  ["🙊","søren","darn","Very mild. OK near kids.",1,"'Søren klype!' = darn it!"],
  ["🤐","fillern","dang","A softened 'faen'.",1,"The polite-company swear."],
  ["🫢","føkk","f***","English f***, Norwegian spelling.",2,"Young people use it a lot."],
  ["🍆","kuk","dick","Vulgar.",3,"Also used as an insult."],
  ["🚫","fitte","c-word","The strongest word on this list.",3,"Very offensive. Know it, don't use it."],
  ["🙄","dust","idiot / dork","A mild insult kids use.",1,"'Din dust!' = you dork!"],
  ["🤪","tufs","dummy / goof","Soft and silly.",1,"Teasing, not mean."],
  ["🤨","hva faen?","what the f***?","Hva (what) + faen.",2,"Surprise or anger."],
  ["😱","fy faen!","holy sh*t! / damn!","Fy = shame, yuck.",2,"Shock, good or bad: 'Fy faen, så bra!' = damn, that's good!"],
  ["🖕","faen ta deg!","f*** you!","Literally 'the devil take you'.",3,"Fighting words."],
  ["👉","dra til helvete!","go to hell!","Dra = go, travel.",3,"Very rude."],
  ["🤫","hold kjeft!","shut up!","Kjeft = jaw, mouth (rude).",2,"Rude. 'Vær stille' is the polite 'be quiet'."],
  ["😩","for faen!","for f***'s sake!","Pure frustration.",2,"When something keeps going wrong."],
  ["🤷","jeg driter i det","I don't give a sh*t","Drite = to sh*t.",2,"Means you don't care at all."],
  ["😮","det var da som faen","well, I'll be damned","Surprise, not anger.",2,"Said when something unexpected happens."],
  ["🤦","din idiot!","you idiot!","Din = your.",1,"Mild-ish. Tone decides how rude it is."],
  ["😬","søren klype!","darn it!","Søren + klype (pinch). Kid-safe.",1,"Fine to say in front of kids."],
];
BAD.forEach(([e, no, en, hook, level, note]) => WORDS.push({ id: "bad:" + no, cat: "bad", e, no, en, hook, level, note }));

// ---------- FAMILY, PEOPLE, PLACES, THINGS (2026-12-09) ----------
const MORE2 = [
  // family (+ mamma, pappa, bestefar, bestemor moved here from Children)
  ["family","👦","bror","brother","Bror ≈ brother."],
  ["family","👧","søster","sister","Søster ≈ sister."],
  ["family","👨‍👦","sønn","son","Sønn ≈ son."],
  ["family","👨‍👧","datter","daughter","Datter ≈ daughter."],
  ["family","🧔","onkel","uncle","Onkel ≈ uncle."],
  ["family","👩‍🦰","tante","aunt","Tante ≈ auntie."],
  ["family","🧑","fetter","cousin (boy)","Fetter = a boy cousin."],
  ["family","👱‍♀️","kusine","cousin (girl)","Kusine = a girl cousin (like 'cousin' in French)."],
  ["family","👩👨","foreldre","parents","Foreldre: the ones who came before (før)."],
  ["family","👵👴","besteforeldre","grandparents","Beste + foreldre: the best parents."],
  ["family","👴👶","barnebarn","grandchild","Barn + barn: a child's child."],
  ["family","🐕","kjæledyr","pet","Kjæle = cuddle, dyr = animal. A cuddle animal."],
  // people
  ["people","🧍","menneske","person / human","Menneske ≈ mensch."],
  ["people","👥","folk","people","Folk = people. Same as 'folks'."],
  ["people","🧑‍⚕️","lege","doctor","Lege = doctor. Not 'leg'!"],
  ["people","🧑‍🚒","brannmann","firefighter","Brann (fire) + mann."],
  ["people","👮","politi","police","Politi ≈ police."],
  ["people","🧑‍🏫","lærer","teacher","Lære = learn. The one who makes you learn."],
  ["people","👨‍🍳","kokk","cook / chef","Kokk ≈ cook."],
  ["people","🧑‍🌾","bonde","farmer","Bonde = farmer."],
  ["people","🧑‍✈️","pilot","pilot","Same word."],
  ["people","🧑‍🔧","mekaniker","mechanic","Mekaniker ≈ mechanic."],
  ["people","🧑‍🔬","forsker","scientist","Forske = research. Like Spooky Science Night."],
  ["people","🧑‍🎨","kunstner","artist","Kunst = art."],
  ["people","🧑‍🎤","sanger","singer","Sang = song. Sanger = singer."],
  ["people","🤴","konge","king","Norway has a real konge."],
  ["people","👸","dronning","queen","Dronning = queen."],
  ["people","📬","postbud","mail carrier","Post + bud (messenger)."],
  // places
  ["places","🏠","hus","house","Hus ≈ house."],
  ["places","🏡","hjem","home","Hjem ≈ home. Norsk Hjem = Norwegian home."],
  ["places","🏫","skole","school","Skole ≈ school."],
  ["places","🏪","butikk","shop / store","Butikk ≈ boutique."],
  ["places","🏥","sykehus","hospital","Syk (sick) + hus (house)."],
  ["places","🏞️","park","park","Same word."],
  ["places","🏖️","strand","beach","Strand = beach (stranded on the shore)."],
  ["places","🌲","skog","forest","Skog = forest. Where the trolls live."],
  ["places","⛰️","fjell","mountain","Fjell ≈ fell (a hill)."],
  ["places","⛰️🌊","fjord","fjord","English borrowed this one from Norwegian."],
  ["places","🌊","hav","sea / ocean","Hav = the sea."],
  ["places","🏙️","by","town / city","Like -by in English town names (Whitby)."],
  ["places","🐄🏡","gård","farm","Gård = farm (and yard)."],
  ["places","📚","bibliotek","library","Bibliotek ≈ bibliothèque."],
  ["places","🛫","flyplass","airport","Fly (plane) + plass (place)."],
  ["places","🏔️","Norge","Norway","Norge = Norway. Say 'NOR-geh'."],
  // things
  ["things","🚗","bil","car","Bil = car (from 'automobil')."],
  ["things","🚲","sykkel","bike","Sykkel ≈ cycle."],
  ["things","🚂","tog","train","Tog = train. Choo choo!"],
  ["things","🚌","buss","bus","Buss ≈ bus."],
  ["things","⛵","båt","boat","Båt ≈ boat."],
  ["things","✈️","fly","airplane","Fly = plane. It flies."],
  ["things","🪑","stol","chair","Stol ≈ stool."],
  ["things","🛏️","seng","bed","Seng = bed. Time for seng."],
  ["things","🚪","dør","door","Dør ≈ door."],
  ["things","🪟","vindu","window","Vindu ≈ window (wind-eye)."],
  ["things","💡","lampe","lamp","Lampe ≈ lamp."],
  ["things","⏰","klokke","clock","Klokke ≈ clock."],
  ["things","🔑","nøkkel","key","Nøkkel = key. Skiftenøkkel = 'shifting key'."],
  ["things","☂️","paraply","umbrella","Para (against) + ply (pluie, rain)."],
  ["things","👟","sko","shoe","Sko ≈ shoe."],
  ["things","🪥","tannbørste","toothbrush","Tann (tooth) + børste (brush)."],
];
MORE2.forEach(([cat, e, no, en, hook]) => WORDS.push({ id: no, cat, e, no, en, hook }));

// ---------- VERSION 7 (2026-12-09): +10 per set, Old Norse gods, Vikings ----------
// [set, picture, Norwegian, English, memory hook, optional "who/what it is" note]
const MORE3 = [
  // tools +10
  ["tools","⛏️","hakke","pickaxe","Hakke: hack at the rock."],
  ["tools","🔦","lommelykt","flashlight","Lomme (pocket) + lykt (lantern)."],
  ["tools","🧹","kost","broom","Kost: sweep it up."],
  ["tools","🪣","bøtte","bucket","Bøtte ≈ butt (an old barrel)."],
  ["tools","✂️","saks","scissors","Saks ≈ 'sax', an old Norse knife."],
  ["tools","🖌️","pensel","paintbrush","Pensel ≈ pencil, but for paint."],
  ["tools","⛓️","kjetting","chain","Kjetting ≈ chain."],
  ["tools","🧤","hansker","gloves","Hånd (hand) → hansker."],
  ["tools","🦺","refleksvest","safety vest","Every Norwegian kid wears one on walks."],
  ["tools","🧯","brannslukker","fire extinguisher","Brann (fire) + slukker (puts out)."],
  // space +10
  ["space","🌌","galakse","galaxy","Galakse ≈ galaxy."],
  ["space","🕳️","sort hull","black hole","Sort (black) + hull (hole)."],
  ["space","🪨","asteroide","asteroid","Same word, Norwegian ending."],
  ["space","🚀🔥","oppskyting","launch","Opp (up) + skyting (shooting)."],
  ["space","🌌","nordlys","northern lights","Nord (north) + lys (light). Norway's sky show."],
  ["space","🌕","fullmåne","full moon","Full + måne."],
  ["space","🌘","solformørkelse","solar eclipse","Sol + formørkelse (darkening)."],
  ["space","🪐","Saturn","Saturn","The planet with rings."],
  ["space","🍎⬇️","tyngdekraft","gravity","Tung (heavy) + kraft (force)."],
  ["space","🌄","soloppgang","sunrise","Sol + oppgang (going up)."],
  // jul +10
  ["jul","🏠🍪","pepperkakehus","gingerbread house","Pepperkake + hus."],
  ["jul","🧦","julestrømpe","Jul stocking","Jul + strømpe (stocking)."],
  ["jul","📅","julekalender","Jul countdown calendar","A small gift every day in December."],
  ["jul","🥓","ribbe","pork belly roast","Norway's #1 Jul dinner. Crispy skin!"],
  ["jul","🍖","pinnekjøtt","dried lamb ribs","Pinne (stick) + kjøtt. West-coast Jul dinner."],
  ["jul","🐷","marsipangris","marzipan pig","Whoever finds the almond in the risgrøt wins the pig."],
  ["jul","🥜","nøtter","nuts","Nøtter ≈ nuts."],
  ["jul","❤️✂️","julehjerte","woven paper heart","Woven paper hearts hung on the tree."],
  ["jul","⛸️","skøyter","ice skates","Skøyte ≈ skate."],
  ["jul","🎿","ski","skis","Norwegians are 'born with skis on their feet'."],
  // daily +10
  ["daily","🧼","vaske hendene","wash your hands","Vaske (wash) + hendene (the hands)."],
  ["daily","🪥","pusse tennene","brush your teeth","Pusse (polish) + tennene (the teeth)."],
  ["daily","🚶","gå","walk / go","Gå ≈ go."],
  ["daily","🫴","kom hit","come here","Kom (come) + hit (here)."],
  ["daily","✋","vent","wait","'Vent litt!' = wait a bit!"],
  ["daily","👀","se","look / see","Se ≈ see."],
  ["daily","👂","høre","hear / listen","Høre ≈ hear."],
  ["daily","🧃","drikke","drink","Drikke ≈ drink."],
  ["daily","🚽","do","toilet / potty","'Må du på do?' = do you need the potty?"],
  ["daily","🧺","rydde","tidy up","'Nå skal vi rydde!' = now we tidy up!"],
  // feelings +10
  ["feelings","😍","forelsket","in love","For + elsket (loved)."],
  ["feelings","😞","skuffet","disappointed","Skuffet = let down."],
  ["feelings","😬","nervøs","nervous","Nervøs ≈ nervous."],
  ["feelings","😕","forvirret","confused","For + virret (spun around)."],
  ["feelings","😳","flau","embarrassed","Flau = red-faced."],
  ["feelings","💪","frisk","healthy / well","Frisk ≈ fresh. The opposite of syk."],
  ["feelings","🦸","modig","brave","Modig ≈ 'mood-y' in the old sense: full of courage."],
  ["feelings","😒","sjalu","jealous","Sjalu ≈ jealous."],
  ["feelings","☕🕯️","koselig","cozy","The most Norwegian word there is: candles, blankets, together."],
  ["feelings","😑","kjeder meg","I'm bored","'Jeg kjeder meg' = I'm bored."],
  // food +10
  ["food","🥔","potet","potato","Potet ≈ potato."],
  ["food","🍅","tomat","tomato","Tomat ≈ tomato."],
  ["food","🥒","agurk","cucumber","Agurk: like a gherkin."],
  ["food","🍚","ris","rice","Ris ≈ rice."],
  ["food","🌭","pølse","hot dog / sausage","Norway eats pølse at every party."],
  ["food","🍔","hamburger","burger","Same word."],
  ["food","🍣","laks","salmon","Norwegian salmon is famous. Laks ≈ lox."],
  ["food","🍊","appelsin","orange","Appel (apple) + sin (China): 'Chinese apple'."],
  ["food","🥞","pannekake","pancake","Panne (pan) + kake (cake)."],
  ["food","🥪","matpakke","packed lunch","Mat (food) + pakke (pack). Every Norwegian school kid has one."],
  // tech +10
  ["tech","📲","app","app","Same word."],
  ["tech","📧","e-post","email","E + post (mail)."],
  ["tech","☁️","sky","cloud","Sky = cloud (in the air and online)."],
  ["tech","🦠","virus","virus","Same word. Scan for it."],
  ["tech","🧱🔥","brannmur","firewall","Brann (fire) + mur (wall)."],
  ["tech","🕵️","hacker","hacker","Same word."],
  ["tech","🗄️","server","server","Same word."],
  ["tech","🎤","mikrofon","microphone","Mikrofon ≈ microphone."],
  ["tech","🎮","spill","game","Spill = game (and spill = play)."],
  ["tech","💾","lagre","save","Lagre = store away. Ctrl+S."],
  // love +10
  ["love","💒","bryllup","wedding","Bryllup = wedding."],
  ["love","🌹","rose","rose","Same word."],
  ["love","💌","kjærlighetsbrev","love letter","Kjærlighet + brev (letter)."],
  ["love","💍","ring","ring","Same word."],
  ["love","🤝","holde hender","hold hands","Holde (hold) + hender (hands)."],
  ["love","😁","smil","smile","Smil ≈ smile."],
  ["love","👫💛","bestevenn","best friend","Beste + venn."],
  ["love","🙏","takknemlig","grateful","Takk (thanks) + nemlig: full of thanks."],
  ["love","👨❤️","pappa elsker deg","Daddy loves you","A bedtime favorite."],
  ["love","🌙","sov godt","sleep well","Sov (sleep) + godt (well)."],
  // kids +10
  ["kids","🛝","sklie","slide","Sklie: slip and slide."],
  ["kids","🎈","ballong","balloon","Ballong ≈ balloon."],
  ["kids","🪁","drage","kite (and dragon!)","Drage = kite AND dragon."],
  ["kids","🫧","såpebobler","soap bubbles","Såpe (soap) + bobler (bubbles)."],
  ["kids","🪀","leketøy","toy","Leke (play) + tøy (stuff)."],
  ["kids","🎵","synge","sing","Synge ≈ sing."],
  ["kids","💃","danse","dance","Danse ≈ dance."],
  ["kids","🫣","gjemsel","hide and seek","Gjemme = hide."],
  ["kids","🧗","klatre","climb","Klatre ≈ clamber."],
  ["kids","🚴","sykle","ride a bike","Sykkel → sykle."],
  // family +10
  ["family","👦⬆️","storebror","big brother","Store (big) + bror."],
  ["family","👶👦","lillebror","little brother","Lille (little) + bror."],
  ["family","👧⬆️","storesøster","big sister","Store + søster."],
  ["family","👶👧","lillesøster","little sister","Lille + søster."],
  ["family","👶👶","tvillinger","twins","Tvilling ≈ twin."],
  ["family","👵⬆️","oldemor","great-grandma","Olde (old) + mor."],
  ["family","👴⬆️","oldefar","great-grandpa","Olde (old) + far."],
  ["family","🐕","hund","dog","Hund ≈ hound."],
  ["family","🐈","katt","cat","Katt ≈ cat."],
  ["family","🌳👪","slektstre","family tree","Slekt (family line) + tre (tree)."],
  // people +10
  ["people","🦷","tannlege","dentist","Tann (tooth) + lege (doctor)."],
  ["people","🩺","sykepleier","nurse","Syk (sick) + pleier (carer)."],
  ["people","👷","bygningsarbeider","construction worker","Bygning (building) + arbeider (worker)."],
  ["people","🎣","fisker","fisher","Fisk → fisker. A big job on Norway's coast."],
  ["people","🚕","sjåfør","driver","Sjåfør ≈ chauffeur."],
  ["people","🧑‍⚖️","dommer","judge","Dom = judgment (doom)."],
  ["people","💂","soldat","soldier","Soldat ≈ soldier."],
  ["people","💇","frisør","hairdresser","Frisør ≈ friseur."],
  ["people","🥖","baker","baker","Same word."],
  ["people","🧌","troll","troll","Norway's mountain creatures. They turn to stone in sunlight."],
  // places +10
  ["places","🛖","hytte","cabin","Every Norwegian family dreams of a hytte."],
  ["places","🏛️","museum","museum","Same word."],
  ["places","🦁","dyrepark","zoo","Dyr (animal) + park."],
  ["places","⛽","bensinstasjon","gas station","Bensin (gas) + stasjon."],
  ["places","🚉","togstasjon","train station","Tog + stasjon."],
  ["places","⚓","havn","harbor","Havn ≈ haven."],
  ["places","🏝️","øy","island","Øy = island. Norway has over 200,000."],
  ["places","🧊","isbre","glacier","Is (ice) + bre (glacier)."],
  ["places","☕","kafé","café","Kafé ≈ café."],
  ["places","🏙️","Oslo","Oslo (capital)","Norway's capital. Say 'OOSH-lo'."],
  // things +10
  ["things","🛋️","sofa","sofa / couch","Same word."],
  ["things","🔪","kniv","knife","Kniv ≈ knife."],
  ["things","🪞","speil","mirror","Speil ≈ 'spiegel'."],
  ["things","🚿","dusj","shower","Dusj ≈ douche (French: shower)."],
  ["things","📺","TV","TV","Say 'teh-veh'."],
  ["things","👓","briller","glasses","Briller ≈ beryl, the old glass stone."],
  ["things","🧥","jakke","jacket","Jakke ≈ jacket."],
  ["things","🎒","ryggsekk","backpack","Rygg (back) + sekk (bag)."],
  ["things","🚜","traktor","tractor","Traktor ≈ tractor."],
  ["things","🚁","helikopter","helicopter","Same word."],
  // baking +10
  ["baking","🧁","muffins","muffins","Same word."],
  ["baking","🥨","kringle","kringle (pretzel pastry)","A twisted pastry; also the bakery sign in Norway."],
  ["baking","🥯🥥","skolebolle","school bun","Bun with custard and coconut. Norway's lunchbox treat."],
  ["baking","🍰","krem","whipped cream","Krem ≈ cream."],
  ["baking","🫐","blåbær","blueberries","Blå (blue) + bær. Picked wild in Norwegian forests."],
  ["baking","☕🍫","kakao","hot cocoa","Kakao + boller = Norwegian after-ski."],
  ["baking","🥐","kanelbolle","cinnamon bun","Kanel + bolle."],
  ["baking","🫧🍞","gjær","yeast","Gjær makes the deig rise."],
  ["baking","🫓","lefse","lefse (soft flatbread)","Potato flatbread with butter, sugar and cinnamon."],
  ["baking","🌼","vanilje","vanilla","Vanilje ≈ vanilla."],
  // phrases +10
  ["phrases","🧳","god tur!","have a good trip!","God (good) + tur (trip)."],
  ["phrases","🎂","gratulerer med dagen!","happy birthday!","Literally 'congratulations with the day'."],
  ["phrases","🚪","velkommen!","welcome!","Velkommen ≈ welcome."],
  ["phrases","🌍","hvor kommer du fra?","where are you from?","Hvor (where) + kommer (come) + fra (from)."],
  ["phrases","🗽","jeg kommer fra USA","I'm from the USA","Say 'oo-ess-ah'."],
  ["phrases","⏰","hva er klokka?","what time is it?","Klokka = the clock."],
  ["phrases","🍀","lykke til!","good luck!","Lykke (luck) + til (to)."],
  ["phrases","🎉","god helg!","have a good weekend!","Helg = weekend."],
  ["phrases","😊","kos deg!","enjoy! / have a nice time!","From koselig: 'cozy yourself'."],
  ["phrases","👍","ingen problem","no problem","Ingen (no) + problem."],
  // Old Norse gods (new)
  ["gods","🧙","Odin","the All-Father, chief god","Odin gave one eye for wisdom.","Rides Sleipner, has two ravens. Some link his Yule ride to Santa Claus."],
  ["gods","⚡🧔","Tor","god of thunder","Tor ≈ torden (thunder).","Swings the hammer Mjølner. Torsdag (Thursday) = Tor's day."],
  ["gods","🦊","Loke","trickster god","Loke plays tricks, like a sly fox.","A shapeshifter. Father of Fenrisulven, Midgardsormen and Hel."],
  ["gods","🧶","Frigg","queen of the gods","Frigg spins the clouds.","Odin's wife; she sees the future but never tells it."],
  ["gods","🐈🐈","Frøya","goddess of love","Frøya rides a chariot pulled by two cats.","Also magic and war. Fredag (Friday) may be named after her or Frigg."],
  ["gods","🐗","Frøy","god of harvest and sunshine","Frøy rides a golden boar that shines in the dark.","Frøya's twin brother."],
  ["gods","☀️","Balder","god of light","Balder is bright like the sun.","Loved by all. Loke tricked a blind god into killing him with mistletoe."],
  ["gods","✋🐺","Ty","god of war and law","Ty put his hand in the wolf's mouth.","He lost it so the gods could chain Fenrisulven. Tirsdag (Tuesday) = Ty's day."],
  ["gods","📯","Heimdall","guardian of Bifrost","Heimdall blows Gjallarhorn when Ragnarok comes.","He can hear grass grow."],
  ["gods","💀","Hel","goddess of the dead","Hel rules Helheim.","Loke's daughter. 'Helvete' (hell) comes from her name."],
  ["gods","🍏","Idunn","goddess of youth","Idunn's golden apples keep the gods young.","Without her apples the gods grow old."],
  ["gods","📜","Brage","god of poetry","Brage → 'brag': the god of fine words.","Toasts at a feast were drunk from the 'bragebeger'."],
  ["gods","⛵","Njord","god of the sea and wind","Njord calms the waves for sailors.","Father of Frøy and Frøya."],
  ["gods","⛷️","Skade","goddess of skiing and winter","Skade skis and hunts in the mountains.","A giantess who married Njord. Very Norwegian: a ski goddess."],
  ["gods","👱‍♀️","Sif","Tor's wife, with golden hair","Loke cut Sif's hair; dwarves made her new hair of gold.","Her golden hair stands for ripe grain."],
  ["gods","🐎","Sleipner","Odin's eight-legged horse","Eight legs: the fastest horse in all the worlds.","Odin rides him between the worlds."],
  ["gods","🔨","Mjølner","Tor's hammer","Mjølner always flies back to Tor.","Many Norwegians wear a small Mjølner on a necklace."],
  ["gods","🌳","Yggdrasil","the world tree","Nine worlds hang in its branches.","An ash tree that holds the whole universe."],
  ["gods","🛡️🏛️","Valhall","Odin's hall of heroes","Valhall = hall of the fallen.","Brave warriors feast here until Ragnarok."],
  ["gods","🏰","Åsgard","home of the gods","Æser (gods) + gard (yard).","Linked to our world by Bifrost."],
  ["gods","🌍","Midgard","the human world","Mid + gard: the middle yard. That's us.","Protected by Tor from the giants."],
  ["gods","🌈","Bifrost","the rainbow bridge","Bifrost links Midgard and Åsgard.","Heimdall guards it."],
  ["gods","🌋","Ragnarok","the end of the world","Ragna (gods) + rok (fate).","The old world burns; a new green world rises."],
  ["gods","🐺","Fenrisulven","the giant wolf","Fenris + ulven (the wolf).","Chained by the gods; breaks free at Ragnarok."],
  ["gods","🐍🌊","Midgardsormen","the world serpent","Orm = serpent. So big it circles the Earth.","Tor's great enemy."],
  ["gods","🐦‍⬛🐦‍⬛","Hugin og Munin","Odin's two ravens","Hugin = thought, Munin = memory.","They fly over the world every day and tell Odin what they saw."],
  // Vikings (new)
  ["vikings","⚔️🛡️","viking","Viking","Same word in English.","Norse seafarers, traders and raiders, about 793–1066."],
  ["vikings","⛵🐉","langskip","longship","Lang (long) + skip (ship). A dragon on the front.","Fast and shallow, so it could sail up rivers."],
  ["vikings","🛡️","skjold","shield","Skjold ≈ shield.","Round, wooden, often painted."],
  ["vikings","⚔️","sverd","sword","Sverd ≈ sword.","Expensive; often passed down in a family."],
  ["vikings","🔱","spyd","spear","Spyd ≈ spear: sharp at the tip.","The most common Viking weapon. Odin's spear is Gungne."],
  ["vikings","🏹","bue","bow","Bue = bow (and arch)."],
  ["vikings","ᚠᚢᚦ","runer","runes","The Viking alphabet is called futhark.","Named after its first runes: ᚠ f, ᚢ u, ᚦ th, ᚬ a, ᚱ r, ᚴ k."],
  ["vikings","🪨","runestein","rune stone","Stones carved with runes to remember someone.","Thousands still stand in Scandinavia."],
  ["vikings","👑","jarl","earl / chieftain","Jarl → earl.","A powerful leader under the king."],
  ["vikings","📜🎶","skald","Viking poet","Skalds sang the heroes' stories.","Their poems are how we know the old stories."],
  ["vikings","⚖️","ting","assembly (the Thing)","Vikings settled disputes at the ting.","Norway's parliament is still called Stortinget: 'the big Thing'."],
  ["vikings","🏠🔥","langhus","longhouse","The whole family lived in one long house.","Fire in the middle, animals at one end."],
  ["vikings","🔥","ild","fire","Ild = fire. Bål = bonfire."],
  ["vikings","🍯🍺","mjød","mead","Honey wine, drunk in Valhall."],
  ["vikings","⛵","seile","to sail","Seil = sail."],
  ["vikings","🚣","ro","to row","'Ro, ro, ro din båt' = row, row, row your boat."],
  ["vikings","🌩️","storm","storm","Same word."],
  ["vikings","🧔⚔️","kriger","warrior","Krig (war) → kriger.","Vikings were also farmers most of the year."],
  ["vikings","🐻","berserk","berserker","Ber (bear) + serk (shirt): fought in bear skins.","English 'go berserk' comes from this."],
  ["vikings","👱‍♀️🛡️","skjoldmøy","shieldmaiden","Skjold (shield) + møy (maiden).","Women warriors in the sagas."],
  ["vikings","🧥⛓️","brynje","chain mail","A shirt of iron rings.","Rare and costly; most wore leather or wool."],
  ["vikings","🧔","skjegg","beard","Vikings combed their skjegg with bone combs."],
  ["vikings","🪙","sølv","silver","Vikings paid in silver, weighed on small scales."],
  ["vikings","💰","gull","gold","Gull ≈ gold."],
  ["vikings","⛵🌎","Leiv Eiriksson","Norse explorer","Leiv reached America about 500 years before Columbus.","Around the year 1000, he landed in 'Vinland' (today's Canada)."],
  ["vikings","👑👱‍♂️","Harald Hårfagre","Harald Fairhair, first king of Norway","Hår (hair) + fagre (fair).","He united Norway into one kingdom around 872."],
  // bad words +10 (5 words, 5 phrases)
];
MORE3.forEach(([cat, e, no, en, hook, note]) => WORDS.push(note ? { id: no, cat, e, no, en, hook, note } : { id: no, cat, e, no, en, hook }));
const BAD2 = [
  ["😈","jævel","devil / bastard","The noun behind 'jævla'.",2,"'Din jævel!' = you bastard!"],
  ["🤡","tosk","fool","Old and mild.",1,"'Din tosk!' = you fool!"],
  ["🪰","møkk","muck / crap","Møkk ≈ muck.",1,"'Møkkavær' = crappy weather."],
  ["😏","kødd","jerk / idiot","Rude but common.",2,"Also 'kødde' = to mess with someone."],
  ["👶😠","drittunge","brat","Dritt + unge (kid).",2,"About a badly behaved kid."],
  ["😖","fy søren!","darn it! / oh my!","Fy + søren. Kid-safe.",1,"Fine to say in front of kids."],
  ["😣","pokker ta!","drat it!","'The devil take it', mild.",1,"Old-fashioned and soft."],
  ["😫","faen heller!","damn it!","Faen + heller (rather).",2,"When something goes wrong."],
  ["🔥😤","helvete heller!","hell's sake! / damn it!","Helvete + heller.",2,"A bit stronger than 'faen heller'."],
  ["💋🍑","kyss meg i ræva!","kiss my ass!","Ræv = butt.",3,"Very rude."],
];
BAD2.forEach(([e, no, en, hook, level, note]) => WORDS.push({ id: "bad:" + no, cat: "bad", e, no, en, hook, level, note }));

// ---------- CLEARER PICTURES (2026-12-09) ----------
// Better emoji where one exists.
const SWAP = { "ha det": "👋🚪", "himmel": "🌤️", "venn": "👫", "sove": "💤", "barnehage": "🏫🧸",
  "mamma": "👱‍♀️", "pappa": "👱‍♂️", "sønn": "👨👦", "datter": "👨👧", "familie": "👨👩👦", "kjæledyr": "🐶🐱" };
// Simple hand-drawn pictures where no emoji shows the real thing.
const PICS = {
  "spiker": `<svg viewBox="0 0 100 100"><rect x="28" y="10" width="44" height="11" rx="3" fill="#d6d6e2"/><polygon points="44,21 56,21 56,76 50,94 44,76" fill="#b0b0c2"/></svg>`,
  "tang": `<svg viewBox="0 0 100 100"><polygon points="42,6 49,46 46,46" fill="#c4c4d4"/><polygon points="58,6 51,46 54,46" fill="#c4c4d4"/><path d="M41 6 Q50 2 59 6 L52 46 H48 Z" fill="#c4c4d4"/><circle cx="50" cy="48" r="7" fill="#8a8a9c"/><path d="M46 53 L28 93 L39 96 L51 58 Z" fill="#ff4d4d"/><path d="M54 53 L72 93 L61 96 L49 58 Z" fill="#ff4d4d"/></svg>`,
  "boremaskin": `<svg viewBox="0 0 100 100"><rect x="16" y="26" width="52" height="26" rx="9" fill="#ff8c42"/><rect x="68" y="33" width="10" height="12" fill="#555"/><polygon points="78,35 98,39 78,43" fill="#cfcfdc"/><path d="M28 52 H50 L45 84 H30 Z" fill="#333"/><rect x="24" y="82" width="30" height="10" rx="3" fill="#ff8c42"/><rect x="40" y="56" width="6" height="10" rx="2" fill="#ffd23f"/></svg>`,
  "lim": `<svg viewBox="0 0 100 100"><polygon points="45,4 55,4 59,22 41,22" fill="#ff8c42"/><rect x="28" y="22" width="44" height="70" rx="11" fill="#f4f4f4"/><rect x="32" y="44" width="36" height="22" rx="4" fill="#ff3d8b"/><text x="50" y="61" font-size="15" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif">LIM</text></svg>`,
  "brunost": `<svg viewBox="0 0 100 100"><polygon points="14,42 58,28 88,40 44,55" fill="#d9944f"/><polygon points="14,42 44,55 44,86 14,72" fill="#a8622e"/><polygon points="44,55 88,40 88,70 44,86" fill="#8c4f20"/></svg>`,
  "Mars": `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#d9532b"/><path d="M14 44 Q50 32 86 46" stroke="#ee8a5c" stroke-width="6" fill="none"/><circle cx="36" cy="58" r="8" fill="#a93a1b"/><circle cx="64" cy="64" r="11" fill="#a93a1b"/><circle cx="60" cy="28" r="5" fill="#a93a1b"/></svg>`,
  "kanel": `<svg viewBox="0 0 100 100"><g transform="rotate(-30 50 50)"><rect x="12" y="32" width="76" height="15" rx="7" fill="#9b5a2a"/><rect x="12" y="54" width="76" height="15" rx="7" fill="#b86f38"/><circle cx="13" cy="39.5" r="7.5" fill="#5e3216"/><circle cx="13" cy="61.5" r="7.5" fill="#6e3d1b"/></g></svg>`,
  "kjevle": `<svg viewBox="0 0 100 100"><g transform="rotate(-20 50 50)"><rect x="2" y="45" width="20" height="10" rx="5" fill="#b8793f"/><rect x="78" y="45" width="20" height="10" rx="5" fill="#b8793f"/><rect x="20" y="35" width="60" height="30" rx="10" fill="#e8b980"/></g></svg>`,
  "spyd": `<svg viewBox="0 0 100 100"><g transform="rotate(40 50 50)"><rect x="47" y="24" width="6" height="74" rx="3" fill="#a0703f"/><polygon points="50,2 61,26 50,32 39,26" fill="#d4d7e0"/></g></svg>`,
  "nordlys": `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#141019"/><path d="M0 55 Q25 18 50 44 T100 28 V58 Q75 70 50 60 T0 74Z" fill="#46e08a" opacity=".8"/><path d="M0 42 Q30 12 55 33 T100 18 V32 Q70 44 50 38 T0 56Z" fill="#9b6bff" opacity=".6"/><polygon points="0,100 20,72 35,85 55,60 75,82 100,66 100,100" fill="#2c2532"/><circle cx="20" cy="14" r="1.6" fill="#fff"/><circle cx="70" cy="9" r="1.3" fill="#fff"/><circle cx="86" cy="24" r="1.1" fill="#fff"/></svg>`,
};
// Too abstract to picture for a small child: Adult mode only.
const NOT_FOR_CHILD = new Set(["nedtelling", "julaften", "god jul", "vær så snill", "unnskyld", "stolt",
  "internett", "passord", "nettverk", "sikkerhet", "oppdatering", "elske", "jeg savner deg", "du er fin",
  "jeg er glad i deg", "kjæreste", "sammen", "du er best", "kone", "mann",
  "onkel", "tante", "fetter", "kusine", "barnebarn", "folk", "hjem", "bibliotek", "Norge",
  "Saturn", "tyngdekraft", "kjeder meg", "sjalu", "takknemlig", "pappa elsker deg", "app", "e-post", "brannmur", "hacker",
  "server", "lagre", "storebror", "lillebror", "storesøster", "lillesøster", "oldemor", "oldefar", "slektstre", "dommer",
  "Oslo", "gjær", "lefse", "vanilje", "Hel", "ting", "runestein", "mjød", "Harald Hårfagre"]);
WORDS.forEach(w => {
  if (SWAP[w.no]) w.e = SWAP[w.no];
  if (PICS[w.no]) w.svg = PICS[w.no];
  if (NOT_FOR_CHILD.has(w.no)) w.noChild = true;
});

// ---------- ENGLISH NAMES (2026-12-09): Norwegian name / English name ----------
const NAME_EN = {
  "Tor": "Thor", "Loke": "Loki", "Frøya": "Freya", "Frøy": "Freyr", "Ty": "Tyr", "Balder": "Baldr",
  "Idunn": "Idun", "Brage": "Bragi", "Skade": "Skadi", "Sleipner": "Sleipnir", "Mjølner": "Mjölnir",
  "Valhall": "Valhalla", "Åsgard": "Asgard", "Bifrost": "Bifröst", "Ragnarok": "Ragnarök",
  "Fenrisulven": "Fenrir", "Midgardsormen": "Jörmungandr", "Hugin og Munin": "Huginn and Muninn",
  "Heimdall": "Heimdallr", "Leiv Eiriksson": "Leif Erikson",
};
WORDS.forEach(w => { if (NAME_EN[w.no]) { w.enName = NAME_EN[w.no]; w.en = NAME_EN[w.no] + ", " + w.en; } });
// ---------- VERSION 9 (2026-12-09): 8 more sets ----------
const CATS4 = [
  { id: "animals", e: "🐻", no: "Dyr", en: "Animals", desc: "Farm, forest, sea and Arctic animals you can meet in Norway." },
  { id: "nature", e: "🌲", no: "Natur og vær", en: "Nature & weather", desc: "Trees, flowers, rain, wind and the four seasons." },
  { id: "body", e: "🖐️", no: "Kroppen", en: "The body", desc: "Head, hands, feet and all the parts in between." },
  { id: "colors", e: "🎨", no: "Farger og former", en: "Colors & shapes", desc: "Colors plus simple shapes like circle, square and triangle." },
  { id: "numbers", e: "🔢", no: "Tall og tid", en: "Numbers & time", desc: "Count to ten, then days of the week and today, tomorrow, yesterday." },
  { id: "clothes", e: "👕", no: "Klær", en: "Clothes", desc: "What to wear, from wool hats to rain gear and boots." },
  { id: "home", e: "🏠", no: "Hjemme", en: "Around the home", desc: "Rooms, furniture and things in the kitchen and bathroom." },
  { id: "outdoors", e: "🎿", no: "Friluftsliv og sport", en: "Outdoors & sport", desc: "Hikes, tents, campfires, fishing, football and skiing." }
];
const MORE4 = [
  ["animals","🦌","elg","moose","Norway's 'king of the forest'."],
  ["animals","🦊","rev","fox","Short word: say 'rehv'."],
  ["animals","🐺","ulv","wolf","Sounds like 'oolv'. The wolf is rare in Norway."],
  ["animals","🐻❄️","isbjørn","polar bear","Is (ice) + bjørn (bear). Lives on Svalbard."],
  ["animals","🐋","hval","whale","Say 'vahl'. Whales swim off Norway's coast."],
  ["animals","🐦","lundefugl","puffin","Lunde (puffin) + fugl (bird). Nests on Norway's coast."],
  ["animals","🐻","bjørn","bear","Brown bears live in Norway's forests, but they're shy."],
  ["animals","🐄","ku","cow","Sounds like 'koo'. Cows say 'mø'."],
  ["animals","🐖","gris","pig","Sounds like 'greece'."],
  ["animals","🐑","sau","sheep","Sounds like 'sow' (female pig). Many sheep graze in Norway."],
  ["animals","🐴","hest","horse","Sounds like 'hest'. Fjord horses are a Norwegian breed."],
  ["animals","🐐","geit","goat","Sounds like 'yate'. Geitost is brown goat cheese."],
  ["animals","🐔","høne","hen","Say 'HUR-neh'. A hen lays eggs."],
  ["animals","🦆","and","duck","Short word: 'ahn'."],
  ["animals","🦉","ugle","owl","Say 'OO-leh'. Owls say 'uhu'."],
  ["animals","🐿️","ekorn","squirrel","Say 'EH-korn'. It lives in Norwegian spruce trees."],
  ["animals","🐇","hare","hare","Looks like the English word. Say 'HAH-reh'."],
  ["animals","🦭","sel","seal","Sounds like 'sale'. Seals rest on Norway's rocky coast."],
  ["animals","🦀","krabbe","crab","Looks like 'crab'. Eaten in Norway in summer."],
  ["animals","🐸","frosk","frog","Looks like 'frog'. Say 'frosk'."],
  ["animals","🦋","sommerfugl","butterfly","Sommer (summer) + fugl (bird): summer bird."],
  ["animals","🐝","bie","bee","Say 'BEE-eh'. Sounds like 'bee'."],
  ["animals","🕷️","edderkopp","spider","Say 'EH-der-kop'."],
  ["animals","🐰","kanin","rabbit","Sounds like 'ka-NEEN'."],
  ["animals","🐬","delfin","dolphin","Looks and sounds like 'dolphin'."],
  ["animals","🐦","fugl","bird","Sounds like 'fool'. Many Norwegian words end in -fugl."],
  ["nature","🌲","gran","spruce","Norway's classic Christmas tree and forest tree."],
  ["nature","🌸","blomst","flower","Sounds like 'bloomst'. Bloom + st."],
  ["nature","🌧️","regn","rain","Sounds like 'rain'. Bergen is Norway's rainy city."],
  ["nature","💨","vind","wind","Sounds like 'vin'. Close to English 'wind'."],
  ["nature","🌫️","tåke","fog","Say 'TOH-keh'. Fog hangs over fjords."],
  ["nature","⚡","lyn","lightning","Say 'leen'. Lynrask = lightning-fast."],
  ["nature","🌈","regnbue","rainbow","Regn (rain) + bue (bow): rain bow."],
  ["nature","🌷","vår","spring","Say 'vor'. Spring is vår."],
  ["nature","☀️","sommer","summer","Looks like 'summer'. Norway has light summer nights."],
  ["nature","🍂","høst","autumn","Say 'hurst'. Same root as English 'harvest'."],
  ["nature","⛈️","torden","thunder","The thunder god Tor is named after torden."],
  ["nature","🌿","gress","grass","Looks and sounds like 'grass'."],
  ["nature","🍃","blad","leaf","Sounds like 'blah'. Also means 'magazine'."],
  ["nature","🪨","stein","stone","Sounds like 'stine'. Norway is full of rocks."],
  ["nature","🏞️","elv","river","Sounds like 'elv'. Norway has many salmon rivers."],
  ["nature","🛶","innsjø","lake","Inn (in) + sjø (sea): a sea inland."],
  ["nature","🌊","bølge","wave","Say 'BURL-geh'."],
  ["nature","🏖️","sand","sand","Looks like English 'sand'."],
  ["nature","🍄","sopp","mushroom","Say 'sop'. Picking sopp in autumn is popular."],
  ["nature","🧊","istapp","icicle","Is (ice) + tapp (plug/tap): ice that hangs."],
  ["nature","🥶","frost","frost","Looks like 'frost'. Norwegian winters have lots of it."],
  ["nature","🌨️","hagl","hail","Sounds like 'hail'."],
  ["nature","💦","pytt","puddle","Say 'pyt'. Jump in a pytt!"],
  ["nature","⛅","vær","weather","Say 'vair'. Norwegians talk about it a lot."],
  ["nature","🏞️💧","foss","waterfall","Norway has many tall fosser, like Vøringsfossen."],
  ["nature","🫐","bær","berry","Say 'bair'. Looks like English 'berry'."],
  ["body","🧒","hode","head","Say 'HOO-deh'. Head, shoulders, knees: Hode, skulder, kne, tå."],
  ["body","👁️","øye","eye","Say 'UR-yeh'. Plural is øyne."],
  ["body","👂","øre","ear","Say 'UR-reh'."],
  ["body","👃","nese","nose","Looks and sounds like 'nose'."],
  ["body","👄","munn","mouth","Sounds like 'moon' said short."],
  ["body","👅","tunge","tongue","Say 'TOONG-eh'. Similar to 'tongue'."],
  ["body","🦷","tann","tooth","Sounds like 'tahn'. Plural is tenner."],
  ["body","💇","hår","hair","Sounds like 'hor'."],
  ["body","🧣","hals","neck / throat","Sounds like 'hals'. Scarves go on it."],
  ["body","🤷","skulder","shoulder","Looks like 'shoulder'. Say 'SKOOL-der'."],
  ["body","💪","arm","arm","Same as English 'arm'."],
  ["body","📐","albue","elbow","Say 'AL-boo-eh'. Looks like English 'elbow'."],
  ["body","✋","hånd","hand","Say 'hon'. Plural is hender."],
  ["body","☝️","finger","finger","Same as English 'finger'."],
  ["body","👍","tommel","thumb","Say 'TOM-el'."],
  ["body","😋","mage","tummy","Say 'MAH-geh'."],
  ["body","🔙","rygg","back","Sounds like 'rig' (rhymes with 'big')."],
  ["body","🦵","ben","leg","Also means 'bone'. Sounds like 'ben'."],
  ["body","🧎","kne","knee","Sounds like 'k-neh': say the k!"],
  ["body","🦶","fot","foot","Looks like 'foot'. Say 'foot' with a long oo."],
  ["body","👣","tå","toe","Say 'toh'. Plural is tær."],
  ["body","👠","hæl","heel","Sounds like 'hell' (short e)."],
  ["body","🖐️","hud","skin","Sounds like 'hood'."],
  ["body","😊","kinn","cheek","Sounds like 'chin', but it means cheek."],
  ["body","🧔","hake","chin","Say 'HAH-keh'."],
  ["body","🤕","panne","forehead","Say 'PAH-neh'. Also a frying pan."],
  ["colors","🔴","rød","red","Say 'rur'. Norwegian flag is rød, hvit and blå."],
  ["colors","🔵","blå","blue","Say 'blaw'."],
  ["colors","🟡","gul","yellow","Sounds like 'gool'."],
  ["colors","🟢","grønn","green","Say 'grurn'."],
  ["colors","🟠","oransje","orange","Looks like 'orange' + je."],
  ["colors","🟣","lilla","purple","Sounds like 'lilac'. Lilla means purple."],
  ["colors","💗","rosa","pink","Sounds like 'rose-a'."],
  ["colors","🟤","brun","brown","Looks like 'brown'. Like brunost, brown cheese!"],
  ["colors","⚫","svart","black","Sounds like 'svart'. Looks like 'swart'."],
  ["colors","⚪","hvit","white","Say 'veet'."],
  ["colors","☁️","grå","gray","Say 'graw'."],
  ["colors","🌊","turkis","turquoise","Sounds like 'tur-KEES'."],
  ["colors","⭕","sirkel","circle","Looks like 'circle'. Say 'SIR-kel'."],
  ["colors","◼️","firkant","square","Fir (four) + kant (edge): four edges."],
  ["colors","🔺","trekant","triangle","Tre (three) + kant (edge): three edges."],
  ["colors","🚪","rektangel","rectangle","Looks like 'rectangle'."],
  ["colors","🥚","oval","oval","Same as English 'oval'."],
  ["colors","⭐","stjerneform","star shape","Stjerne (star) + form (shape)."],
  ["colors","❤️","hjerteform","heart shape","Hjerte (heart) + form (shape)."],
  ["colors","🏁","rute","square (checked)","Like a checkered flag square. Also 'window pane'."],
  ["colors","🦓","stripe","stripe","Looks like 'stripe'. Zebras have striper."],
  ["colors","🐞","prikk","dot","Say 'prik'. A ladybug has prikker."],
  ["colors","🎲","terning","dice / cube","Say 'TAIR-ning'. A die is a cube."],
  ["colors","❌","kryss","cross","Sounds like 'kriss'. An X mark."],
  ["colors","➖","strek","line","Sounds like 'strehk'."],
  ["colors","🔳","mønster","pattern","Say 'MUHN-ster'."],
  ["numbers","1️⃣","en","one (m/f)","Say 'ehn'. Used with 'en bil'."],
  ["numbers","1️⃣","ett","one (neuter)","Say 'eht'. Used with 'ett hus'."],
  ["numbers","2️⃣","to","two","Sounds like 'too' in English. Easy!"],
  ["numbers","3️⃣","tre","three","Sounds like 'treh'."],
  ["numbers","4️⃣","fire","four","Say 'FEE-reh'. Not 'fire'!"],
  ["numbers","5️⃣","fem","five","Sounds like 'fehm'."],
  ["numbers","6️⃣","seks","six","Sounds like 'sex'. Say 'sehks'."],
  ["numbers","7️⃣","syv","seven","Say 'sy-v' (like 'sue' + v)."],
  ["numbers","8️⃣","åtte","eight","Say 'OT-teh'."],
  ["numbers","9️⃣","ni","nine","Sounds like 'nee'."],
  ["numbers","🔟","ti","ten","Sounds like 'tee'."],
  ["numbers","2️⃣0️⃣","tjue","twenty","Say 'CHOO-eh'. Often written 20."],
  ["numbers","💯","hundre","hundred","Say 'HOON-dreh'. Looks like 'hundred'."],
  ["numbers","📅","mandag","Monday","Måne (moon) + dag (day): moon day."],
  ["numbers","📅","tirsdag","Tuesday","Named after the god Tyr + dag (day)."],
  ["numbers","📅","onsdag","Wednesday","Named after Odin (Woden) + dag (day)."],
  ["numbers","📅","torsdag","Thursday","Named after Thor + dag (day)."],
  ["numbers","📅","fredag","Friday","Named after Frigg or Frøya + dag (day)."],
  ["numbers","📅","lørdag","Saturday","Old Norse 'washing day': Vikings bathed on Saturdays."],
  ["numbers","📅","søndag","Sunday","Søn (sun) + dag: sun day."],
  ["numbers","📍","i dag","today","I (in) + dag (day): in day."],
  ["numbers","➡️","i morgen","tomorrow","I (in) + morgen (morning)."],
  ["numbers","⬅️","i går","yesterday","Say 'ee gor'."],
  ["numbers","🌅","morgen","morning","Looks like 'morning'. Say 'MOR-en'."],
  ["numbers","🌆","kveld","evening","Say 'kvell'."],
  ["numbers","🌙","natt","night","Sounds like 'nat'."],
  ["clothes","🧢","lue","hat (knit)","Say 'LOO-eh'. Norwegian kids wear them in winter."],
  ["clothes","🧤","votter","mittens","Say 'VOT-ter'. Mittens keep hands warm."],
  ["clothes","🧶","ullgenser","wool sweater","Ull (wool) + genser (sweater)."],
  ["clothes","👗","kjole","dress","Say 'CHOO-leh'."],
  ["clothes","👖","bukse","pants","Say 'BOOK-seh'."],
  ["clothes","🧦","sokker","socks","Looks like 'socks'."],
  ["clothes","👢","støvler","boots","Say 'STURV-ler'."],
  ["clothes","🌧️🧥","regntøy","rain gear","Regn (rain) + tøy (clothes). Norwegian kids wear it often."],
  ["clothes","👶","kjeledress","coverall suit","Kjele (boiler) + dress: a boiler suit. Kids wear one outside."],
  ["clothes","👔","skjorte","shirt","Say 'SHOR-teh'. Same root as English 'shirt'."],
  ["clothes","🧥","genser","sweater","Say 'GEN-ser'."],
  ["clothes","🧣","skjerf","scarf","Say 'sharf'. Sounds like 'scarf'."],
  ["clothes","😴","pysj","pajamas","Sounds like 'pyjama' with sj (sh)."],
  ["clothes","🎩","hatt","hat","Looks like 'hat' with a double t."],
  ["clothes","🥋","belte","belt","Looks like 'belt'. Say 'BEL-teh'."],
  ["clothes","🧢","caps","cap","Looks like 'caps'. A baseball cap."],
  ["clothes","🩳","shorts","shorts","Same as English 'shorts'."],
  ["clothes","👙","badedrakt","swimsuit","Bade (bathe) + drakt (outfit)."],
  ["clothes","👡","sandaler","sandals","Looks like 'sandals'."],
  ["clothes","🩴","tøfler","slippers","Say 'TURF-ler'. Worn indoors in Norway."],
  ["clothes","🌧️👢","gummistøvler","rubber boots","Gummi (rubber) + støvler (boots)."],
  ["clothes","☔","regnjakke","rain jacket","Regn (rain) + jakke (jacket)."],
  ["clothes","👕","t-skjorte","T-shirt","T-shirt in Norwegian: t + skjorte."],
  ["clothes","👗","skjørt","skirt","Say 'shurt'."],
  ["clothes","👔","slips","tie","Say 'shlips'. A necktie."],
  ["clothes","🦺","vest","vest","Looks like 'vest'."],
  ["home","🍳","kjøkken","kitchen","Say 'CHURK-ken'."],
  ["home","🚿","bad","bathroom","Sounds like 'bahd'. Also 'bath'."],
  ["home","🛋️","stue","living room","Say 'STOO-eh'. Where the sofa lives."],
  ["home","🛏️","soverom","bedroom","Sove (sleep) + rom (room)."],
  ["home","🪑","bord","table","Say 'boor'. Looks like 'board'."],
  ["home","🧊","kjøleskap","fridge","Kjøle (cool) + skap (cupboard)."],
  ["home","🍲","komfyr","stove","Say 'kom-FEER'."],
  ["home","🧺","vaskemaskin","washing machine","Vaske (wash) + maskin (machine)."],
  ["home","🚽","toalett","toilet","Looks like 'toilet'. Say 'too-ah-LET'."],
  ["home","🛁","badekar","bathtub","Bade (bathe) + kar (tub)."],
  ["home","🧖","håndkle","towel","Hånd (hand) + kle (cloth): hand cloth."],
  ["home","🧼","såpe","soap","Say 'SOH-peh'. Sounds like 'soap'."],
  ["home","🧶","teppe","blanket","Say 'TEP-peh'."],
  ["home","💤","pute","pillow","Say 'POO-teh'."],
  ["home","🛌","dyne","duvet","Say 'DEE-neh'. Norwegian beds use a duvet."],
  ["home","🍽️","tallerken","plate","Say 'tal-LAIR-ken'."],
  ["home","☕","kopp","cup","Looks like 'cup'. Say 'kop'."],
  ["home","🍴","gaffel","fork","Say 'GAF-fel'."],
  ["home","🥄","skje","spoon","Say 'sheh'."],
  ["home","🥛","glass","glass","Same as English 'glass'."],
  ["home","🍲","gryte","pot","Say 'GREE-teh'. A cooking pot."],
  ["home","📚","hylle","shelf","Say 'HEEL-leh'."],
  ["home","🪜","trapp","stairs","Looks like 'trap' with pp. Stairs go up."],
  ["home","🟫","gulv","floor","Say 'gulv'. Sounds like 'goolv'."],
  ["home","🏠","tak","roof / ceiling","Tak = roof. Takk (two k's) = thanks!"],
  ["home","🧱","vegg","wall","Say 'veg'. Sounds like 'veg'."],
  ["outdoors","🏕️","friluftsliv","outdoor life","Fri (free) + luft (air) + liv (life). A Norwegian way of life."],
  ["outdoors","🚶","tur","hike / trip","Say 'toor'. Norwegians love a søndagstur."],
  ["outdoors","⛺","telt","tent","Sounds like 'telt'. Looks like 'tent'."],
  ["outdoors","🛌","sovepose","sleeping bag","Sove (sleep) + pose (bag)."],
  ["outdoors","🔥","bål","campfire","Say 'bawl'. Bål is a campfire."],
  ["outdoors","🎣","fiske","fishing","Looks like 'fish' + e. Same as the verb 'to fish'."],
  ["outdoors","⚽","fotball","football (soccer)","Fot (foot) + ball."],
  ["outdoors","🎿","langrenn","cross-country skiing","Lang (long) + renn (race). Norway's favorite sport."],
  ["outdoors","⛷️","skihopp","ski jumping","Ski + hopp (jump). Norwegians invented modern ski jumping."],
  ["outdoors","🏊","svømme","swim","Say 'SVUM-meh'. Sounds like 'swim'."],
  ["outdoors","🍫","kvikklunsj","Kvikk Lunsj chocolate","Norway's famous hike snack. Kvikk = quick."],
  ["outdoors","🧭","kompass","compass","Looks like 'compass'."],
  ["outdoors","🗺️","kart","map","Sounds like 'kart'. Looks like 'chart'."],
  ["outdoors","☕","termos","thermos","Looks like 'thermos'. Keeps drinks warm on hikes."],
  ["outdoors","🥾","tursko","hiking boots","Tur (hike) + sko (shoe)."],
  ["outdoors","🥪","niste","packed lunch","Say 'NISS-teh'. Food for a hike."],
  ["outdoors","🛶","kano","canoe","Looks like 'canoe'."],
  ["outdoors","🚣","padle","paddle","Looks like 'paddle'. Say 'PAD-leh'."],
  ["outdoors","🎣","fiskestang","fishing rod","Fiske (fish) + stang (rod)."],
  ["outdoors","🎿","skiløype","ski trail","Ski + løype (trail). Groomed trails are everywhere."],
  ["outdoors","⛷️","skistaver","ski poles","Ski + staver (poles/sticks)."],
  ["outdoors","🤾","håndball","handball","Hånd (hand) + ball. A big sport in Norway."],
  ["outdoors","🛴","sparkesykkel","kick scooter","Sparke (kick) + sykkel (bike)."],
  ["outdoors","🎠","gynge","swing","Say 'GUNG-eh'. Playground swing."],
  ["outdoors","🍖","grill","grill","Looks like 'grill'. Norwegians grill in summer."],
  ["outdoors","🚣","kajakk","kayak","Looks like 'kayak'. Say 'ka-YAK'."]
];
const NOMAG4 = ["friluftsliv","i dag","i morgen","i går","morgen","kveld","natt","mandag","tirsdag","onsdag","torsdag","fredag","lørdag","søndag","ett","vår","sommer","høst","vær","mønster","rute","strek","kryss","niste","tur","kart","kompass","håndkle","hals","skulder","albue","mage","panne","hake","hud","frost","hagl","pytt","bølge","stripe","prikk","tak","vegg","gulv","rygg","kjeledress","pysj","caps","skjørt","slips","bord","kjøleskap","komfyr","teppe","pute","dyne","termos","gynge","fiske","lue"];
CATS.splice(CATS.findIndex(c => c.id === "baking"), 0, ...CATS4);
MORE4.forEach(([cat, e, no, en, hook]) => WORDS.push(NOMAG4.includes(no) ? { id: no, cat, e, no, en, hook, noChild: true } : { id: no, cat, e, no, en, hook }));

// ---------- REAL PICTURES FOR CHILD MODE (2026-12-09) ----------
// No more "two emoji glued together": a real emoji, a hand-drawn picture, or the word stays in Adult mode only.
const WATER = "#2a9d8f";
const PICS2 = {
  "langskip": `<svg viewBox="0 0 100 100"><rect x="48" y="12" width="3.5" height="54" fill="#5a3a1e"/><path d="M24 18 H76 L72 56 H28Z" fill="#f4efe6"/><path d="M34 18h9l-1.5 38h-9z M57 18h9l1.5 38h-9z" fill="#c8102e"/><path d="M8 62 Q12 80 30 81 H70 Q88 80 92 62Z" fill="#8b5a2b"/><path d="M86 64 Q97 50 91 36 Q87 31 82 35 Q88 44 81 61Z" fill="#8b5a2b"/><circle cx="87" cy="35" r="6" fill="#8b5a2b"/><circle cx="89" cy="33.5" r="1.6" fill="#1b1b1b"/><path d="M93 36 l5 2 -5 1z" fill="#c8102e"/><path d="M14 64 Q3 52 9 40 Q13 35 17 39 Q11 48 19 62Z" fill="#8b5a2b"/><g stroke="#5a3a1e" stroke-width="1.5"><circle cx="28" cy="68" r="5.5" fill="#e9b949"/><circle cx="41" cy="68" r="5.5" fill="#c8102e"/><circle cx="54" cy="68" r="5.5" fill="#e9b949"/><circle cx="67" cy="68" r="5.5" fill="#c8102e"/></g><path d="M0 84 Q12 78 25 84 T50 84 T75 84 T100 84 V100 H0Z" fill="${WATER}"/></svg>`,
  "fjord": `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#d6ece7"/><path d="M28 80 L50 38 L72 80Z" fill="#8a988f"/><path d="M0 82 V30 L22 16 L36 48 L44 82Z" fill="#5b6b62"/><path d="M100 82 V24 L80 12 L62 46 L56 82Z" fill="#4c5a52"/><path d="M14 21 L22 16 L29 28 L23 25 L18 29Z M73 16 L80 12 L88 21 L82 20 L78 24Z M45 47 L50 38 L55 47 L50 45Z" fill="#fff"/><rect y="78" width="100" height="22" fill="${WATER}"/><path d="M10 88h18M40 93h24M72 87h16" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></svg>`,
  "gård": `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#dff1ec"/><path d="M18 50 L50 27 L82 50 V86 H18Z" fill="#b3202b"/><path d="M11 53 L50 22 L89 53 L83 56 L50 30 L17 56Z" fill="#3b2f2f"/><rect x="39" y="58" width="22" height="28" fill="#f4efe6"/><path d="M39 58 L61 86 M61 58 L39 86" stroke="#b3202b" stroke-width="3"/><rect x="45" y="37" width="10" height="10" fill="#f4efe6"/><rect y="86" width="100" height="14" fill="#5aa65a"/></svg>`,
  "foss": `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#dff1ec"/><path d="M0 20 H40 V100 H0Z M60 20 H100 V100 H60Z" fill="#6b756f"/><rect y="15" width="40" height="7" fill="#5aa65a"/><rect x="60" y="15" width="40" height="7" fill="#5aa65a"/><rect x="40" y="17" width="20" height="68" fill="#8fd3e8"/><path d="M44 22 V80 M50 19 V82 M56 22 V80" stroke="#fff" stroke-width="2.5" opacity=".85"/><ellipse cx="50" cy="88" rx="42" ry="9" fill="${WATER}"/><g fill="#fff"><circle cx="40" cy="84" r="4"/><circle cx="50" cy="82" r="5"/><circle cx="60" cy="84" r="4"/></g></svg>`,
  "viking": `<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="24" fill="#f2c9a5"/><path d="M27 54 Q29 93 50 95 Q71 93 73 54 Q64 67 50 67 Q36 67 27 54Z" fill="#e3a548"/><path d="M39 66 Q50 59 61 66" stroke="#c07f2c" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M24 47 Q26 17 50 15 Q74 17 76 47Z" fill="#9aa3a8"/><rect x="24" y="42" width="52" height="7" rx="2" fill="#737c82"/><rect x="47" y="15" width="6" height="45" rx="2" fill="#737c82"/><circle cx="40" cy="55" r="3" fill="#2b2b2b"/><circle cx="60" cy="55" r="3" fill="#2b2b2b"/></svg>`,
  "tjue": `<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="16" fill="#8a8f98"/><text x="50" y="68" font-size="50" font-weight="800" text-anchor="middle" fill="#fff" font-family="system-ui, sans-serif">20</text></svg>`,
  "rosa": `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#f48fb1"/></svg>`,
  "grå": `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#9e9e9e"/></svg>`,
  "turkis": `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#30c5c0"/></svg>`,
  "firkant": `<svg viewBox="0 0 100 100"><rect x="16" y="16" width="68" height="68" fill="#e5793b"/></svg>`,
  "rektangel": `<svg viewBox="0 0 100 100"><rect x="8" y="28" width="84" height="44" fill="#e5793b"/></svg>`,
  "oval": `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="42" ry="28" fill="#e5793b"/></svg>`,
};
const SWAP2 = { "isbjørn": "\u{1F43B}‍❄️", "familie": "\u{1F468}‍\u{1F469}‍\u{1F466}" };
const HIDE2 = new Set(["ha det", "foreldre", "besteforeldre", "sønn", "datter", "kjæledyr", "tvillinger", "bestevenn", "barnehage",
  "oppskyting", "pepperkakehus", "julehjerte", "koselig", "skolebolle", "kakao", "Tor", "Frøya", "Ty", "Valhall", "Midgardsormen",
  "Hugin og Munin", "skald", "langhus", "kriger", "skjoldmøy", "brynje", "Leiv Eiriksson", "regntøy", "gummistøvler", "innsjø",
  "sovepose", "belte", "tøfler"]);
WORDS.forEach(w => {
  if (PICS2[w.no]) w.svg = PICS2[w.no];
  if (SWAP2[w.no]) w.e = SWAP2[w.no];
  if (HIDE2.has(w.no)) w.noChild = true;
});

// ---------- VERSION 14 (2026-12-09): relevance check + 36 words per set ----------
const REMOVE14 = new Set(["brannmur", "bygningsarbeider", "caps", "dommer", "hacker", "hagl", "hakke", "håndball", "istapp", "julehjerte", "julestrømpe", "kjetting", "kjærlighetsbrev", "kringle", "marsipangris", "mønster", "nettverk", "oldefar", "oldemor", "oppskyting", "padle", "pinnekjøtt", "rute", "sikkerhet", "sjalu", "skolebolle", "skuffet", "slektstre", "slips", "solformørkelse", "strek", "vest"]);
for (let i = WORDS.length - 1; i >= 0; i--) if (REMOVE14.has(WORDS[i].no) && !WORDS[i].id.startsWith("bad:")) WORDS.splice(i, 1);
const ADD14 = [
  ["tools", "🌱", "spade", "spade", "Spade ≈ spade: the digging tool."],
  ["tools", "🍂", "rive", "rake", "Rive rakes up the autumn leaves."],
  ["tools", "🚧", "trillebår", "wheelbarrow", "Trille (roll) + bår (barrow). Rolls along."],
  ["tools", "📦", "verktøykasse", "toolbox", "Verktøy (tools) + kasse (box)."],
  ["tools", "⚙️", "mutter", "nut (for a bolt)", "Mutter goes on the bolt."],
  ["tools", "🔩", "bolt", "bolt", "Bolt ≈ bolt. Same word!"],
  ["tools", "🩹", "teip", "tape", "Teip ≈ tape. Sounds the same."],
  ["tools", "🎨", "maling", "paint", "Maling = paint. Male = to paint."],
  ["tools", "📄", "sandpapir", "sandpaper", "Sand + papir: sand paper."],
  ["tools", "📐", "vater", "level (bubble level)", "A bubble in liquid shows if it's level."],
  ["tools", "🌿", "hageslange", "garden hose", "Hage (garden) + slange (hose / snake)."],
  ["tools", "🚿", "vannkanne", "watering can", "Vann (water) + kanne (can / jug)."],
  ["space", "🟠", "Jupiter", "Jupiter", "Jupiter: the biggest planet. Same name."],
  ["space", "🟡", "Venus", "Venus", "Venus: same name. The hottest planet."],
  ["space", "⚪", "Merkur", "Mercury", "Merkur ≈ Mercury, closest to the sun."],
  ["space", "🔵", "Uranus", "Uranus", "Uranus: same spelling as English."],
  ["space", "🔵", "Neptun", "Neptune", "Neptun ≈ Neptune, the far-out blue planet."],
  ["space", "⚪", "Pluto", "Pluto", "Pluto: same name. Now a dwarf planet."],
  ["space", "🌞", "solsystem", "solar system", "Sol (sun) + system."],
  ["space", "🧥", "romdrakt", "space suit", "Rom (space) + drakt (suit / outfit)."],
  ["space", "🏗️", "romstasjon", "space station", "Rom (space) + stasjon (station)."],
  ["space", "🥛", "Melkeveien", "the Milky Way", "Melk (milk) + veien (the way)."],
  ["space", "🌑", "krater", "crater", "Krater ≈ crater. The moon has many."],
  ["space", "🐻", "stjernebilde", "constellation", "Stjerne (star) + bilde (picture)."],
  ["jul", "🔔", "bjelle", "bell", "Bjelle ≈ bell. Sleigh bells jingle."],
  ["jul", "👼", "engel", "angel", "Engel ≈ angel."],
  ["jul", "👶", "krybbe", "manger / crib", "Krybbe: the manger (and a baby's crib)."],
  ["jul", "🔥", "peis", "fireplace", "Peis: the fireplace. Warm and koselig."],
  ["jul", "🎄", "julemarked", "Christmas market", "Jul + marked (market). Lights, gløgg, crafts."],
  ["jul", "🍽️", "julebord", "Christmas party (work)", "Jul + bord (table). The big office party."],
  ["jul", "💌", "julekort", "Christmas card", "Jul + kort (card)."],
  ["jul", "🎀", "pynt", "decorations", "Pynt = decorations. Pynte = to decorate."],
  ["jul", "⭕", "adventskrans", "Advent wreath", "Advent + krans (wreath). Four candles."],
  ["jul", "💡", "lyslenke", "string lights", "Lys (light) + lenke (chain)."],
  ["jul", "🎶", "julesang", "Christmas carol", "Jul + sang (song)."],
  ["jul", "🍽️", "julemiddag", "Christmas dinner", "Jul + middag (dinner)."],
  ["jul", "🍊", "mandarin", "mandarin orange", "Mandarin ≈ mandarin. A Christmas favorite."],
  ["jul", "🧢", "nissehue", "elf hat", "Nisse + hue (hat)."],
  ["daily", "⬆️", "stå opp", "get up", "Stå (stand) + opp (up): get up!"],
  ["daily", "🌄", "våkne", "wake up", "Våkne = to wake up. Then stå opp."],
  ["daily", "😀", "ja takk", "yes please / yes thanks", "Ja + takk: 'yes, thanks'. Say it at the table."],
  ["daily", "🙅", "nei takk", "no thanks", "Nei takk = no thanks."],
  ["daily", "👏", "kom igjen", "come on!", "Kom (come) + igjen (again)."],
  ["daily", "🛑", "stopp", "stop", "Stopp ≈ stop."],
  ["daily", "➕", "mer", "more", "Mer ≈ more."],
  ["daily", "✅", "ferdig", "done / finished", "Ferdig = done. Like German 'fertig'."],
  ["daily", "👉", "se her", "look here", "Se (see) + her (here)."],
  ["daily", "🧘", "sitt", "sit", "Sitt ≈ sit. 'Sitt ned!'"],
  ["feelings", "🍽️", "mett", "full (after eating)", "Mett = full. Opposite of sulten."],
  ["feelings", "😩", "sliten", "worn out", "Sliten = worn out, more than trøtt."],
  ["feelings", "😔", "trist", "sad (down)", "Trist = sad, gloomy. Like a gray day."],
  ["feelings", "🧍", "ensom", "lonely", "En (one) + -som: feeling like the only one."],
  ["feelings", "😄", "fornøyd", "pleased / content", "Fornøyd = pleased. 'Er du fornøyd?'"],
  ["feelings", "😟", "bekymret", "worried", "Bekymret = worried. 'Ikke vær bekymret.'"],
  ["feelings", "😤", "sur", "grumpy", "Sur ≈ sour. A sour face."],
  ["feelings", "🍀", "heldig", "lucky", "Hell = luck. 'Så heldig!'"],
  ["feelings", "👁️", "våken", "awake", "Våken = awake. Opposite of sove."],
  ["feelings", "😭", "gråte", "to cry", "Gråte ≈ Scots 'greet' (to weep)."],
  ["feelings", "😆", "le", "to laugh", "Le = laugh. 'Hva ler du av?'"],
  ["feelings", "🥰", "lykkelig", "happy (joyful)", "Lykke (luck, joy) + -lig."],
  ["food", "🍐", "pære", "pear", "Pære ≈ pear."],
  ["food", "🍇", "druer", "grapes", "Drue = grape; druer = grapes."],
  ["food", "🍉", "vannmelon", "watermelon", "Vann (water) + melon."],
  ["food", "🍋", "sitron", "lemon", "Sitron ≈ citron: a lemon."],
  ["food", "🥦", "brokkoli", "broccoli", "Brokkoli ≈ broccoli."],
  ["food", "🌽", "mais", "corn", "Mais ≈ maize."],
  ["food", "🍲", "suppe", "soup", "Suppe ≈ soup."],
  ["food", "🍝", "pasta", "pasta", "Same word."],
  ["food", "🥣", "yoghurt", "yogurt", "Same word, different spelling."],
  ["food", "🧆", "kjøttkaker", "meat patties", "Kjøtt (meat) + kaker (cakes). A Norwegian classic."],
  ["tech", "⬛", "nettbrett", "tablet", "Nett (net) + brett (board)."],
  ["tech", "💻", "bærbar PC", "laptop", "Bærbar = portable. Bære = carry."],
  ["tech", "🎧", "hodetelefoner", "headphones", "Hode (head) + telefoner (phones)."],
  ["tech", "🔈", "høyttaler", "speaker", "Høy (loud) + taler (speaker)."],
  ["tech", "🎛️", "fjernkontroll", "remote control", "Fjern (far) + kontroll: control from afar."],
  ["tech", "🔗", "kabel", "cable", "Kabel ≈ cable."],
  ["tech", "⚡", "strøm", "electricity / power", "Strøm = stream: a stream of power."],
  ["tech", "🖼️", "bilde", "picture", "Bilde = picture. 'Se på bildet!'"],
  ["tech", "🎬", "video", "video", "Same word."],
  ["tech", "🎶", "musikk", "music", "Musikk ≈ music."],
  ["tech", "💬", "melding", "message", "Melding = message."],
  ["tech", "🛩️", "drone", "drone", "Same word: drone."],
  ["tech", "📻", "radio", "radio", "Same word."],
  ["tech", "🔌", "stikkontakt", "wall outlet", "Stikk (stick in) + kontakt (contact)."],
  ["love", "💝", "mamma elsker deg", "Mommy loves you", "Pairs with 'pappa elsker deg'."],
  ["love", "🛋️", "kose", "to cuddle", "Kose = cuddle. Root of koselig."],
  ["love", "💕", "kjære", "dear", "Kjære = dear. 'Kjære mamma.'"],
  ["love", "😇", "snill", "kind / good", "Snill = kind. It's in 'vær så snill'."],
  ["love", "👦", "gutten min", "my boy", "Gutt (boy) + -en (the) + min (my)."],
  ["love", "👧", "jenta mi", "my girl", "Jente + -a (the) + mi (my)."],
  ["love", "🌟", "jeg er stolt av deg", "I'm proud of you", "Stolt = proud. Say it often."],
  ["love", "🧸", "kosedyr", "cuddly toy", "Kose (cuddle) + dyr (animal)."],
  ["love", "🍀", "lykke", "happiness / luck", "Lykke = happiness and luck."],
  ["love", "🤲", "omsorg", "care", "Omsorg = care. Taking care of someone."],
  ["love", "🤝", "vennskap", "friendship", "Venn (friend) + skap (-ship)."],
  ["kids", "🍼", "smokk", "pacifier", "Smokk = pacifier. Say 'smok'."],
  ["kids", "🧷", "bleie", "diaper", "Bleie = diaper. Say 'BLY-eh'."],
  ["kids", "🚼", "barnevogn", "stroller", "Barn (child) + vogn (wagon)."],
  ["kids", "⛱️", "sandkasse", "sandbox", "Sand + kasse (box)."],
  ["kids", "🖍️", "fargestifter", "crayons", "Farge (color) + stifter (sticks)."],
  ["kids", "🏷️", "klistremerke", "sticker", "Klistre (to stick) + merke (mark)."],
  ["kids", "🤸", "trampoline", "trampoline", "Same word. Hopp, hopp!"],
  ["kids", "🧚", "eventyr", "fairy tale", "Eventyr = fairy tale. Bedtime reading."],
  ["kids", "🍭", "godteri", "candy", "Godt (good/tasty) + -eri: goodies."],
  ["kids", "🦆", "badeand", "rubber duck", "Bade (bathe) + and (duck)."],
  ["family", "👵", "farmor", "grandma (dad's mom)", "Far + mor: father's mother."],
  ["family", "👴", "farfar", "grandpa (dad's dad)", "Far + far: father's father."],
  ["family", "👵", "mormor", "grandma (mom's mom)", "Mor + mor: mother's mother."],
  ["family", "👴", "morfar", "grandpa (mom's dad)", "Mor + far: mother's father."],
  ["family", "👩", "mor", "mother", "Mor ≈ mother. Mamma is the cozy version."],
  ["family", "👨", "far", "father", "Far ≈ father. Pappa is the cozy version."],
  ["family", "👫", "søsken", "siblings", "Brothers and sisters together."],
  ["family", "👧", "niese", "niece", "Niese ≈ niece."],
  ["family", "👦", "nevø", "nephew", "Nevø = nephew. Say 'neh-VUR'."],
  ["family", "🏘️", "nabo", "neighbor", "Nabo ≈ neighbor. Say 'NAH-boo'."],
  ["family", "🎂", "bursdag", "birthday", "Bursdag + dag (day). Say 'BOOSH-dahg'."],
  ["family", "🛎️", "gjest", "guest", "Gjest ≈ guest. Say 'yest'."],
  ["family", "👩", "svigermor", "mother-in-law", "Svigermor = mother-in-law. Mor = mother."],
  ["people", "👔", "sjef", "boss", "Sjef ≈ chef, French for 'chief'."],
  ["people", "🧑‍💼", "kollega", "colleague", "Kollega ≈ colleague."],
  ["people", "🛍️", "kunde", "customer", "Kunde = customer."],
  ["people", "🧳", "turist", "tourist", "Same word as tourist."],
  ["people", "🧒", "elev", "pupil", "Elev = pupil, a school kid."],
  ["people", "🎓", "student", "student", "Same word."],
  ["people", "🪚", "snekker", "carpenter", "Snekker = carpenter. Works with sag and hammer."],
  ["people", "⚡", "elektriker", "electrician", "Elektriker ≈ electrician."],
  ["people", "🚰", "rørlegger", "plumber", "Rør (pipe) + legger (layer)."],
  ["people", "🐾", "dyrlege", "veterinarian", "Dyr (animal) + lege (doctor)."],
  ["people", "🍽️", "servitør", "waiter", "Servitør ≈ server."],
  ["people", "📐", "ingeniør", "engineer", "Ingeniør ≈ engineer."],
  ["places", "🍽️", "restaurant", "restaurant", "Same word."],
  ["places", "💊", "apotek", "pharmacy", "Apotek ≈ apothecary."],
  ["places", "🥖", "bakeri", "bakery", "Bakeri = bakery. Baker + i."],
  ["places", "⛪", "kirke", "church", "Kirke ≈ church."],
  ["places", "🏰", "slott", "castle", "Slott = castle. Norway's royal one is in Oslo."],
  ["places", "🌉", "bro", "bridge", "Bro = bridge. Say 'broo'."],
  ["places", "🎬", "kino", "cinema", "Kino = cinema."],
  ["places", "🏨", "hotell", "hotel", "Same word, double l."],
  ["places", "🏊", "svømmehall", "swimming pool", "Svømme (swim) + hall."],
  ["places", "🛣️", "gate", "street", "Gate = street. Say 'GAH-teh'."],
  ["things", "🚚", "lastebil", "truck", "Last (load) + bil (car)."],
  ["things", "🚒", "brannbil", "fire truck", "Brann (fire) + bil (car)."],
  ["things", "🚑", "ambulanse", "ambulance", "Ambulanse ≈ ambulance."],
  ["things", "🏍️", "motorsykkel", "motorcycle", "Motor + sykkel (bike)."],
  ["things", "🧳", "koffert", "suitcase", "Koffert = suitcase."],
  ["things", "👜", "veske", "bag / purse", "Veske = bag. Say 'VES-keh'."],
  ["things", "💵", "penger", "money", "Penger = money. Say 'PEN-ger'."],
  ["things", "📰", "avis", "newspaper", "Avis = newspaper. Say 'ah-VEES'."],
  ["things", "🎸", "gitar", "guitar", "Same word."],
  ["things", "📦", "pakke", "package", "Pakke = package. Matpakke = food package."],
  ["baking", "🥄", "bakepulver", "baking powder", "Bake + pulver (powder)."],
  ["baking", "🧂", "salt", "salt", "Same word."],
  ["baking", "🍇", "rosiner", "raisins", "Rosiner ≈ raisins."],
  ["baking", "🍯", "honning", "honey", "Honning ≈ honey."],
  ["baking", "🌿", "kardemomme", "cardamom", "A classic spice in Norwegian baking."],
  ["baking", "🍪", "kjeks", "cookie / biscuit", "Kjeks ≈ 'cakes'."],
  ["baking", "🍓", "syltetøy", "jam", "Sylte (to preserve) + tøy (stuff)."],
  ["baking", "🥜", "mandel", "almond", "Mandel = almond."],
  ["baking", "🌀", "vispe", "whisk", "Vispe = whisk. Say 'VIS-peh'."],
  ["baking", "🥘", "bakeform", "baking pan", "Bake + form (mold)."],
  ["baking", "🍎", "eplekake", "apple cake", "Eple (apple) + kake (cake)."],
  ["baking", "🍬", "søt", "sweet", "Søt ≈ sweet."],
  ["phrases", "🎁", "vær så god", "here you go / you're welcome", "Literally 'be so good'."],
  ["phrases", "🙏", "tusen takk", "thanks a lot", "Literally 'a thousand thanks'."],
  ["phrases", "🤝", "hyggelig å møte deg", "nice to meet you", "Hyggelig = nice, møte = meet."],
  ["phrases", "🙋", "kan jeg få …?", "can I have …?", "Literally 'can I get …?'"],
  ["phrases", "👉", "jeg vil gjerne ha …", "I'd like …", "Vil gjerne = would like to."],
  ["phrases", "🔉", "snakk saktere, takk", "speak slower, please", "Snakk = speak, saktere = slower."],
  ["phrases", "🗣️", "jeg snakker litt norsk", "I speak a little Norwegian", "Litt = a little."],
  ["phrases", "❔", "hva betyr det?", "what does that mean?", "Hva = what, betyr = means."],
  ["phrases", "🧑‍🤝‍🧑", "kan du hjelpe meg?", "can you help me?", "Hjelpe = help."],
  ["phrases", "🥂", "skål!", "cheers!", "Said when you raise your glass."],
  ["animals", "🦁", "løve", "lion", "Løve ≈ lion. Say 'LUR-veh'."],
  ["animals", "🐘", "elefant", "elephant", "Elefant ≈ elephant."],
  ["animals", "🐒", "ape", "monkey", "Ape = monkey. Say 'AH-peh'."],
  ["animals", "🦒", "sjiraff", "giraffe", "Sjiraff = giraffe. Sj sounds like sh."],
  ["animals", "🐧", "pingvin", "penguin", "Pingvin ≈ penguin."],
  ["animals", "🐍", "slange", "snake", "Slange = snake (and a hose)."],
  ["animals", "🐢", "skilpadde", "turtle", "Skilpadde: shield toad."],
  ["animals", "🦈", "hai", "shark", "Hai = shark. Sounds like 'hi'."],
  ["animals", "🦅", "ørn", "eagle", "Ørn = eagle. Say 'urn'."],
  ["animals", "🐌", "snegle", "snail", "Snegle = snail. Say 'SNAY-leh'."],
  ["nature", "🌳", "rot", "root", "Rot: the root. Gul + rot = gulrot (carrot)."],
  ["nature", "🌳", "bjørk", "birch", "Bjørk is Norway's white-barked birch."],
  ["nature", "🌲", "furu", "pine", "Furu: a pine, with long needles."],
  ["nature", "🏞️", "bekk", "small stream", "A bekk is a little brook."],
  ["nature", "🏞️", "dal", "valley", "Dal ≈ dale, like Yorkshire Dales."],
  ["nature", "⛰️", "bakke", "hill / slope", "Bakke: roll down the bakke."],
  ["nature", "🌿", "mose", "moss", "Mose ≈ moss."],
  ["nature", "🌿", "gren", "branch", "Gren: a branch of a tree."],
  ["nature", "🌾", "eng", "meadow", "Eng = a grassy meadow."],
  ["nature", "🔆", "solskinn", "sunshine", "Sol (sun) + skinn from 'shine'."],
  ["nature", "🌰", "kongle", "pine cone", "Kongle: the cone from gran or furu."],
  ["nature", "❄️", "snøfnugg", "snowflake", "Snø (snow) + fnugg (fluff, flake)."],
  ["body", "🙂", "ansikt", "face", "Ansikt: the part you can see in a mirror."],
  ["body", "🧍", "kropp", "body", "Kropp = the whole body."],
  ["body", "👄", "leppe", "lip", "Leppe ≈ lip."],
  ["body", "🧍", "nakke", "back of the neck", "Nakke ≈ 'nape'."],
  ["body", "💅", "negl", "fingernail", "Negl ≈ nail."],
  ["body", "🤨", "øyebryn", "eyebrow", "Øye (eye) + bryn (brow)."],
  ["body", "🦶", "ankel", "ankle", "Ankel ≈ ankle."],
  ["body", "🦵", "lår", "thigh", "Say 'lor'."],
  ["body", "🔘", "navle", "belly button", "Navle ≈ navel."],
  ["body", "🫁", "bryst", "chest", "Bryst ≈ breast."],
  ["colors", "🖍️", "farge", "color", "Farge: what you paint with."],
  ["colors", "🟨", "beige", "beige", "Same word, Norwegian sound."],
  ["colors", "🔵", "lyseblå", "light blue", "Lyse (light) + blå (blue)."],
  ["colors", "🔷", "mørkeblå", "dark blue", "Mørke (dark) + blå (blue)."],
  ["colors", "🔮", "kule", "ball / sphere", "Kule: a round ball shape."],
  ["colors", "🧊", "kube", "cube", "Kube ≈ cube."],
  ["colors", "📏", "linje", "line", "Linje ≈ line."],
  ["colors", "➡️", "pil", "arrow", "Pil: arrow (also 'poplar')."],
  ["colors", "🔶", "diamant", "diamond", "Diamant ≈ diamond."],
  ["colors", "🌙", "halvmåne", "crescent moon", "Halv (half) + måne (moon)."],
  ["colors", "🥫", "sylinder", "cylinder", "Sylinder ≈ cylinder."],
  ["colors", "🔺", "kjegle", "cone", "Kjegle: a cone, also a bowling pin."],
  ["colors", "🖍️", "fargestift", "crayon", "Farge (color) + stift (pencil lead)."],
  ["numbers", "1️⃣1️⃣", "elleve", "eleven", "Say 'EL-veh'. Like 'eleven'."],
  ["numbers", "1️⃣2️⃣", "tolv", "twelve", "Say 'tolv'. Like 'twelve'."],
  ["numbers", "1️⃣3️⃣", "tretten", "thirteen", "Tre (three) + ten: three-teen."],
  ["numbers", "1️⃣5️⃣", "femten", "fifteen", "Fem (five) + ten."],
  ["numbers", "3️⃣0️⃣", "tretti", "thirty", "Tre + ti: three-ty."],
  ["numbers", "⏳", "tusen", "thousand", "Say 'TOO-sen'. Like 'thousand'."],
  ["numbers", "🗓️", "uke", "week", "Say 'OO-keh'. Seven dager in a uke."],
  ["numbers", "🈷️", "måned", "month", "Måned: from måne (moon)."],
  ["numbers", "🎆", "år", "year", "Say 'or'. Godt nyttår = happy new year."],
  ["numbers", "🕐", "time", "hour", "Time: an hour (also 'a lesson')."],
  ["clothes", "👚", "klær", "clothes", "Klær ≈ 'clothes'."],
  ["clothes", "👟", "joggesko", "sneakers", "Jogge (jog) + sko (shoe)."],
  ["clothes", "🧥", "dunjakke", "puffer jacket", "Dun (down feathers) + jakke."],
  ["clothes", "🧥", "frakk", "overcoat", "Frakk ≈ 'frock', a long coat."],
  ["clothes", "🩲", "truse", "underpants", "Truse: kids' underpants."],
  ["clothes", "🧦", "undertøy", "underwear", "Under + tøy (clothes)."],
  ["clothes", "🧦", "strømpebukse", "tights", "Strømpe (stocking) + bukse (pants)."],
  ["clothes", "👖", "lomme", "pocket", "Lomme: pocket. Lommelykt = flashlight."],
  ["clothes", "🔘", "knapp", "button", "Knapp ≈ knob."],
  ["clothes", "🤐", "glidelås", "zipper", "Glide (slide) + lås (lock)."],
  ["clothes", "🍼", "smekke", "bib", "Smekke: a baby's bib."],
  ["clothes", "👖", "regnbukse", "rain pants", "Regn (rain) + bukse (pants)."],
  ["clothes", "🧥", "hette", "hood", "Hette ≈ hood."],
  ["home", "🌳", "hage", "garden", "Hage: barnehage = kid's garden."],
  ["home", "🪟", "gardin", "curtain", "Say 'gar-DEEN'. Hangs by the vindu."],
  ["home", "🍽️", "oppvaskmaskin", "dishwasher", "Oppvask (dish washing) + maskin."],
  ["home", "📟", "mikrobølgeovn", "microwave", "Mikro + bølge (wave) + ovn (oven)."],
  ["home", "🧸", "barnerom", "child's room", "Barn (child) + rom (room)."],
  ["home", "🚪", "gang", "hallway", "Gang: a hall to walk through."],
  ["home", "🏚️", "kjeller", "basement", "Kjeller ≈ cellar."],
  ["home", "🪜", "loft", "attic", "Loft ≈ loft."],
  ["home", "🏢", "balkong", "balcony", "Balkong ≈ balcony."],
  ["home", "🚰", "vask", "sink", "Vask: the sink where you vaske (wash)."],
  ["outdoors", "🧺", "piknik", "picnic", "Piknik ≈ picnic."],
  ["outdoors", "🧴", "solkrem", "sunscreen", "Sol (sun) + krem (cream)."],
  ["outdoors", "🕶️", "solbriller", "sunglasses", "Sol + briller (glasses)."],
  ["outdoors", "🚴", "sykkeltur", "bike ride", "Sykkel (bike) + tur (trip)."],
  ["outdoors", "🏖️", "badeplass", "swimming spot", "Bade (swim) + plass (place). Lakes and fjords in summer."],
  ["outdoors", "💧", "vannflaske", "water bottle", "Vann (water) + flaske (bottle)."],
  ["outdoors", "🌴", "hengekøye", "hammock", "Henge (hang) + køye (bunk)."],
  ["outdoors", "🏮", "lykt", "lantern", "Lykt: lantern. Lommelykt = flashlight."],
  ["outdoors", "🛷", "akebakke", "sledding hill", "Ake (sled) + bakke (hill)."],
  ["outdoors", "🥾", "sti", "trail / path", "Sti ≈ sty, an old word for path. Follow the sti!"],
  ["outdoors", "🛹", "skateboard", "skateboard", "Same word."],
  ["outdoors", "⛄", "snøball", "snowball", "Snø (snow) + ball."],
  ["gods", "🏹", "Ull", "god of winter and archery", "Ull skis and hunts.", "A god of skiing, archery and oaths."],
  ["gods", "🗡️", "Vidar", "silent god of vengeance", "Vidar: the quiet god.", "A silent son of Odin who avenges him at Ragnarok."],
  ["gods", "🧵", "Norner", "the three fates", "Norner spin fate.", "Three women at the well of fate who shape every life."],
  ["gods", "🪽", "Valkyrjer", "Odin's battle maidens", "Val = the fallen, kyr = chooser.", "Warrior women who carry fallen heroes to Valhall."],
  ["gods", "⚒️", "dverger", "dwarves", "Dverg ≈ dwarf.", "Underground smiths who made Mjølner and Sif's gold hair."],
  ["gods", "✨", "alver", "elves", "Alv ≈ elf.", "Bright beings of the forest and the air in Norse belief."],
  ["gods", "🏔️", "jotner", "giants", "Jotun: the old enemies of the gods.", "Giants who live in Jotunheim."],
  ["gods", "🌨️", "Jotunheim", "land of the giants", "Jotun + heim (home).", "A cold world of mountains and forest where giants live."],
  ["gods", "❄️", "Helheim", "land of the dead", "Hel + heim (home).", "The cold realm ruled by Hel."],
  ["gods", "🔱", "Gungnir", "Odin's spear", "Gungnir never misses.", "Odin's spear, which always hits its target."],
  ["vikings", "⛵", "Osebergskipet", "the Oseberg ship", "Oseberg + skipet (the ship).", "A well-preserved Viking ship found in a burial mound in Vestfold."],
  ["vikings", "⛵", "Gokstadskipet", "the Gokstad ship", "Gokstad + skipet (the ship).", "A big Viking ship from a burial mound, on show in Oslo."],
  ["vikings", "🏴", "Lindisfarne", "island monastery in England", "First famous Viking raid, 793.", "The English island monastery raided in 793, often seen as the start of the Viking Age."],
  ["vikings", "🍺", "drikkehorn", "drinking horn", "Drikke (drink) + horn.", "A cow horn used as a cup at Viking feasts."],
  ["vikings", "🚢", "knarr", "Viking cargo ship", "Short, wide trade ship.", "A broad ship used to carry goods and settlers over the sea."],
  ["vikings", "🌋", "Island", "Iceland", "Island = Iceland, ice-land.", "The island Norse settlers colonised around 870."],
  ["vikings", "🧊", "Grønland", "Greenland", "Grønn (green) + land.", "Settled by Norse people after Erik the Red arrived."],
  ["vikings", "🔴", "Erik den røde", "Erik the Red", "Erik + den røde (the red).", "The Norse explorer who settled Greenland, and father of Leiv Eiriksson."],
  ["vikings", "👑", "Olav Tryggvason", "Viking king of Norway", "Olav Tryggvason brought Christianity.", "King of Norway from 995 to 1000 who pushed Christianity."],
  ["vikings", "⛪", "Olav den hellige", "Saint Olav", "Olav den hellige = Olav the Holy.", "King of Norway who became its patron saint after his death in 1030."]
];
const NOCHILD14 = new Set(["Balder", "Bifrost", "Brage", "Fenrisulven", "Frigg", "Frøy", "Frøya", "Grønland", "Gungnir", "Heimdall", "Hel", "Helheim", "Idunn", "Island", "Jotunheim", "Lindisfarne", "Loke", "Midgard", "Midgardsormen", "Mjølner", "Njord", "Norge", "Norner", "Ragnarok", "Sif", "Skade", "Sleipner", "Ty", "Ull", "Valhall", "Valkyrjer", "Vidar", "Yggdrasil", "adventskrans", "akebakke", "alver", "ankel", "apotek", "app", "avis", "bade", "badeplass", "bakepulver", "bakeri", "bakke", "balkong", "barnerom", "barnevogn", "beige", "bekymret", "bensinstasjon", "bestevenn", "bibliotek", "bilde", "bleie", "bonde", "brannmann", "bro", "brunost", "brynje", "bryst", "bursdag", "dal", "diamant", "drikke", "dronning", "du er best", "du er fin", "dverger", "dyrlege", "e-post", "elektriker", "elev", "elleve", "elske", "en", "eng", "engel", "ensom", "ett", "eventyr", "farge", "fem", "femten", "ferdig", "fire", "flau", "flyplass", "folk", "foreldre", "forelsket", "fornøyd", "forsker", "forvirret", "fredag", "friluftsliv", "gang", "gardin", "gate", "gjest", "gjær", "glidelås", "god jul", "god klem", "god kveld", "god morgen", "god natt", "godteri", "gren", "gråte", "gå", "ha det", "hake", "hals", "halvmåne", "hei", "heldig", "hjem", "holde hender", "hotell", "hud", "hundre", "høre", "høst", "ild", "ingeniør", "internett", "isbre", "ja", "ja takk", "jarl", "jeg elsker deg", "jeg er glad i deg", "jeg er stolt av deg", "jeg savner deg", "jotner", "julaften", "julebord", "julemiddag", "julesang", "kafé", "kanel", "kardemomme", "kart", "kinn", "kino", "kirke", "kjeder meg", "kjegle", "kjeks", "kjeller", "kjevle", "kjære", "kjæreste", "kjærlighet", "kle på deg", "klistremerke", "klær", "knapp", "knarr", "kollega", "kom hit", "kom igjen", "kompass", "kone", "konge", "kose", "koselig", "kropp", "krybbe", "kube", "kule", "kunde", "kunstner", "kvikklunsj", "lagre", "le", "lefse", "leppe", "linje", "loft", "lomme", "lykke", "lykkelig", "lyseblå", "lår", "lørdag", "mamma elsker deg", "mandag", "mandel", "mann", "matpakke", "mekaniker", "melding", "menneske", "mer", "mett", "mikrobølgeovn", "modig", "museum", "musikk", "måned", "mørkeblå", "nabo", "nakke", "navle", "nedtelling", "negl", "nei", "nei takk", "nervøs", "ni", "niste", "omsorg", "onsdag", "oppdatering", "oppvaskmaskin", "overrasket", "panne", "pappa elsker deg", "passord", "penger", "piknik", "pil", "pusse tennene", "pynt", "ro", "rosiner", "rot", "runer", "rydde", "rørlegger", "salt", "sammen", "sanger", "se", "se her", "seile", "seks", "servitør", "sitt", "sjef", "sjenert", "skald", "skiløype", "sliten", "slott", "smokk", "snekker", "snill", "solskinn", "solsystem", "sommer", "sov godt", "sove", "spent", "spise", "stjernebilde", "stolt", "stopp", "storm", "strøm", "student", "stå opp", "sur", "svømmehall", "sykehus", "sykkeltur", "sylinder", "syltetøy", "syv", "søndag", "søt", "takk", "takk for maten", "takknemlig", "termos", "ti", "time", "ting", "tirsdag", "tjue", "to", "togstasjon", "tolv", "torden", "torsdag", "tre", "tretten", "tretti", "trist", "troll", "truse", "tur", "turist", "tusen", "tyngdekraft", "uke", "undertøy", "unnskyld", "vanilje", "vask", "vaske hendene", "vennskap", "vent", "video", "virus", "vispe", "våken", "våkne", "vår", "vær", "vær så god", "vær så snill", "Åsgard", "år", "åtte", "øyebryn"]);
ADD14.forEach(([cat, e, no, en, hook, note]) => WORDS.push(Object.assign({ id: no, cat, e, no, en, hook }, note ? { note } : {})));
WORDS.forEach(w => { if (NOCHILD14.has(w.no)) w.noChild = true; });

// ---------- VERSION 20 (2026-12-10): 5 new sets + 30 more words in every set ----------
const CATS20 = [{"id": "verbs", "e": "🏃", "no": "Verb", "en": "Common verbs", "desc": "The everyday action words you use all the time.", "noChild": true}, {"id": "travel", "e": "🧭", "no": "Reise", "en": "Travel & directions", "desc": "Getting around Norway: directions, tickets, hotel and asking the way.", "noChild": true}, {"id": "shopping", "e": "🛒", "no": "Handel", "en": "Shopping & money", "desc": "Stores, money, prices, sizes and polite shop phrases."}, {"id": "health", "e": "🩺", "no": "Helse", "en": "Health & the doctor", "desc": "Symptoms, medicine, doctor and pharmacy words, first aid.", "noChild": true}, {"id": "school", "e": "🏫", "no": "Skole & jobb", "en": "School & work", "desc": "Classroom, supplies, office, meetings and work computers."}];
CATS.splice(CATS.findIndex(c => c.id === "phrases"), 0, ...CATS20);
const ADD20 = [
{
"id": "lese",
"cat": "verbs",
"e": "",
"no": "lese",
"en": "to read",
"hook": "Lese ≈ 'lesson': you read in a lesson.",
"noChild": true
},
{
"id": "skrive",
"cat": "verbs",
"e": "",
"no": "skrive",
"en": "to write",
"hook": "Skrive ≈ 'scribe': a scribe writes.",
"noChild": true
},
{
"id": "snakke",
"cat": "verbs",
"e": "",
"no": "snakke",
"en": "to speak / talk",
"hook": "Snakke ≈ 'snack': talk while you snack.",
"noChild": true
},
{
"id": "si",
"cat": "verbs",
"e": "",
"no": "si",
"en": "to say",
"hook": "Si sounds like 'see': see what I say.",
"noChild": true
},
{
"id": "spørre",
"cat": "verbs",
"e": "",
"no": "spørre",
"en": "to ask",
"hook": "Spørre ≈ 'spur': a question spurs an answer.",
"noChild": true
},
{
"id": "svare",
"cat": "verbs",
"e": "",
"no": "svare",
"en": "to answer",
"hook": "Svare ≈ 'swear': swear an answer is true.",
"noChild": true
},
{
"id": "være",
"cat": "verbs",
"e": "",
"no": "være",
"en": "to be",
"hook": "Være ≈ 'where': where you are is where you 'be'.",
"noChild": true
},
{
"id": "ha",
"cat": "verbs",
"e": "",
"no": "ha",
"en": "to have",
"hook": "Ha sounds like 'ha!': ha, I have it!",
"noChild": true
},
{
"id": "gjøre",
"cat": "verbs",
"e": "",
"no": "gjøre",
"en": "to do",
"hook": "Gjøre ≈ 'yer-uh': 'yeah, I'll do it'.",
"noChild": true
},
{
"id": "få",
"cat": "verbs",
"e": "",
"no": "få",
"en": "to get / receive",
"hook": "Få ≈ 'faw': you get a 'fall' present.",
"noChild": true
},
{
"id": "ta",
"cat": "verbs",
"e": "",
"no": "ta",
"en": "to take",
"hook": "Ta ≈ 'ta-da': take the prize.",
"noChild": true
},
{
"id": "gi",
"cat": "verbs",
"e": "",
"no": "gi",
"en": "to give",
"hook": "Gi ≈ 'gee': gee, thanks for giving!",
"noChild": true
},
{
"id": "komme",
"cat": "verbs",
"e": "",
"no": "komme",
"en": "to come",
"hook": "Komme ≈ 'come'. Almost the same word.",
"noChild": true
},
{
"id": "kjøpe",
"cat": "verbs",
"e": "",
"no": "kjøpe",
"en": "to buy",
"hook": "Kjøpe ≈ 'shoe-puh': buy a shoe at the shop.",
"noChild": true
},
{
"id": "selge",
"cat": "verbs",
"e": "",
"no": "selge",
"en": "to sell",
"hook": "Selge ≈ 'sell': nearly the same word.",
"noChild": true
},
{
"id": "betale",
"cat": "verbs",
"e": "",
"no": "betale",
"en": "to pay",
"hook": "Betale ≈ 'bet a mail': pay for the mail.",
"noChild": true
},
{
"id": "bo",
"cat": "verbs",
"e": "",
"no": "bo",
"en": "to live (reside)",
"hook": "Bo ≈ 'boh': Bo lives in a house.",
"noChild": true
},
{
"id": "jobbe",
"cat": "verbs",
"e": "",
"no": "jobbe",
"en": "to work",
"hook": "Jobbe ≈ 'job': you do a job.",
"noChild": true
},
{
"id": "studere",
"cat": "verbs",
"e": "",
"no": "studere",
"en": "to study",
"hook": "Studere ≈ 'study': nearly the same word.",
"noChild": true
},
{
"id": "lære",
"cat": "verbs",
"e": "",
"no": "lære",
"en": "to learn / teach",
"hook": "Lære ≈ 'lair': a lair is where you learn secrets.",
"noChild": true
},
{
"id": "forstå",
"cat": "verbs",
"e": "",
"no": "forstå",
"en": "to understand",
"hook": "Forstå ≈ 'for stand': you stand for what you understand.",
"noChild": true
},
{
"id": "vite",
"cat": "verbs",
"e": "",
"no": "vite",
"en": "to know (a fact)",
"hook": "Vite ≈ 'veet-uh': 'wit' means knowing.",
"noChild": true
},
{
"id": "kjenne",
"cat": "verbs",
"e": "",
"no": "kjenne",
"en": "to know (a person) / feel",
"hook": "Kjenne ≈ 'kin': you know your kin.",
"noChild": true
},
{
"id": "tenke",
"cat": "verbs",
"e": "",
"no": "tenke",
"en": "to think",
"hook": "Tenke ≈ 'think': nearly the same word.",
"noChild": true
},
{
"id": "tro",
"cat": "verbs",
"e": "",
"no": "tro",
"en": "to believe",
"hook": "Tro ≈ 'true': you believe it's true.",
"noChild": true
},
{
"id": "huske",
"cat": "verbs",
"e": "",
"no": "huske",
"en": "to remember",
"hook": "Huske ≈ 'husk': remember the husk of the corn.",
"noChild": true
},
{
"id": "glemme",
"cat": "verbs",
"e": "",
"no": "glemme",
"en": "to forget",
"hook": "Glemme ≈ 'gleam, gone': the gleam is forgotten.",
"noChild": true
},
{
"id": "like",
"cat": "verbs",
"e": "",
"no": "like",
"en": "to like",
"hook": "Like is the same as English 'like'.",
"noChild": true
},
{
"id": "ville",
"cat": "verbs",
"e": "",
"no": "ville",
"en": "to want",
"hook": "Ville ≈ 'will': you will what you want.",
"noChild": true
},
{
"id": "kunne",
"cat": "verbs",
"e": "",
"no": "kunne",
"en": "to be able to / can",
"hook": "Kunne ≈ 'cunning': a cunning person can do it.",
"noChild": true
},
{
"id": "måtte",
"cat": "verbs",
"e": "",
"no": "måtte",
"en": "to have to / must",
"hook": "Måtte ≈ 'must': nearly the same word.",
"noChild": true
},
{
"id": "skulle",
"cat": "verbs",
"e": "",
"no": "skulle",
"en": "to should / be going to",
"hook": "Skulle ≈ 'should': nearly the same word.",
"noChild": true
},
{
"id": "trenge",
"cat": "verbs",
"e": "",
"no": "trenge",
"en": "to need",
"hook": "Trenge ≈ 'trench': you need a trench to hide.",
"noChild": true
},
{
"id": "hjelpe",
"cat": "verbs",
"e": "",
"no": "hjelpe",
"en": "to help",
"hook": "Hjelpe ≈ 'yelp': yelp when you need help.",
"noChild": true
},
{
"id": "prøve",
"cat": "verbs",
"e": "",
"no": "prøve",
"en": "to try",
"hook": "Prøve ≈ 'prove': try to prove it.",
"noChild": true
},
{
"id": "begynne",
"cat": "verbs",
"e": "",
"no": "begynne",
"en": "to begin",
"hook": "Begynne ≈ 'begin': nearly the same word.",
"noChild": true
},
{
"id": "slutte",
"cat": "verbs",
"e": "",
"no": "slutte",
"en": "to stop / finish",
"hook": "Slutte ≈ 'slut-uh': say 'shut' to end it.",
"noChild": true
},
{
"id": "åpne",
"cat": "verbs",
"e": "",
"no": "åpne",
"en": "to open",
"hook": "Åpne ≈ 'open': drop the o, add å.",
"noChild": true
},
{
"id": "lukke",
"cat": "verbs",
"e": "",
"no": "lukke",
"en": "to close",
"hook": "Lukke ≈ 'lock': you lock to close.",
"noChild": true
},
{
"id": "finne",
"cat": "verbs",
"e": "",
"no": "finne",
"en": "to find",
"hook": "Finne ≈ 'find': nearly the same word.",
"noChild": true
},
{
"id": "miste",
"cat": "verbs",
"e": "",
"no": "miste",
"en": "to lose / drop",
"hook": "Miste ≈ 'missed': you missed it and lost it.",
"noChild": true
},
{
"id": "vise",
"cat": "verbs",
"e": "",
"no": "vise",
"en": "to show",
"hook": "Vise ≈ 'visor': a visor shows the way.",
"noChild": true
},
{
"id": "bruke",
"cat": "verbs",
"e": "",
"no": "bruke",
"en": "to use",
"hook": "Bruke ≈ 'brook': use a brook to wash.",
"noChild": true
},
{
"id": "lage",
"cat": "verbs",
"e": "",
"no": "lage",
"en": "to make",
"hook": "Lage ≈ 'lodge': you make a lodge.",
"noChild": true
},
{
"id": "koke",
"cat": "verbs",
"e": "",
"no": "koke",
"en": "to cook / boil",
"hook": "Koke ≈ 'cook': nearly the same word.",
"noChild": true
},
{
"id": "steke",
"cat": "verbs",
"e": "",
"no": "steke",
"en": "to fry / roast",
"hook": "Steke ≈ 'steak': you fry a steak.",
"noChild": true
},
{
"id": "vaske",
"cat": "verbs",
"e": "",
"no": "vaske",
"en": "to wash",
"hook": "Vaske ≈ 'wash': nearly the same word.",
"noChild": true
},
{
"id": "ringe",
"cat": "verbs",
"e": "",
"no": "ringe",
"en": "to call / ring",
"hook": "Ringe ≈ 'ring': ring the phone.",
"noChild": true
},
{
"id": "sende",
"cat": "verbs",
"e": "",
"no": "sende",
"en": "to send",
"hook": "Sende ≈ 'send': nearly the same word.",
"noChild": true
},
{
"id": "møte",
"cat": "verbs",
"e": "",
"no": "møte",
"en": "to meet",
"hook": "Møte ≈ 'moot': meet at the moot.",
"noChild": true
},
{
"id": "invitere",
"cat": "verbs",
"e": "",
"no": "invitere",
"en": "to invite",
"hook": "Invitere ≈ 'invite': nearly the same word.",
"noChild": true
},
{
"id": "besøke",
"cat": "verbs",
"e": "",
"no": "besøke",
"en": "to visit",
"hook": "Besøke ≈ 'be sucky': a visit isn't sucky.",
"noChild": true
},
{
"id": "hente",
"cat": "verbs",
"e": "",
"no": "hente",
"en": "to fetch / pick up",
"hook": "Hente ≈ 'hen-tay': fetch the hen.",
"noChild": true
},
{
"id": "kaste",
"cat": "verbs",
"e": "",
"no": "kaste",
"en": "to throw",
"hook": "Kaste ≈ 'cast': cast a ball.",
"noChild": true
},
{
"id": "sitte",
"cat": "verbs",
"e": "",
"no": "sitte",
"en": "to sit",
"hook": "Sitte ≈ 'sit': nearly the same word.",
"noChild": true
},
{
"id": "stå",
"cat": "verbs",
"e": "",
"no": "stå",
"en": "to stand",
"hook": "Stå ≈ 'staw': stand tall.",
"noChild": true
},
{
"id": "ligge",
"cat": "verbs",
"e": "",
"no": "ligge",
"en": "to lie / be lying",
"hook": "Ligge ≈ 'lie': lie down.",
"noChild": true
},
{
"id": "løfte",
"cat": "verbs",
"e": "",
"no": "løfte",
"en": "to lift",
"hook": "Løfte ≈ 'loft': lift to the loft.",
"noChild": true
},
{
"id": "falle",
"cat": "verbs",
"e": "",
"no": "falle",
"en": "to fall",
"hook": "Falle ≈ 'fall': nearly the same word.",
"noChild": true
},
{
"id": "vente",
"cat": "verbs",
"e": "",
"no": "vente",
"en": "to wait",
"hook": "Vente ≈ 'vent': wait by the vent.",
"noChild": true
},
{
"id": "bestille",
"cat": "verbs",
"e": "",
"no": "bestille",
"en": "to order / book",
"hook": "Bestille ≈ 'best still': order the best, then be still.",
"noChild": true
},
{
"id": "kjøre",
"cat": "verbs",
"e": "",
"no": "kjøre",
"en": "to drive",
"hook": "Kjøre ≈ 'shuh-reh': drive the car.",
"noChild": true
},
{
"id": "hete",
"cat": "verbs",
"e": "",
"no": "hete",
"en": "to be called",
"hook": "Hete ≈ 'heat-uh': what's your heat? No: your name!",
"noChild": true
},
{
"id": "smile",
"cat": "verbs",
"e": "",
"no": "smile",
"en": "to smile",
"hook": "Smile is the same as English 'smile'.",
"noChild": true
},
{
"id": "føle",
"cat": "verbs",
"e": "",
"no": "føle",
"en": "to feel",
"hook": "Føle ≈ 'fool': you feel like a fool.",
"noChild": true
},
{
"id": "savne",
"cat": "verbs",
"e": "",
"no": "savne",
"en": "to miss (someone)",
"hook": "Savne ≈ 'sob-na': you sob when you miss someone.",
"noChild": true
},
{
"id": "venstre",
"cat": "travel",
"e": "",
"no": "venstre",
"en": "left",
"hook": "Venstre ≈ 'vents-truh': the vent is on the left.",
"noChild": true
},
{
"id": "høyre",
"cat": "travel",
"e": "",
"no": "høyre",
"en": "right",
"hook": "Høyre ≈ 'hoy-ruh': ahoy, turn right!",
"noChild": true
},
{
"id": "rett fram",
"cat": "travel",
"e": "",
"no": "rett fram",
"en": "straight ahead",
"hook": "Rett ≈ 'right': go right ahead, straight.",
"noChild": true
},
{
"id": "sving til venstre",
"cat": "travel",
"e": "",
"no": "sving til venstre",
"en": "turn left",
"hook": "Sving ≈ 'swing': swing left.",
"noChild": true
},
{
"id": "sving til høyre",
"cat": "travel",
"e": "",
"no": "sving til høyre",
"en": "turn right",
"hook": "Sving ≈ 'swing': swing right.",
"noChild": true
},
{
"id": "rundkjøring",
"cat": "travel",
"e": "",
"no": "rundkjøring",
"en": "roundabout",
"hook": "Rund ≈ 'round', kjøring = driving.",
"noChild": true
},
{
"id": "veikryss",
"cat": "travel",
"e": "",
"no": "veikryss",
"en": "intersection",
"hook": "Vei = road, kryss = cross.",
"noChild": true
},
{
"id": "hjørne",
"cat": "travel",
"e": "",
"no": "hjørne",
"en": "corner",
"hook": "Hjørne ≈ 'yer-nuh': a corner in your journey.",
"noChild": true
},
{
"id": "nord",
"cat": "travel",
"e": "",
"no": "nord",
"en": "north",
"hook": "Nord is 'north' with the th dropped.",
"noChild": true
},
{
"id": "sør",
"cat": "travel",
"e": "",
"no": "sør",
"en": "south",
"hook": "Sør ≈ 'sir': go south, sir.",
"noChild": true
},
{
"id": "øst",
"cat": "travel",
"e": "",
"no": "øst",
"en": "east",
"hook": "Øst ≈ 'oost': the east.",
"noChild": true
},
{
"id": "vest",
"cat": "travel",
"e": "",
"no": "vest",
"en": "west",
"hook": "Vest is the same as English 'vest': go west in a vest.",
"noChild": true
},
{
"id": "nær",
"cat": "travel",
"e": "",
"no": "nær",
"en": "near",
"hook": "Nær ≈ 'nair': near, so close.",
"noChild": true
},
{
"id": "langt",
"cat": "travel",
"e": "",
"no": "langt",
"en": "far",
"hook": "Langt ≈ 'long': far is long.",
"noChild": true
},
{
"id": "her",
"cat": "travel",
"e": "",
"no": "her",
"en": "here",
"hook": "Her ≈ 'hair': it's here.",
"noChild": true
},
{
"id": "der",
"cat": "travel",
"e": "",
"no": "der",
"en": "there",
"hook": "Der ≈ 'dare': over there.",
"noChild": true
},
{
"id": "vei",
"cat": "travel",
"e": "",
"no": "vei",
"en": "road / way",
"hook": "Vei ≈ 'vay': a way is a road.",
"noChild": true
},
{
"id": "fortau",
"cat": "travel",
"e": "",
"no": "fortau",
"en": "sidewalk",
"hook": "Fort ≈ 'fort', tau = rope: walk beside the fort.",
"noChild": true
},
{
"id": "trafikklys",
"cat": "travel",
"e": "",
"no": "trafikklys",
"en": "traffic light",
"hook": "Trafikk ≈ 'traffic', lys = light.",
"noChild": true
},
{
"id": "fotgjengerovergang",
"cat": "travel",
"e": "",
"no": "fotgjengerovergang",
"en": "pedestrian crossing",
"hook": "Fot = foot, gjenger = goers, over-gang = crossing.",
"noChild": true
},
{
"id": "parkering",
"cat": "travel",
"e": "",
"no": "parkering",
"en": "parking",
"hook": "Parkering ≈ 'parking': nearly the same word.",
"noChild": true
},
{
"id": "motorvei",
"cat": "travel",
"e": "",
"no": "motorvei",
"en": "highway",
"hook": "Motor + vei (road).",
"noChild": true
},
{
"id": "bompenger",
"cat": "travel",
"e": "",
"no": "bompenger",
"en": "road toll",
"hook": "Bom = barrier, penger = money.",
"noChild": true
},
{
"id": "billett",
"cat": "travel",
"e": "",
"no": "billett",
"en": "ticket",
"hook": "Billett ≈ 'bill-yet': a ticket is a bill.",
"noChild": true
},
{
"id": "enkeltbillett",
"cat": "travel",
"e": "",
"no": "enkeltbillett",
"en": "single ticket",
"hook": "Enkelt = single, billett = ticket.",
"noChild": true
},
{
"id": "returbillett",
"cat": "travel",
"e": "",
"no": "returbillett",
"en": "return ticket",
"hook": "Retur ≈ 'return'.",
"noChild": true
},
{
"id": "rutetabell",
"cat": "travel",
"e": "",
"no": "rutetabell",
"en": "timetable",
"hook": "Rute = route, tabell = table.",
"noChild": true
},
{
"id": "holdeplass",
"cat": "travel",
"e": "",
"no": "holdeplass",
"en": "bus stop",
"hook": "Holde = hold, plass = place: where the bus holds.",
"noChild": true
},
{
"id": "perrong",
"cat": "travel",
"e": "",
"no": "perrong",
"en": "platform",
"hook": "Perrong ≈ 'perron': a train platform.",
"noChild": true
},
{
"id": "avgang",
"cat": "travel",
"e": "",
"no": "avgang",
"en": "departure",
"hook": "Av = off, gang = going.",
"noChild": true
},
{
"id": "ankomst",
"cat": "travel",
"e": "",
"no": "ankomst",
"en": "arrival",
"hook": "Ankomst ≈ 'an-come': arrive.",
"noChild": true
},
{
"id": "forsinket",
"cat": "travel",
"e": "",
"no": "forsinket",
"en": "delayed",
"hook": "For ≈ 'for', sinket = sunk late.",
"noChild": true
},
{
"id": "trikk",
"cat": "travel",
"e": "",
"no": "trikk",
"en": "tram",
"hook": "Trikk ≈ 'trick': a trick tram.",
"noChild": true
},
{
"id": "T-bane",
"cat": "travel",
"e": "",
"no": "T-bane",
"en": "metro / subway",
"hook": "T = tunnelbane, bane = track.",
"noChild": true
},
{
"id": "ferge",
"cat": "travel",
"e": "",
"no": "ferge",
"en": "ferry",
"hook": "Ferge ≈ 'fairy': a fairy ferry.",
"noChild": true
},
{
"id": "drosje",
"cat": "travel",
"e": "",
"no": "drosje",
"en": "taxi",
"hook": "Drosje ≈ 'drosh-eh': a taxi.",
"noChild": true
},
{
"id": "pass",
"cat": "travel",
"e": "",
"no": "pass",
"en": "passport",
"hook": "Pass ≈ 'pass': pass through the border.",
"noChild": true
},
{
"id": "bagasje",
"cat": "travel",
"e": "",
"no": "bagasje",
"en": "luggage",
"hook": "Bagasje ≈ 'baggage'.",
"noChild": true
},
{
"id": "innsjekking",
"cat": "travel",
"e": "",
"no": "innsjekking",
"en": "check-in",
"hook": "Inn = in, sjekking = checking.",
"noChild": true
},
{
"id": "utgang",
"cat": "travel",
"e": "",
"no": "utgang",
"en": "exit / gate",
"hook": "Ut = out, gang = going.",
"noChild": true
},
{
"id": "inngang",
"cat": "travel",
"e": "",
"no": "inngang",
"en": "entrance",
"hook": "Inn = in, gang = going.",
"noChild": true
},
{
"id": "boardingkort",
"cat": "travel",
"e": "",
"no": "boardingkort",
"en": "boarding pass",
"hook": "Boarding + kort (card).",
"noChild": true
},
{
"id": "toll",
"cat": "travel",
"e": "",
"no": "toll",
"en": "customs",
"hook": "Toll ≈ 'toll': pay a toll at customs.",
"noChild": true
},
{
"id": "grense",
"cat": "travel",
"e": "",
"no": "grense",
"en": "border",
"hook": "Grense ≈ 'grens': a limit.",
"noChild": true
},
{
"id": "reservasjon",
"cat": "travel",
"e": "",
"no": "reservasjon",
"en": "reservation",
"hook": "Reservasjon ≈ 'reservation'.",
"noChild": true
},
{
"id": "dobbeltrom",
"cat": "travel",
"e": "",
"no": "dobbeltrom",
"en": "double room",
"hook": "Dobbelt = double, rom = room.",
"noChild": true
},
{
"id": "resepsjon",
"cat": "travel",
"e": "",
"no": "resepsjon",
"en": "reception desk",
"hook": "Resepsjon ≈ 'reception'.",
"noChild": true
},
{
"id": "frokost",
"cat": "travel",
"e": "",
"no": "frokost",
"en": "breakfast",
"hook": "Fro ≈ 'fro', kost = food: early food.",
"noChild": true
},
{
"id": "sjekke ut",
"cat": "travel",
"e": "",
"no": "sjekke ut",
"en": "to check out",
"hook": "Sjekke ≈ 'check', ut = out.",
"noChild": true
},
{
"id": "turistinformasjon",
"cat": "travel",
"e": "",
"no": "turistinformasjon",
"en": "tourist office",
"hook": "Turist + informasjon.",
"noChild": true
},
{
"id": "leiebil",
"cat": "travel",
"e": "",
"no": "leiebil",
"en": "rental car",
"hook": "Leie = rent, bil = car.",
"noChild": true
},
{
"id": "førerkort",
"cat": "travel",
"e": "",
"no": "førerkort",
"en": "driver's license",
"hook": "Fører = driver, kort = card.",
"noChild": true
},
{
"id": "ladestasjon",
"cat": "travel",
"e": "",
"no": "ladestasjon",
"en": "charging station",
"hook": "Lade = charge, stasjon = station.",
"noChild": true
},
{
"id": "kø",
"cat": "travel",
"e": "",
"no": "kø",
"en": "queue / traffic jam",
"hook": "Kø ≈ 'queue': same word.",
"noChild": true
},
{
"id": "stengt",
"cat": "travel",
"e": "",
"no": "stengt",
"en": "closed",
"hook": "Stengt ≈ 'stint': shut.",
"noChild": true
},
{
"id": "åpent",
"cat": "travel",
"e": "",
"no": "åpent",
"en": "open",
"hook": "Åpent ≈ 'open'.",
"noChild": true
},
{
"id": "heis",
"cat": "travel",
"e": "",
"no": "heis",
"en": "elevator",
"hook": "Heis ≈ 'hoist': hoist you up.",
"noChild": true
},
{
"id": "rolltrapp",
"cat": "travel",
"e": "",
"no": "rolltrapp",
"en": "escalator",
"hook": "Roll + trapp (stairs).",
"noChild": true
},
{
"id": "ferie",
"cat": "travel",
"e": "",
"no": "ferie",
"en": "vacation",
"hook": "Ferie ≈ 'ferry': a ferry to your holiday.",
"noChild": true
},
{
"id": "reise",
"cat": "travel",
"e": "",
"no": "reise",
"en": "trip / to travel",
"hook": "Reise ≈ 'rise': rise and go.",
"noChild": true
},
{
"id": "hvor er …?",
"cat": "travel",
"e": "",
"no": "hvor er …?",
"en": "where is …?",
"hook": "Hvor ≈ 'vor': where.",
"noChild": true
},
{
"id": "hvordan kommer jeg til …?",
"cat": "travel",
"e": "",
"no": "hvordan kommer jeg til …?",
"en": "how do I get to …?",
"hook": "Hvordan = how, komme = come.",
"noChild": true
},
{
"id": "er det langt?",
"cat": "travel",
"e": "",
"no": "er det langt?",
"en": "is it far?",
"hook": "Langt ≈ 'long': is it long?",
"noChild": true
},
{
"id": "en billett til …, takk",
"cat": "travel",
"e": "",
"no": "en billett til …, takk",
"en": "a ticket to …, please",
"hook": "Billett = ticket.",
"noChild": true
},
{
"id": "når går neste tog?",
"cat": "travel",
"e": "",
"no": "når går neste tog?",
"en": "when does the next train go?",
"hook": "Når = when, tog = train.",
"noChild": true
},
{
"id": "kan du vise meg på kartet?",
"cat": "travel",
"e": "",
"no": "kan du vise meg på kartet?",
"en": "can you show me on the map?",
"hook": "Vise = show, kart = map.",
"noChild": true
},
{
"id": "kontanter",
"cat": "shopping",
"e": "",
"no": "kontanter",
"en": "cash",
"hook": "Kontanter ≈ 'contants': cash in hand.",
"noChild": true
},
{
"id": "bankkort",
"cat": "shopping",
"e": "",
"no": "bankkort",
"en": "debit card",
"hook": "Bank + kort: the bank card.",
"noChild": true
},
{
"id": "pris",
"cat": "shopping",
"e": "",
"no": "pris",
"en": "price",
"hook": "Pris ≈ 'price'.",
"noChild": true
},
{
"id": "billig",
"cat": "shopping",
"e": "",
"no": "billig",
"en": "cheap",
"hook": "Billig ≈ 'billy': a billy-goat is cheap to feed.",
"noChild": true
},
{
"id": "dyr",
"cat": "shopping",
"e": "",
"no": "dyr",
"en": "expensive",
"hook": "Dyr ≈ 'dear': costly things are dear.",
"noChild": true
},
{
"id": "rabatt",
"cat": "shopping",
"e": "",
"no": "rabatt",
"en": "discount",
"hook": "Rabatt ≈ 'rebate'.",
"noChild": true
},
{
"id": "tilbud",
"cat": "shopping",
"e": "",
"no": "tilbud",
"en": "special offer",
"hook": "Til + bud: 'to bid', an offer to you.",
"noChild": true
},
{
"id": "kvittering",
"cat": "shopping",
"e": "",
"no": "kvittering",
"en": "receipt",
"hook": "Kvittering ≈ 'quitting': the paper says you're done paying.",
"noChild": true
},
{
"id": "kasse",
"cat": "shopping",
"e": "",
"no": "kasse",
"en": "checkout",
"hook": "Kasse ≈ 'cash-eh': where you pay cash.",
"noChild": true
},
{
"id": "handlekurv",
"cat": "shopping",
"e": "",
"no": "handlekurv",
"en": "shopping basket",
"hook": "Handle + kurv: shop + basket."
},
{
"id": "handlevogn",
"cat": "shopping",
"e": "",
"no": "handlevogn",
"en": "shopping cart",
"hook": "Handle + vogn: shop + wagon."
},
{
"id": "pose",
"cat": "shopping",
"e": "",
"no": "pose",
"en": "bag",
"hook": "Pose ≈ 'pose': a bag you hold in a pose."
},
{
"id": "lommebok",
"cat": "shopping",
"e": "",
"no": "lommebok",
"en": "wallet",
"hook": "Lomme + bok: pocket book."
},
{
"id": "mynt",
"cat": "shopping",
"e": "",
"no": "mynt",
"en": "coin",
"hook": "Mynt ≈ 'mint': coins come from the mint."
},
{
"id": "seddel",
"cat": "shopping",
"e": "",
"no": "seddel",
"en": "banknote",
"hook": "Seddel ≈ 'cedel': a paper note."
},
{
"id": "veksle",
"cat": "shopping",
"e": "",
"no": "veksle",
"en": "to change money",
"hook": "Veksle ≈ 'vex-leh': swap bills.",
"noChild": true
},
{
"id": "penger tilbake",
"cat": "shopping",
"e": "",
"no": "penger tilbake",
"en": "change (money back)",
"hook": "Money back to you.",
"noChild": true
},
{
"id": "åpningstider",
"cat": "shopping",
"e": "",
"no": "åpningstider",
"en": "opening hours",
"hook": "Åpning + tider: opening times.",
"noChild": true
},
{
"id": "åpen",
"cat": "shopping",
"e": "",
"no": "åpen",
"en": "open",
"hook": "Åpen ≈ 'open'.",
"noChild": true
},
{
"id": "størrelse",
"cat": "shopping",
"e": "",
"no": "størrelse",
"en": "size",
"hook": "Størrelse: how big a thing is.",
"noChild": true
},
{
"id": "liten",
"cat": "shopping",
"e": "",
"no": "liten",
"en": "small",
"hook": "Liten ≈ 'little'.",
"noChild": true
},
{
"id": "stor",
"cat": "shopping",
"e": "",
"no": "stor",
"en": "big",
"hook": "Stor ≈ 'store': a big store.",
"noChild": true
},
{
"id": "middels",
"cat": "shopping",
"e": "",
"no": "middels",
"en": "medium",
"hook": "Middels ≈ 'middle'.",
"noChild": true
},
{
"id": "prøverom",
"cat": "shopping",
"e": "",
"no": "prøverom",
"en": "fitting room",
"hook": "Prøve + rom: try-on room.",
"noChild": true
},
{
"id": "vott",
"cat": "shopping",
"e": "",
"no": "vott",
"en": "mitten",
"hook": "Vott ≈ 'vote': raise a mitten to vote."
},
{
"id": "lommetørkle",
"cat": "shopping",
"e": "",
"no": "lommetørkle",
"en": "handkerchief",
"hook": "Lomme + tørkle: pocket wipe."
},
{
"id": "dagligvare",
"cat": "shopping",
"e": "",
"no": "dagligvare",
"en": "grocery",
"hook": "Daglig + vare: daily goods.",
"noChild": true
},
{
"id": "matbutikk",
"cat": "shopping",
"e": "",
"no": "matbutikk",
"en": "grocery store",
"hook": "Mat + butikk: food shop.",
"noChild": true
},
{
"id": "kjøpesenter",
"cat": "shopping",
"e": "",
"no": "kjøpesenter",
"en": "shopping mall",
"hook": "Kjøpe + senter: buy center.",
"noChild": true
},
{
"id": "nettbutikk",
"cat": "shopping",
"e": "",
"no": "nettbutikk",
"en": "online store",
"hook": "Nett + butikk: net shop.",
"noChild": true
},
{
"id": "Har du ...?",
"cat": "shopping",
"e": "",
"no": "Har du ...?",
"en": "Do you have ...?",
"hook": "Ask for any item with this.",
"noChild": true
},
{
"id": "Hvor mye koster det?",
"cat": "shopping",
"e": "",
"no": "Hvor mye koster det?",
"en": "How much does it cost?",
"hook": "Hvor mye: how much.",
"noChild": true
},
{
"id": "Jeg tar den",
"cat": "shopping",
"e": "",
"no": "Jeg tar den",
"en": "I'll take it",
"hook": "Jeg tar: I take.",
"noChild": true
},
{
"id": "Kan jeg betale med kort?",
"cat": "shopping",
"e": "",
"no": "Kan jeg betale med kort?",
"en": "Can I pay by card?",
"hook": "Med kort: with card.",
"noChild": true
},
{
"id": "Kan jeg få en pose?",
"cat": "shopping",
"e": "",
"no": "Kan jeg få en pose?",
"en": "Can I have a bag?",
"hook": "Få: get.",
"noChild": true
},
{
"id": "Kan jeg hjelpe deg?",
"cat": "shopping",
"e": "",
"no": "Kan jeg hjelpe deg?",
"en": "Can I help you?",
"hook": "Clerks say this to you.",
"noChild": true
},
{
"id": "Jeg bare ser",
"cat": "shopping",
"e": "",
"no": "Jeg bare ser",
"en": "I'm just looking",
"hook": "Bare ser: only see.",
"noChild": true
},
{
"id": "Har dere ...?",
"cat": "shopping",
"e": "",
"no": "Har dere ...?",
"en": "Do you (all) have ...?",
"hook": "Dere: you all, the store.",
"noChild": true
},
{
"id": "Jeg søker ...",
"cat": "shopping",
"e": "",
"no": "Jeg søker ...",
"en": "I'm looking for ...",
"hook": "Søker: seek.",
"noChild": true
},
{
"id": "Det er for dyrt",
"cat": "shopping",
"e": "",
"no": "Det er for dyrt",
"en": "It's too expensive",
"hook": "For dyrt: too dear.",
"noChild": true
},
{
"id": "Har du mindre?",
"cat": "shopping",
"e": "",
"no": "Har du mindre?",
"en": "Do you have smaller?",
"hook": "Mindre ≈ 'minor': smaller.",
"noChild": true
},
{
"id": "Har du større?",
"cat": "shopping",
"e": "",
"no": "Har du større?",
"en": "Do you have bigger?",
"hook": "Større: more stor.",
"noChild": true
},
{
"id": "Hyggelig å handle",
"cat": "shopping",
"e": "",
"no": "Hyggelig å handle",
"en": "Nice to shop",
"hook": "Cozy shopping.",
"noChild": true
},
{
"id": "Ha en fin dag!",
"cat": "shopping",
"e": "",
"no": "Ha en fin dag!",
"en": "Have a nice day!",
"hook": "Clerks say this at the end.",
"noChild": true
},
{
"id": "Jeg vil gjerne ha ...",
"cat": "shopping",
"e": "",
"no": "Jeg vil gjerne ha ...",
"en": "I would like ...",
"hook": "Polite way to order.",
"noChild": true
},
{
"id": "Betaler du kontant?",
"cat": "shopping",
"e": "",
"no": "Betaler du kontant?",
"en": "Are you paying cash?",
"hook": "Kontant: cash.",
"noChild": true
},
{
"id": "Vil du ha kvittering?",
"cat": "shopping",
"e": "",
"no": "Vil du ha kvittering?",
"en": "Do you want a receipt?",
"hook": "Common at the till.",
"noChild": true
},
{
"id": "takk for hjelpen",
"cat": "shopping",
"e": "",
"no": "takk for hjelpen",
"en": "thanks for the help",
"hook": "Polite thank-you to staff.",
"noChild": true
},
{
"id": "pant",
"cat": "shopping",
"e": "",
"no": "pant",
"en": "bottle deposit",
"hook": "Pant ≈ 'pawn': you pawn bottles back for money.",
"noChild": true
},
{
"id": "pengebok",
"cat": "shopping",
"e": "",
"no": "pengebok",
"en": "savings book",
"hook": "Penge + bok.",
"noChild": true
},
{
"id": "sparegris",
"cat": "shopping",
"e": "",
"no": "sparegris",
"en": "piggy bank",
"hook": "Spare + gris: save pig."
},
{
"id": "spare",
"cat": "shopping",
"e": "",
"no": "spare",
"en": "to save",
"hook": "Spare ≈ 'spare': keep some.",
"noChild": true
},
{
"id": "gratis",
"cat": "shopping",
"e": "",
"no": "gratis",
"en": "free",
"hook": "Gratis ≈ 'gratis': free.",
"noChild": true
},
{
"id": "avgift",
"cat": "shopping",
"e": "",
"no": "avgift",
"en": "fee",
"hook": "Av + gift: a charge.",
"noChild": true
},
{
"id": "skatt",
"cat": "shopping",
"e": "",
"no": "skatt",
"en": "tax / treasure",
"hook": "Skatt: tax; pirates' treasure too.",
"noChild": true
},
{
"id": "regning",
"cat": "shopping",
"e": "",
"no": "regning",
"en": "bill",
"hook": "Regning ≈ 'reckoning'.",
"noChild": true
},
{
"id": "lønn",
"cat": "shopping",
"e": "",
"no": "lønn",
"en": "salary",
"hook": "Lønn ≈ 'loan': what you earn.",
"noChild": true
},
{
"id": "handleliste",
"cat": "shopping",
"e": "",
"no": "handleliste",
"en": "shopping list",
"hook": "Handle + liste.",
"noChild": true
},
{
"id": "vekt",
"cat": "shopping",
"e": "",
"no": "vekt",
"en": "weight / scale",
"hook": "Vekt ≈ 'weight'.",
"noChild": true
},
{
"id": "frysedisk",
"cat": "shopping",
"e": "",
"no": "frysedisk",
"en": "freezer aisle",
"hook": "Fryse + disk.",
"noChild": true
},
{
"id": "utsalg",
"cat": "shopping",
"e": "",
"no": "utsalg",
"en": "sale",
"hook": "Ut + salg: out-sale.",
"noChild": true
},
{
"id": "feber",
"cat": "health",
"e": "",
"no": "feber",
"en": "fever",
"hook": "Feber ≈ 'fever'.",
"noChild": true
},
{
"id": "forkjølelse",
"cat": "health",
"e": "",
"no": "forkjølelse",
"en": "a cold",
"hook": "For + kjøle: caught the chill.",
"noChild": true
},
{
"id": "hoste",
"cat": "health",
"e": "",
"no": "hoste",
"en": "cough",
"hook": "Hoste ≈ 'hoast': hoarse cough.",
"noChild": true
},
{
"id": "snørr",
"cat": "health",
"e": "",
"no": "snørr",
"en": "snot",
"hook": "Snørr: runny nose.",
"noChild": true
},
{
"id": "influensa",
"cat": "health",
"e": "",
"no": "influensa",
"en": "flu",
"hook": "Influensa ≈ 'influenza'.",
"noChild": true
},
{
"id": "magesyke",
"cat": "health",
"e": "",
"no": "magesyke",
"en": "stomach bug",
"hook": "Mage + syke: tummy sickness.",
"noChild": true
},
{
"id": "oppkast",
"cat": "health",
"e": "",
"no": "oppkast",
"en": "vomit",
"hook": "Opp + kast: a throw-up.",
"noChild": true
},
{
"id": "diaré",
"cat": "health",
"e": "",
"no": "diaré",
"en": "diarrhea",
"hook": "Diaré ≈ 'diarrhea'.",
"noChild": true
},
{
"id": "forstoppelse",
"cat": "health",
"e": "",
"no": "forstoppelse",
"en": "constipation",
"hook": "For + stoppe: stopped up.",
"noChild": true
},
{
"id": "utslett",
"cat": "health",
"e": "",
"no": "utslett",
"en": "rash",
"hook": "Ut + slett: breaks out.",
"noChild": true
},
{
"id": "allergi",
"cat": "health",
"e": "",
"no": "allergi",
"en": "allergy",
"hook": "Allergi ≈ 'allergy'.",
"noChild": true
},
{
"id": "smerte",
"cat": "health",
"e": "",
"no": "smerte",
"en": "pain",
"hook": "Smerte ≈ 'smart': it smarts.",
"noChild": true
},
{
"id": "hodepine",
"cat": "health",
"e": "",
"no": "hodepine",
"en": "headache",
"hook": "Hode + pine: head pain.",
"noChild": true
},
{
"id": "vondt i magen",
"cat": "health",
"e": "",
"no": "vondt i magen",
"en": "stomachache",
"hook": "Vondt + i magen.",
"noChild": true
},
{
"id": "tannpine",
"cat": "health",
"e": "",
"no": "tannpine",
"en": "toothache",
"hook": "Tann + pine: tooth pain.",
"noChild": true
},
{
"id": "svimmel",
"cat": "health",
"e": "",
"no": "svimmel",
"en": "dizzy",
"hook": "Svimmel ≈ 'swim': head swims.",
"noChild": true
},
{
"id": "legevakt",
"cat": "health",
"e": "",
"no": "legevakt",
"en": "urgent care",
"hook": "Lege + vakt: doctor on watch.",
"noChild": true
},
{
"id": "fastlege",
"cat": "health",
"e": "",
"no": "fastlege",
"en": "family doctor",
"hook": "Fast + lege: fixed doctor.",
"noChild": true
},
{
"id": "time hos legen",
"cat": "health",
"e": "",
"no": "time hos legen",
"en": "doctor's appointment",
"hook": "Time: hour slot.",
"noChild": true
},
{
"id": "resept",
"cat": "health",
"e": "",
"no": "resept",
"en": "prescription",
"hook": "Resept ≈ 'recipe/receipt'.",
"noChild": true
},
{
"id": "medisin",
"cat": "health",
"e": "",
"no": "medisin",
"en": "medicine",
"hook": "Medisin ≈ 'medicine'.",
"noChild": true
},
{
"id": "tablett",
"cat": "health",
"e": "",
"no": "tablett",
"en": "pill / tablet",
"hook": "Tablett ≈ 'tablet'.",
"noChild": true
},
{
"id": "smertestillende",
"cat": "health",
"e": "",
"no": "smertestillende",
"en": "painkiller",
"hook": "Smerte + stillende: pain-stilling.",
"noChild": true
},
{
"id": "hostesaft",
"cat": "health",
"e": "",
"no": "hostesaft",
"en": "cough syrup",
"hook": "Hoste + saft: cough juice.",
"noChild": true
},
{
"id": "plaster",
"cat": "health",
"e": "",
"no": "plaster",
"en": "band-aid",
"hook": "Plaster ≈ 'plaster'."
},
{
"id": "bandasje",
"cat": "health",
"e": "",
"no": "bandasje",
"en": "bandage",
"hook": "Bandasje ≈ 'bandage'."
},
{
"id": "termometer",
"cat": "health",
"e": "",
"no": "termometer",
"en": "thermometer",
"hook": "Termometer ≈ 'thermometer'."
},
{
"id": "vaksine",
"cat": "health",
"e": "",
"no": "vaksine",
"en": "vaccine",
"hook": "Vaksine ≈ 'vaccine'.",
"noChild": true
},
{
"id": "sprøyte",
"cat": "health",
"e": "",
"no": "sprøyte",
"en": "syringe / shot",
"hook": "Sprøyte: a spray-in shot.",
"noChild": true
},
{
"id": "drops",
"cat": "health",
"e": "",
"no": "drops",
"en": "lozenge / drops",
"hook": "Drops ≈ 'drops': throat drops.",
"noChild": true
},
{
"id": "øredråper",
"cat": "health",
"e": "",
"no": "øredråper",
"en": "ear drops",
"hook": "Øre + dråper: ear drops.",
"noChild": true
},
{
"id": "nesespray",
"cat": "health",
"e": "",
"no": "nesespray",
"en": "nose spray",
"hook": "Nese + spray.",
"noChild": true
},
{
"id": "førstehjelp",
"cat": "health",
"e": "",
"no": "førstehjelp",
"en": "first aid",
"hook": "Første + hjelp: first help.",
"noChild": true
},
{
"id": "blødning",
"cat": "health",
"e": "",
"no": "blødning",
"en": "bleeding",
"hook": "Blø: to bleed.",
"noChild": true
},
{
"id": "brannskade",
"cat": "health",
"e": "",
"no": "brannskade",
"en": "burn",
"hook": "Brann + skade: fire damage.",
"noChild": true
},
{
"id": "brudd",
"cat": "health",
"e": "",
"no": "brudd",
"en": "fracture",
"hook": "Brudd ≈ 'brood': a break.",
"noChild": true
},
{
"id": "sår",
"cat": "health",
"e": "",
"no": "sår",
"en": "wound",
"hook": "Sår ≈ 'sore'.",
"noChild": true
},
{
"id": "hjertestarter",
"cat": "health",
"e": "",
"no": "hjertestarter",
"en": "defibrillator",
"hook": "Hjerte + starter: heart-starter.",
"noChild": true
},
{
"id": "Ring 113!",
"cat": "health",
"e": "",
"no": "Ring 113!",
"en": "Call 113 (ambulance)!",
"hook": "113 is the medical emergency number.",
"noChild": true
},
{
"id": "Jeg trenger en lege",
"cat": "health",
"e": "",
"no": "Jeg trenger en lege",
"en": "I need a doctor",
"hook": "Trenger: need.",
"noChild": true
},
{
"id": "Jeg er syk",
"cat": "health",
"e": "",
"no": "Jeg er syk",
"en": "I am sick",
"hook": "Er syk: am sick.",
"noChild": true
},
{
"id": "Jeg har vondt her",
"cat": "health",
"e": "",
"no": "Jeg har vondt her",
"en": "It hurts here",
"hook": "Point and say it.",
"noChild": true
},
{
"id": "Jeg har feber",
"cat": "health",
"e": "",
"no": "Jeg har feber",
"en": "I have a fever",
"hook": "Har feber.",
"noChild": true
},
{
"id": "Hvordan har du det?",
"cat": "health",
"e": "",
"no": "Hvordan har du det?",
"en": "How are you feeling?",
"hook": "Hvordan: how.",
"noChild": true
},
{
"id": "Jeg er allergisk mot ...",
"cat": "health",
"e": "",
"no": "Jeg er allergisk mot ...",
"en": "I am allergic to ...",
"hook": "Mot: against.",
"noChild": true
},
{
"id": "Barnet er sykt",
"cat": "health",
"e": "",
"no": "Barnet er sykt",
"en": "The child is sick",
"hook": "Barnet: the child.",
"noChild": true
},
{
"id": "Får jeg en time?",
"cat": "health",
"e": "",
"no": "Får jeg en time?",
"en": "May I get an appointment?",
"hook": "Får: may/get.",
"noChild": true
},
{
"id": "Gode råd til å bli frisk",
"cat": "health",
"e": "",
"no": "Gode råd til å bli frisk",
"en": "Get well soon",
"hook": "Hope for recovery.",
"noChild": true
},
{
"id": "hvile",
"cat": "health",
"e": "",
"no": "hvile",
"en": "to rest",
"hook": "Hvile ≈ 'while': rest a while.",
"noChild": true
},
{
"id": "drikke vann",
"cat": "health",
"e": "",
"no": "drikke vann",
"en": "drink water",
"hook": "Drikke ≈ 'drink'.",
"noChild": true
},
{
"id": "søvn",
"cat": "health",
"e": "",
"no": "søvn",
"en": "sleep",
"hook": "Søvn: sleep.",
"noChild": true
},
{
"id": "trening",
"cat": "health",
"e": "",
"no": "trening",
"en": "exercise",
"hook": "Trening ≈ 'training'.",
"noChild": true
},
{
"id": "sunn",
"cat": "health",
"e": "",
"no": "sunn",
"en": "healthy (food)",
"hook": "Sunn ≈ 'sound'.",
"noChild": true
},
{
"id": "håndvask",
"cat": "health",
"e": "",
"no": "håndvask",
"en": "handwashing",
"hook": "Hånd + vask.",
"noChild": true
},
{
"id": "frisk luft",
"cat": "health",
"e": "",
"no": "frisk luft",
"en": "fresh air",
"hook": "Frisk + luft.",
"noChild": true
},
{
"id": "vitaminer",
"cat": "health",
"e": "",
"no": "vitaminer",
"en": "vitamins",
"hook": "Vitaminer ≈ 'vitamins'.",
"noChild": true
},
{
"id": "frukt og grønt",
"cat": "health",
"e": "",
"no": "frukt og grønt",
"en": "fruit and veg",
"hook": "Fresh and green.",
"noChild": true
},
{
"id": "munnbind",
"cat": "health",
"e": "",
"no": "munnbind",
"en": "face mask",
"hook": "Munn + bind.",
"noChild": true
},
{
"id": "kald kompress",
"cat": "health",
"e": "",
"no": "kald kompress",
"en": "cold pack",
"hook": "Kald + kompress.",
"noChild": true
},
{
"id": "bind",
"cat": "health",
"e": "",
"no": "bind",
"en": "bandage roll",
"hook": "Bind ≈ 'bind'.",
"noChild": true
},
{
"id": "lusekam",
"cat": "health",
"e": "",
"no": "lusekam",
"en": "lice comb",
"hook": "Lus + kam: lice comb.",
"noChild": true
},
{
"id": "hodelus",
"cat": "health",
"e": "",
"no": "hodelus",
"en": "head lice",
"hook": "Hode + lus.",
"noChild": true
},
{
"id": "blodtrykk",
"cat": "health",
"e": "",
"no": "blodtrykk",
"en": "blood pressure",
"hook": "Blod + trykk.",
"noChild": true
},
{
"id": "operasjon",
"cat": "health",
"e": "",
"no": "operasjon",
"en": "surgery",
"hook": "Operasjon ≈ 'operation'.",
"noChild": true
},
{
"id": "røntgen",
"cat": "health",
"e": "",
"no": "røntgen",
"en": "x-ray",
"hook": "Røntgen.",
"noChild": true
},
{
"id": "legemiddel",
"cat": "health",
"e": "",
"no": "legemiddel",
"en": "drug / medication",
"hook": "Lege + middel.",
"noChild": true
},
{
"id": "klasserom",
"cat": "school",
"e": "",
"no": "klasserom",
"en": "classroom",
"hook": "Klasse + rom.",
"noChild": true
},
{
"id": "klasse",
"cat": "school",
"e": "",
"no": "klasse",
"en": "class",
"hook": "Klasse ≈ 'class'.",
"noChild": true
},
{
"id": "friminutt",
"cat": "school",
"e": "",
"no": "friminutt",
"en": "break time",
"hook": "Fri + minutt.",
"noChild": true
},
{
"id": "leksjon",
"cat": "school",
"e": "",
"no": "leksjon",
"en": "lesson",
"hook": "Leksjon ≈ 'lesson'.",
"noChild": true
},
{
"id": "lekse",
"cat": "school",
"e": "",
"no": "lekse",
"en": "homework",
"hook": "Lekse ≈ 'lesson'.",
"noChild": true
},
{
"id": "eksamen",
"cat": "school",
"e": "",
"no": "eksamen",
"en": "exam",
"hook": "Eksamen ≈ 'exam'.",
"noChild": true
},
{
"id": "karakter",
"cat": "school",
"e": "",
"no": "karakter",
"en": "grade",
"hook": "Karakter ≈ 'character'.",
"noChild": true
},
{
"id": "skolesekk",
"cat": "school",
"e": "",
"no": "skolesekk",
"en": "school bag",
"hook": "Skole + sekk."
},
{
"id": "blyant",
"cat": "school",
"e": "",
"no": "blyant",
"en": "pencil",
"hook": "Blyant ≈ 'blue-ant'."
},
{
"id": "penn",
"cat": "school",
"e": "",
"no": "penn",
"en": "pen",
"hook": "Penn ≈ 'pen'."
},
{
"id": "viskelær",
"cat": "school",
"e": "",
"no": "viskelær",
"en": "eraser",
"hook": "Viske + lær."
},
{
"id": "linjal",
"cat": "school",
"e": "",
"no": "linjal",
"en": "ruler",
"hook": "Linjal ≈ 'lineal'."
},
{
"id": "tusj",
"cat": "school",
"e": "",
"no": "tusj",
"en": "marker",
"hook": "Tusj ≈ 'tush'."
},
{
"id": "fargeblyant",
"cat": "school",
"e": "",
"no": "fargeblyant",
"en": "colored pencil",
"hook": "Farge + blyant."
},
{
"id": "skrivebok",
"cat": "school",
"e": "",
"no": "skrivebok",
"en": "notebook",
"hook": "Skrive + bok."
},
{
"id": "tavle",
"cat": "school",
"e": "",
"no": "tavle",
"en": "board",
"hook": "Tavle ≈ 'table'."
},
{
"id": "kritt",
"cat": "school",
"e": "",
"no": "kritt",
"en": "chalk",
"hook": "Kritt ≈ 'crit'."
},
{
"id": "pult",
"cat": "school",
"e": "",
"no": "pult",
"en": "desk",
"hook": "Pult ≈ 'pulpit'."
},
{
"id": "regne",
"cat": "school",
"e": "",
"no": "regne",
"en": "to calculate",
"hook": "Regne ≈ 'reckon'.",
"noChild": true
},
{
"id": "spørsmål",
"cat": "school",
"e": "",
"no": "spørsmål",
"en": "question",
"hook": "Spør + mål.",
"noChild": true
},
{
"id": "svar",
"cat": "school",
"e": "",
"no": "svar",
"en": "answer",
"hook": "Svar ≈ 'swer(e)'.",
"noChild": true
},
{
"id": "jobb",
"cat": "school",
"e": "",
"no": "jobb",
"en": "job / work",
"hook": "Jobb ≈ 'job'.",
"noChild": true
},
{
"id": "kontor",
"cat": "school",
"e": "",
"no": "kontor",
"en": "office",
"hook": "Kontor ≈ 'counter'.",
"noChild": true
},
{
"id": "avtale",
"cat": "school",
"e": "",
"no": "avtale",
"en": "appointment / deal",
"hook": "Av + tale.",
"noChild": true
},
{
"id": "kontrakt",
"cat": "school",
"e": "",
"no": "kontrakt",
"en": "contract",
"hook": "Kontrakt.",
"noChild": true
},
{
"id": "sykemelding",
"cat": "school",
"e": "",
"no": "sykemelding",
"en": "sick note",
"hook": "Syke + melding.",
"noChild": true
},
{
"id": "overtid",
"cat": "school",
"e": "",
"no": "overtid",
"en": "overtime",
"hook": "Over + tid.",
"noChild": true
},
{
"id": "frist",
"cat": "school",
"e": "",
"no": "frist",
"en": "deadline",
"hook": "Frist ≈ 'first' date.",
"noChild": true
},
{
"id": "oppgave",
"cat": "school",
"e": "",
"no": "oppgave",
"en": "task",
"hook": "Opp + gave.",
"noChild": true
},
{
"id": "prosjekt",
"cat": "school",
"e": "",
"no": "prosjekt",
"en": "project",
"hook": "Prosjekt.",
"noChild": true
},
{
"id": "rapport",
"cat": "school",
"e": "",
"no": "rapport",
"en": "report",
"hook": "Rapport.",
"noChild": true
},
{
"id": "presentasjon",
"cat": "school",
"e": "",
"no": "presentasjon",
"en": "presentation",
"hook": "Presentasjon.",
"noChild": true
},
{
"id": "arbeidsplass",
"cat": "school",
"e": "",
"no": "arbeidsplass",
"en": "workplace",
"hook": "Arbeid + plass.",
"noChild": true
},
{
"id": "lunsj",
"cat": "school",
"e": "",
"no": "lunsj",
"en": "lunch",
"hook": "Lunsj ≈ 'lunch'.",
"noChild": true
},
{
"id": "kaffepause",
"cat": "school",
"e": "",
"no": "kaffepause",
"en": "coffee break",
"hook": "Kaffe + pause.",
"noChild": true
},
{
"id": "fil",
"cat": "school",
"e": "",
"no": "fil",
"en": "file",
"hook": "Fil ≈ 'file'.",
"noChild": true
},
{
"id": "mappe",
"cat": "school",
"e": "",
"no": "mappe",
"en": "folder",
"hook": "Mappe ≈ 'map'.",
"noChild": true
},
{
"id": "nettverk",
"cat": "school",
"e": "",
"no": "nettverk",
"en": "network",
"hook": "Nett + verk.",
"noChild": true
},
{
"id": "vedlegg",
"cat": "school",
"e": "",
"no": "vedlegg",
"en": "attachment",
"hook": "Ved + legg.",
"noChild": true
},
{
"id": "videomøte",
"cat": "school",
"e": "",
"no": "videomøte",
"en": "video meeting",
"hook": "Video + møte.",
"noChild": true
},
{
"id": "hjemmekontor",
"cat": "school",
"e": "",
"no": "hjemmekontor",
"en": "home office",
"hook": "Hjemme + kontor.",
"noChild": true
},
{
"id": "stifter",
"cat": "school",
"e": "",
"no": "stifter",
"en": "stapler",
"hook": "Stifter."
},
{
"id": "kalender",
"cat": "school",
"e": "",
"no": "kalender",
"en": "calendar",
"hook": "Kalender."
},
{
"id": "søknad",
"cat": "school",
"e": "",
"no": "søknad",
"en": "application",
"hook": "Søk + nad.",
"noChild": true
},
{
"id": "intervju",
"cat": "school",
"e": "",
"no": "intervju",
"en": "interview",
"hook": "Intervju.",
"noChild": true
},
{
"id": "CV",
"cat": "school",
"e": "",
"no": "CV",
"en": "resume",
"hook": "CV: say-vay.",
"noChild": true
},
{
"id": "bedrift",
"cat": "school",
"e": "",
"no": "bedrift",
"en": "company",
"hook": "Be + drift: business.",
"noChild": true
},
{
"id": "ansatt",
"cat": "school",
"e": "",
"no": "ansatt",
"en": "employee",
"hook": "Ansatt: hired.",
"noChild": true
},
{
"id": "arbeidsgiver",
"cat": "school",
"e": "",
"no": "arbeidsgiver",
"en": "employer",
"hook": "Arbeid + giver.",
"noChild": true
},
{
"id": "timeplan",
"cat": "school",
"e": "",
"no": "timeplan",
"en": "timetable",
"hook": "Time + plan.",
"noChild": true
},
{
"id": "gymtime",
"cat": "school",
"e": "",
"no": "gymtime",
"en": "PE class",
"hook": "Gym + time.",
"noChild": true
},
{
"id": "musikktime",
"cat": "school",
"e": "",
"no": "musikktime",
"en": "music class",
"hook": "Musikk + time.",
"noChild": true
},
{
"id": "notat",
"cat": "school",
"e": "",
"no": "notat",
"en": "note",
"hook": "Notat ≈ 'note'.",
"noChild": true
},
{
"id": "mobil",
"cat": "school",
"e": "",
"no": "mobil",
"en": "mobile phone",
"hook": "Mobil."
},
{
"id": "bærbar",
"cat": "school",
"e": "",
"no": "bærbar",
"en": "laptop",
"hook": "Bær + bar: carry-able."
},
{
"id": "pause",
"cat": "school",
"e": "",
"no": "pause",
"en": "break",
"hook": "Pause.",
"noChild": true
},
{
"id": "referat",
"cat": "school",
"e": "",
"no": "referat",
"en": "minutes (of meeting)",
"hook": "Referat.",
"noChild": true
},
{
"id": "fagforening",
"cat": "school",
"e": "",
"no": "fagforening",
"en": "trade union",
"hook": "Fag + forening.",
"noChild": true
},
{
"id": "arbeidstid",
"cat": "school",
"e": "",
"no": "arbeidstid",
"en": "work hours",
"hook": "Arbeid + tid.",
"noChild": true
},
{
"id": "pensum",
"cat": "school",
"e": "",
"no": "pensum",
"en": "curriculum",
"hook": "Pensum.",
"noChild": true
},
{
"id": "tall",
"cat": "school",
"e": "",
"no": "tall",
"en": "number",
"hook": "Tall ≈ 'tall': a tall count.",
"noChild": true
},
{
"id": "vinkelhake",
"cat": "tools",
"e": "",
"no": "vinkelhake",
"en": "angle (square)",
"hook": "Sounds like 'vinkel' = angle.",
"noChild": true
},
{
"id": "krafse",
"cat": "tools",
"e": "",
"no": "krafse",
"en": "garden rake",
"hook": "Krafse ≈ 'scrape'.",
"noChild": true
},
{
"id": "plenklipper",
"cat": "tools",
"e": "",
"no": "plenklipper",
"en": "lawn mower",
"hook": "Plen = lawn, klipper = clipper."
},
{
"id": "motorsag",
"cat": "tools",
"e": "",
"no": "motorsag",
"en": "chainsaw",
"hook": "Motor + saw.",
"noChild": true
},
{
"id": "fres",
"cat": "tools",
"e": "",
"no": "fres",
"en": "router / cutter",
"hook": "Fres ≈ 'freeze' the wood into shape.",
"noChild": true
},
{
"id": "tollekniv",
"cat": "tools",
"e": "",
"no": "tollekniv",
"en": "carving knife",
"hook": "Tolle = whittle.",
"noChild": true
},
{
"id": "meisel",
"cat": "tools",
"e": "",
"no": "meisel",
"en": "chisel",
"hook": "Meisel ≈ 'my-sel'."
},
{
"id": "mutternøkkel",
"cat": "tools",
"e": "",
"no": "mutternøkkel",
"en": "socket wrench",
"hook": "Mutter = nut.",
"noChild": true
},
{
"id": "unbrakonøkkel",
"cat": "tools",
"e": "",
"no": "unbrakonøkkel",
"en": "hex key",
"hook": "Sounds like 'oon-BRAH-ko'.",
"noChild": true
},
{
"id": "fuktighetsmåler",
"cat": "tools",
"e": "",
"no": "fuktighetsmåler",
"en": "moisture meter",
"hook": "Måler = measurer.",
"noChild": true
},
{
"id": "lodd",
"cat": "tools",
"e": "",
"no": "lodd",
"en": "weight / plumb bob",
"hook": "Lodd ≈ 'load'.",
"noChild": true
},
{
"id": "spett",
"cat": "tools",
"e": "",
"no": "spett",
"en": "crowbar",
"hook": "Spett ≈ 'spit' the nails out."
},
{
"id": "kjetting",
"cat": "tools",
"e": "",
"no": "kjetting",
"en": "chain",
"hook": "Kjetting ≈ 'catching' chain."
},
{
"id": "hengelås",
"cat": "tools",
"e": "",
"no": "hengelås",
"en": "padlock",
"hook": "Hengende lås = hanging lock."
},
{
"id": "lås",
"cat": "tools",
"e": "",
"no": "lås",
"en": "lock",
"hook": "Lås ≈ 'loss' of access."
},
{
"id": "ledning",
"cat": "tools",
"e": "",
"no": "ledning",
"en": "wire / cord",
"hook": "Ledning = a lead.",
"noChild": true
},
{
"id": "skjøteledning",
"cat": "tools",
"e": "",
"no": "skjøteledning",
"en": "extension cord",
"hook": "Skjøte = join."
},
{
"id": "gaffateip",
"cat": "tools",
"e": "",
"no": "gaffateip",
"en": "duct tape",
"hook": "Gaffa tape is the name."
},
{
"id": "spikerpistol",
"cat": "tools",
"e": "",
"no": "spikerpistol",
"en": "nail gun",
"hook": "Spiker + pistol.",
"noChild": true
},
{
"id": "slipemaskin",
"cat": "tools",
"e": "",
"no": "slipemaskin",
"en": "sander",
"hook": "Slipe = sharpen/sand.",
"noChild": true
},
{
"id": "støvsuger",
"cat": "tools",
"e": "",
"no": "støvsuger",
"en": "vacuum cleaner",
"hook": "Støv = dust, suger = sucks."
},
{
"id": "ruller",
"cat": "tools",
"e": "",
"no": "ruller",
"en": "paint roller",
"hook": "Ruller = roller."
},
{
"id": "fuktmåler",
"cat": "tools",
"e": "",
"no": "fuktmåler",
"en": "moisture meter",
"hook": "Fukt = damp.",
"noChild": true
},
{
"id": "vinkelsliper",
"cat": "tools",
"e": "",
"no": "vinkelsliper",
"en": "angle grinder",
"hook": "Vinkel = angle.",
"noChild": true
},
{
"id": "loddsnor",
"cat": "tools",
"e": "",
"no": "loddsnor",
"en": "plumb line",
"hook": "Lodd + snor.",
"noChild": true
},
{
"id": "hullsag",
"cat": "tools",
"e": "",
"no": "hullsag",
"en": "hole saw",
"hook": "Hull = hole.",
"noChild": true
},
{
"id": "stiftsag",
"cat": "tools",
"e": "",
"no": "stiftsag",
"en": "jigsaw",
"hook": "Stift.",
"noChild": true
},
{
"id": "høvel",
"cat": "tools",
"e": "",
"no": "høvel",
"en": "plane",
"hook": "Høvel."
},
{
"id": "skrutvinge",
"cat": "tools",
"e": "",
"no": "skrutvinge",
"en": "clamp",
"hook": "Skrue."
},
{
"id": "jorda",
"cat": "space",
"e": "",
"no": "jorda",
"en": "the Earth",
"hook": "Jord = earth."
},
{
"id": "melkeveien",
"cat": "space",
"e": "",
"no": "melkeveien",
"en": "the Milky Way",
"hook": "Melk = milk, vei = way."
},
{
"id": "solformørkelse",
"cat": "space",
"e": "",
"no": "solformørkelse",
"en": "solar eclipse",
"hook": "Sol + eclipse."
},
{
"id": "solsystemet",
"cat": "space",
"e": "",
"no": "solsystemet",
"en": "the solar system",
"hook": "Sol + system."
},
{
"id": "univers",
"cat": "space",
"e": "",
"no": "univers",
"en": "universe",
"hook": "Univers ≈ universe.",
"noChild": true
},
{
"id": "bane",
"cat": "space",
"e": "",
"no": "bane",
"en": "orbit",
"hook": "Bane = track.",
"noChild": true
},
{
"id": "måneformørkelse",
"cat": "space",
"e": "",
"no": "måneformørkelse",
"en": "lunar eclipse",
"hook": "Måne + eclipse."
},
{
"id": "verdensrommet",
"cat": "space",
"e": "",
"no": "verdensrommet",
"en": "outer space",
"hook": "Verden = world, rom = space."
},
{
"id": "kratere",
"cat": "space",
"e": "",
"no": "kratere",
"en": "craters",
"hook": "Krater ≈ crater."
},
{
"id": "solstråle",
"cat": "space",
"e": "",
"no": "solstråle",
"en": "sunbeam",
"hook": "Stråle = ray."
},
{
"id": "mørkt hull",
"cat": "space",
"e": "",
"no": "mørkt hull",
"en": "black hole",
"hook": "Mørk = dark, hull = hole.",
"noChild": true
},
{
"id": "oksygen",
"cat": "space",
"e": "",
"no": "oksygen",
"en": "oxygen",
"hook": "Same as English.",
"noChild": true
},
{
"id": "sola",
"cat": "space",
"e": "",
"no": "sola",
"en": "the sun",
"hook": "Sol."
},
{
"id": "månen",
"cat": "space",
"e": "",
"no": "månen",
"en": "the moon",
"hook": "Måne."
},
{
"id": "stjernehimmel",
"cat": "space",
"e": "",
"no": "stjernehimmel",
"en": "starry sky",
"hook": "Stjerne + himmel."
},
{
"id": "meteor",
"cat": "space",
"e": "",
"no": "meteor",
"en": "meteor",
"hook": "Meteor."
},
{
"id": "meteoritt",
"cat": "space",
"e": "",
"no": "meteoritt",
"en": "meteorite",
"hook": "Meteoritt."
},
{
"id": "romferd",
"cat": "space",
"e": "",
"no": "romferd",
"en": "space flight",
"hook": "Ferd = trip.",
"noChild": true
},
{
"id": "månelanding",
"cat": "space",
"e": "",
"no": "månelanding",
"en": "moon landing",
"hook": "Landing."
},
{
"id": "romsonde",
"cat": "space",
"e": "",
"no": "romsonde",
"en": "space probe",
"hook": "Sonde."
},
{
"id": "rover",
"cat": "space",
"e": "",
"no": "rover",
"en": "rover",
"hook": "Rover."
},
{
"id": "oppskyting",
"cat": "space",
"e": "",
"no": "oppskyting",
"en": "launch",
"hook": "Opp + skyte."
},
{
"id": "solenergi",
"cat": "space",
"e": "",
"no": "solenergi",
"en": "solar energy",
"hook": "Sol + energi.",
"noChild": true
},
{
"id": "lysår",
"cat": "space",
"e": "",
"no": "lysår",
"en": "light-year",
"hook": "Lys + år.",
"noChild": true
},
{
"id": "solflekk",
"cat": "space",
"e": "",
"no": "solflekk",
"en": "sunspot",
"hook": "Flekk = spot."
},
{
"id": "ringene",
"cat": "space",
"e": "",
"no": "ringene",
"en": "the rings",
"hook": "Ring."
},
{
"id": "månelys",
"cat": "space",
"e": "",
"no": "månelys",
"en": "moonlight",
"hook": "Måne + lys."
},
{
"id": "stjernelys",
"cat": "space",
"e": "",
"no": "stjernelys",
"en": "starlight",
"hook": "Stjerne + lys."
},
{
"id": "dagslys",
"cat": "space",
"e": "",
"no": "dagslys",
"en": "daylight",
"hook": "Dag + lys."
},
{
"id": "mørketid",
"cat": "space",
"e": "",
"no": "mørketid",
"en": "dark season",
"hook": "Mørk + tid.",
"noChild": true
},
{
"id": "julenisse",
"cat": "jul",
"e": "",
"no": "julenisse",
"en": "Christmas gnome",
"hook": "Nisse = gnome."
},
{
"id": "julegave",
"cat": "jul",
"e": "",
"no": "julegave",
"en": "Christmas present",
"hook": "Gave = gift."
},
{
"id": "julepynt",
"cat": "jul",
"e": "",
"no": "julepynt",
"en": "Christmas decorations",
"hook": "Pynt = decor."
},
{
"id": "julekake",
"cat": "jul",
"e": "",
"no": "julekake",
"en": "Christmas cake",
"hook": "Kake = cake."
},
{
"id": "pepperkaker",
"cat": "jul",
"e": "",
"no": "pepperkaker",
"en": "gingerbread cookies",
"hook": "Pepper + kaker."
},
{
"id": "juleaften",
"cat": "jul",
"e": "",
"no": "juleaften",
"en": "Christmas Eve",
"hook": "Aften = evening.",
"noChild": true
},
{
"id": "førjul",
"cat": "jul",
"e": "",
"no": "førjul",
"en": "the days before Christmas",
"hook": "Før = before.",
"noChild": true
},
{
"id": "adventskalender",
"cat": "jul",
"e": "",
"no": "adventskalender",
"en": "advent calendar",
"hook": "Same idea as English."
},
{
"id": "adventslys",
"cat": "jul",
"e": "",
"no": "adventslys",
"en": "advent candle",
"hook": "Lys = light."
},
{
"id": "lussekatt",
"cat": "jul",
"e": "",
"no": "lussekatt",
"en": "saffron bun",
"hook": "Lusse + cat, a Lucia bun."
},
{
"id": "risengrynsgrøt",
"cat": "jul",
"e": "",
"no": "risengrynsgrøt",
"en": "rice porridge",
"hook": "Risengryn = rice grains."
},
{
"id": "pinnekjøtt",
"cat": "jul",
"e": "",
"no": "pinnekjøtt",
"en": "cured lamb ribs",
"hook": "Pinne = stick, kjøtt = meat."
},
{
"id": "lutefisk",
"cat": "jul",
"e": "",
"no": "lutefisk",
"en": "lye-cured fish",
"hook": "Lutefisk is the name."
},
{
"id": "medisterkaker",
"cat": "jul",
"e": "",
"no": "medisterkaker",
"en": "pork patties",
"hook": "Medister = sausage meat.",
"noChild": true
},
{
"id": "multekrem",
"cat": "jul",
"e": "",
"no": "multekrem",
"en": "cloudberry cream",
"hook": "Multe = cloudberry."
},
{
"id": "marsipan",
"cat": "jul",
"e": "",
"no": "marsipan",
"en": "marzipan",
"hook": "Marsipan ≈ marzipan."
},
{
"id": "glögg",
"cat": "jul",
"e": "",
"no": "glögg",
"en": "mulled wine",
"hook": "Glögg is Scandinavian.",
"noChild": true
},
{
"id": "juleøl",
"cat": "jul",
"e": "",
"no": "juleøl",
"en": "Christmas beer",
"hook": "Øl = beer.",
"noChild": true
},
{
"id": "brus",
"cat": "jul",
"e": "",
"no": "brus",
"en": "soda",
"hook": "Brus = fizz."
},
{
"id": "stjerne på treet",
"cat": "jul",
"e": "",
"no": "stjerne på treet",
"en": "star on the tree",
"hook": "Stjerne = star."
},
{
"id": "slede",
"cat": "jul",
"e": "",
"no": "slede",
"en": "sleigh",
"hook": "Slede ≈ sled."
},
{
"id": "nyttår",
"cat": "jul",
"e": "",
"no": "nyttår",
"en": "New Year",
"hook": "Nytt + år.",
"noChild": true
},
{
"id": "nyttårsaften",
"cat": "jul",
"e": "",
"no": "nyttårsaften",
"en": "New Year's Eve",
"hook": "Aften = evening.",
"noChild": true
},
{
"id": "fyrverkeri",
"cat": "jul",
"e": "",
"no": "fyrverkeri",
"en": "fireworks",
"hook": "Fyr = fire, verk = work."
},
{
"id": "godt nyttår!",
"cat": "jul",
"e": "",
"no": "godt nyttår!",
"en": "Happy New Year!",
"hook": "God + nytt år.",
"noChild": true
},
{
"id": "pakkepapir",
"cat": "jul",
"e": "",
"no": "pakkepapir",
"en": "wrapping paper",
"hook": "Pakke = parcel."
},
{
"id": "sløyfeband",
"cat": "jul",
"e": "",
"no": "sløyfeband",
"en": "ribbon",
"hook": "Sløyfe = bow."
},
{
"id": "stearinlys",
"cat": "jul",
"e": "",
"no": "stearinlys",
"en": "candle",
"hook": "Stearin = wax."
},
{
"id": "tomten",
"cat": "jul",
"e": "",
"no": "tomten",
"en": "Santa / the gnome",
"hook": "Tomte = tomte."
},
{
"id": "juletid",
"cat": "jul",
"e": "",
"no": "juletid",
"en": "Christmas time",
"hook": "Jul + tid.",
"noChild": true
},
{
"id": "bare bra",
"cat": "daily",
"e": "",
"no": "bare bra",
"en": "just fine",
"hook": "Bare = just, bra = good.",
"noChild": true
},
{
"id": "ha det bra",
"cat": "daily",
"e": "",
"no": "ha det bra",
"en": "goodbye",
"hook": "Ha det bra.",
"noChild": true
},
{
"id": "vi ses",
"cat": "daily",
"e": "",
"no": "vi ses",
"en": "see you",
"hook": "Ses = see each other.",
"noChild": true
},
{
"id": "beklager",
"cat": "daily",
"e": "",
"no": "beklager",
"en": "sorry",
"hook": "Beklager ≈ regrets.",
"noChild": true
},
{
"id": "ingen årsak",
"cat": "daily",
"e": "",
"no": "ingen årsak",
"en": "you're welcome",
"hook": "Ingen = no, årsak = cause.",
"noChild": true
},
{
"id": "sikkert",
"cat": "daily",
"e": "",
"no": "sikkert",
"en": "sure / certainly",
"hook": "Sikker = safe.",
"noChild": true
},
{
"id": "akkurat",
"cat": "daily",
"e": "",
"no": "akkurat",
"en": "exactly",
"hook": "Akkurat ≈ accurate.",
"noChild": true
},
{
"id": "jeg forstår",
"cat": "daily",
"e": "",
"no": "jeg forstår",
"en": "I understand",
"hook": "Forstår ≈ understand.",
"noChild": true
},
{
"id": "nå",
"cat": "daily",
"e": "",
"no": "nå",
"en": "now",
"hook": "Nå ≈ now.",
"noChild": true
},
{
"id": "senere",
"cat": "daily",
"e": "",
"no": "senere",
"en": "later",
"hook": "Sen = late.",
"noChild": true
},
{
"id": "snart",
"cat": "daily",
"e": "",
"no": "snart",
"en": "soon",
"hook": "Snart ≈ 'snart'.",
"noChild": true
},
{
"id": "alltid",
"cat": "daily",
"e": "",
"no": "alltid",
"en": "always",
"hook": "Alle + tid.",
"noChild": true
},
{
"id": "aldri",
"cat": "daily",
"e": "",
"no": "aldri",
"en": "never",
"hook": "Aldri ≈ 'all-dree'.",
"noChild": true
},
{
"id": "noen ganger",
"cat": "daily",
"e": "",
"no": "noen ganger",
"en": "sometimes",
"hook": "Noen = some, ganger = times.",
"noChild": true
},
{
"id": "ofte",
"cat": "daily",
"e": "",
"no": "ofte",
"en": "often",
"hook": "Ofte ≈ often.",
"noChild": true
},
{
"id": "kjempefint",
"cat": "daily",
"e": "",
"no": "kjempefint",
"en": "really nice",
"hook": "Kjempe = giant.",
"noChild": true
},
{
"id": "ikke noe problem",
"cat": "daily",
"e": "",
"no": "ikke noe problem",
"en": "no problem",
"hook": "Problem = problem.",
"noChild": true
},
{
"id": "vent litt",
"cat": "daily",
"e": "",
"no": "vent litt",
"en": "wait a moment",
"hook": "Vent = wait.",
"noChild": true
},
{
"id": "jeg har det bra",
"cat": "daily",
"e": "",
"no": "jeg har det bra",
"en": "I'm doing well",
"hook": "Har = have.",
"noChild": true
},
{
"id": "hei hei",
"cat": "daily",
"e": "",
"no": "hei hei",
"en": "bye bye",
"hook": "Hei hei.",
"noChild": true
},
{
"id": "hallo",
"cat": "daily",
"e": "",
"no": "hallo",
"en": "hello",
"hook": "Hallo.",
"noChild": true
},
{
"id": "morn",
"cat": "daily",
"e": "",
"no": "morn",
"en": "hi (casual)",
"hook": "Morn.",
"noChild": true
},
{
"id": "god helg",
"cat": "daily",
"e": "",
"no": "god helg",
"en": "have a good weekend",
"hook": "Helg.",
"noChild": true
},
{
"id": "sjelden",
"cat": "daily",
"e": "",
"no": "sjelden",
"en": "rarely",
"hook": "Sjelden.",
"noChild": true
},
{
"id": "jeg trenger hjelp",
"cat": "daily",
"e": "",
"no": "jeg trenger hjelp",
"en": "I need help",
"hook": "Trenger.",
"noChild": true
},
{
"id": "ikke så verst",
"cat": "daily",
"e": "",
"no": "ikke så verst",
"en": "not so bad",
"hook": "Verst = worst.",
"noChild": true
},
{
"id": "hva skjer?",
"cat": "daily",
"e": "",
"no": "hva skjer?",
"en": "what's up?",
"hook": "Skjer = happens.",
"noChild": true
},
{
"id": "unnskyld meg",
"cat": "daily",
"e": "",
"no": "unnskyld meg",
"en": "excuse me",
"hook": "Unn.",
"noChild": true
},
{
"id": "hva sa du?",
"cat": "daily",
"e": "",
"no": "hva sa du?",
"en": "what did you say?",
"hook": "Sa.",
"noChild": true
},
{
"id": "hvor mye?",
"cat": "daily",
"e": "",
"no": "hvor mye?",
"en": "how much?",
"hook": "Mye.",
"noChild": true
},
{
"id": "sjalu",
"cat": "feelings",
"e": "",
"no": "sjalu",
"en": "jealous",
"hook": "Sjalu ≈ jealous.",
"noChild": true
},
{
"id": "alene",
"cat": "feelings",
"e": "",
"no": "alene",
"en": "alone",
"hook": "Alene ≈ alone.",
"noChild": true
},
{
"id": "tålmodig",
"cat": "feelings",
"e": "",
"no": "tålmodig",
"en": "patient",
"hook": "Tål = tolerate.",
"noChild": true
},
{
"id": "utålmodig",
"cat": "feelings",
"e": "",
"no": "utålmodig",
"en": "impatient",
"hook": "U + tålmodig.",
"noChild": true
},
{
"id": "skuffet",
"cat": "feelings",
"e": "",
"no": "skuffet",
"en": "disappointed",
"hook": "Skuffet ≈ shuffled.",
"noChild": true
},
{
"id": "fornærmet",
"cat": "feelings",
"e": "",
"no": "fornærmet",
"en": "insulted",
"hook": "For + nærme.",
"noChild": true
},
{
"id": "lei",
"cat": "feelings",
"e": "",
"no": "lei",
"en": "fed up / bored",
"hook": "Lei ≈ lay.",
"noChild": true
},
{
"id": "kjedelig",
"cat": "feelings",
"e": "",
"no": "kjedelig",
"en": "boring",
"hook": "Kjede = bore.",
"noChild": true
},
{
"id": "bekymring",
"cat": "feelings",
"e": "",
"no": "bekymring",
"en": "worry",
"hook": "Bekymre = to worry.",
"noChild": true
},
{
"id": "glede",
"cat": "feelings",
"e": "",
"no": "glede",
"en": "joy",
"hook": "Glede ≈ glad.",
"noChild": true
},
{
"id": "sorg",
"cat": "feelings",
"e": "",
"no": "sorg",
"en": "grief",
"hook": "Sorg ≈ sorrow.",
"noChild": true
},
{
"id": "frykt",
"cat": "feelings",
"e": "",
"no": "frykt",
"en": "fear",
"hook": "Frykt ≈ fright.",
"noChild": true
},
{
"id": "sinne",
"cat": "feelings",
"e": "",
"no": "sinne",
"en": "anger",
"hook": "Sinne ≈ sin.",
"noChild": true
},
{
"id": "tillit",
"cat": "feelings",
"e": "",
"no": "tillit",
"en": "trust",
"hook": "Til + lit.",
"noChild": true
},
{
"id": "håp",
"cat": "feelings",
"e": "",
"no": "håp",
"en": "hope",
"hook": "Håp ≈ hope.",
"noChild": true
},
{
"id": "anger",
"cat": "feelings",
"e": "",
"no": "anger",
"en": "regret",
"hook": "Anger ≈ anger.",
"noChild": true
},
{
"id": "mot",
"cat": "feelings",
"e": "",
"no": "mot",
"en": "courage",
"hook": "Mot ≈ mood.",
"noChild": true
},
{
"id": "stress",
"cat": "feelings",
"e": "",
"no": "stress",
"en": "stress",
"hook": "Same as English.",
"noChild": true
},
{
"id": "avslappet",
"cat": "feelings",
"e": "",
"no": "avslappet",
"en": "relaxed",
"hook": "Av + slappet.",
"noChild": true
},
{
"id": "begeistret",
"cat": "feelings",
"e": "",
"no": "begeistret",
"en": "thrilled",
"hook": "Begeistret ≈ spirited.",
"noChild": true
},
{
"id": "utrygg",
"cat": "feelings",
"e": "",
"no": "utrygg",
"en": "unsafe",
"hook": "U + trygg.",
"noChild": true
},
{
"id": "trygg",
"cat": "feelings",
"e": "",
"no": "trygg",
"en": "safe",
"hook": "Trygg.",
"noChild": true
},
{
"id": "oppgitt",
"cat": "feelings",
"e": "",
"no": "oppgitt",
"en": "exasperated",
"hook": "Oppgitt.",
"noChild": true
},
{
"id": "lettet",
"cat": "feelings",
"e": "",
"no": "lettet",
"en": "relieved",
"hook": "Lettet.",
"noChild": true
},
{
"id": "ydmyk",
"cat": "feelings",
"e": "",
"no": "ydmyk",
"en": "humble",
"hook": "Ydmyk.",
"noChild": true
},
{
"id": "selvsikker",
"cat": "feelings",
"e": "",
"no": "selvsikker",
"en": "confident",
"hook": "Selv + sikker.",
"noChild": true
},
{
"id": "usikker",
"cat": "feelings",
"e": "",
"no": "usikker",
"en": "unsure",
"hook": "U + sikker.",
"noChild": true
},
{
"id": "sårbar",
"cat": "feelings",
"e": "",
"no": "sårbar",
"en": "vulnerable",
"hook": "Sår + bar.",
"noChild": true
},
{
"id": "utmattet",
"cat": "feelings",
"e": "",
"no": "utmattet",
"en": "exhausted",
"hook": "Ut + matt.",
"noChild": true
},
{
"id": "irritert",
"cat": "feelings",
"e": "",
"no": "irritert",
"en": "irritated",
"hook": "Irritert.",
"noChild": true
},
{
"id": "rømme",
"cat": "food",
"e": "",
"no": "rømme",
"en": "sour cream",
"hook": "Rømme."
},
{
"id": "svin",
"cat": "food",
"e": "",
"no": "svin",
"en": "pork",
"hook": "Svin = swine."
},
{
"id": "skinke",
"cat": "food",
"e": "",
"no": "skinke",
"en": "ham",
"hook": "Skinke ≈ skin."
},
{
"id": "torsk",
"cat": "food",
"e": "",
"no": "torsk",
"en": "cod",
"hook": "Torsk."
},
{
"id": "reker",
"cat": "food",
"e": "",
"no": "reker",
"en": "shrimp",
"hook": "Reker."
},
{
"id": "poteter",
"cat": "food",
"e": "",
"no": "poteter",
"en": "potatoes",
"hook": "Poteter."
},
{
"id": "løk",
"cat": "food",
"e": "",
"no": "løk",
"en": "onion",
"hook": "Løk."
},
{
"id": "salat",
"cat": "food",
"e": "",
"no": "salat",
"en": "salad",
"hook": "Salat."
},
{
"id": "iskrem",
"cat": "food",
"e": "",
"no": "iskrem",
"en": "ice cream",
"hook": "Is + krem."
},
{
"id": "pepper",
"cat": "food",
"e": "",
"no": "pepper",
"en": "pepper",
"hook": "Same."
},
{
"id": "saft",
"cat": "food",
"e": "",
"no": "saft",
"en": "juice",
"hook": "Saft."
},
{
"id": "kaffe",
"cat": "food",
"e": "",
"no": "kaffe",
"en": "coffee",
"hook": "Kaffe."
},
{
"id": "te",
"cat": "food",
"e": "",
"no": "te",
"en": "tea",
"hook": "Te."
},
{
"id": "svinekjøtt",
"cat": "food",
"e": "",
"no": "svinekjøtt",
"en": "pork",
"hook": "Svin + kjøtt."
},
{
"id": "oksekjøtt",
"cat": "food",
"e": "",
"no": "oksekjøtt",
"en": "beef",
"hook": "Okse = ox."
},
{
"id": "lam",
"cat": "food",
"e": "",
"no": "lam",
"en": "lamb",
"hook": "Lam."
},
{
"id": "bacon",
"cat": "food",
"e": "",
"no": "bacon",
"en": "bacon",
"hook": "Bacon."
},
{
"id": "ørret",
"cat": "food",
"e": "",
"no": "ørret",
"en": "trout",
"hook": "Ørret."
},
{
"id": "sild",
"cat": "food",
"e": "",
"no": "sild",
"en": "herring",
"hook": "Sild."
},
{
"id": "makrell",
"cat": "food",
"e": "",
"no": "makrell",
"en": "mackerel",
"hook": "Makrell."
},
{
"id": "spekemat",
"cat": "food",
"e": "",
"no": "spekemat",
"en": "cured meats",
"hook": "Speke.",
"noChild": true
},
{
"id": "lapskaus",
"cat": "food",
"e": "",
"no": "lapskaus",
"en": "stew",
"hook": "Lapskaus."
},
{
"id": "knekkebrød",
"cat": "food",
"e": "",
"no": "knekkebrød",
"en": "crispbread",
"hook": "Knekke."
},
{
"id": "rundstykke",
"cat": "food",
"e": "",
"no": "rundstykke",
"en": "bread roll",
"hook": "Rund."
},
{
"id": "pålegg",
"cat": "food",
"e": "",
"no": "pålegg",
"en": "sandwich topping",
"hook": "På + legg.",
"noChild": true
},
{
"id": "leverpostei",
"cat": "food",
"e": "",
"no": "leverpostei",
"en": "liver pâté",
"hook": "Lever."
},
{
"id": "kaviar",
"cat": "food",
"e": "",
"no": "kaviar",
"en": "caviar spread",
"hook": "Kaviar."
},
{
"id": "havregrøt",
"cat": "food",
"e": "",
"no": "havregrøt",
"en": "oatmeal",
"hook": "Havre."
},
{
"id": "müsli",
"cat": "food",
"e": "",
"no": "müsli",
"en": "muesli",
"hook": "Müsli."
},
{
"id": "cornflakes",
"cat": "food",
"e": "",
"no": "cornflakes",
"en": "cornflakes",
"hook": "Same."
},
{
"id": "ladekabel",
"cat": "tech",
"e": "",
"no": "ladekabel",
"en": "charging cable",
"hook": "Lade = charge."
},
{
"id": "nettside",
"cat": "tech",
"e": "",
"no": "nettside",
"en": "website",
"hook": "Nett + side.",
"noChild": true
},
{
"id": "nettleser",
"cat": "tech",
"e": "",
"no": "nettleser",
"en": "web browser",
"hook": "Leser = reader.",
"noChild": true
},
{
"id": "epost",
"cat": "tech",
"e": "",
"no": "epost",
"en": "email",
"hook": "E-post.",
"noChild": true
},
{
"id": "bruker",
"cat": "tech",
"e": "",
"no": "bruker",
"en": "user",
"hook": "Bruke = use.",
"noChild": true
},
{
"id": "konto",
"cat": "tech",
"e": "",
"no": "konto",
"en": "account",
"hook": "Konto.",
"noChild": true
},
{
"id": "programvare",
"cat": "tech",
"e": "",
"no": "programvare",
"en": "software",
"hook": "Program + vare.",
"noChild": true
},
{
"id": "maskinvare",
"cat": "tech",
"e": "",
"no": "maskinvare",
"en": "hardware",
"hook": "Maskin + vare.",
"noChild": true
},
{
"id": "nedlasting",
"cat": "tech",
"e": "",
"no": "nedlasting",
"en": "download",
"hook": "Ned = down.",
"noChild": true
},
{
"id": "opplasting",
"cat": "tech",
"e": "",
"no": "opplasting",
"en": "upload",
"hook": "Opp = up.",
"noChild": true
},
{
"id": "wifi",
"cat": "tech",
"e": "",
"no": "wifi",
"en": "wifi",
"hook": "Same.",
"noChild": true
},
{
"id": "trådløs",
"cat": "tech",
"e": "",
"no": "trådløs",
"en": "wireless",
"hook": "Tråd = thread.",
"noChild": true
},
{
"id": "film",
"cat": "tech",
"e": "",
"no": "film",
"en": "movie",
"hook": "Film."
},
{
"id": "tv",
"cat": "tech",
"e": "",
"no": "tv",
"en": "TV",
"hook": "TV."
},
{
"id": "søk",
"cat": "tech",
"e": "",
"no": "søk",
"en": "search",
"hook": "Søk.",
"noChild": true
},
{
"id": "skjermbilde",
"cat": "tech",
"e": "",
"no": "skjermbilde",
"en": "screenshot",
"hook": "Skjerm + bilde.",
"noChild": true
},
{
"id": "dataspill",
"cat": "tech",
"e": "",
"no": "dataspill",
"en": "computer game",
"hook": "Data + spill."
},
{
"id": "smarttelefon",
"cat": "tech",
"e": "",
"no": "smarttelefon",
"en": "smartphone",
"hook": "Smart."
},
{
"id": "smartklokke",
"cat": "tech",
"e": "",
"no": "smartklokke",
"en": "smartwatch",
"hook": "Klokke."
},
{
"id": "minnepinne",
"cat": "tech",
"e": "",
"no": "minnepinne",
"en": "USB stick",
"hook": "Minne."
},
{
"id": "harddisk",
"cat": "tech",
"e": "",
"no": "harddisk",
"en": "hard drive",
"hook": "Hard + disk."
},
{
"id": "skanner",
"cat": "tech",
"e": "",
"no": "skanner",
"en": "scanner",
"hook": "Skanner."
},
{
"id": "projektor",
"cat": "tech",
"e": "",
"no": "projektor",
"en": "projector",
"hook": "Projektor."
},
{
"id": "ladeport",
"cat": "tech",
"e": "",
"no": "ladeport",
"en": "charging port",
"hook": "Port.",
"noChild": true
},
{
"id": "strømbryter",
"cat": "tech",
"e": "",
"no": "strømbryter",
"en": "power switch",
"hook": "Bryter."
},
{
"id": "sikkerhetskopi",
"cat": "tech",
"e": "",
"no": "sikkerhetskopi",
"en": "backup",
"hook": "Sikker + kopi.",
"noChild": true
},
{
"id": "brannmur",
"cat": "tech",
"e": "",
"no": "brannmur",
"en": "firewall",
"hook": "Brann + mur.",
"noChild": true
},
{
"id": "ektemann",
"cat": "love",
"e": "",
"no": "ektemann",
"en": "husband",
"hook": "Ekte + mann.",
"noChild": true
},
{
"id": "forlovet",
"cat": "love",
"e": "",
"no": "forlovet",
"en": "engaged",
"hook": "For + lovet.",
"noChild": true
},
{
"id": "vennlig",
"cat": "love",
"e": "",
"no": "vennlig",
"en": "friendly",
"hook": "Venn = friend.",
"noChild": true
},
{
"id": "omtenksom",
"cat": "love",
"e": "",
"no": "omtenksom",
"en": "thoughtful",
"hook": "Om + tenk.",
"noChild": true
},
{
"id": "raus",
"cat": "love",
"e": "",
"no": "raus",
"en": "generous",
"hook": "Raus.",
"noChild": true
},
{
"id": "tilgi",
"cat": "love",
"e": "",
"no": "tilgi",
"en": "to forgive",
"hook": "Til + gi.",
"noChild": true
},
{
"id": "tilgivelse",
"cat": "love",
"e": "",
"no": "tilgivelse",
"en": "forgiveness",
"hook": "Tilgi.",
"noChild": true
},
{
"id": "respekt",
"cat": "love",
"e": "",
"no": "respekt",
"en": "respect",
"hook": "Respekt.",
"noChild": true
},
{
"id": "trygghet",
"cat": "love",
"e": "",
"no": "trygghet",
"en": "safety",
"hook": "Trygg + het.",
"noChild": true
},
{
"id": "hjertelig",
"cat": "love",
"e": "",
"no": "hjertelig",
"en": "heartfelt",
"hook": "Hjerte.",
"noChild": true
},
{
"id": "blomsterbukett",
"cat": "love",
"e": "",
"no": "blomsterbukett",
"en": "bouquet",
"hook": "Blomster."
},
{
"id": "overraskelse",
"cat": "love",
"e": "",
"no": "overraskelse",
"en": "surprise",
"hook": "Over + rask.",
"noChild": true
},
{
"id": "savn",
"cat": "love",
"e": "",
"no": "savn",
"en": "longing / missing",
"hook": "Savn.",
"noChild": true
},
{
"id": "kjæresten min",
"cat": "love",
"e": "",
"no": "kjæresten min",
"en": "my partner",
"hook": "Min.",
"noChild": true
},
{
"id": "elskling",
"cat": "love",
"e": "",
"no": "elskling",
"en": "darling",
"hook": "Elske.",
"noChild": true
},
{
"id": "omtanke",
"cat": "love",
"e": "",
"no": "omtanke",
"en": "consideration",
"hook": "Om + tanke.",
"noChild": true
},
{
"id": "hjelpsom",
"cat": "love",
"e": "",
"no": "hjelpsom",
"en": "helpful",
"hook": "Hjelp.",
"noChild": true
},
{
"id": "ærlig",
"cat": "love",
"e": "",
"no": "ærlig",
"en": "honest",
"hook": "Ærlig.",
"noChild": true
},
{
"id": "hyggelig",
"cat": "love",
"e": "",
"no": "hyggelig",
"en": "nice / pleasant",
"hook": "Hygge.",
"noChild": true
},
{
"id": "hygge",
"cat": "love",
"e": "",
"no": "hygge",
"en": "cozy time",
"hook": "Hygge.",
"noChild": true
},
{
"id": "ekte",
"cat": "love",
"e": "",
"no": "ekte",
"en": "real / genuine",
"hook": "Ekte.",
"noChild": true
},
{
"id": "gaveeske",
"cat": "love",
"e": "",
"no": "gaveeske",
"en": "gift box",
"hook": "Gave + eske."
},
{
"id": "tålmodighet",
"cat": "love",
"e": "",
"no": "tålmodighet",
"en": "patience",
"hook": "Tål.",
"noChild": true
},
{
"id": "omfavne",
"cat": "love",
"e": "",
"no": "omfavne",
"en": "to embrace",
"hook": "Fav.",
"noChild": true
},
{
"id": "kjærtegn",
"cat": "love",
"e": "",
"no": "kjærtegn",
"en": "caress",
"hook": "Kjær.",
"noChild": true
},
{
"id": "støtte",
"cat": "love",
"e": "",
"no": "støtte",
"en": "support",
"hook": "Støtte.",
"noChild": true
},
{
"id": "glede deg",
"cat": "love",
"e": "",
"no": "glede deg",
"en": "enjoy / look forward",
"hook": "Glede.",
"noChild": true
},
{
"id": "ta vare på",
"cat": "love",
"e": "",
"no": "ta vare på",
"en": "to look after",
"hook": "Vare.",
"noChild": true
},
{
"id": "dele",
"cat": "love",
"e": "",
"no": "dele",
"en": "to share",
"hook": "Dele.",
"noChild": true
},
{
"id": "vippe",
"cat": "kids",
"e": "",
"no": "vippe",
"en": "seesaw",
"hook": "Vippe."
},
{
"id": "lego",
"cat": "kids",
"e": "",
"no": "lego",
"en": "Lego",
"hook": "Same."
},
{
"id": "tegning",
"cat": "kids",
"e": "",
"no": "tegning",
"en": "drawing",
"hook": "Tegne = draw."
},
{
"id": "sang",
"cat": "kids",
"e": "",
"no": "sang",
"en": "song",
"hook": "Sang.",
"noChild": true
},
{
"id": "dans",
"cat": "kids",
"e": "",
"no": "dans",
"en": "dance",
"hook": "Dans.",
"noChild": true
},
{
"id": "tre-hjulssykkel",
"cat": "kids",
"e": "",
"no": "tre-hjulssykkel",
"en": "tricycle",
"hook": "Tre + hjul."
},
{
"id": "dress",
"cat": "kids",
"e": "",
"no": "dress",
"en": "snowsuit",
"hook": "Dress."
},
{
"id": "tåteflaske",
"cat": "kids",
"e": "",
"no": "tåteflaske",
"en": "baby bottle",
"hook": "Tåte."
},
{
"id": "lekekamerat",
"cat": "kids",
"e": "",
"no": "lekekamerat",
"en": "playmate",
"hook": "Leke + kamerat.",
"noChild": true
},
{
"id": "tøyelefant",
"cat": "kids",
"e": "",
"no": "tøyelefant",
"en": "stuffed elephant",
"hook": "Tøy."
},
{
"id": "tegnefilm",
"cat": "kids",
"e": "",
"no": "tegnefilm",
"en": "cartoon",
"hook": "Tegne + film."
},
{
"id": "fingermaling",
"cat": "kids",
"e": "",
"no": "fingermaling",
"en": "finger paint",
"hook": "Finger."
},
{
"id": "modellering",
"cat": "kids",
"e": "",
"no": "modellering",
"en": "play dough",
"hook": "Modell."
},
{
"id": "leire",
"cat": "kids",
"e": "",
"no": "leire",
"en": "clay",
"hook": "Leire."
},
{
"id": "perler",
"cat": "kids",
"e": "",
"no": "perler",
"en": "beads",
"hook": "Perle."
},
{
"id": "skoleveske",
"cat": "kids",
"e": "",
"no": "skoleveske",
"en": "school bag",
"hook": "Skole."
},
{
"id": "sekk",
"cat": "kids",
"e": "",
"no": "sekk",
"en": "bag",
"hook": "Sekk."
},
{
"id": "bamsebjørn",
"cat": "kids",
"e": "",
"no": "bamsebjørn",
"en": "teddy",
"hook": "Bamse."
},
{
"id": "tåsko",
"cat": "kids",
"e": "",
"no": "tåsko",
"en": "slippers",
"hook": "Tå."
},
{
"id": "spøkelse",
"cat": "kids",
"e": "",
"no": "spøkelse",
"en": "ghost",
"hook": "Spøk."
},
{
"id": "tryllekunst",
"cat": "kids",
"e": "",
"no": "tryllekunst",
"en": "magic trick",
"hook": "Trylle.",
"noChild": true
},
{
"id": "karusell",
"cat": "kids",
"e": "",
"no": "karusell",
"en": "carousel",
"hook": "Karusell."
},
{
"id": "tivoli",
"cat": "kids",
"e": "",
"no": "tivoli",
"en": "amusement park",
"hook": "Tivoli."
},
{
"id": "sirkus",
"cat": "kids",
"e": "",
"no": "sirkus",
"en": "circus",
"hook": "Sirkus."
},
{
"id": "klovn",
"cat": "kids",
"e": "",
"no": "klovn",
"en": "clown",
"hook": "Klovn."
},
{
"id": "svigerfar",
"cat": "family",
"e": "",
"no": "svigerfar",
"en": "father-in-law",
"hook": "Svige sounds like 'sweeger': the dad you got by marriage.",
"noChild": true
},
{
"id": "svigerdatter",
"cat": "family",
"e": "",
"no": "svigerdatter",
"en": "daughter-in-law",
"hook": "Sviger + datter: a daughter you got by marriage.",
"noChild": true
},
{
"id": "svigersønn",
"cat": "family",
"e": "",
"no": "svigersønn",
"en": "son-in-law",
"hook": "Sviger + sønn: a son you got by marriage.",
"noChild": true
},
{
"id": "svoger",
"cat": "family",
"e": "",
"no": "svoger",
"en": "brother-in-law",
"hook": "Svoger sounds like 'swoh-ger': a brother by marriage.",
"noChild": true
},
{
"id": "svigerinne",
"cat": "family",
"e": "",
"no": "svigerinne",
"en": "sister-in-law",
"hook": "Svoger's female twin word, ending in -inne.",
"noChild": true
},
{
"id": "stefar",
"cat": "family",
"e": "",
"no": "stefar",
"en": "stepfather",
"hook": "Ste- is 'step': a step-dad.",
"noChild": true
},
{
"id": "stemor",
"cat": "family",
"e": "",
"no": "stemor",
"en": "stepmother",
"hook": "Ste- is 'step': a step-mom.",
"noChild": true
},
{
"id": "stebarn",
"cat": "family",
"e": "",
"no": "stebarn",
"en": "stepchild",
"hook": "Ste + barn: a step kid.",
"noChild": true
},
{
"id": "halvbror",
"cat": "family",
"e": "",
"no": "halvbror",
"en": "half brother",
"hook": "Halv is 'half', bror is 'brother'.",
"noChild": true
},
{
"id": "halvsøster",
"cat": "family",
"e": "",
"no": "halvsøster",
"en": "half sister",
"hook": "Halv is 'half', søster is 'sister'.",
"noChild": true
},
{
"id": "adoptivbarn",
"cat": "family",
"e": "",
"no": "adoptivbarn",
"en": "adopted child",
"hook": "Looks like 'adoptive child'.",
"noChild": true
},
{
"id": "ektefelle",
"cat": "family",
"e": "",
"no": "ektefelle",
"en": "spouse",
"hook": "Ekte means 'real', felle 'mate': your real partner.",
"noChild": true
},
{
"id": "samboer",
"cat": "family",
"e": "",
"no": "samboer",
"en": "live-in partner",
"hook": "Sam + bo: 'together-living'.",
"noChild": true
},
{
"id": "brud",
"cat": "family",
"e": "",
"no": "brud",
"en": "bride",
"hook": "Brud sounds like 'brood': the bride.",
"noChild": true
},
{
"id": "brudgom",
"cat": "family",
"e": "",
"no": "brudgom",
"en": "groom",
"hook": "Brud + gom: the bride's partner.",
"noChild": true
},
{
"id": "gudfar",
"cat": "family",
"e": "",
"no": "gudfar",
"en": "godfather",
"hook": "Gud + far: 'God father'.",
"noChild": true
},
{
"id": "gudmor",
"cat": "family",
"e": "",
"no": "gudmor",
"en": "godmother",
"hook": "Gud + mor: 'God mother'.",
"noChild": true
},
{
"id": "oldemor",
"cat": "family",
"e": "",
"no": "oldemor",
"en": "great-grandmother",
"hook": "Olde sounds like 'old': old mother.",
"noChild": true
},
{
"id": "oldefar",
"cat": "family",
"e": "",
"no": "oldefar",
"en": "great-grandfather",
"hook": "Olde sounds like 'old': old father.",
"noChild": true
},
{
"id": "slekt",
"cat": "family",
"e": "",
"no": "slekt",
"en": "relatives / extended family",
"hook": "Slekt sounds like 'slekt': the whole family tree.",
"noChild": true
},
{
"id": "slektning",
"cat": "family",
"e": "",
"no": "slektning",
"en": "relative",
"hook": "A person from your slekt.",
"noChild": true
},
{
"id": "tenåring",
"cat": "family",
"e": "",
"no": "tenåring",
"en": "teenager",
"hook": "Ten + år: a ten-something-year-old.",
"noChild": true
},
{
"id": "voksen",
"cat": "family",
"e": "",
"no": "voksen",
"en": "adult",
"hook": "Voksen sounds like 'vox-en': someone who has grown.",
"noChild": true
},
{
"id": "nyfødt",
"cat": "family",
"e": "",
"no": "nyfødt",
"en": "newborn",
"hook": "Ny + født: 'new born'.",
"noChild": true
},
{
"id": "spedbarn",
"cat": "family",
"e": "",
"no": "spedbarn",
"en": "infant",
"hook": "Sped- means tiny: a tiny baby.",
"noChild": true
},
{
"id": "småbarn",
"cat": "family",
"e": "",
"no": "småbarn",
"en": "toddler",
"hook": "Små + barn: 'small kid'."
},
{
"id": "gravid",
"cat": "family",
"e": "",
"no": "gravid",
"en": "pregnant",
"hook": "Gravid sounds like 'gravid', used in English medicine too.",
"noChild": true
},
{
"id": "fødsel",
"cat": "family",
"e": "",
"no": "fødsel",
"en": "birth",
"hook": "Fødsel comes from føde, 'to give birth'.",
"noChild": true
},
{
"id": "sekretær",
"cat": "people",
"e": "",
"no": "sekretær",
"en": "secretary",
"hook": "Looks like 'secretary'.",
"noChild": true
},
{
"id": "advokat",
"cat": "people",
"e": "",
"no": "advokat",
"en": "lawyer",
"hook": "Advokat sounds like 'advocate'.",
"noChild": true
},
{
"id": "regnskapsfører",
"cat": "people",
"e": "",
"no": "regnskapsfører",
"en": "accountant",
"hook": "Regnskap is 'accounts', fører 'keeper'.",
"noChild": true
},
{
"id": "bibliotekar",
"cat": "people",
"e": "",
"no": "bibliotekar",
"en": "librarian",
"hook": "Bibliotek is 'library' plus -ar.",
"noChild": true
},
{
"id": "journalist",
"cat": "people",
"e": "",
"no": "journalist",
"en": "journalist",
"hook": "Looks like 'journalist'.",
"noChild": true
},
{
"id": "arkitekt",
"cat": "people",
"e": "",
"no": "arkitekt",
"en": "architect",
"hook": "Looks like 'architect'.",
"noChild": true
},
{
"id": "vaktmester",
"cat": "people",
"e": "",
"no": "vaktmester",
"en": "caretaker / janitor",
"hook": "Vakt is 'watch', mester 'master': the building's watcher.",
"noChild": true
},
{
"id": "renholder",
"cat": "people",
"e": "",
"no": "renholder",
"en": "cleaner",
"hook": "Ren is 'clean', holder 'keeper'.",
"noChild": true
},
{
"id": "kasserer",
"cat": "people",
"e": "",
"no": "kasserer",
"en": "cashier",
"hook": "Kasse is the till: the till person.",
"noChild": true
},
{
"id": "bartender",
"cat": "people",
"e": "",
"no": "bartender",
"en": "bartender",
"hook": "Same word as in English.",
"noChild": true
},
{
"id": "musiker",
"cat": "people",
"e": "",
"no": "musiker",
"en": "musician",
"hook": "Looks like 'musician'.",
"noChild": true
},
{
"id": "skuespiller",
"cat": "people",
"e": "",
"no": "skuespiller",
"en": "actor",
"hook": "Skue + spiller: 'show player'.",
"noChild": true
},
{
"id": "forfatter",
"cat": "people",
"e": "",
"no": "forfatter",
"en": "author",
"hook": "Forfatter: the one who writes books.",
"noChild": true
},
{
"id": "fotograf",
"cat": "people",
"e": "",
"no": "fotograf",
"en": "photographer",
"hook": "Looks like 'photograph'.",
"noChild": true
},
{
"id": "maler",
"cat": "people",
"e": "",
"no": "maler",
"en": "painter",
"hook": "Maler is a painter (and 'maling' is paint).",
"noChild": true
},
{
"id": "murer",
"cat": "people",
"e": "",
"no": "murer",
"en": "bricklayer",
"hook": "Mur is a wall: the wall-builder.",
"noChild": true
},
{
"id": "selger",
"cat": "people",
"e": "",
"no": "selger",
"en": "salesperson",
"hook": "Selger sounds like 'seller'.",
"noChild": true
},
{
"id": "rektor",
"cat": "people",
"e": "",
"no": "rektor",
"en": "school principal",
"hook": "Looks like 'rector'.",
"noChild": true
},
{
"id": "barnehagelærer",
"cat": "people",
"e": "",
"no": "barnehagelærer",
"en": "kindergarten teacher",
"hook": "Barnehage + lærer.",
"noChild": true
},
{
"id": "tolk",
"cat": "people",
"e": "",
"no": "tolk",
"en": "interpreter",
"hook": "Tolk sounds like 'talk': they talk for you.",
"noChild": true
},
{
"id": "prest",
"cat": "people",
"e": "",
"no": "prest",
"en": "priest",
"hook": "Prest sounds like 'priest'.",
"noChild": true
},
{
"id": "politiker",
"cat": "people",
"e": "",
"no": "politiker",
"en": "politician",
"hook": "Looks like 'politician'.",
"noChild": true
},
{
"id": "trener",
"cat": "people",
"e": "",
"no": "trener",
"en": "coach",
"hook": "Trener sounds like 'trainer'.",
"noChild": true
},
{
"id": "fysioterapeut",
"cat": "people",
"e": "",
"no": "fysioterapeut",
"en": "physical therapist",
"hook": "Looks like 'physiotherapist'.",
"noChild": true
},
{
"id": "psykolog",
"cat": "people",
"e": "",
"no": "psykolog",
"en": "psychologist",
"hook": "Looks like 'psychologist'.",
"noChild": true
},
{
"id": "programmerer",
"cat": "people",
"e": "",
"no": "programmerer",
"en": "programmer",
"hook": "Looks like 'programmer'.",
"noChild": true
},
{
"id": "vakt",
"cat": "people",
"e": "",
"no": "vakt",
"en": "guard",
"hook": "Vakt means 'watch': the one who keeps watch.",
"noChild": true
},
{
"id": "bokholder",
"cat": "people",
"e": "",
"no": "bokholder",
"en": "bookkeeper",
"hook": "Bok + holder: 'book keeper'.",
"noChild": true
},
{
"id": "brannkonstabel",
"cat": "people",
"e": "",
"no": "brannkonstabel",
"en": "firefighter (formal)",
"hook": "Brann is fire.",
"noChild": true
},
{
"id": "lastebilsjåfør",
"cat": "people",
"e": "",
"no": "lastebilsjåfør",
"en": "truck driver",
"hook": "Lastebil + sjåfør.",
"noChild": true
},
{
"id": "torg",
"cat": "places",
"e": "",
"no": "torg",
"en": "town square / market",
"hook": "Torg sounds like 'torg': the square where people trade.",
"noChild": true
},
{
"id": "sentrum",
"cat": "places",
"e": "",
"no": "sentrum",
"en": "city center",
"hook": "Looks like 'centrum'.",
"noChild": true
},
{
"id": "rådhus",
"cat": "places",
"e": "",
"no": "rådhus",
"en": "city hall",
"hook": "Råd + hus: 'council house'.",
"noChild": true
},
{
"id": "postkontor",
"cat": "places",
"e": "",
"no": "postkontor",
"en": "post office",
"hook": "Post + kontor.",
"noChild": true
},
{
"id": "bank",
"cat": "places",
"e": "",
"no": "bank",
"en": "bank",
"hook": "Same as English.",
"noChild": true
},
{
"id": "kiosk",
"cat": "places",
"e": "",
"no": "kiosk",
"en": "kiosk / corner shop",
"hook": "Same as English: the small shop for snacks.",
"noChild": true
},
{
"id": "supermarked",
"cat": "places",
"e": "",
"no": "supermarked",
"en": "supermarket",
"hook": "Looks like 'supermarket'.",
"noChild": true
},
{
"id": "parkeringsplass",
"cat": "places",
"e": "",
"no": "parkeringsplass",
"en": "parking lot",
"hook": "Parkering + plass.",
"noChild": true
},
{
"id": "busstopp",
"cat": "places",
"e": "",
"no": "busstopp",
"en": "bus stop",
"hook": "Buss + stopp."
},
{
"id": "stasjon",
"cat": "places",
"e": "",
"no": "stasjon",
"en": "station",
"hook": "Stasjon sounds like 'station'.",
"noChild": true
},
{
"id": "fotballbane",
"cat": "places",
"e": "",
"no": "fotballbane",
"en": "soccer field",
"hook": "Fotball + bane.",
"noChild": true
},
{
"id": "stadion",
"cat": "places",
"e": "",
"no": "stadion",
"en": "stadium",
"hook": "Looks like 'stadium'.",
"noChild": true
},
{
"id": "tunnel",
"cat": "places",
"e": "",
"no": "tunnel",
"en": "tunnel",
"hook": "Same as English."
},
{
"id": "kyst",
"cat": "places",
"e": "",
"no": "kyst",
"en": "coast",
"hook": "Kyst sounds like 'sheest'; Norway has a long one.",
"noChild": true
},
{
"id": "vulkan",
"cat": "places",
"e": "",
"no": "vulkan",
"en": "volcano",
"hook": "Vulkan sounds like 'vulcan'."
},
{
"id": "grotte",
"cat": "places",
"e": "",
"no": "grotte",
"en": "cave",
"hook": "Grotte is close to 'grotto'."
},
{
"id": "landsby",
"cat": "places",
"e": "",
"no": "landsby",
"en": "village",
"hook": "Land + by: 'country town'.",
"noChild": true
},
{
"id": "leilighet",
"cat": "places",
"e": "",
"no": "leilighet",
"en": "apartment",
"hook": "Leilighet is where you 'lease' a home.",
"noChild": true
},
{
"id": "fabrikk",
"cat": "places",
"e": "",
"no": "fabrikk",
"en": "factory",
"hook": "Fabrikk sounds like 'fabric'.",
"noChild": true
},
{
"id": "brannstasjon",
"cat": "places",
"e": "",
"no": "brannstasjon",
"en": "fire station",
"hook": "Brann + stasjon."
},
{
"id": "politistasjon",
"cat": "places",
"e": "",
"no": "politistasjon",
"en": "police station",
"hook": "Politi + stasjon.",
"noChild": true
},
{
"id": "legekontor",
"cat": "places",
"e": "",
"no": "legekontor",
"en": "doctor's office",
"hook": "Lege + kontor.",
"noChild": true
},
{
"id": "Sverige",
"cat": "places",
"e": "",
"no": "Sverige",
"en": "Sweden",
"hook": "Next door to Norge.",
"noChild": true
},
{
"id": "Danmark",
"cat": "places",
"e": "",
"no": "Danmark",
"en": "Denmark",
"hook": "Dan + mark: the land of the Danes.",
"noChild": true
},
{
"id": "Bergen",
"cat": "places",
"e": "",
"no": "Bergen",
"en": "Bergen",
"hook": "Rainy west-coast city.",
"noChild": true
},
{
"id": "Trondheim",
"cat": "places",
"e": "",
"no": "Trondheim",
"en": "Trondheim",
"hook": "City with a famous cathedral.",
"noChild": true
},
{
"id": "USA",
"cat": "places",
"e": "",
"no": "USA",
"en": "USA",
"hook": "Say the letters the Norwegian way.",
"noChild": true
},
{
"id": "boks",
"cat": "things",
"e": "",
"no": "boks",
"en": "box / can",
"hook": "Boks sounds like 'box'."
},
{
"id": "flaske",
"cat": "things",
"e": "",
"no": "flaske",
"en": "bottle",
"hook": "Flaske sounds like 'flask'."
},
{
"id": "kurv",
"cat": "things",
"e": "",
"no": "kurv",
"en": "basket",
"hook": "Kurv sounds like 'curve': a curved basket."
},
{
"id": "eske",
"cat": "things",
"e": "",
"no": "eske",
"en": "small box",
"hook": "Eske is a little box."
},
{
"id": "skilt",
"cat": "things",
"e": "",
"no": "skilt",
"en": "sign",
"hook": "Skilt sounds like 'shilt'."
},
{
"id": "papir",
"cat": "things",
"e": "",
"no": "papir",
"en": "paper",
"hook": "Looks like 'paper'."
},
{
"id": "kam",
"cat": "things",
"e": "",
"no": "kam",
"en": "comb",
"hook": "Kam sounds like 'comb'."
},
{
"id": "tannkrem",
"cat": "things",
"e": "",
"no": "tannkrem",
"en": "toothpaste",
"hook": "Tann + krem: 'tooth cream'."
},
{
"id": "t-bane",
"cat": "things",
"e": "",
"no": "t-bane",
"en": "subway",
"hook": "T for Tunnelbane: the metro."
},
{
"id": "skip",
"cat": "things",
"e": "",
"no": "skip",
"en": "ship",
"hook": "Skip sounds like 'sheep' but is a ship."
},
{
"id": "bobil",
"cat": "things",
"e": "",
"no": "bobil",
"en": "motorhome",
"hook": "Bo + bil: 'live-in car'."
},
{
"id": "moped",
"cat": "things",
"e": "",
"no": "moped",
"en": "moped",
"hook": "Same as English."
},
{
"id": "ubåt",
"cat": "things",
"e": "",
"no": "ubåt",
"en": "submarine",
"hook": "U-båt: under boat."
},
{
"id": "sykkelhjelm",
"cat": "things",
"e": "",
"no": "sykkelhjelm",
"en": "bike helmet",
"hook": "Sykkel + hjelm."
},
{
"id": "dekk",
"cat": "things",
"e": "",
"no": "dekk",
"en": "tire",
"hook": "Dekk sounds like 'deck'."
},
{
"id": "ratt",
"cat": "things",
"e": "",
"no": "ratt",
"en": "steering wheel",
"hook": "Ratt sounds like 'rat' with a t."
},
{
"id": "sykkelbane",
"cat": "things",
"e": "",
"no": "sykkelbane",
"en": "bike path",
"hook": "Sykkel + bane.",
"noChild": true
},
{
"id": "mobilcover",
"cat": "things",
"e": "",
"no": "mobilcover",
"en": "phone case",
"hook": "Mobil + cover."
},
{
"id": "Mimir",
"cat": "gods",
"e": "",
"no": "Mimir",
"en": "Mimir (wise giant)",
"hook": "Mimir knew wisdom; he sounds like 'mee-meer'.",
"noChild": true
},
{
"id": "Mimes brønn",
"cat": "gods",
"e": "",
"no": "Mimes brønn",
"en": "Mimir's Well",
"hook": "Mimes brønn: the well of wisdom.",
"noChild": true
},
{
"id": "Ymir",
"cat": "gods",
"e": "",
"no": "Ymir",
"en": "Ymir (first giant)",
"hook": "Ymir: the first giant, the world was made from him.",
"noChild": true
},
{
"id": "Surt",
"cat": "gods",
"e": "",
"no": "Surt",
"en": "Surt (fire giant)",
"hook": "Surt rules the fire world.",
"noChild": true
},
{
"id": "Hød",
"cat": "gods",
"e": "",
"no": "Hød",
"en": "Hod (blind god)",
"hook": "Hød was the blind god who killed Balder.",
"noChild": true
},
{
"id": "Forsete",
"cat": "gods",
"e": "",
"no": "Forsete",
"en": "Forseti (god of justice)",
"hook": "Forsete: the judge god.",
"noChild": true
},
{
"id": "Vale",
"cat": "gods",
"e": "",
"no": "Vale",
"en": "Vali (Odin's son)",
"hook": "Vale avenged Balder.",
"noChild": true
},
{
"id": "Eir",
"cat": "gods",
"e": "",
"no": "Eir",
"en": "Eir (goddess of healing)",
"hook": "Eir: the healer.",
"noChild": true
},
{
"id": "Nanna",
"cat": "gods",
"e": "",
"no": "Nanna",
"en": "Nanna (Balder's wife)",
"hook": "Nanna: the wife of Balder.",
"noChild": true
},
{
"id": "Ran",
"cat": "gods",
"e": "",
"no": "Ran",
"en": "Ran (sea goddess)",
"hook": "Ran nets sailors in her sea-net.",
"noChild": true
},
{
"id": "Ægir",
"cat": "gods",
"e": "",
"no": "Ægir",
"en": "Aegir (sea giant)",
"hook": "Ægir brews ale for the gods.",
"noChild": true
},
{
"id": "Draupnir",
"cat": "gods",
"e": "",
"no": "Draupnir",
"en": "Draupnir (Odin's ring)",
"hook": "The ring that drips more gold rings.",
"noChild": true
},
{
"id": "Gjallarhorn",
"cat": "gods",
"e": "",
"no": "Gjallarhorn",
"en": "Gjallarhorn (Heimdall's horn)",
"hook": "The horn that will signal Ragnarok.",
"noChild": true
},
{
"id": "Brisingamen",
"cat": "gods",
"e": "",
"no": "Brisingamen",
"en": "Brisingamen (Freya's necklace)",
"hook": "Freya's golden necklace.",
"noChild": true
},
{
"id": "Skidbladnir",
"cat": "gods",
"e": "",
"no": "Skidbladnir",
"en": "Skidbladnir (Frey's ship)",
"hook": "A ship that folds up to fit in a pocket.",
"noChild": true
},
{
"id": "Gullinbursti",
"cat": "gods",
"e": "",
"no": "Gullinbursti",
"en": "Gullinbursti (golden boar)",
"hook": "'Gold bristle': Frey's glowing boar.",
"noChild": true
},
{
"id": "Nidhogg",
"cat": "gods",
"e": "",
"no": "Nidhogg",
"en": "Nidhogg (dragon)",
"hook": "Nidhogg gnaws at the roots of Yggdrasil.",
"noChild": true
},
{
"id": "Ratatosk",
"cat": "gods",
"e": "",
"no": "Ratatosk",
"en": "Ratatoskr (squirrel)",
"hook": "The squirrel who runs up and down Yggdrasil.",
"noChild": true
},
{
"id": "Garm",
"cat": "gods",
"e": "",
"no": "Garm",
"en": "Garm (hell hound)",
"hook": "Garm: the hound at Hel's gate.",
"noChild": true
},
{
"id": "Audhumbla",
"cat": "gods",
"e": "",
"no": "Audhumbla",
"en": "Audhumla (cosmic cow)",
"hook": "The cow that licked the first god out of ice.",
"noChild": true
},
{
"id": "Tanngnjost",
"cat": "gods",
"e": "",
"no": "Tanngnjost",
"en": "Tanngnjostr (Thor's goat)",
"hook": "Tanngnjost pulled Thor's chariot.",
"noChild": true
},
{
"id": "Vanaheim",
"cat": "gods",
"e": "",
"no": "Vanaheim",
"en": "Vanaheim (home of the Vanir)",
"hook": "Home of Njord, Frey and Freya.",
"noChild": true
},
{
"id": "Alvheim",
"cat": "gods",
"e": "",
"no": "Alvheim",
"en": "Alfheim (home of the elves)",
"hook": "Home of the light elves.",
"noChild": true
},
{
"id": "Muspelheim",
"cat": "gods",
"e": "",
"no": "Muspelheim",
"en": "Muspelheim (fire realm)",
"hook": "The hot, burning world.",
"noChild": true
},
{
"id": "Niflheim",
"cat": "gods",
"e": "",
"no": "Niflheim",
"en": "Niflheim (ice realm)",
"hook": "The cold, misty world.",
"noChild": true
},
{
"id": "Ask og Embla",
"cat": "gods",
"e": "",
"no": "Ask og Embla",
"en": "Ask and Embla (first humans)",
"hook": "The first man and woman, made from trees.",
"noChild": true
},
{
"id": "Gleipnir",
"cat": "gods",
"e": "",
"no": "Gleipnir",
"en": "Gleipnir (Fenrir's chain)",
"hook": "The thin chain that bound the wolf.",
"noChild": true
},
{
"id": "Einherjer",
"cat": "gods",
"e": "",
"no": "Einherjer",
"en": "Einherjar (fallen warriors)",
"hook": "Warriors who feast in Valhall.",
"noChild": true
},
{
"id": "Ginnungagap",
"cat": "gods",
"e": "",
"no": "Ginnungagap",
"en": "Ginnungagap (the great void)",
"hook": "The empty gap before the world began.",
"noChild": true
},
{
"id": "Urds brønn",
"cat": "gods",
"e": "",
"no": "Urds brønn",
"en": "Well of Urd (fate)",
"hook": "Where the Norns tend Yggdrasil.",
"noChild": true
},
{
"id": "Ragnar Lodbrok",
"cat": "vikings",
"e": "",
"no": "Ragnar Lodbrok",
"en": "Ragnar Lothbrok",
"hook": "Famous Viking raider of legend.",
"noChild": true
},
{
"id": "Ivar Beinløse",
"cat": "vikings",
"e": "",
"no": "Ivar Beinløse",
"en": "Ivar the Boneless",
"hook": "Ragnar's famous son.",
"noChild": true
},
{
"id": "Harald Hardråde",
"cat": "vikings",
"e": "",
"no": "Harald Hardråde",
"en": "Harald Hardrada",
"hook": "Last great Viking king, died 1066.",
"noChild": true
},
{
"id": "Harald Blåtand",
"cat": "vikings",
"e": "",
"no": "Harald Blåtand",
"en": "Harald Bluetooth",
"hook": "The Bluetooth logo is named after him.",
"noChild": true
},
{
"id": "Knut den mektige",
"cat": "vikings",
"e": "",
"no": "Knut den mektige",
"en": "Cnut the Great",
"hook": "King of England, Denmark and Norway.",
"noChild": true
},
{
"id": "Gange-Rolf",
"cat": "vikings",
"e": "",
"no": "Gange-Rolf",
"en": "Rollo",
"hook": "Viking who founded Normandy.",
"noChild": true
},
{
"id": "Gorm den gamle",
"cat": "vikings",
"e": "",
"no": "Gorm den gamle",
"en": "Gorm the Old",
"hook": "First king of Denmark in the record.",
"noChild": true
},
{
"id": "Hedeby",
"cat": "vikings",
"e": "",
"no": "Hedeby",
"en": "Hedeby",
"hook": "Big Viking trading town.",
"noChild": true
},
{
"id": "Birka",
"cat": "vikings",
"e": "",
"no": "Birka",
"en": "Birka",
"hook": "Viking trade town in Sweden.",
"noChild": true
},
{
"id": "Kaupang",
"cat": "vikings",
"e": "",
"no": "Kaupang",
"en": "Kaupang",
"hook": "Early Viking market town in Norway.",
"noChild": true
},
{
"id": "Jorvik",
"cat": "vikings",
"e": "",
"no": "Jorvik",
"en": "Jorvik (Viking York)",
"hook": "Viking name for York.",
"noChild": true
},
{
"id": "Vinland",
"cat": "vikings",
"e": "",
"no": "Vinland",
"en": "Vinland",
"hook": "Land Leiv found in America.",
"noChild": true
},
{
"id": "L'Anse aux Meadows",
"cat": "vikings",
"e": "",
"no": "L'Anse aux Meadows",
"en": "L'Anse aux Meadows",
"hook": "Viking site in Canada.",
"noChild": true
},
{
"id": "Normandie",
"cat": "vikings",
"e": "",
"no": "Normandie",
"en": "Normandy",
"hook": "Land of the Northmen.",
"noChild": true
},
{
"id": "trell",
"cat": "vikings",
"e": "",
"no": "trell",
"en": "thrall / slave",
"hook": "A Viking slave.",
"noChild": true
},
{
"id": "hirdmann",
"cat": "vikings",
"e": "",
"no": "hirdmann",
"en": "king's retainer",
"hook": "Sworn guard of a king.",
"noChild": true
},
{
"id": "stridsøks",
"cat": "vikings",
"e": "",
"no": "stridsøks",
"en": "battle axe",
"hook": "Strid is 'battle', øks 'axe'.",
"noChild": true
},
{
"id": "smed",
"cat": "vikings",
"e": "",
"no": "smed",
"en": "blacksmith",
"hook": "Smed sounds like 'smith'.",
"noChild": true
},
{
"id": "handel",
"cat": "vikings",
"e": "",
"no": "handel",
"en": "trade",
"hook": "Handel: buying and selling.",
"noChild": true
},
{
"id": "plyndring",
"cat": "vikings",
"e": "",
"no": "plyndring",
"en": "raid / plunder",
"hook": "Plyndring sounds like 'plunder'.",
"noChild": true
},
{
"id": "mast",
"cat": "vikings",
"e": "",
"no": "mast",
"en": "mast",
"hook": "Same as English.",
"noChild": true
},
{
"id": "seil",
"cat": "vikings",
"e": "",
"no": "seil",
"en": "sail",
"hook": "Seil sounds like 'sail'.",
"noChild": true
},
{
"id": "åre",
"cat": "vikings",
"e": "",
"no": "åre",
"en": "oar",
"hook": "Åre is an oar.",
"noChild": true
},
{
"id": "anker",
"cat": "vikings",
"e": "",
"no": "anker",
"en": "anchor",
"hook": "Anker sounds like 'anchor'.",
"noChild": true
},
{
"id": "gravhaug",
"cat": "vikings",
"e": "",
"no": "gravhaug",
"en": "burial mound",
"hook": "Grav + haug: grave hill.",
"noChild": true
},
{
"id": "skipsgrav",
"cat": "vikings",
"e": "",
"no": "skipsgrav",
"en": "ship burial",
"hook": "Skip + grav: ship grave.",
"noChild": true
},
{
"id": "blot",
"cat": "vikings",
"e": "",
"no": "blot",
"en": "sacrifice ritual",
"hook": "Blot: Viking sacrifice feast.",
"noChild": true
},
{
"id": "Sigurd Fåvnesbane",
"cat": "vikings",
"e": "",
"no": "Sigurd Fåvnesbane",
"en": "Sigurd the dragon slayer",
"hook": "Sigurd killed Fafnir the dragon.",
"noChild": true
},
{
"id": "kongsgård",
"cat": "vikings",
"e": "",
"no": "kongsgård",
"en": "royal estate",
"hook": "Konge + gård.",
"noChild": true
},
{
"id": "rotte",
"cat": "animals",
"e": "",
"no": "rotte",
"en": "rat",
"hook": "Rotte sounds like 'rotten'."
},
{
"id": "maur",
"cat": "animals",
"e": "",
"no": "maur",
"en": "ant",
"hook": "Maur: tiny ant."
},
{
"id": "flue",
"cat": "animals",
"e": "",
"no": "flue",
"en": "fly",
"hook": "Flue sounds like 'flew'."
},
{
"id": "mygg",
"cat": "animals",
"e": "",
"no": "mygg",
"en": "mosquito",
"hook": "Mygg is the buzzing biter."
},
{
"id": "marihøne",
"cat": "animals",
"e": "",
"no": "marihøne",
"en": "ladybug",
"hook": "Maria's hen."
},
{
"id": "kråke",
"cat": "animals",
"e": "",
"no": "kråke",
"en": "crow",
"hook": "Kråke sounds like 'croaker'."
},
{
"id": "due",
"cat": "animals",
"e": "",
"no": "due",
"en": "pigeon / dove",
"hook": "Due sounds like 'dew-eh'."
},
{
"id": "måke",
"cat": "animals",
"e": "",
"no": "måke",
"en": "seagull",
"hook": "Måke: the gull."
},
{
"id": "svane",
"cat": "animals",
"e": "",
"no": "svane",
"en": "swan",
"hook": "Svane sounds like 'swan'."
},
{
"id": "gås",
"cat": "animals",
"e": "",
"no": "gås",
"en": "goose",
"hook": "Gås sounds like 'gose'."
},
{
"id": "spurv",
"cat": "animals",
"e": "",
"no": "spurv",
"en": "sparrow",
"hook": "Spurv sounds like 'sparrow'."
},
{
"id": "hjort",
"cat": "animals",
"e": "",
"no": "hjort",
"en": "deer",
"hook": "Hjort: red deer."
},
{
"id": "bever",
"cat": "animals",
"e": "",
"no": "bever",
"en": "beaver",
"hook": "Bever sounds like 'beaver'."
},
{
"id": "grevling",
"cat": "animals",
"e": "",
"no": "grevling",
"en": "badger",
"hook": "Grevling: the badger."
},
{
"id": "okse",
"cat": "animals",
"e": "",
"no": "okse",
"en": "ox / bull",
"hook": "Okse sounds like 'ox'."
},
{
"id": "kalv",
"cat": "animals",
"e": "",
"no": "kalv",
"en": "calf",
"hook": "Kalv sounds like 'calf'."
},
{
"id": "hane",
"cat": "animals",
"e": "",
"no": "hane",
"en": "rooster",
"hook": "Hane: the morning crower."
},
{
"id": "kalkun",
"cat": "animals",
"e": "",
"no": "kalkun",
"en": "turkey",
"hook": "Kalkun: the turkey."
},
{
"id": "tiger",
"cat": "animals",
"e": "",
"no": "tiger",
"en": "tiger",
"hook": "Same as English."
},
{
"id": "sebra",
"cat": "animals",
"e": "",
"no": "sebra",
"en": "zebra",
"hook": "Sebra sounds like 'zebra'."
},
{
"id": "flodhest",
"cat": "animals",
"e": "",
"no": "flodhest",
"en": "hippo",
"hook": "Flod + hest: 'river horse'."
},
{
"id": "neshorn",
"cat": "animals",
"e": "",
"no": "neshorn",
"en": "rhino",
"hook": "Nes + horn: 'nose horn'."
},
{
"id": "kamel",
"cat": "animals",
"e": "",
"no": "kamel",
"en": "camel",
"hook": "Kamel sounds like 'camel'."
},
{
"id": "kenguru",
"cat": "animals",
"e": "",
"no": "kenguru",
"en": "kangaroo",
"hook": "Kenguru: the hopper."
},
{
"id": "panda",
"cat": "animals",
"e": "",
"no": "panda",
"en": "panda",
"hook": "Same as English."
},
{
"id": "krokodille",
"cat": "animals",
"e": "",
"no": "krokodille",
"en": "crocodile",
"hook": "Looks like 'crocodile'."
},
{
"id": "blekksprut",
"cat": "animals",
"e": "",
"no": "blekksprut",
"en": "octopus / squid",
"hook": "Blekk is 'ink', sprut 'spurt'."
},
{
"id": "pinnsvin",
"cat": "animals",
"e": "",
"no": "pinnsvin",
"en": "hedgehog",
"hook": "Pinn is 'spike', svin 'pig'."
},
{
"id": "busk",
"cat": "nature",
"e": "",
"no": "busk",
"en": "bush",
"hook": "Busk sounds like 'busk'."
},
{
"id": "løvetann",
"cat": "nature",
"e": "",
"no": "løvetann",
"en": "dandelion",
"hook": "'Lion tooth': dandelion."
},
{
"id": "tulipan",
"cat": "nature",
"e": "",
"no": "tulipan",
"en": "tulip",
"hook": "Tulipan sounds like 'tulip'."
},
{
"id": "eik",
"cat": "nature",
"e": "",
"no": "eik",
"en": "oak",
"hook": "Eik sounds like 'ike': the oak."
},
{
"id": "lyng",
"cat": "nature",
"e": "",
"no": "lyng",
"en": "heather",
"hook": "Lyng: purple moorland plant."
},
{
"id": "frø",
"cat": "nature",
"e": "",
"no": "frø",
"en": "seed",
"hook": "Frø: a tiny seed."
},
{
"id": "knopp",
"cat": "nature",
"e": "",
"no": "knopp",
"en": "bud",
"hook": "Knopp sounds like 'knob'."
},
{
"id": "bark",
"cat": "nature",
"e": "",
"no": "bark",
"en": "bark",
"hook": "Same as English."
},
{
"id": "hagl",
"cat": "nature",
"e": "",
"no": "hagl",
"en": "hail",
"hook": "Hagl sounds like 'hail'."
},
{
"id": "sludd",
"cat": "nature",
"e": "",
"no": "sludd",
"en": "sleet",
"hook": "Sludd: icy rain."
},
{
"id": "tordenvær",
"cat": "nature",
"e": "",
"no": "tordenvær",
"en": "thunderstorm",
"hook": "Torden + vær."
},
{
"id": "solnedgang",
"cat": "nature",
"e": "",
"no": "solnedgang",
"en": "sunset",
"hook": "Sol + nedgang: sun going down."
},
{
"id": "dugg",
"cat": "nature",
"e": "",
"no": "dugg",
"en": "dew",
"hook": "Dugg: morning drops."
},
{
"id": "rim",
"cat": "nature",
"e": "",
"no": "rim",
"en": "hoarfrost",
"hook": "Rim sounds like 'rime'."
},
{
"id": "flom",
"cat": "nature",
"e": "",
"no": "flom",
"en": "flood",
"hook": "Flom sounds like 'flom': a flood."
},
{
"id": "tørke",
"cat": "nature",
"e": "",
"no": "tørke",
"en": "drought",
"hook": "Tørke: dry spell."
},
{
"id": "jordskjelv",
"cat": "nature",
"e": "",
"no": "jordskjelv",
"en": "earthquake",
"hook": "Jord + skjelv: earth shake."
},
{
"id": "skyet",
"cat": "nature",
"e": "",
"no": "skyet",
"en": "cloudy",
"hook": "Sky + -et: clouded.",
"noChild": true
},
{
"id": "årstid",
"cat": "nature",
"e": "",
"no": "årstid",
"en": "season",
"hook": "År + tid: time of year.",
"noChild": true
},
{
"id": "natur",
"cat": "nature",
"e": "",
"no": "natur",
"en": "nature",
"hook": "Looks like 'nature'.",
"noChild": true
},
{
"id": "luft",
"cat": "nature",
"e": "",
"no": "luft",
"en": "air",
"hook": "Luft sounds like 'Luftwaffe'.",
"noChild": true
},
{
"id": "jord",
"cat": "nature",
"e": "",
"no": "jord",
"en": "soil / earth",
"hook": "Jord sounds like 'yoor'."
},
{
"id": "klippe",
"cat": "nature",
"e": "",
"no": "klippe",
"en": "cliff / rock",
"hook": "Klippe sounds like 'clip'."
},
{
"id": "sjø",
"cat": "nature",
"e": "",
"no": "sjø",
"en": "sea",
"hook": "Sjø: the sea."
},
{
"id": "bukt",
"cat": "nature",
"e": "",
"no": "bukt",
"en": "bay",
"hook": "Bukt: a curved bay."
},
{
"id": "dam",
"cat": "nature",
"e": "",
"no": "dam",
"en": "pond",
"hook": "Dam sounds like 'dam'."
},
{
"id": "kilde",
"cat": "nature",
"e": "",
"no": "kilde",
"en": "spring / source",
"hook": "Kilde: where water starts."
},
{
"id": "myr",
"cat": "nature",
"e": "",
"no": "myr",
"en": "bog",
"hook": "Myr: wet moor."
},
{
"id": "trestamme",
"cat": "nature",
"e": "",
"no": "trestamme",
"en": "tree trunk",
"hook": "Tre + stamme."
},
{
"id": "daggry",
"cat": "nature",
"e": "",
"no": "daggry",
"en": "dawn",
"hook": "Dag + gry: day breaking."
},
{
"id": "håndledd",
"cat": "body",
"e": "",
"no": "håndledd",
"en": "wrist",
"hook": "Hånd + ledd: 'hand joint'.",
"noChild": true
},
{
"id": "håndflate",
"cat": "body",
"e": "",
"no": "håndflate",
"en": "palm",
"hook": "Hånd + flate: hand surface.",
"noChild": true
},
{
"id": "pekefinger",
"cat": "body",
"e": "",
"no": "pekefinger",
"en": "index finger",
"hook": "Peke is 'point'."
},
{
"id": "ringfinger",
"cat": "body",
"e": "",
"no": "ringfinger",
"en": "ring finger",
"hook": "Ring finger."
},
{
"id": "lillefinger",
"cat": "body",
"e": "",
"no": "lillefinger",
"en": "pinky",
"hook": "Lille is 'little'."
},
{
"id": "legg",
"cat": "body",
"e": "",
"no": "legg",
"en": "calf",
"hook": "Legg sounds like 'leg'."
},
{
"id": "hofte",
"cat": "body",
"e": "",
"no": "hofte",
"en": "hip",
"hook": "Hofte: hip.",
"noChild": true
},
{
"id": "midje",
"cat": "body",
"e": "",
"no": "midje",
"en": "waist",
"hook": "Midje: the middle.",
"noChild": true
},
{
"id": "rumpe",
"cat": "body",
"e": "",
"no": "rumpe",
"en": "bottom",
"hook": "Rumpe: rump."
},
{
"id": "armhule",
"cat": "body",
"e": "",
"no": "armhule",
"en": "armpit",
"hook": "Arm + hule.",
"noChild": true
},
{
"id": "hjerne",
"cat": "body",
"e": "",
"no": "hjerne",
"en": "brain",
"hook": "Hjerne: brain.",
"noChild": true
},
{
"id": "lunge",
"cat": "body",
"e": "",
"no": "lunge",
"en": "lung",
"hook": "Lunge sounds like 'lung'.",
"noChild": true
},
{
"id": "tarm",
"cat": "body",
"e": "",
"no": "tarm",
"en": "intestine",
"hook": "Tarm: gut.",
"noChild": true
},
{
"id": "nyre",
"cat": "body",
"e": "",
"no": "nyre",
"en": "kidney",
"hook": "Nyre: kidney.",
"noChild": true
},
{
"id": "lever",
"cat": "body",
"e": "",
"no": "lever",
"en": "liver",
"hook": "Lever sounds like 'liver'.",
"noChild": true
},
{
"id": "blod",
"cat": "body",
"e": "",
"no": "blod",
"en": "blood",
"hook": "Blod sounds like 'blood' (d is silent).",
"noChild": true
},
{
"id": "skjelett",
"cat": "body",
"e": "",
"no": "skjelett",
"en": "skeleton",
"hook": "Skjelett: bones.",
"noChild": true
},
{
"id": "muskel",
"cat": "body",
"e": "",
"no": "muskel",
"en": "muscle",
"hook": "Looks like 'muscle'.",
"noChild": true
},
{
"id": "ledd",
"cat": "body",
"e": "",
"no": "ledd",
"en": "joint",
"hook": "Ledd: where bones meet.",
"noChild": true
},
{
"id": "kjeve",
"cat": "body",
"e": "",
"no": "kjeve",
"en": "jaw",
"hook": "Kjeve: jaw.",
"noChild": true
},
{
"id": "pupill",
"cat": "body",
"e": "",
"no": "pupill",
"en": "pupil",
"hook": "Pupill sounds like 'pupil'.",
"noChild": true
},
{
"id": "øyevipper",
"cat": "body",
"e": "",
"no": "øyevipper",
"en": "eyelashes",
"hook": "Øye + vipper."
},
{
"id": "øyelokk",
"cat": "body",
"e": "",
"no": "øyelokk",
"en": "eyelid",
"hook": "Øye + lokk (lid).",
"noChild": true
},
{
"id": "strupe",
"cat": "body",
"e": "",
"no": "strupe",
"en": "throat",
"hook": "Strupe: throat.",
"noChild": true
},
{
"id": "ribbein",
"cat": "body",
"e": "",
"no": "ribbein",
"en": "rib",
"hook": "Rib + bein.",
"noChild": true
},
{
"id": "ryggrad",
"cat": "body",
"e": "",
"no": "ryggrad",
"en": "spine",
"hook": "Rygg + rad.",
"noChild": true
},
{
"id": "puls",
"cat": "body",
"e": "",
"no": "puls",
"en": "pulse",
"hook": "Same as English.",
"noChild": true
},
{
"id": "skalle",
"cat": "body",
"e": "",
"no": "skalle",
"en": "skull",
"hook": "Skalle sounds like 'skull'.",
"noChild": true
},
{
"id": "tannkjøtt",
"cat": "body",
"e": "",
"no": "tannkjøtt",
"en": "gums",
"hook": "Tann + kjøtt.",
"noChild": true
},
{
"id": "nesebor",
"cat": "body",
"e": "",
"no": "nesebor",
"en": "nostril",
"hook": "Nese + bor."
},
{
"id": "fiolett",
"cat": "colors",
"e": "",
"no": "fiolett",
"en": "violet",
"hook": "Fiolett ≈ 'violet', same color."
},
{
"id": "marineblå",
"cat": "colors",
"e": "",
"no": "marineblå",
"en": "navy blue",
"hook": "Marine plus blå: sailor blue."
},
{
"id": "himmelblå",
"cat": "colors",
"e": "",
"no": "himmelblå",
"en": "sky blue",
"hook": "Himmel is sky, blå is blue."
},
{
"id": "lysegrå",
"cat": "colors",
"e": "",
"no": "lysegrå",
"en": "light gray",
"hook": "Lys is light, grå is gray."
},
{
"id": "mørkegrå",
"cat": "colors",
"e": "",
"no": "mørkegrå",
"en": "dark gray",
"hook": "Mørk is dark, grå is gray."
},
{
"id": "knallrød",
"cat": "colors",
"e": "",
"no": "knallrød",
"en": "bright red",
"hook": "Knall is a bang: a bang of red."
},
{
"id": "knallgul",
"cat": "colors",
"e": "",
"no": "knallgul",
"en": "bright yellow",
"hook": "Knall is a bang: a bang of yellow."
},
{
"id": "kremhvit",
"cat": "colors",
"e": "",
"no": "kremhvit",
"en": "cream white",
"hook": "Krem is cream, hvit is white."
},
{
"id": "lyserosa",
"cat": "colors",
"e": "",
"no": "lyserosa",
"en": "light pink",
"hook": "Lys is light, rosa is pink."
},
{
"id": "olivengrønn",
"cat": "colors",
"e": "",
"no": "olivengrønn",
"en": "olive green",
"hook": "Oliven is olive, grønn is green."
},
{
"id": "bordeaux",
"cat": "colors",
"e": "",
"no": "bordeaux",
"en": "burgundy",
"hook": "Bordeaux is a wine-red color."
},
{
"id": "mørk",
"cat": "colors",
"e": "",
"no": "mørk",
"en": "dark",
"hook": "Mørk ≈ 'murky', dark and dim.",
"noChild": true
},
{
"id": "stripete",
"cat": "colors",
"e": "",
"no": "stripete",
"en": "striped",
"hook": "Stripete ≈ 'striped', same word."
},
{
"id": "rutete",
"cat": "colors",
"e": "",
"no": "rutete",
"en": "checkered",
"hook": "Rute is a square, so rutete is square-patterned.",
"noChild": true
},
{
"id": "prikkete",
"cat": "colors",
"e": "",
"no": "prikkete",
"en": "dotted",
"hook": "Prikk is a dot, like pricking with a pen.",
"noChild": true
},
{
"id": "pyramide",
"cat": "colors",
"e": "",
"no": "pyramide",
"en": "pyramid",
"hook": "Pyramide ≈ 'pyramid', same word."
},
{
"id": "rund",
"cat": "colors",
"e": "",
"no": "rund",
"en": "round",
"hook": "Rund ≈ 'round', same word.",
"noChild": true
},
{
"id": "rett",
"cat": "colors",
"e": "",
"no": "rett",
"en": "straight",
"hook": "Rett ≈ 'right', as in a straight, right line.",
"noChild": true
},
{
"id": "buet",
"cat": "colors",
"e": "",
"no": "buet",
"en": "curved",
"hook": "Bue is an arc or a bow: buet is bow-shaped.",
"noChild": true
},
{
"id": "flat",
"cat": "colors",
"e": "",
"no": "flat",
"en": "flat",
"hook": "Flat is the same word in English.",
"noChild": true
},
{
"id": "spiss",
"cat": "colors",
"e": "",
"no": "spiss",
"en": "pointed",
"hook": "Spiss ≈ 'spike': a sharp point.",
"noChild": true
},
{
"id": "gjennomsiktig",
"cat": "colors",
"e": "",
"no": "gjennomsiktig",
"en": "transparent",
"hook": "Gjennom is through, siktig is seeing: see-through.",
"noChild": true
},
{
"id": "glitrende",
"cat": "colors",
"e": "",
"no": "glitrende",
"en": "sparkling",
"hook": "Glitrende ≈ 'glitter', same shine.",
"noChild": true
},
{
"id": "mønster",
"cat": "colors",
"e": "",
"no": "mønster",
"en": "pattern",
"hook": "Mønster ≈ 'monster pattern', a patterned beast.",
"noChild": true
},
{
"id": "mørkegrønn",
"cat": "colors",
"e": "",
"no": "mørkegrønn",
"en": "dark green",
"hook": "Mørk is dark, grønn is green."
},
{
"id": "fargerik",
"cat": "colors",
"e": "",
"no": "fargerik",
"en": "colorful",
"hook": "Farge is color, rik is rich: rich in color.",
"noChild": true
},
{
"id": "bølgete",
"cat": "colors",
"e": "",
"no": "bølgete",
"en": "wavy",
"hook": "Bølge is a wave, bølgete is wave-like.",
"noChild": true
},
{
"id": "kantet",
"cat": "colors",
"e": "",
"no": "kantet",
"en": "angular",
"hook": "Kant is an edge: kantet has edges.",
"noChild": true
},
{
"id": "turkisgrønn",
"cat": "colors",
"e": "",
"no": "turkisgrønn",
"en": "teal",
"hook": "Turkis plus grønn: turquoise green."
},
{
"id": "lysegrønn",
"cat": "colors",
"e": "",
"no": "lysegrønn",
"en": "light green",
"hook": "Lys is light, grønn is green."
},
{
"id": "førti",
"cat": "numbers",
"e": "",
"no": "førti",
"en": "forty",
"hook": "Førti ≈ 'forty', a Norwegian twist.",
"noChild": true
},
{
"id": "femti",
"cat": "numbers",
"e": "",
"no": "femti",
"en": "fifty",
"hook": "Femti: fem is five, so 'five-ty'.",
"noChild": true
},
{
"id": "seksti",
"cat": "numbers",
"e": "",
"no": "seksti",
"en": "sixty",
"hook": "Seksti: seks is six, so 'six-ty'.",
"noChild": true
},
{
"id": "sytti",
"cat": "numbers",
"e": "",
"no": "sytti",
"en": "seventy",
"hook": "Sytti is a short form of seven-ty.",
"noChild": true
},
{
"id": "åtti",
"cat": "numbers",
"e": "",
"no": "åtti",
"en": "eighty",
"hook": "Åtti is a short form of eight-ty.",
"noChild": true
},
{
"id": "nitti",
"cat": "numbers",
"e": "",
"no": "nitti",
"en": "ninety",
"hook": "Nitti: ni is nine, so 'nine-ty'.",
"noChild": true
},
{
"id": "million",
"cat": "numbers",
"e": "",
"no": "million",
"en": "million",
"hook": "Million is the same word in English.",
"noChild": true
},
{
"id": "minutt",
"cat": "numbers",
"e": "",
"no": "minutt",
"en": "minute",
"hook": "Minutt ≈ 'minute', same word.",
"noChild": true
},
{
"id": "sekund",
"cat": "numbers",
"e": "",
"no": "sekund",
"en": "second (time)",
"hook": "Sekund ≈ 'second', same word.",
"noChild": true
},
{
"id": "halv",
"cat": "numbers",
"e": "",
"no": "halv",
"en": "half",
"hook": "Halv ≈ 'half', same word.",
"noChild": true
},
{
"id": "kvart",
"cat": "numbers",
"e": "",
"no": "kvart",
"en": "quarter hour",
"hook": "Kvart ≈ 'quarter', a quarter of an hour.",
"noChild": true
},
{
"id": "januar",
"cat": "numbers",
"e": "",
"no": "januar",
"en": "January",
"hook": "Januar ≈ 'January', same word.",
"noChild": true
},
{
"id": "februar",
"cat": "numbers",
"e": "",
"no": "februar",
"en": "February",
"hook": "Februar ≈ 'February', same word.",
"noChild": true
},
{
"id": "mars",
"cat": "numbers",
"e": "",
"no": "mars",
"en": "March",
"hook": "Mars is the Roman god of war, and March.",
"noChild": true
},
{
"id": "april",
"cat": "numbers",
"e": "",
"no": "april",
"en": "April",
"hook": "April is the same word in English.",
"noChild": true
},
{
"id": "mai",
"cat": "numbers",
"e": "",
"no": "mai",
"en": "May",
"hook": "Mai ≈ 'May', same word.",
"noChild": true
},
{
"id": "juni",
"cat": "numbers",
"e": "",
"no": "juni",
"en": "June",
"hook": "Juni ≈ 'June', same word.",
"noChild": true
},
{
"id": "juli",
"cat": "numbers",
"e": "",
"no": "juli",
"en": "July",
"hook": "Juli ≈ 'July', same word.",
"noChild": true
},
{
"id": "august",
"cat": "numbers",
"e": "",
"no": "august",
"en": "August",
"hook": "August is the same word in English.",
"noChild": true
},
{
"id": "september",
"cat": "numbers",
"e": "",
"no": "september",
"en": "September",
"hook": "September is the same word in English.",
"noChild": true
},
{
"id": "oktober",
"cat": "numbers",
"e": "",
"no": "oktober",
"en": "October",
"hook": "Oktober ≈ 'October', same word.",
"noChild": true
},
{
"id": "november",
"cat": "numbers",
"e": "",
"no": "november",
"en": "November",
"hook": "November is the same word in English.",
"noChild": true
},
{
"id": "desember",
"cat": "numbers",
"e": "",
"no": "desember",
"en": "December",
"hook": "Desember ≈ 'December', same word.",
"noChild": true
},
{
"id": "ettermiddag",
"cat": "numbers",
"e": "",
"no": "ettermiddag",
"en": "afternoon",
"hook": "Etter-middag: after the midday.",
"noChild": true
},
{
"id": "første",
"cat": "numbers",
"e": "",
"no": "første",
"en": "first",
"hook": "Første ≈ 'first', both start with F.",
"noChild": true
},
{
"id": "andre",
"cat": "numbers",
"e": "",
"no": "andre",
"en": "second (order)",
"hook": "Andre ≈ 'other', the second one.",
"noChild": true
},
{
"id": "tredje",
"cat": "numbers",
"e": "",
"no": "tredje",
"en": "third",
"hook": "Tredje ≈ 'third', same idea.",
"noChild": true
},
{
"id": "siste",
"cat": "numbers",
"e": "",
"no": "siste",
"en": "last",
"hook": "Siste ≈ 'the sist-er, the last one'.",
"noChild": true
},
{
"id": "dobbel",
"cat": "numbers",
"e": "",
"no": "dobbel",
"en": "double",
"hook": "Dobbel ≈ 'double', same word.",
"noChild": true
},
{
"id": "dusin",
"cat": "numbers",
"e": "",
"no": "dusin",
"en": "dozen",
"hook": "Dusin ≈ 'dozen', same idea.",
"noChild": true
},
{
"id": "ulltrøye",
"cat": "clothes",
"e": "",
"no": "ulltrøye",
"en": "wool undershirt",
"hook": "Ull is wool, trøye is shirt."
},
{
"id": "ullbukse",
"cat": "clothes",
"e": "",
"no": "ullbukse",
"en": "wool pants",
"hook": "Ull plus bukse."
},
{
"id": "flyverdress",
"cat": "clothes",
"e": "",
"no": "flyverdress",
"en": "snowsuit",
"hook": "Flyver is flier, dress is suit."
},
{
"id": "skalljakke",
"cat": "clothes",
"e": "",
"no": "skalljakke",
"en": "shell jacket",
"hook": "Skall is shell, jakke is jacket."
},
{
"id": "vindjakke",
"cat": "clothes",
"e": "",
"no": "vindjakke",
"en": "windbreaker",
"hook": "Vind is wind, jakke is jacket."
},
{
"id": "fleecejakke",
"cat": "clothes",
"e": "",
"no": "fleecejakke",
"en": "fleece jacket",
"hook": "Same as the English fleece."
},
{
"id": "badehette",
"cat": "clothes",
"e": "",
"no": "badehette",
"en": "swim cap",
"hook": "Bade is bathe, hette is hood."
},
{
"id": "badebukse",
"cat": "clothes",
"e": "",
"no": "badebukse",
"en": "swim trunks",
"hook": "Bade is bathe, bukse is pants."
},
{
"id": "bikini",
"cat": "clothes",
"e": "",
"no": "bikini",
"en": "bikini",
"hook": "Bikini is the same word in English."
},
{
"id": "sløyfe",
"cat": "clothes",
"e": "",
"no": "sløyfe",
"en": "bow tie",
"hook": "Sløyfe is a bow or ribbon."
},
{
"id": "pannebånd",
"cat": "clothes",
"e": "",
"no": "pannebånd",
"en": "headband",
"hook": "Panne is forehead, bånd is band."
},
{
"id": "hårstrikk",
"cat": "clothes",
"e": "",
"no": "hårstrikk",
"en": "hair tie",
"hook": "Hår is hair, strikk is elastic."
},
{
"id": "armbåndsur",
"cat": "clothes",
"e": "",
"no": "armbåndsur",
"en": "wristwatch",
"hook": "Armbånd is bracelet, ur is watch."
},
{
"id": "halskjede",
"cat": "clothes",
"e": "",
"no": "halskjede",
"en": "necklace",
"hook": "Hals is neck, kjede is chain."
},
{
"id": "øredobb",
"cat": "clothes",
"e": "",
"no": "øredobb",
"en": "earring",
"hook": "Øre is ear, dobb is stud."
},
{
"id": "singlet",
"cat": "clothes",
"e": "",
"no": "singlet",
"en": "tank top",
"hook": "Singlet ≈ 'singlet', same word."
},
{
"id": "kardigan",
"cat": "clothes",
"e": "",
"no": "kardigan",
"en": "cardigan",
"hook": "Kardigan is the same word in English."
},
{
"id": "turstøvler",
"cat": "clothes",
"e": "",
"no": "turstøvler",
"en": "hiking boots",
"hook": "Tur is hike, støvler is boots."
},
{
"id": "ringer",
"cat": "clothes",
"e": "",
"no": "ringer",
"en": "rings",
"hook": "Ringer ≈ 'ring', jewelry."
},
{
"id": "caps",
"cat": "clothes",
"e": "",
"no": "caps",
"en": "cap",
"hook": "Caps ≈ 'cap', a baseball cap."
},
{
"id": "pyjamas",
"cat": "clothes",
"e": "",
"no": "pyjamas",
"en": "pajamas",
"hook": "Pyjamas ≈ 'pajamas', same word."
},
{
"id": "slips",
"cat": "clothes",
"e": "",
"no": "slips",
"en": "tie",
"hook": "Slips is a necktie."
},
{
"id": "hettegenser",
"cat": "clothes",
"e": "",
"no": "hettegenser",
"en": "hoodie",
"hook": "Hette is a hood, genser is a sweater."
},
{
"id": "vinterjakke",
"cat": "clothes",
"e": "",
"no": "vinterjakke",
"en": "winter jacket",
"hook": "Vinter plus jakke: winter coat."
},
{
"id": "badetøy",
"cat": "clothes",
"e": "",
"no": "badetøy",
"en": "swimwear",
"hook": "Bade is bathe, tøy is cloth."
},
{
"id": "ullsokker",
"cat": "clothes",
"e": "",
"no": "ullsokker",
"en": "wool socks",
"hook": "Ull is wool, sokker is socks."
},
{
"id": "kåpe",
"cat": "clothes",
"e": "",
"no": "kåpe",
"en": "coat",
"hook": "Kåpe ≈ 'cape', a long coat."
},
{
"id": "spisebord",
"cat": "home",
"e": "",
"no": "spisebord",
"en": "dining table",
"hook": "Spise is eat, bord is table."
},
{
"id": "spisestue",
"cat": "home",
"e": "",
"no": "spisestue",
"en": "dining room",
"hook": "Spise is eat, stue is room."
},
{
"id": "kjøkkenbenk",
"cat": "home",
"e": "",
"no": "kjøkkenbenk",
"en": "kitchen counter",
"hook": "Kjøkken plus benk."
},
{
"id": "kaffetrakter",
"cat": "home",
"e": "",
"no": "kaffetrakter",
"en": "coffee maker",
"hook": "Kaffe plus trakter: a funnel."
},
{
"id": "vannkoker",
"cat": "home",
"e": "",
"no": "vannkoker",
"en": "electric kettle",
"hook": "Vann is water, koker is boiler."
},
{
"id": "brødrister",
"cat": "home",
"e": "",
"no": "brødrister",
"en": "toaster",
"hook": "Brød is bread, rister is toaster."
},
{
"id": "oppvaskmiddel",
"cat": "home",
"e": "",
"no": "oppvaskmiddel",
"en": "dish soap",
"hook": "Oppvask is washing up, middel is agent."
},
{
"id": "tørketrommel",
"cat": "home",
"e": "",
"no": "tørketrommel",
"en": "dryer",
"hook": "Tørke is dry, trommel is drum."
},
{
"id": "strykejern",
"cat": "home",
"e": "",
"no": "strykejern",
"en": "iron",
"hook": "Stryke is iron, jern is iron."
},
{
"id": "strykebrett",
"cat": "home",
"e": "",
"no": "strykebrett",
"en": "ironing board",
"hook": "Stryke is iron, brett is board."
},
{
"id": "klesskap",
"cat": "home",
"e": "",
"no": "klesskap",
"en": "wardrobe",
"hook": "Klær is clothes, skap is cupboard."
},
{
"id": "knagg",
"cat": "home",
"e": "",
"no": "knagg",
"en": "hook",
"hook": "Knagg ≈ 'knack', a hook."
},
{
"id": "dørmatte",
"cat": "home",
"e": "",
"no": "dørmatte",
"en": "doormat",
"hook": "Dør is door, matte is mat."
},
{
"id": "dørklokke",
"cat": "home",
"e": "",
"no": "dørklokke",
"en": "doorbell",
"hook": "Dør is door, klokke is bell."
},
{
"id": "postkasse",
"cat": "home",
"e": "",
"no": "postkasse",
"en": "mailbox",
"hook": "Post is mail, kasse is box."
},
{
"id": "gjerde",
"cat": "home",
"e": "",
"no": "gjerde",
"en": "fence",
"hook": "Gjerde ≈ 'yard' fence."
},
{
"id": "terrasse",
"cat": "home",
"e": "",
"no": "terrasse",
"en": "patio",
"hook": "Terrasse ≈ 'terrace'."
},
{
"id": "pipe",
"cat": "home",
"e": "",
"no": "pipe",
"en": "chimney",
"hook": "Pipe ≈ 'pipe', same word."
},
{
"id": "kran",
"cat": "home",
"e": "",
"no": "kran",
"en": "faucet",
"hook": "Kran ≈ 'crane', pours water."
},
{
"id": "servant",
"cat": "home",
"e": "",
"no": "servant",
"en": "bathroom sink",
"hook": "Servant ≈ a servant for hand washing."
},
{
"id": "toalettpapir",
"cat": "home",
"e": "",
"no": "toalettpapir",
"en": "toilet paper",
"hook": "Toalett plus papir."
},
{
"id": "hårføner",
"cat": "home",
"e": "",
"no": "hårføner",
"en": "hair dryer",
"hook": "Hår is hair, føner is blower."
},
{
"id": "vekkerklokke",
"cat": "home",
"e": "",
"no": "vekkerklokke",
"en": "alarm clock",
"hook": "Vekker is waker, klokke is clock."
},
{
"id": "nattbord",
"cat": "home",
"e": "",
"no": "nattbord",
"en": "bedside table",
"hook": "Natt is night, bord is table."
},
{
"id": "kommode",
"cat": "home",
"e": "",
"no": "kommode",
"en": "dresser",
"hook": "Kommode ≈ 'commode', a dresser."
},
{
"id": "bokhylle",
"cat": "home",
"e": "",
"no": "bokhylle",
"en": "bookshelf",
"hook": "Bok is book, hylle is shelf."
},
{
"id": "lyspære",
"cat": "home",
"e": "",
"no": "lyspære",
"en": "light bulb",
"hook": "Lys is light, pære is pear."
},
{
"id": "radiator",
"cat": "home",
"e": "",
"no": "radiator",
"en": "radiator",
"hook": "Radiator is the same word in English."
},
{
"id": "mopp",
"cat": "home",
"e": "",
"no": "mopp",
"en": "mop",
"hook": "Mopp ≈ 'mop', same word."
},
{
"id": "søppeldunk",
"cat": "home",
"e": "",
"no": "søppeldunk",
"en": "trash bin",
"hook": "Søppel is trash, dunk is can."
},
{
"id": "fjelltur",
"cat": "outdoors",
"e": "",
"no": "fjelltur",
"en": "mountain hike",
"hook": "Fjell is mountain, tur is trip.",
"noChild": true
},
{
"id": "skibakke",
"cat": "outdoors",
"e": "",
"no": "skibakke",
"en": "ski slope",
"hook": "Ski plus bakke."
},
{
"id": "snowboard",
"cat": "outdoors",
"e": "",
"no": "snowboard",
"en": "snowboard",
"hook": "Snowboard is the same word."
},
{
"id": "ishockey",
"cat": "outdoors",
"e": "",
"no": "ishockey",
"en": "ice hockey",
"hook": "Is is ice, hockey is hockey."
},
{
"id": "robåt",
"cat": "outdoors",
"e": "",
"no": "robåt",
"en": "rowboat",
"hook": "Ro is row, båt is boat."
},
{
"id": "seilbåt",
"cat": "outdoors",
"e": "",
"no": "seilbåt",
"en": "sailboat",
"hook": "Seil is sail, båt is boat."
},
{
"id": "padle",
"cat": "outdoors",
"e": "",
"no": "padle",
"en": "to paddle",
"hook": "Padle ≈ 'paddle', same word.",
"noChild": true
},
{
"id": "fyr",
"cat": "outdoors",
"e": "",
"no": "fyr",
"en": "lighthouse",
"hook": "Fyr is a fire that guides ships."
},
{
"id": "tjern",
"cat": "outdoors",
"e": "",
"no": "tjern",
"en": "small lake",
"hook": "Tjern is a small forest pond."
},
{
"id": "åker",
"cat": "outdoors",
"e": "",
"no": "åker",
"en": "field",
"hook": "Åker ≈ 'acre', a field."
},
{
"id": "topp",
"cat": "outdoors",
"e": "",
"no": "topp",
"en": "peak",
"hook": "Topp ≈ 'top', summit."
},
{
"id": "utsikt",
"cat": "outdoors",
"e": "",
"no": "utsikt",
"en": "view",
"hook": "Ut is out, sikt is sight.",
"noChild": true
},
{
"id": "kikkert",
"cat": "outdoors",
"e": "",
"no": "kikkert",
"en": "binoculars",
"hook": "Kikke is peek, kikkert is a peeper."
},
{
"id": "lommekniv",
"cat": "outdoors",
"e": "",
"no": "lommekniv",
"en": "pocketknife",
"hook": "Lomme is pocket, kniv is knife."
},
{
"id": "volleyball",
"cat": "outdoors",
"e": "",
"no": "volleyball",
"en": "volleyball",
"hook": "Volleyball is the same word."
},
{
"id": "rulleskøyter",
"cat": "outdoors",
"e": "",
"no": "rulleskøyter",
"en": "roller skates",
"hook": "Rulle is roll, skøyter is skates."
},
{
"id": "mål",
"cat": "outdoors",
"e": "",
"no": "mål",
"en": "goal",
"hook": "Mål ≈ 'goal', a target.",
"noChild": true
},
{
"id": "dommer",
"cat": "outdoors",
"e": "",
"no": "dommer",
"en": "referee",
"hook": "Dommer ≈ 'judge', calls the game.",
"noChild": true
},
{
"id": "fottur",
"cat": "outdoors",
"e": "",
"no": "fottur",
"en": "hike",
"hook": "Fot is foot, tur is trip.",
"noChild": true
},
{
"id": "skitur",
"cat": "outdoors",
"e": "",
"no": "skitur",
"en": "ski trip",
"hook": "Ski plus tur.",
"noChild": true
},
{
"id": "håndball",
"cat": "outdoors",
"e": "",
"no": "håndball",
"en": "handball",
"hook": "Hånd is hand, ball is ball."
},
{
"id": "basketball",
"cat": "outdoors",
"e": "",
"no": "basketball",
"en": "basketball",
"hook": "Same word as in English."
},
{
"id": "tennis",
"cat": "outdoors",
"e": "",
"no": "tennis",
"en": "tennis",
"hook": "Tennis is the same word as in English."
},
{
"id": "golf",
"cat": "outdoors",
"e": "",
"no": "golf",
"en": "golf",
"hook": "Golf is the same word as in English."
},
{
"id": "treningssenter",
"cat": "outdoors",
"e": "",
"no": "treningssenter",
"en": "gym",
"hook": "Trening is training, senter is center."
},
{
"id": "brødform",
"cat": "baking",
"e": "",
"no": "brødform",
"en": "bread pan",
"hook": "Brød is bread, form is mold."
},
{
"id": "hevedeig",
"cat": "baking",
"e": "",
"no": "hevedeig",
"en": "yeast dough",
"hook": "Heve is rise, deig is dough."
},
{
"id": "mørdeig",
"cat": "baking",
"e": "",
"no": "mørdeig",
"en": "shortcrust dough",
"hook": "Mør is tender, deig is dough."
},
{
"id": "kakeform",
"cat": "baking",
"e": "",
"no": "kakeform",
"en": "cake pan",
"hook": "Kake is cake, form is mold."
},
{
"id": "fløtekake",
"cat": "baking",
"e": "",
"no": "fløtekake",
"en": "cream cake",
"hook": "Fløte is cream, kake is cake."
},
{
"id": "sjokoladekake",
"cat": "baking",
"e": "",
"no": "sjokoladekake",
"en": "chocolate cake",
"hook": "Sjokolade plus kake."
},
{
"id": "tørrgjær",
"cat": "baking",
"e": "",
"no": "tørrgjær",
"en": "dry yeast",
"hook": "Tørr is dry, gjær is yeast."
},
{
"id": "vaniljekrem",
"cat": "baking",
"e": "",
"no": "vaniljekrem",
"en": "vanilla custard",
"hook": "Vanilje plus krem."
},
{
"id": "hasselnøtter",
"cat": "baking",
"e": "",
"no": "hasselnøtter",
"en": "hazelnuts",
"hook": "Hassel is hazel, nøtter is nuts."
},
{
"id": "valnøtter",
"cat": "baking",
"e": "",
"no": "valnøtter",
"en": "walnuts",
"hook": "Val plus nøtter."
},
{
"id": "kokosmel",
"cat": "baking",
"e": "",
"no": "kokosmel",
"en": "shredded coconut",
"hook": "Kokos is coconut, mel is flour."
},
{
"id": "sirup",
"cat": "baking",
"e": "",
"no": "sirup",
"en": "syrup",
"hook": "Sirup ≈ 'syrup', same word."
},
{
"id": "bakeplate",
"cat": "baking",
"e": "",
"no": "bakeplate",
"en": "baking sheet",
"hook": "Bake plus plate."
},
{
"id": "bakehansker",
"cat": "baking",
"e": "",
"no": "bakehansker",
"en": "oven mitts",
"hook": "Bake plus hansker."
},
{
"id": "kjøkkenvekt",
"cat": "baking",
"e": "",
"no": "kjøkkenvekt",
"en": "kitchen scale",
"hook": "Kjøkken plus vekt."
},
{
"id": "desiliter",
"cat": "baking",
"e": "",
"no": "desiliter",
"en": "deciliter",
"hook": "Desiliter is a tenth of a liter.",
"noChild": true
},
{
"id": "teskje",
"cat": "baking",
"e": "",
"no": "teskje",
"en": "teaspoon",
"hook": "Te plus skje."
},
{
"id": "spiseskje",
"cat": "baking",
"e": "",
"no": "spiseskje",
"en": "tablespoon",
"hook": "Spise is eat, skje is spoon."
},
{
"id": "lompe",
"cat": "baking",
"e": "",
"no": "lompe",
"en": "potato flatbread",
"hook": "Lompe is a soft potato wrap."
},
{
"id": "vaniljesaus",
"cat": "baking",
"e": "",
"no": "vaniljesaus",
"en": "vanilla sauce",
"hook": "Vanilje plus saus."
},
{
"id": "kardemommeboller",
"cat": "baking",
"e": "",
"no": "kardemommeboller",
"en": "cardamom buns",
"hook": "Kardemomme plus boller."
},
{
"id": "sukkerbrød",
"cat": "baking",
"e": "",
"no": "sukkerbrød",
"en": "sponge cake",
"hook": "Sukker plus brød."
},
{
"id": "kakestykke",
"cat": "baking",
"e": "",
"no": "kakestykke",
"en": "slice of cake",
"hook": "Kake plus stykke."
},
{
"id": "vaniljesukker",
"cat": "baking",
"e": "",
"no": "vaniljesukker",
"en": "vanilla sugar",
"hook": "Vanilje is vanilla, plus sukker."
},
{
"id": "mandler",
"cat": "baking",
"e": "",
"no": "mandler",
"en": "almonds",
"hook": "Mandler ≈ 'mandel', almonds."
},
{
"id": "rørebolle",
"cat": "baking",
"e": "",
"no": "rørebolle",
"en": "mixing bowl",
"hook": "Røre is stir, bolle is bowl."
},
{
"id": "visp",
"cat": "baking",
"e": "",
"no": "visp",
"en": "whisk",
"hook": "Visp ≈ 'whisk', same."
},
{
"id": "kan jeg få",
"cat": "phrases",
"e": "",
"no": "kan jeg få",
"en": "can I have",
"hook": "Kan jeg få: can I get.",
"noChild": true
},
{
"id": "god tur",
"cat": "phrases",
"e": "",
"no": "god tur",
"en": "have a good trip",
"hook": "God is good, tur is trip.",
"noChild": true
},
{
"id": "god bedring",
"cat": "phrases",
"e": "",
"no": "god bedring",
"en": "get well soon",
"hook": "Bedring is improvement.",
"noChild": true
},
{
"id": "lykke til",
"cat": "phrases",
"e": "",
"no": "lykke til",
"en": "good luck",
"hook": "Lykke is luck.",
"noChild": true
},
{
"id": "gratulerer",
"cat": "phrases",
"e": "",
"no": "gratulerer",
"en": "congratulations",
"hook": "Gratulerer ≈ 'congratulate'.",
"noChild": true
},
{
"id": "ta det rolig",
"cat": "phrases",
"e": "",
"no": "ta det rolig",
"en": "take it easy",
"hook": "Rolig ≈ 'rolling' calmly.",
"noChild": true
},
{
"id": "kan jeg få regningen?",
"cat": "phrases",
"e": "",
"no": "kan jeg få regningen?",
"en": "can I have the bill?",
"hook": "Regning ≈ 'reckoning'.",
"noChild": true
},
{
"id": "hyggelig å se deg",
"cat": "phrases",
"e": "",
"no": "hyggelig å se deg",
"en": "nice to see you",
"hook": "Hyggelig is cozy.",
"noChild": true
},
{
"id": "jeg er fra Amerika",
"cat": "phrases",
"e": "",
"no": "jeg er fra Amerika",
"en": "I am from America",
"hook": "Fra is from.",
"noChild": true
},
{
"id": "jeg liker det",
"cat": "phrases",
"e": "",
"no": "jeg liker det",
"en": "I like it",
"hook": "Liker is like.",
"noChild": true
},
{
"id": "jeg liker det ikke",
"cat": "phrases",
"e": "",
"no": "jeg liker det ikke",
"en": "I don't like it",
"hook": "Ikke is not.",
"noChild": true
},
{
"id": "hvordan sier man",
"cat": "phrases",
"e": "",
"no": "hvordan sier man",
"en": "how do you say",
"hook": "Sier is say.",
"noChild": true
},
{
"id": "jeg har en datter",
"cat": "phrases",
"e": "",
"no": "jeg har en datter",
"en": "I have a daughter",
"hook": "Datter ≈ 'daughter'.",
"noChild": true
},
{
"id": "jeg har en sønn",
"cat": "phrases",
"e": "",
"no": "jeg har en sønn",
"en": "I have a son",
"hook": "Sønn ≈ 'son'.",
"noChild": true
},
{
"id": "jeg lærer norsk",
"cat": "phrases",
"e": "",
"no": "jeg lærer norsk",
"en": "I am learning Norwegian",
"hook": "Lærer ≈ 'learner'.",
"noChild": true
},
{
"id": "la oss gå",
"cat": "phrases",
"e": "",
"no": "la oss gå",
"en": "let's go",
"hook": "La oss: let us.",
"noChild": true
},
{
"id": "ikke gjør det",
"cat": "phrases",
"e": "",
"no": "ikke gjør det",
"en": "don't do that",
"hook": "Gjør is do.",
"noChild": true
},
{
"id": "bra jobba",
"cat": "phrases",
"e": "",
"no": "bra jobba",
"en": "good job",
"hook": "Bra is good, jobba is worked.",
"noChild": true
},
{
"id": "hold deg i ro",
"cat": "phrases",
"e": "",
"no": "hold deg i ro",
"en": "calm down",
"hook": "Ro is calm.",
"noChild": true
},
{
"id": "er alt i orden?",
"cat": "phrases",
"e": "",
"no": "er alt i orden?",
"en": "is everything okay?",
"hook": "Orden is order.",
"noChild": true
},
{
"id": "jeg har det travelt",
"cat": "phrases",
"e": "",
"no": "jeg har det travelt",
"en": "I'm in a hurry",
"hook": "Travelt is busy.",
"noChild": true
},
{
"id": "velkommen",
"cat": "phrases",
"e": "",
"no": "velkommen",
"en": "welcome",
"hook": "Velkommen ≈ 'welcome'.",
"noChild": true
},
{
"id": "bad:fy faen",
"cat": "bad",
"e": "",
"no": "fy faen",
"en": "damn it (strong)",
"hook": "Fy faen: 'fie, damn'; strong, adults only.",
"noChild": true
},
{
"id": "bad:for faen",
"cat": "bad",
"e": "",
"no": "for faen",
"en": "for fuck's sake (strong)",
"hook": "For faen: strong swear for annoyance.",
"noChild": true
},
{
"id": "bad:faen ta deg",
"cat": "bad",
"e": "",
"no": "faen ta deg",
"en": "damn you (strong)",
"hook": "Literally 'devil take you'; strong and hostile.",
"noChild": true
},
{
"id": "bad:forbanna",
"cat": "bad",
"e": "",
"no": "forbanna",
"en": "damn / pissed (medium)",
"hook": "Forbanna: cursed, used as angry or damn; medium.",
"noChild": true
},
{
"id": "bad:fandens",
"cat": "bad",
"e": "",
"no": "fandens",
"en": "devil's / damn (medium)",
"hook": "Fandens is an old devil oath; medium.",
"noChild": true
},
{
"id": "bad:fanden",
"cat": "bad",
"e": "",
"no": "fanden",
"en": "the devil / damn (mild)",
"hook": "Fanden is the devil; mild to medium oath.",
"noChild": true
},
{
"id": "bad:tispe",
"cat": "bad",
"e": "",
"no": "tispe",
"en": "bitch (strong)",
"hook": "Tispe means female dog, a strong insult.",
"noChild": true
},
{
"id": "bad:ludder",
"cat": "bad",
"e": "",
"no": "ludder",
"en": "slut (very strong)",
"hook": "Ludder is a harsh sexist insult; very strong.",
"noChild": true
},
{
"id": "bad:pikk",
"cat": "bad",
"e": "",
"no": "pikk",
"en": "dick (very strong)",
"hook": "Pikk is vulgar slang for penis; very rude.",
"noChild": true
},
{
"id": "bad:knulle",
"cat": "bad",
"e": "",
"no": "knulle",
"en": "to fuck (very strong)",
"hook": "Knulle is the common vulgar verb for sex; very rude.",
"noChild": true
},
{
"id": "bad:dumskalle",
"cat": "bad",
"e": "",
"no": "dumskalle",
"en": "dumbass (medium)",
"hook": "Dum is dumb, skalle is skull; medium insult.",
"noChild": true
},
{
"id": "bad:pingle",
"cat": "bad",
"e": "",
"no": "pingle",
"en": "wimp (mild)",
"hook": "Pingle is a wimp or whiner; mild.",
"noChild": true
},
{
"id": "bad:kjøtthue",
"cat": "bad",
"e": "",
"no": "kjøtthue",
"en": "meathead (medium)",
"hook": "Kjøtt is meat, hue is cap; medium insult.",
"noChild": true
},
{
"id": "bad:fjols",
"cat": "bad",
"e": "",
"no": "fjols",
"en": "fool (mild)",
"hook": "Fjols ≈ 'fools', a silly person; mild.",
"noChild": true
},
{
"id": "bad:kjøter",
"cat": "bad",
"e": "",
"no": "kjøter",
"en": "mutt (medium)",
"hook": "Kjøter is a mongrel dog; medium insult.",
"noChild": true
},
{
"id": "bad:pakk",
"cat": "bad",
"e": "",
"no": "pakk",
"en": "scum (medium)",
"hook": "Pakk is riffraff, 'packed' trash; medium.",
"noChild": true
},
{
"id": "bad:kjeltring",
"cat": "bad",
"e": "",
"no": "kjeltring",
"en": "crook (mild)",
"hook": "Kjeltring is a thug; mild to medium.",
"noChild": true
},
{
"id": "bad:jævlig",
"cat": "bad",
"e": "",
"no": "jævlig",
"en": "damn awful (medium)",
"hook": "Jævlig means hellishly bad; medium swear.",
"noChild": true
},
{
"id": "bad:helvetes",
"cat": "bad",
"e": "",
"no": "helvetes",
"en": "hell of a (medium)",
"hook": "Helvetes: 'hell's', used as an intensifier; medium.",
"noChild": true
},
{
"id": "bad:møkka",
"cat": "bad",
"e": "",
"no": "møkka",
"en": "filthy (medium)",
"hook": "Møkka is mucky, dirty; medium.",
"noChild": true
},
{
"id": "bad:pissa",
"cat": "bad",
"e": "",
"no": "pissa",
"en": "pissed (medium)",
"hook": "Pissa: slang pissed off; medium.",
"noChild": true
},
{
"id": "bad:tåpe",
"cat": "bad",
"e": "",
"no": "tåpe",
"en": "fool (mild)",
"hook": "Tåpe is a silly fool; mild.",
"noChild": true
},
{
"id": "bad:teit",
"cat": "bad",
"e": "",
"no": "teit",
"en": "dumb (mild)",
"hook": "Teit means dumb or lame; mild.",
"noChild": true
},
{
"id": "bad:hore",
"cat": "bad",
"e": "",
"no": "hore",
"en": "whore (very strong)",
"hook": "Hore is a harsh sexist insult; very strong.",
"noChild": true
},
{
"id": "bad:rævva",
"cat": "bad",
"e": "",
"no": "rævva",
"en": "ass (strong)",
"hook": "Rævva is vulgar for butt; strong.",
"noChild": true
},
{
"id": "bad:tiss",
"cat": "bad",
"e": "",
"no": "tiss",
"en": "pee (mild)",
"hook": "Tiss is kid-level slang for pee; mild.",
"noChild": true
},
{
"id": "bad:skitt",
"cat": "bad",
"e": "",
"no": "skitt",
"en": "crap (mild)",
"hook": "Skitt is dirt; mild 'crap'.",
"noChild": true
},
{
"id": "bad:dra til helvete",
"cat": "bad",
"e": "",
"no": "dra til helvete",
"en": "go to hell (strong)",
"hook": "Dra is go, til helvete is to hell.",
"noChild": true
},
{
"id": "bad:hold kjeft",
"cat": "bad",
"e": "",
"no": "hold kjeft",
"en": "shut up (rude)",
"hook": "Kjeft is mouth: 'hold your mouth'.",
"noChild": true
}
];
ADD20.forEach(w => WORDS.push(w));
const ADD20b = [
{
"id": "spann",
"cat": "things",
"e": "",
"no": "spann",
"en": "bucket / pail",
"hook": "Spann ≈ 'span': a pail spans a bucket-size."
},
{
"id": "krukke",
"cat": "things",
"e": "",
"no": "krukke",
"en": "jar",
"hook": "Krukke ≈ 'crock': a crock pot is a jar."
},
{
"id": "nøkkelring",
"cat": "things",
"e": "",
"no": "nøkkelring",
"en": "key ring",
"hook": "Nøkkel (key) + ring."
},
{
"id": "søppelbøtte",
"cat": "things",
"e": "",
"no": "søppelbøtte",
"en": "trash can",
"hook": "Søppel (trash) + bøtte (bucket)."
},
{
"id": "bilsete",
"cat": "things",
"e": "",
"no": "bilsete",
"en": "car seat",
"hook": "Bil (car) + sete (seat)."
},
{
"id": "campingvogn",
"cat": "things",
"e": "",
"no": "campingvogn",
"en": "caravan / camper trailer",
"hook": "Camping + vogn (wagon): a camping wagon."
},
{
"id": "sykkellås",
"cat": "things",
"e": "",
"no": "sykkellås",
"en": "bike lock",
"hook": "Sykkel (bike) + lås (lock)."
},
{
"id": "snøscooter",
"cat": "things",
"e": "",
"no": "snøscooter",
"en": "snowmobile",
"hook": "Snø (snow) + scooter."
},
{
"id": "kleshenger",
"cat": "things",
"e": "",
"no": "kleshenger",
"en": "coat hanger",
"hook": "Klær (clothes) + henger (hanger)."
},
{
"id": "vase",
"cat": "things",
"e": "",
"no": "vase",
"en": "vase",
"hook": "Looks and sounds just like 'vase'."
},
{
"id": "stekepanne",
"cat": "things",
"e": "",
"no": "stekepanne",
"en": "frying pan",
"hook": "Steke (fry) + panne (pan)."
},
{
"id": "lenestol",
"cat": "things",
"e": "",
"no": "lenestol",
"en": "armchair",
"hook": "Lene (lean) + stol (chair): a chair to lean back in."
},
{
"id": "det er greit",
"cat": "phrases",
"e": "",
"no": "det er greit",
"en": "it's okay / fine",
"hook": "Greit ≈ 'great': 'it's great' means okay.",
"noChild": true
},
{
"id": "hva gjør du?",
"cat": "phrases",
"e": "",
"no": "hva gjør du?",
"en": "what are you doing?",
"hook": "Hva = what, gjør = do: 'what do you?'",
"noChild": true
},
{
"id": "hvor bor du?",
"cat": "phrases",
"e": "",
"no": "hvor bor du?",
"en": "where do you live?",
"hook": "Bor ≈ 'bore': where do you 'bore' (dwell)?",
"noChild": true
},
{
"id": "hva er dette?",
"cat": "phrases",
"e": "",
"no": "hva er dette?",
"en": "what is this?",
"hook": "Dette ≈ 'dettay': point and ask.",
"noChild": true
},
{
"id": "jeg er sulten",
"cat": "phrases",
"e": "",
"no": "jeg er sulten",
"en": "I am hungry",
"hook": "Sulten ≈ 'sultan', who wants a feast.",
"noChild": true
},
{
"id": "jeg er tørst",
"cat": "phrases",
"e": "",
"no": "jeg er tørst",
"en": "I am thirsty",
"hook": "Tørst ≈ 'thirst' with a rolled r.",
"noChild": true
},
{
"id": "hvor gammel er du?",
"cat": "phrases",
"e": "",
"no": "hvor gammel er du?",
"en": "how old are you?",
"hook": "Gammel ≈ 'gammel' = old, like 'gammer'.",
"noChild": true
},
{
"id": "kan jeg få vann?",
"cat": "phrases",
"e": "",
"no": "kan jeg få vann?",
"en": "can I have water?",
"hook": "Vann ≈ 'wan': a wan glass of water.",
"noChild": true
},
{
"id": "gavekort",
"cat": "shopping",
"e": "",
"no": "gavekort",
"en": "gift card",
"hook": "Gave (gift) + kort (card)."
},
{
"id": "handlenett",
"cat": "shopping",
"e": "",
"no": "handlenett",
"en": "reusable shopping bag",
"hook": "Handle (shop) + nett (net): a net for shopping."
},
{
"id": "bytte",
"cat": "shopping",
"e": "",
"no": "bytte",
"en": "to exchange / return",
"hook": "Bytte ≈ 'bit-a': swap a bit of this for that.",
"noChild": true
},
{
"id": "kundeservice",
"cat": "shopping",
"e": "",
"no": "kundeservice",
"en": "customer service",
"hook": "Looks like 'customer service'.",
"noChild": true
},
{
"id": "vekslepenger",
"cat": "shopping",
"e": "",
"no": "vekslepenger",
"en": "change (coins)",
"hook": "Veksle (exchange) + penger (money).",
"noChild": true
},
{
"id": "pennal",
"cat": "school",
"e": "",
"no": "pennal",
"en": "pencil case",
"hook": "Pennal ≈ 'pen-al': a place for pens."
},
{
"id": "lærebok",
"cat": "school",
"e": "",
"no": "lærebok",
"en": "textbook",
"hook": "Lære (learn) + bok (book)."
},
{
"id": "foreldremøte",
"cat": "school",
"e": "",
"no": "foreldremøte",
"en": "parent meeting",
"hook": "Foreldre (parents) + møte (meeting).",
"noChild": true
},
{
"id": "skolebuss",
"cat": "school",
"e": "",
"no": "skolebuss",
"en": "school bus",
"hook": "Skole + buss: a school bus."
},
{
"id": "matematikk",
"cat": "school",
"e": "",
"no": "matematikk",
"en": "mathematics",
"hook": "Matematikk ≈ 'mathematics'.",
"noChild": true
},
{
"id": "rangle",
"cat": "kids",
"e": "",
"no": "rangle",
"en": "rattle",
"hook": "Rangle ≈ 'rattle': it makes a rattle sound."
},
{
"id": "bæresele",
"cat": "kids",
"e": "",
"no": "bæresele",
"en": "baby carrier",
"hook": "Bære (carry) + sele (harness)."
},
{
"id": "dukkehus",
"cat": "kids",
"e": "",
"no": "dukkehus",
"en": "dollhouse",
"hook": "Dukke (doll) + hus (house)."
},
{
"id": "lekebil",
"cat": "kids",
"e": "",
"no": "lekebil",
"en": "toy car",
"hook": "Leke (play) + bil (car)."
},
{
"id": "lekegrind",
"cat": "kids",
"e": "",
"no": "lekegrind",
"en": "playpen",
"hook": "Leke (play) + grind (gate)."
},
{
"id": "leirbål",
"cat": "outdoors",
"e": "",
"no": "leirbål",
"en": "campfire",
"hook": "Leir (camp) + bål (fire)."
},
{
"id": "tursti",
"cat": "outdoors",
"e": "",
"no": "tursti",
"en": "hiking trail",
"hook": "Tur (trip) + sti (path)."
},
{
"id": "fyrstikker",
"cat": "outdoors",
"e": "",
"no": "fyrstikker",
"en": "matches",
"hook": "Fyr (fire) + stikker (sticks): fire sticks."
},
{
"id": "svømmevest",
"cat": "outdoors",
"e": "",
"no": "svømmevest",
"en": "life jacket",
"hook": "Svømme (swim) + vest."
},
{
"id": "padleåre",
"cat": "outdoors",
"e": "",
"no": "padleåre",
"en": "paddle",
"hook": "Padle (paddle) + åre (oar)."
},
{
"id": "datamus",
"cat": "tech",
"e": "",
"no": "datamus",
"en": "computer mouse",
"hook": "Data + mus (mouse)."
},
{
"id": "klikke",
"cat": "tech",
"e": "",
"no": "klikke",
"en": "to click",
"hook": "Klikke ≈ 'click'.",
"noChild": true
},
{
"id": "ruter",
"cat": "tech",
"e": "",
"no": "ruter",
"en": "router",
"hook": "Ruter ≈ 'router'."
},
{
"id": "gågate",
"cat": "places",
"e": "",
"no": "gågate",
"en": "pedestrian street",
"hook": "Gå (walk) + gate (street).",
"noChild": true
},
{
"id": "vaskeri",
"cat": "places",
"e": "",
"no": "vaskeri",
"en": "laundromat",
"hook": "Vaske (wash) + -eri (place).",
"noChild": true
},
{
"id": "idrettshall",
"cat": "places",
"e": "",
"no": "idrettshall",
"en": "sports hall",
"hook": "Idrett (sport) + hall.",
"noChild": true
},
{
"id": "strømpe",
"cat": "clothes",
"e": "",
"no": "strømpe",
"en": "sock / stocking",
"hook": "Strømpe ≈ 'stromp': a stomping sock."
},
{
"id": "skidress",
"cat": "clothes",
"e": "",
"no": "skidress",
"en": "ski suit",
"hook": "Ski + dress (suit)."
},
{
"id": "bukseseler",
"cat": "clothes",
"e": "",
"no": "bukseseler",
"en": "suspenders",
"hook": "Bukse (pants) + seler (straps)."
},
{
"id": "melis",
"cat": "baking",
"e": "",
"no": "melis",
"en": "powdered sugar",
"hook": "Mel (flour) + is (ice): icy-fine sugar."
},
{
"id": "glasur",
"cat": "baking",
"e": "",
"no": "glasur",
"en": "icing / glaze",
"hook": "Glasur ≈ 'glazier': glaze on a cake."
},
{
"id": "bakepapir",
"cat": "baking",
"e": "",
"no": "bakepapir",
"en": "baking paper",
"hook": "Bake + papir."
},
{
"id": "svigerforeldre",
"cat": "family",
"e": "",
"no": "svigerforeldre",
"en": "parents-in-law",
"hook": "Sviger (in-law) + foreldre (parents).",
"noChild": true
},
{
"id": "søskenbarn",
"cat": "family",
"e": "",
"no": "søskenbarn",
"en": "cousin",
"hook": "Søsken (siblings) + barn (child).",
"noChild": true
},
{
"id": "rådyr",
"cat": "animals",
"e": "",
"no": "rådyr",
"en": "roe deer",
"hook": "Råd + dyr (animal): a deer that 'advises'."
},
{
"id": "orm",
"cat": "animals",
"e": "",
"no": "orm",
"en": "snake / worm",
"hook": "Orm ≈ 'worm'."
},
{
"id": "tommestokk",
"cat": "tools",
"e": "",
"no": "tommestokk",
"en": "folding ruler",
"hook": "Tomme (inch) + stokk (stick)."
},
{
"id": "jeg tenker på deg",
"cat": "love",
"e": "",
"no": "jeg tenker på deg",
"en": "I'm thinking of you",
"hook": "Tenker ≈ 'thinker': I'm thinking of you.",
"noChild": true
},
{
"id": "ravn",
"cat": "vikings",
"e": "",
"no": "ravn",
"en": "raven",
"hook": "Ravn ≈ 'raven'; Odin's birds."
},
{
"id": "bad:tulling",
"cat": "bad",
"e": "",
"no": "tulling",
"en": "fool / idiot (mild)",
"hook": "Tulling ≈ 'tool': a fool; mild, teasing insult.",
"noChild": true
}
];
ADD20b.forEach(w => WORDS.push(w));

// ---------- AUDIT (2026-12-10): every word checked for set fit ----------
const AUDIT_MOVE = [["baking", "forsiktig", "daily"], ["baking", "brunost", "food"], ["baking", "kakao", "food"], ["baking", "blåbær", "food"], ["family", "hund", "animals"], ["family", "katt", "animals"], ["family", "kjæledyr", "animals"], ["family", "nabo", "people"], ["family", "gjest", "people"], ["family", "tenåring", "people"], ["family", "voksen", "people"], ["family", "bursdag", "daily"], ["family", "brud", "love"], ["family", "brudgom", "love"], ["family", "nyfødt", "kids"], ["family", "spedbarn", "kids"], ["family", "småbarn", "kids"], ["family", "gravid", "health"], ["family", "fødsel", "health"], ["feelings", "syk", "health"], ["feelings", "frisk", "health"], ["jul", "snø", "nature"], ["jul", "vinter", "nature"], ["jul", "kald", "nature"], ["jul", "snømann", "kids"], ["jul", "akebrett", "outdoors"], ["jul", "skøyter", "outdoors"], ["jul", "ski", "outdoors"], ["jul", "peis", "home"], ["kids", "bok", "school"], ["love", "familie", "family"], ["love", "kone", "family"], ["love", "mann", "family"], ["love", "sov godt", "phrases"], ["love", "kosedyr", "kids"], ["space", "nordlys", "nature"], ["space", "himmel", "nature"], ["space", "soloppgang", "nature"], ["space", "oksygen", "nature"], ["space", "mørketid", "nature"], ["space", "dagslys", "nature"], ["space", "solstråle", "nature"], ["space", "solenergi", "tech"], ["bad", "tiss", "kids"], ["outdoors", "treningssenter", "places"], ["outdoors", "fyr", "places"], ["outdoors", "tjern", "nature"], ["outdoors", "åker", "nature"], ["outdoors", "topp", "nature"], ["people", "troll", "gods"], ["phrases", "selvfølgelig", "daily"], ["phrases", "kanskje", "daily"], ["phrases", "hjelp!", "daily"], ["places", "fjell", "nature"], ["places", "skog", "nature"], ["places", "hav", "nature"], ["places", "isbre", "nature"], ["places", "vulkan", "nature"], ["places", "grotte", "nature"], ["school", "tall", "numbers"], ["school", "fil", "tech"], ["school", "mappe", "tech"], ["school", "nettverk", "tech"], ["school", "vedlegg", "tech"], ["shopping", "lommetørkle", "things"], ["things", "jakke", "clothes"], ["things", "sko", "clothes"], ["things", "penger", "shopping"], ["things", "kniv", "home"], ["things", "dusj", "home"], ["things", "sofa", "home"], ["things", "stekepanne", "home"], ["things", "lenestol", "home"], ["things", "mobilcover", "tech"], ["things", "sykkelbane", "travel"], ["tools", "kost", "home"], ["tools", "bøtte", "home"], ["tools", "brannslukker", "home"], ["tools", "støvsuger", "home"], ["tools", "hageslange", "home"], ["tools", "vannkanne", "home"], ["tools", "saks", "things"], ["tools", "lommelykt", "things"], ["tools", "magnet", "things"], ["tools", "hengelås", "things"], ["tools", "lås", "things"], ["tools", "hansker", "clothes"], ["tools", "hjelm", "outdoors"], ["travel", "frokost", "food"], ["vikings", "ild", "nature"], ["vikings", "storm", "nature"], ["vikings", "skjegg", "body"], ["vikings", "ravn", "animals"]];
const AUDIT_REMOVE = [["animals", "orm"], ["bad", "fy faen"], ["bad", "for faen"], ["bad", "faen ta deg"], ["bad", "dra til helvete"], ["bad", "hold kjeft"], ["bad", "tåpe"], ["bad", "fjols"], ["bad", "møkka"], ["bad", "rævva"], ["bad", "pikk"], ["baking", "visp"], ["baking", "mandler"], ["body", "strupe"], ["clothes", "pyjamas"], ["clothes", "strømpe"], ["clothes", "kåpe"], ["clothes", "badetøy"], ["colors", "fargestift"], ["colors", "kube"], ["daily", "unnskyld meg"], ["daily", "vi ses"], ["daily", "hvor mye?"], ["daily", "god helg"], ["daily", "morn"], ["feelings", "lykkelig"], ["feelings", "trist"], ["feelings", "utmattet"], ["food", "is"], ["food", "svin"], ["food", "poteter"], ["gods", "Skidbladnir"], ["gods", "Tanngnjost"], ["gods", "Audhumbla"], ["gods", "Garm"], ["health", "bind"], ["health", "legemiddel"], ["health", "Gode råd til å bli frisk"], ["jul", "glögg"], ["jul", "risengrynsgrøt"], ["jul", "pepperkaker"], ["jul", "julenisse"], ["jul", "juleaften"], ["jul", "julegave"], ["jul", "pynt"], ["jul", "adventskalender"], ["jul", "stearinlys"], ["kids", "dans"], ["kids", "sekk"], ["kids", "bamsebjørn"], ["kids", "tåsko"], ["kids", "tre-hjulssykkel"], ["kids", "tøyelefant"], ["kids", "modellering"], ["kids", "skoleveske"], ["kids", "dress"], ["love", "ektemann"], ["love", "kjæresten min"], ["love", "tålmodighet"], ["love", "trygghet"], ["outdoors", "fottur"], ["outdoors", "leirbål"], ["outdoors", "tursti"], ["outdoors", "tursko"], ["people", "brannkonstabel"], ["people", "bokholder"], ["people", "lastebilsjåfør"], ["phrases", "kan jeg få"], ["phrases", "god tur"], ["phrases", "lykke til"], ["phrases", "velkommen"], ["phrases", "ingen problem"], ["phrases", "jeg er fra Amerika"], ["phrases", "hold deg i ro"], ["places", "stasjon"], ["school", "bærbar"], ["school", "mobil"], ["school", "stifter"], ["shopping", "vott"], ["shopping", "penger tilbake"], ["shopping", "pengebok"], ["shopping", "Har dere ...?"], ["shopping", "Jeg søker ..."], ["shopping", "Hyggelig å handle"], ["shopping", "Ha en fin dag!"], ["shopping", "Jeg vil gjerne ha ..."], ["space", "jorda"], ["space", "melkeveien"], ["space", "solsystemet"], ["space", "sola"], ["space", "månen"], ["space", "kratere"], ["space", "mørkt hull"], ["space", "ringene"], ["tech", "epost"], ["tech", "datamus"], ["tech", "dataspill"], ["things", "t-bane"], ["things", "TV"], ["things", "søppelbøtte"], ["tools", "krafse"], ["tools", "fuktmåler"], ["tools", "fuktighetsmåler"], ["tools", "loddsnor"], ["tools", "lodd"], ["tools", "stiftsag"], ["tools", "ruller"]];
const AUDIT_HOOK = [["jul", "mandarin", "Man-DAR-in: a bowl of mandarins on the table is a classic Norwegian Christmas smell and treat."], ["jul", "nøtter", "Nuts sit in a bowl next to the mandarins; cracking nuts is a Norwegian Jul pastime."], ["jul", "brus", "Julebrus, a sweet red Christmas soda, is what Norwegian kids drink at Jul."], ["jul", "risgrøt", "Rice porridge with a hidden almond; whoever finds it wins a marzipan pig."], ["jul", "multekrem", "Cloudberry cream is a beloved Norwegian Christmas dessert made from golden Arctic berries."], ["jul", "lussekatt", "Saffron buns baked for Lucia Day on Dec 13, the start of Norwegian Jul baking."], ["jul", "ribbe", "Pork belly with crackling, the most popular Norwegian Christmas Eve dinner."], ["jul", "julebukk", "Kids and adults in costume go door to door between Christmas and New Year, like Halloween trick-or-treating."], ["jul", "lutefisk", "Lye-cured fish, a traditional Norwegian Christmas dish that Norwegian-Americans also serve."], ["outdoors", "kvikklunsj", "Kvikk Lunsj is the chocolate bar Norwegians always pack on a ski trip, especially at Easter."], ["phrases", "takk for sist", "Norwegians say 'thanks for last time' when they meet again after any shared party, meal or visit."], ["shopping", "pant", "Pant is the deposit on bottles and cans; Norwegians return them to a machine for money back."], ["places", "hytte", "A hytte is a mountain or seaside cabin; many Norwegians spend holidays and Easter there."], ["vikings", "sølv", "Vikings gathered silver from raids and trade and buried hoards of it."], ["vikings", "gull", "Vikings valued gold as treasure and gift to show a chief's wealth."], ["baking", "lompe", "A soft potato flatbread rolled around hot dogs at Norwegian summer grill nights."]];
AUDIT_MOVE.forEach(([from, no, to]) => { const w = WORDS.find(x => x.cat === from && x.no === no); if (w) { w.cat = to; if (to === "bad") w.id = "bad:" + no; } });
AUDIT_HOOK.forEach(([c, no, hook]) => { const w = WORDS.find(x => x.no === no); if (w) w.hook = hook; });
AUDIT_REMOVE.forEach(([c, no]) => { const i = WORDS.findIndex(x => x.cat === c && x.no === no); if (i >= 0) WORDS.splice(i, 1); });

// ---------- MYTHICAL CREATURES + top-ups (2026-12-10) ----------
CATS.splice(CATS.findIndex(c => c.id === "vikings") + 1, 0, {"id": "creatures", "e": "🧌", "no": "Fabeldyr", "en": "Mythical creatures", "desc": "Trolls, spirits and monsters from Norwegian folklore and Norse myth.", "noChild": true});
const ADD20c = [
{
"id": "huldra",
"cat": "creatures",
"e": "",
"no": "huldra",
"en": "huldra (forest woman with a cow tail)",
"hook": "Hulder-ra: a lovely forest woman who hides a cow's tail.",
"noChild": true
},
{
"id": "nøkken",
"cat": "creatures",
"e": "",
"no": "nøkken",
"en": "the nix (water spirit)",
"hook": "Nøkken lurks in dark ponds: 'knock-en' on your boat from below.",
"noChild": true
},
{
"id": "draug",
"cat": "creatures",
"e": "",
"no": "draug",
"en": "draug (ghost of a drowned sailor)",
"hook": "Draug sounds like 'drowg', as in drowned.",
"noChild": true
},
{
"id": "fossegrim",
"cat": "creatures",
"e": "",
"no": "fossegrim",
"en": "waterfall spirit who plays the fiddle",
"hook": "Fosse = waterfall, grim = grim; he fiddles in the spray.",
"noChild": true
},
{
"id": "lindorm",
"cat": "creatures",
"e": "",
"no": "lindorm",
"en": "lindworm (wingless serpent-dragon)",
"hook": "Lind-orm: 'worm' is orm, so a giant worm.",
"noChild": true
},
{
"id": "sjøorm",
"cat": "creatures",
"e": "",
"no": "sjøorm",
"en": "sea serpent",
"hook": "Sjø = sea, orm = worm: a worm of the sea.",
"noChild": true
},
{
"id": "havfrue",
"cat": "creatures",
"e": "",
"no": "havfrue",
"en": "mermaid",
"hook": "Hav = sea, frue = lady: lady of the sea.",
"noChild": true
},
{
"id": "skogsrå",
"cat": "creatures",
"e": "",
"no": "skogsrå",
"en": "forest spirit",
"hook": "Skog = forest; the rå is the one who rules it.",
"noChild": true
},
{
"id": "tusse",
"cat": "creatures",
"e": "",
"no": "tusse",
"en": "little underground folk (gnome-like)",
"hook": "Tusse sounds like 'toosh-ay': tiny and sneaky.",
"noChild": true
},
{
"id": "vette",
"cat": "creatures",
"e": "",
"no": "vette",
"en": "wight (small nature spirit)",
"hook": "Vette is like 'wet' with a V: a little spirit in damp places.",
"noChild": true
},
{
"id": "gjenganger",
"cat": "creatures",
"e": "",
"no": "gjenganger",
"en": "ghost / one who walks again",
"hook": "Gjen = again, gå = walk: he walks again.",
"noChild": true
},
{
"id": "skrømt",
"cat": "creatures",
"e": "",
"no": "skrømt",
"en": "spook / bogeyman",
"hook": "A skrømt goes 'SKRUMT' in the night.",
"noChild": true
},
{
"id": "mare",
"cat": "creatures",
"e": "",
"no": "mare",
"en": "nightmare spirit",
"hook": "Mare is the root of English 'nightmare': it sits on your chest.",
"noChild": true
},
{
"id": "varulv",
"cat": "creatures",
"e": "",
"no": "varulv",
"en": "werewolf",
"hook": "Var = man (old word), ulv = wolf: a man-wolf.",
"noChild": true
},
{
"id": "trollunge",
"cat": "creatures",
"e": "",
"no": "trollunge",
"en": "troll child",
"hook": "Troll + unge (kid): a baby troll in the fairy tales.",
"noChild": true
},
{
"id": "uhyre",
"cat": "creatures",
"e": "",
"no": "uhyre",
"en": "monster / beast",
"hook": "U-hyre: 'un-tame', a thing that is not friendly.",
"noChild": true
},
{
"id": "heks",
"cat": "creatures",
"e": "",
"no": "heks",
"en": "witch",
"hook": "Heks = hex: she casts a hex.",
"noChild": true
},
{
"id": "vampyr",
"cat": "creatures",
"e": "",
"no": "vampyr",
"en": "vampire",
"hook": "Same as the English word, spelled with y.",
"noChild": true
},
{
"id": "kraken",
"cat": "creatures",
"e": "",
"no": "kraken",
"en": "kraken (giant sea monster)",
"hook": "The Norse sea monster; the name stayed the same in English."
},
{
"id": "enhjørning",
"cat": "creatures",
"e": "",
"no": "enhjørning",
"en": "unicorn",
"hook": "En = one, hjørning ≈ horn: one horn."
},
{
"id": "kjempe",
"cat": "creatures",
"e": "",
"no": "kjempe",
"en": "giant",
"hook": "Kjempe: 'SHEM-peh', also used to mean 'great' (kjempefint).",
"noChild": true
},
{
"id": "rimtusse",
"cat": "creatures",
"e": "",
"no": "rimtusse",
"en": "frost giant",
"hook": "Rim = frost, tusse = goblin: a frosty giant from the myths.",
"noChild": true
},
{
"id": "lyktemann",
"cat": "creatures",
"e": "",
"no": "lyktemann",
"en": "will-o'-the-wisp",
"hook": "Lykte = lantern, mann = man: the lantern man lights the bog.",
"noChild": true
},
{
"id": "fabeldyr",
"cat": "creatures",
"e": "",
"no": "fabeldyr",
"en": "mythical creature",
"hook": "Fabel = fable, dyr = animal: a fable animal.",
"noChild": true
},
{
"id": "trollkjerring",
"cat": "creatures",
"e": "",
"no": "trollkjerring",
"en": "troll hag / witch",
"hook": "Troll + kjerring (old woman): a troll granny from fairy tales.",
"noChild": true
},
{
"id": "slegge",
"cat": "tools",
"e": "",
"no": "slegge",
"en": "sledgehammer",
"hook": "Slegge ≈ 'sledge': the big heavy hammer.",
"noChild": true
},
{
"id": "klubbe",
"cat": "tools",
"e": "",
"no": "klubbe",
"en": "mallet",
"hook": "Klubbe is a club: a wooden hammer.",
"noChild": true
},
{
"id": "bor",
"cat": "tools",
"e": "",
"no": "bor",
"en": "drill bit",
"hook": "Bor = 'bore': it bores a hole.",
"noChild": true
},
{
"id": "arbeidsbenk",
"cat": "tools",
"e": "",
"no": "arbeidsbenk",
"en": "workbench",
"hook": "Arbeid = work, benk = bench.",
"noChild": true
},
{
"id": "skruestikke",
"cat": "tools",
"e": "",
"no": "skruestikke",
"en": "vise",
"hook": "Skrue = screw, stikke = grip: the screw grip.",
"noChild": true
},
{
"id": "kubein",
"cat": "tools",
"e": "",
"no": "kubein",
"en": "crowbar",
"hook": "Ku-bein = cow leg: the curved bar looks like one.",
"noChild": true
},
{
"id": "kniptang",
"cat": "tools",
"e": "",
"no": "kniptang",
"en": "pliers (cutting)",
"hook": "Knip = snip, tang = tongs: snipping tongs.",
"noChild": true
},
{
"id": "vernebriller",
"cat": "tools",
"e": "",
"no": "vernebriller",
"en": "safety glasses",
"hook": "Verne = protect, briller = glasses.",
"noChild": true
},
{
"id": "ørevern",
"cat": "tools",
"e": "",
"no": "ørevern",
"en": "ear protection",
"hook": "Øre = ear, vern = protection.",
"noChild": true
},
{
"id": "limpistol",
"cat": "tools",
"e": "",
"no": "limpistol",
"en": "glue gun",
"hook": "Lim = glue, pistol = pistol: a glue pistol.",
"noChild": true
},
{
"id": "loddebolt",
"cat": "tools",
"e": "",
"no": "loddebolt",
"en": "soldering iron",
"hook": "Lodde = solder, bolt = bolt: a hot bolt that melts solder.",
"noChild": true
},
{
"id": "hakke",
"cat": "tools",
"e": "",
"no": "hakke",
"en": "pickaxe",
"hook": "Hakke ≈ 'hack': you hack the ground with it.",
"noChild": true
},
{
"id": "rasp",
"cat": "tools",
"e": "",
"no": "rasp",
"en": "rasp (coarse file)",
"hook": "Same word as English rasp: rough and scratchy.",
"noChild": true
},
{
"id": "stikksag",
"cat": "tools",
"e": "",
"no": "stikksag",
"en": "jigsaw",
"hook": "Stikk = stab: a saw that stabs into wood.",
"noChild": true
},
{
"id": "kosmos",
"cat": "space",
"e": "",
"no": "kosmos",
"en": "cosmos",
"hook": "Same root as English cosmos.",
"noChild": true
},
{
"id": "stjernetåke",
"cat": "space",
"e": "",
"no": "stjernetåke",
"en": "nebula",
"hook": "Stjerne = star, tåke = fog: a star fog.",
"noChild": true
},
{
"id": "atmosfære",
"cat": "space",
"e": "",
"no": "atmosfære",
"en": "atmosphere",
"hook": "Nearly the English word.",
"noChild": true
},
{
"id": "vektløshet",
"cat": "space",
"e": "",
"no": "vektløshet",
"en": "weightlessness",
"hook": "Vekt = weight, løs = less, het = ness.",
"noChild": true
},
{
"id": "astronom",
"cat": "space",
"e": "",
"no": "astronom",
"en": "astronomer",
"hook": "Same as English astronomer, no -er.",
"noChild": true
},
{
"id": "observatorium",
"cat": "space",
"e": "",
"no": "observatorium",
"en": "observatory",
"hook": "Observer + -ium: where you observe the stars.",
"noChild": true
},
{
"id": "romkapsel",
"cat": "space",
"e": "",
"no": "romkapsel",
"en": "space capsule",
"hook": "Rom = space, kapsel = capsule.",
"noChild": true
},
{
"id": "kosmonaut",
"cat": "space",
"e": "",
"no": "kosmonaut",
"en": "cosmonaut",
"hook": "Russian-style astronaut, same spelling.",
"noChild": true
},
{
"id": "romferge",
"cat": "space",
"e": "",
"no": "romferge",
"en": "space shuttle",
"hook": "Rom = space, ferge = ferry: a ferry to space.",
"noChild": true
},
{
"id": "dvergplanet",
"cat": "space",
"e": "",
"no": "dvergplanet",
"en": "dwarf planet",
"hook": "Dverg = dwarf, planet = planet; Pluto is one.",
"noChild": true
},
{
"id": "julenek",
"cat": "jul",
"e": "",
"no": "julenek",
"en": "Christmas sheaf for the birds",
"hook": "Jule + nek (sheaf of grain): a gift of grain for birds at Jul.",
"noChild": true
},
{
"id": "juledag",
"cat": "jul",
"e": "",
"no": "juledag",
"en": "Christmas Day",
"hook": "Jul + dag: the 25th.",
"noChild": true
},
{
"id": "romjul",
"cat": "jul",
"e": "",
"no": "romjul",
"en": "days between Christmas and New Year",
"hook": "Rom = room/space: the roomy days between the holidays.",
"noChild": true
},
{
"id": "kransekake",
"cat": "jul",
"e": "",
"no": "kransekake",
"en": "ring cake (wreath cake)",
"hook": "Krans = wreath, kake = cake: a tower of almond rings.",
"noChild": true
},
{
"id": "ønskeliste",
"cat": "jul",
"e": "",
"no": "ønskeliste",
"en": "wish list",
"hook": "Ønske = wish, liste = list.",
"noChild": true
},
{
"id": "julekule",
"cat": "jul",
"e": "",
"no": "julekule",
"en": "Christmas ornament (bauble)",
"hook": "Jule + kule = Christmas ball.",
"noChild": true
},
{
"id": "julegran",
"cat": "jul",
"e": "",
"no": "julegran",
"en": "Christmas tree (spruce)",
"hook": "Gran is the spruce tree itself."
},
{
"id": "julestjerne",
"cat": "jul",
"e": "",
"no": "julestjerne",
"en": "poinsettia (Christmas star)",
"hook": "Jule + stjerne: the red plant called Christmas star.",
"noChild": true
},
{
"id": "sandkake",
"cat": "jul",
"e": "",
"no": "sandkake",
"en": "sand cake (Christmas cookie)",
"hook": "Sand + kake: a crumbly, sandy cake.",
"noChild": true
},
{
"id": "berlinerkrans",
"cat": "jul",
"e": "",
"no": "berlinerkrans",
"en": "Berliner wreath cookie",
"hook": "A buttery wreath cookie; one of the seven Jul cookies.",
"noChild": true
},
{
"id": "peppernøtter",
"cat": "jul",
"e": "",
"no": "peppernøtter",
"en": "little spiced cookies",
"hook": "Pepper + nøtter (nuts): spicy cookie nuts.",
"noChild": true
},
{
"id": "juleferie",
"cat": "jul",
"e": "",
"no": "juleferie",
"en": "Christmas holiday",
"hook": "Jul + ferie = holiday.",
"noChild": true
},
{
"id": "slektstre",
"cat": "family",
"e": "",
"no": "slektstre",
"en": "family tree",
"hook": "Slekt = family line, tre = tree.",
"noChild": true
},
{
"id": "tremenning",
"cat": "family",
"e": "",
"no": "tremenning",
"en": "second cousin",
"hook": "Tre = three: a cousin three steps away.",
"noChild": true
},
{
"id": "fosterbarn",
"cat": "family",
"e": "",
"no": "fosterbarn",
"en": "foster child",
"hook": "Foster ≈ foster; barn = child.",
"noChild": true
},
{
"id": "svigerfamilie",
"cat": "family",
"e": "",
"no": "svigerfamilie",
"en": "in-laws (family)",
"hook": "Svoger/sviger = in-law, familie = family.",
"noChild": true
},
{
"id": "kjernefamilie",
"cat": "family",
"e": "",
"no": "kjernefamilie",
"en": "nuclear family",
"hook": "Kjerne = core: the core family.",
"noChild": true
},
{
"id": "oldebarn",
"cat": "family",
"e": "",
"no": "oldebarn",
"en": "great-grandchild",
"hook": "Olde = great (as in oldemor) + barn.",
"noChild": true
},
{
"id": "bad:idiot",
"cat": "bad",
"e": "",
"no": "idiot",
"en": "idiot",
"hook": "Same as English; rude but common.",
"noChild": true
},
{
"id": "bad:dumming",
"cat": "bad",
"e": "",
"no": "dumming",
"en": "dummy / stupid person",
"hook": "Dum = dumb. A mild insult.",
"noChild": true
},
{
"id": "bad:kjerring",
"cat": "bad",
"e": "",
"no": "kjerring",
"en": "old hag / nag",
"hook": "Means 'old woman'; rude when aimed at someone.",
"noChild": true
},
{
"id": "bad:drittlei",
"cat": "bad",
"e": "",
"no": "drittlei",
"en": "sick to death of it",
"hook": "Dritt = shit, lei = tired of: very strong 'fed up'.",
"noChild": true
},
{
"id": "bad:drittvær",
"cat": "bad",
"e": "",
"no": "drittvær",
"en": "shitty weather",
"hook": "Dritt + vær: common and very rude for awful weather.",
"noChild": true
},
{
"id": "bad:pissfull",
"cat": "bad",
"e": "",
"no": "pissfull",
"en": "pissed drunk",
"hook": "Piss + full: wasted; rude slang.",
"noChild": true
},
{
"id": "i like måte",
"cat": "phrases",
"e": "",
"no": "i like måte",
"en": "likewise",
"hook": "I like måte = in like manner: same to you.",
"noChild": true
},
{
"id": "samme til deg",
"cat": "phrases",
"e": "",
"no": "samme til deg",
"en": "same to you",
"hook": "Samme = same, til deg = to you.",
"noChild": true
},
{
"id": "bare hyggelig",
"cat": "phrases",
"e": "",
"no": "bare hyggelig",
"en": "you're welcome",
"hook": "Bare = just, hyggelig = pleasant: just a pleasure.",
"noChild": true
},
{
"id": "garanti",
"cat": "shopping",
"e": "",
"no": "garanti",
"en": "warranty",
"hook": "Same as guarantee.",
"noChild": true
},
{
"id": "levering",
"cat": "shopping",
"e": "",
"no": "levering",
"en": "delivery",
"hook": "Levere = deliver (≈ liver).",
"noChild": true
},
{
"id": "kjærlighetsbrev",
"cat": "love",
"e": "",
"no": "kjærlighetsbrev",
"en": "love letter",
"hook": "Kjærlighet = love, brev = letter.",
"noChild": true
},
{
"id": "vifte",
"cat": "things",
"e": "",
"no": "vifte",
"en": "fan",
"hook": "Vifte: fan, like a hand fan or desk fan.",
"noChild": true
},
{
"id": "kalkulator",
"cat": "school",
"e": "",
"no": "kalkulator",
"en": "calculator",
"hook": "Same as calculator.",
"noChild": true
}
];
ADD20c.forEach(w => WORDS.push(w));
const MOVE20c = [["people", "troll", "creatures"], ["gods", "Sleipner", "creatures"], ["gods", "Fenrisulven", "creatures"], ["gods", "Midgardsormen", "creatures"], ["gods", "Valkyrjer", "creatures"], ["gods", "dverger", "creatures"], ["gods", "alver", "creatures"], ["gods", "jotner", "creatures"], ["gods", "Nidhogg", "creatures"], ["gods", "Ratatosk", "creatures"], ["gods", "Gullinbursti", "creatures"], ["gods", "Hugin og Munin", "creatures"], ["jul", "nisse", "creatures"]];
MOVE20c.forEach(([from, no, to]) => { const w = WORDS.find(x => x.cat === from && x.no === no); if (w) w.cat = to; });
