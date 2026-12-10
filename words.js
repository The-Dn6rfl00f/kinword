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

// ---------- SUBSECTIONS + 105 words per set (2026-12-10) ----------
const SUBS = {"tools": [{"id": "hand", "no": "Håndverktøy", "en": "Hand tools"}, {"id": "power", "no": "Elektroverktøy", "en": "Power tools"}, {"id": "fix", "no": "Festemidler og materialer", "en": "Fasteners & materials"}, {"id": "paint", "no": "Maling og lim", "en": "Paint & glue"}, {"id": "meas", "no": "Måling og utstyr", "en": "Measuring & gear"}, {"id": "safe", "no": "Verneutstyr", "en": "Safety gear"}, {"id": "garden", "no": "Hageredskap", "en": "Garden tools"}], "space": [{"id": "planets", "no": "Planeter og måner", "en": "Planets & moons"}, {"id": "stars", "no": "Stjerner og himmelen", "en": "Stars & the sky"}, {"id": "phenom", "no": "Fenomener og krefter", "en": "Space phenomena"}, {"id": "craft", "no": "Romfart", "en": "Spaceflight"}, {"id": "people", "no": "Folk og forskning", "en": "People & science"}, {"id": "act", "no": "Handlinger", "en": "Actions"}], "jul": [{"id": "food", "no": "Julemat og drikke", "en": "Christmas food & drink"}, {"id": "deco", "no": "Pynt og symboler", "en": "Decorations & symbols"}, {"id": "events", "no": "Dager og tradisjoner", "en": "Days & traditions"}, {"id": "gifts", "no": "Gaver og nisser", "en": "Gifts & gnomes"}, {"id": "acts", "no": "Julegjøremål", "en": "Christmas to-dos"}, {"id": "story", "no": "Julefortellingen", "en": "The Nativity story"}, {"id": "newyear", "no": "Nyttår", "en": "New Year"}], "daily": [{"id": "greet", "no": "Hilsener", "en": "Greetings"}, {"id": "polite", "no": "Høflighet og svar", "en": "Manners & answers"}, {"id": "talk", "no": "Småprat", "en": "Small talk"}, {"id": "routine", "no": "Rutiner", "en": "Daily routines"}, {"id": "cmds", "no": "Små beskjeder", "en": "Little commands"}, {"id": "react", "no": "Utrop", "en": "Exclamations"}, {"id": "time", "no": "Tid og hyppighet", "en": "Time & how often"}], "feelings": [{"id": "glad", "no": "Glade følelser", "en": "Happy feelings"}, {"id": "trist", "no": "Triste følelser", "en": "Sad feelings"}, {"id": "sint", "no": "Sinne og irritasjon", "en": "Anger & annoyance"}, {"id": "redd", "no": "Frykt og uro", "en": "Fear & worry"}, {"id": "kropp", "no": "Kropp og energi", "en": "Body & energy"}, {"id": "sinn", "no": "Sinn og karakter", "en": "Mind & character"}], "food": [{"id": "kjott", "no": "Kjøtt og fisk", "en": "Meat & fish"}, {"id": "gront", "no": "Grønnsaker", "en": "Vegetables"}, {"id": "frukt", "no": "Frukt og bær", "en": "Fruit & berries"}, {"id": "meieri", "no": "Meieri og egg", "en": "Dairy & eggs"}, {"id": "brod", "no": "Brød og korn", "en": "Bread & grains"}, {"id": "drikke", "no": "Drikke", "en": "Drinks"}, {"id": "retter", "no": "Retter og måltider", "en": "Dishes & meals"}], "tech": [{"id": "enheter", "no": "Enheter", "en": "Devices"}, {"id": "strom", "no": "Strøm og lading", "en": "Power & charging"}, {"id": "nett", "no": "Internett og nettverk", "en": "Internet & networks"}, {"id": "program", "no": "Programmer og filer", "en": "Software & files"}, {"id": "sikkerhet", "no": "Konto og sikkerhet", "en": "Accounts & security"}, {"id": "media", "no": "Lyd, bilde og spill", "en": "Media & games"}], "love": [{"id": "folelser", "no": "Kjærlighet og varme", "en": "Love & warmth"}, {"id": "ord", "no": "Kjærlige ord", "en": "Loving words"}, {"id": "gester", "no": "Gester og handlinger", "en": "Gestures & actions"}, {"id": "venner", "no": "Venner og samhold", "en": "Friends & togetherness"}, {"id": "romantikk", "no": "Romantikk og bryllup", "en": "Romance & weddings"}, {"id": "egenskaper", "no": "Snille egenskaper", "en": "Kind qualities"}], "kids": [{"id": "kid", "no": "Barn og baby", "en": "Kids & babies"}, {"id": "gear", "no": "Babyting og klær", "en": "Baby gear & clothes"}, {"id": "toys", "no": "Leker", "en": "Toys"}, {"id": "move", "no": "Lek og bevegelse", "en": "Play & actions"}, {"id": "create", "no": "Kreativt", "en": "Arts & crafts"}, {"id": "fun", "no": "Moro og eventyr", "en": "Fun & fairy tales"}, {"id": "place", "no": "Lekesteder", "en": "Play places"}], "family": [{"id": "core", "no": "Nærmeste familie", "en": "Close family & family life"}, {"id": "sib", "no": "Søsken", "en": "Siblings"}, {"id": "grand", "no": "Besteforeldre", "en": "Grandparents"}, {"id": "ext", "no": "Utvidet familie", "en": "Extended family"}, {"id": "inlaw", "no": "Svigerfamilie", "en": "In-laws"}, {"id": "step", "no": "Steg, adopsjon og faddere", "en": "Step, foster & godparents"}, {"id": "couple", "no": "Par og ekteskap", "en": "Couples & marriage"}], "people": [{"id": "general", "no": "Folk generelt", "en": "People in general"}, {"id": "public", "no": "Helse og samfunn", "en": "Health & public life"}, {"id": "trades", "no": "Håndverk og transport", "en": "Trades & transport"}, {"id": "service", "no": "Mat og service", "en": "Food & service"}, {"id": "school", "no": "Skole og forskning", "en": "School & research"}, {"id": "office", "no": "Kontor og jobb", "en": "Office & business"}, {"id": "arts", "no": "Kunst og sport", "en": "Arts & sport"}], "places": [{"id": "home", "no": "Hjem og bolig", "en": "Home & housing"}, {"id": "shops", "no": "Butikker og mat", "en": "Shops & eating"}, {"id": "public", "no": "Offentlige steder", "en": "Public places"}, {"id": "nature", "no": "Natur", "en": "Nature"}, {"id": "town", "no": "By og reise", "en": "Town & travel"}, {"id": "leisure", "no": "Fritid", "en": "Leisure"}, {"id": "countries", "no": "Land og byer", "en": "Countries & cities"}], "things": [{"id": "vehicles", "no": "Kjøretøy", "en": "Vehicles"}, {"id": "parts", "no": "Deler og utstyr", "en": "Parts & gear"}, {"id": "home", "no": "I hjemmet", "en": "Around the house"}, {"id": "personal", "no": "Personlige ting", "en": "Personal items"}, {"id": "containers", "no": "Beholdere", "en": "Containers & packaging"}, {"id": "misc", "no": "Papir, lås og annet", "en": "Paper, locks & misc"}], "gods": [{"id": "gods", "no": "Guder", "en": "Gods"}, {"id": "goddesses", "no": "Gudinner", "en": "Goddesses"}, {"id": "realms", "no": "Verdener og steder", "en": "Realms & places"}, {"id": "treasures", "no": "Skatter og våpen", "en": "Treasures & weapons"}, {"id": "beings", "no": "Vesener og skjebne", "en": "Beings & fate"}], "vikings": [{"id": "ships", "no": "Skip og seiling", "en": "Ships & sailing"}, {"id": "arms", "no": "Våpen og rustning", "en": "Weapons & armor"}, {"id": "people", "no": "Folk og stand", "en": "People & ranks"}, {"id": "kings", "no": "Konger og oppdagere", "en": "Kings & explorers"}, {"id": "places", "no": "Steder og slag", "en": "Places & battles"}, {"id": "life", "no": "Liv og kultur", "en": "Life & culture"}], "creatures": [{"id": "norse", "no": "Norrøne dyr og vesener", "en": "Norse beasts"}, {"id": "folk", "no": "Folketro-vesener", "en": "Folklore spirits"}, {"id": "giants", "no": "Kjemper og småfolk", "en": "Giants & little folk"}, {"id": "monsters", "no": "Monstre", "en": "Monsters & ghosts"}], "animals": [{"id": "farm", "no": "Husdyr og kjæledyr", "en": "Pets & farm animals"}, {"id": "wild", "no": "Ville dyr i skogen", "en": "Wild forest animals"}, {"id": "sea", "no": "Dyr i havet", "en": "Sea animals"}, {"id": "birds", "no": "Fugler", "en": "Birds"}, {"id": "bugs", "no": "Insekter og småkryp", "en": "Insects & critters"}, {"id": "zoo", "no": "Zoo og eksotiske dyr", "en": "Zoo & exotic animals"}], "nature": [{"id": "weather", "no": "Vær", "en": "Weather"}, {"id": "sky", "no": "Himmel og årstider", "en": "Sky & seasons"}, {"id": "water", "no": "Vann", "en": "Water"}, {"id": "land", "no": "Land og jord", "en": "Land & earth"}, {"id": "plants", "no": "Planter og trær", "en": "Plants & trees"}], "body": [{"id": "head", "no": "Hode og ansikt", "en": "Head & face"}, {"id": "torso", "no": "Overkropp", "en": "Torso"}, {"id": "arms", "no": "Armer og hender", "en": "Arms & hands"}, {"id": "legs", "no": "Ben og føtter", "en": "Legs & feet"}, {"id": "inside", "no": "Inni kroppen", "en": "Inside the body"}, {"id": "senses", "no": "Sanser og kroppsfunksjoner", "en": "Senses & body functions"}], "colors": [{"id": "basic", "no": "Grunnfarger", "en": "Basic colors"}, {"id": "shades", "no": "Nyanser", "en": "Shades & mixes"}, {"id": "shapes", "no": "Flate former", "en": "Flat shapes"}, {"id": "solids", "no": "Romfigurer", "en": "3D shapes"}, {"id": "pattern", "no": "Mønster", "en": "Patterns"}, {"id": "look", "no": "Utseende og følelse", "en": "Looks & texture"}, {"id": "art", "no": "Maling og tegning", "en": "Painting & drawing"}], "numbers": [{"id": "tall", "no": "Tall", "en": "Numbers"}, {"id": "rekke", "no": "Rekkefølge og mengde", "en": "Order & amounts"}, {"id": "uke", "no": "Ukedager", "en": "Days of the week"}, {"id": "mnd", "no": "Måneder", "en": "Months"}, {"id": "klokke", "no": "Klokka", "en": "Clock & day parts"}, {"id": "tid", "no": "Kalender og tid", "en": "Calendar & time words"}], "clothes": [{"id": "ytter", "no": "Ytterklær", "en": "Coats & outerwear"}, {"id": "topp", "no": "Overdeler", "en": "Tops"}, {"id": "bunn", "no": "Underdeler og undertøy", "en": "Bottoms & underwear"}, {"id": "fot", "no": "Sko og sokker", "en": "Shoes & socks"}, {"id": "tilbehor", "no": "Tilbehør", "en": "Hats, hands & accessories"}, {"id": "vaer", "no": "Vær, bad og søvn", "en": "Rain, snow, swim & sleep"}, {"id": "deler", "no": "Deler og stoff", "en": "Parts & fabric"}], "home": [{"id": "rom", "no": "Rom", "en": "Rooms"}, {"id": "mobler", "no": "Møbler og tekstiler", "en": "Furniture & bedding"}, {"id": "kjokken", "no": "Kjøkken", "en": "Kitchen"}, {"id": "bad", "no": "Bad", "en": "Bathroom"}, {"id": "hus", "no": "Hus og dører", "en": "House parts"}, {"id": "hage", "no": "Hage og ute", "en": "Garden & yard"}, {"id": "hjelp", "no": "Maskiner og rengjøring", "en": "Appliances & cleaning"}], "outdoors": [{"id": "vinter", "no": "Vintersport", "en": "Winter sports"}, {"id": "vann", "no": "Vann", "en": "Water"}, {"id": "ball", "no": "Ball og lag", "en": "Ball sports & teams"}, {"id": "tur", "no": "Tur og camping", "en": "Hiking & camping"}, {"id": "lek", "no": "Lek", "en": "Playground & play"}, {"id": "utstyr", "no": "Sport og utstyr", "en": "Sports & gear"}], "baking": [{"id": "ingr", "no": "Ingredienser", "en": "Ingredients"}, {"id": "tools", "no": "Redskap og former", "en": "Tools & pans"}, {"id": "measure", "no": "Mål og mengder", "en": "Measuring"}, {"id": "bakes", "no": "Kaker og bakverk", "en": "Cakes & bakes"}, {"id": "method", "no": "Deig og teknikk", "en": "Dough & method"}], "phrases": [{"id": "greet", "no": "Hilsener og høflighet", "en": "Greetings & politeness"}, {"id": "wishes", "no": "Ønsker og feiring", "en": "Wishes & cheers"}, {"id": "intro", "no": "Presentere seg", "en": "Introductions"}, {"id": "lang", "no": "Språk og forståelse", "en": "Language & understanding"}, {"id": "needs", "no": "Spørsmål og behov", "en": "Questions & needs"}, {"id": "feel", "no": "Følelser og meninger", "en": "Feelings & opinions"}, {"id": "kids", "no": "Til barn", "en": "To a child"}], "bad": [{"id": "mild", "no": "Milde banneord", "en": "Mild swears"}, {"id": "strong", "no": "Sterke banneord", "en": "Strong swears"}, {"id": "insult", "no": "Skjellsord", "en": "Insults"}, {"id": "phrase", "no": "Uttrykk", "en": "Phrases"}, {"id": "crude", "no": "Grove kroppsord", "en": "Crude body words"}], "verbs": [{"id": "core", "no": "Grunnverb", "en": "Core verbs"}, {"id": "talk", "no": "Snakke og dele", "en": "Talking & sharing"}, {"id": "mind", "no": "Tanker og følelser", "en": "Mind & feelings"}, {"id": "move", "no": "Bevegelse", "en": "Movement"}, {"id": "daily", "no": "Hverdag", "en": "Daily tasks"}], "travel": [{"id": "dir", "no": "Retning", "en": "Directions & places"}, {"id": "road", "no": "Vei og kjøring", "en": "Roads & driving"}, {"id": "transit", "no": "Kollektivt", "en": "Public transport"}, {"id": "air", "no": "Fly og grense", "en": "Airport & border"}, {"id": "stay", "no": "Opphold", "en": "Hotel & sights"}, {"id": "phr", "no": "Setninger", "en": "Travel phrases"}], "shopping": [{"id": "money", "no": "Penger", "en": "Money & payment"}, {"id": "price", "no": "Pris og tilbud", "en": "Prices & deals"}, {"id": "shop", "no": "Butikker", "en": "Shops & places"}, {"id": "buy", "no": "Kjøp og handel", "en": "Buying & items"}, {"id": "phr", "no": "Setninger", "en": "Shopping phrases"}], "health": [{"id": "sick", "no": "Sykdom", "en": "Illness & symptoms"}, {"id": "meds", "no": "Medisin", "en": "Medicine & aids"}, {"id": "care", "no": "Helsehjelp", "en": "Doctors & care"}, {"id": "healthy", "no": "Sunn livsstil", "en": "Healthy living"}, {"id": "phr", "no": "Setninger", "en": "Health phrases"}], "school": [{"id": "supplies", "no": "Skolesaker", "en": "School supplies"}, {"id": "class", "no": "Klasserommet", "en": "Classroom & subjects"}, {"id": "learn", "no": "Læring", "en": "Learning & exams"}, {"id": "work", "no": "Arbeidsliv", "en": "Work & office"}, {"id": "career", "no": "Karriere", "en": "Jobs & careers"}, {"id": "phr", "no": "Setninger", "en": "School & work phrases"}]};
const SUB_ASSIGN = [["tools", "skrutrekker", "hand"], ["tools", "hammer", "hand"], ["tools", "sag", "hand"], ["tools", "skiftenøkkel", "hand"], ["tools", "tang", "hand"], ["tools", "øks", "hand"], ["tools", "tollekniv", "hand"], ["tools", "meisel", "hand"], ["tools", "mutternøkkel", "hand"], ["tools", "unbrakonøkkel", "hand"], ["tools", "spett", "hand"], ["tools", "høvel", "hand"], ["tools", "skrutvinge", "hand"], ["tools", "slegge", "hand"], ["tools", "klubbe", "hand"], ["tools", "kniptang", "hand"], ["tools", "kubein", "hand"], ["tools", "rasp", "hand"], ["tools", "boremaskin", "power"], ["tools", "motorsag", "power"], ["tools", "fres", "power"], ["tools", "skjøteledning", "power"], ["tools", "ledning", "power"], ["tools", "spikerpistol", "power"], ["tools", "slipemaskin", "power"], ["tools", "vinkelsliper", "power"], ["tools", "hullsag", "power"], ["tools", "bor", "power"], ["tools", "limpistol", "power"], ["tools", "loddebolt", "power"], ["tools", "stikksag", "power"], ["tools", "skrue", "fix"], ["tools", "spiker", "fix"], ["tools", "mutter", "fix"], ["tools", "bolt", "fix"], ["tools", "tau", "fix"], ["tools", "kjetting", "fix"], ["tools", "lim", "paint"], ["tools", "pensel", "paint"], ["tools", "maling", "paint"], ["tools", "sandpapir", "paint"], ["tools", "teip", "paint"], ["tools", "gaffateip", "paint"], ["tools", "målebånd", "meas"], ["tools", "vater", "meas"], ["tools", "vinkelhake", "meas"], ["tools", "tommestokk", "meas"], ["tools", "verktøy", "meas"], ["tools", "verktøykasse", "meas"], ["tools", "stige", "meas"], ["tools", "arbeidsbenk", "meas"], ["tools", "skruestikke", "meas"], ["tools", "refleksvest", "safe"], ["tools", "vernebriller", "safe"], ["tools", "ørevern", "safe"], ["tools", "spade", "garden"], ["tools", "rive", "garden"], ["tools", "trillebår", "garden"], ["tools", "plenklipper", "garden"], ["tools", "hakke", "garden"], ["space", "planet", "planets"], ["space", "jorden", "planets"], ["space", "Mars", "planets"], ["space", "Saturn", "planets"], ["space", "Jupiter", "planets"], ["space", "Venus", "planets"], ["space", "Merkur", "planets"], ["space", "Uranus", "planets"], ["space", "Neptun", "planets"], ["space", "Pluto", "planets"], ["space", "dvergplanet", "planets"], ["space", "måne", "planets"], ["space", "fullmåne", "planets"], ["space", "solsystem", "planets"], ["space", "stjerne", "stars"], ["space", "sol", "stars"], ["space", "stjerneskudd", "stars"], ["space", "galakse", "stars"], ["space", "sort hull", "stars"], ["space", "Melkeveien", "stars"], ["space", "stjernebilde", "stars"], ["space", "univers", "stars"], ["space", "verdensrommet", "stars"], ["space", "stjernehimmel", "stars"], ["space", "kosmos", "stars"], ["space", "stjernetåke", "stars"], ["space", "lysår", "stars"], ["space", "stjernelys", "stars"], ["space", "komet", "phenom"], ["space", "asteroide", "phenom"], ["space", "meteor", "phenom"], ["space", "meteoritt", "phenom"], ["space", "krater", "phenom"], ["space", "solformørkelse", "phenom"], ["space", "måneformørkelse", "phenom"], ["space", "månelys", "phenom"], ["space", "solflekk", "phenom"], ["space", "bane", "phenom"], ["space", "tyngdekraft", "phenom"], ["space", "vektløshet", "phenom"], ["space", "atmosfære", "phenom"], ["space", "rakett", "craft"], ["space", "romskip", "craft"], ["space", "satellitt", "craft"], ["space", "nedtelling", "craft"], ["space", "romdrakt", "craft"], ["space", "romstasjon", "craft"], ["space", "romferd", "craft"], ["space", "romsonde", "craft"], ["space", "oppskyting", "craft"], ["space", "romkapsel", "craft"], ["space", "romferge", "craft"], ["space", "månelanding", "craft"], ["space", "rover", "craft"], ["space", "astronaut", "people"], ["space", "romvesen", "people"], ["space", "teleskop", "people"], ["space", "astronom", "people"], ["space", "observatorium", "people"], ["space", "kosmonaut", "people"], ["jul", "gløgg", "food"], ["jul", "pepperkake", "food"], ["jul", "risgrøt", "food"], ["jul", "ribbe", "food"], ["jul", "nøtter", "food"], ["jul", "mandarin", "food"], ["jul", "julekake", "food"], ["jul", "lussekatt", "food"], ["jul", "pinnekjøtt", "food"], ["jul", "lutefisk", "food"], ["jul", "medisterkaker", "food"], ["jul", "multekrem", "food"], ["jul", "marsipan", "food"], ["jul", "juleøl", "food"], ["jul", "brus", "food"], ["jul", "kransekake", "food"], ["jul", "sandkake", "food"], ["jul", "berlinerkrans", "food"], ["jul", "peppernøtter", "food"], ["jul", "pepperkakehus", "food"], ["jul", "juletre", "deco"], ["jul", "lys", "deco"], ["jul", "bjelle", "deco"], ["jul", "adventskrans", "deco"], ["jul", "lyslenke", "deco"], ["jul", "julepynt", "deco"], ["jul", "adventslys", "deco"], ["jul", "julenek", "deco"], ["jul", "julekule", "deco"], ["jul", "julegran", "deco"], ["jul", "julestjerne", "deco"], ["jul", "stjerne på treet", "deco"], ["jul", "julaften", "events"], ["jul", "god jul", "events"], ["jul", "julekalender", "events"], ["jul", "julemarked", "events"], ["jul", "julebord", "events"], ["jul", "julekort", "events"], ["jul", "julesang", "events"], ["jul", "julemiddag", "events"], ["jul", "førjul", "events"], ["jul", "juletid", "events"], ["jul", "juledag", "events"], ["jul", "romjul", "events"], ["jul", "juleferie", "events"], ["jul", "julebukk", "events"], ["jul", "gave", "gifts"], ["jul", "reinsdyr", "gifts"], ["jul", "tomten", "gifts"], ["jul", "pakkepapir", "gifts"], ["jul", "sløyfeband", "gifts"], ["jul", "ønskeliste", "gifts"], ["jul", "nissehue", "gifts"], ["jul", "slede", "gifts"], ["jul", "engel", "story"], ["jul", "krybbe", "story"], ["jul", "nyttår", "newyear"], ["jul", "nyttårsaften", "newyear"], ["jul", "fyrverkeri", "newyear"], ["jul", "godt nyttår!", "newyear"], ["daily", "hei", "greet"], ["daily", "god morgen", "greet"], ["daily", "god natt", "greet"], ["daily", "god kveld", "greet"], ["daily", "ha det", "greet"], ["daily", "hallo", "greet"], ["daily", "hei hei", "greet"], ["daily", "ha det bra", "greet"], ["daily", "takk for maten", "polite"], ["daily", "unnskyld", "polite"], ["daily", "vær så snill", "polite"], ["daily", "ja", "polite"], ["daily", "nei", "polite"], ["daily", "takk", "polite"], ["daily", "ja takk", "polite"], ["daily", "nei takk", "polite"], ["daily", "beklager", "polite"], ["daily", "ingen årsak", "polite"], ["daily", "selvfølgelig", "polite"], ["daily", "kanskje", "polite"], ["daily", "sikkert", "polite"], ["daily", "akkurat", "polite"], ["daily", "jeg forstår", "polite"], ["daily", "ikke noe problem", "polite"], ["daily", "bare bra", "talk"], ["daily", "jeg har det bra", "talk"], ["daily", "ikke så verst", "talk"], ["daily", "hva skjer?", "talk"], ["daily", "hva sa du?", "talk"], ["daily", "jeg trenger hjelp", "talk"], ["daily", "hjelp!", "talk"], ["daily", "jeg elsker deg", "talk"], ["daily", "kjempefint", "talk"], ["daily", "bursdag", "talk"], ["daily", "sove", "routine"], ["daily", "spise", "routine"], ["daily", "bade", "routine"], ["daily", "kle på deg", "routine"], ["daily", "vaske hendene", "routine"], ["daily", "pusse tennene", "routine"], ["daily", "drikke", "routine"], ["daily", "do", "routine"], ["daily", "rydde", "routine"], ["daily", "stå opp", "routine"], ["daily", "våkne", "routine"], ["daily", "forsiktig", "cmds"], ["daily", "kom hit", "cmds"], ["daily", "vent", "cmds"], ["daily", "se", "cmds"], ["daily", "høre", "cmds"], ["daily", "gå", "cmds"], ["daily", "kom igjen", "cmds"], ["daily", "stopp", "cmds"], ["daily", "mer", "cmds"], ["daily", "ferdig", "cmds"], ["daily", "se her", "cmds"], ["daily", "sitt", "cmds"], ["daily", "vent litt", "cmds"], ["daily", "nå", "time"], ["daily", "senere", "time"], ["daily", "snart", "time"], ["daily", "alltid", "time"], ["daily", "aldri", "time"], ["daily", "noen ganger", "time"], ["daily", "ofte", "time"], ["daily", "sjelden", "time"], ["feelings", "glad", "glad"], ["feelings", "fornøyd", "glad"], ["feelings", "stolt", "glad"], ["feelings", "morsom", "glad"], ["feelings", "spent", "glad"], ["feelings", "begeistret", "glad"], ["feelings", "lettet", "glad"], ["feelings", "heldig", "glad"], ["feelings", "glede", "glad"], ["feelings", "håp", "glad"], ["feelings", "koselig", "glad"], ["feelings", "forelsket", "glad"], ["feelings", "le", "glad"], ["feelings", "trygg", "glad"], ["feelings", "avslappet", "glad"], ["feelings", "rolig", "glad"], ["feelings", "tillit", "glad"], ["feelings", "lei seg", "trist"], ["feelings", "gråte", "trist"], ["feelings", "ensom", "trist"], ["feelings", "alene", "trist"], ["feelings", "sorg", "trist"], ["feelings", "skuffet", "trist"], ["feelings", "anger", "trist"], ["feelings", "kjeder meg", "trist"], ["feelings", "lei", "trist"], ["feelings", "kjedelig", "trist"], ["feelings", "sint", "sint"], ["feelings", "sur", "sint"], ["feelings", "irritert", "sint"], ["feelings", "sinne", "sint"], ["feelings", "sjalu", "sint"], ["feelings", "fornærmet", "sint"], ["feelings", "oppgitt", "sint"], ["feelings", "utålmodig", "sint"], ["feelings", "redd", "redd"], ["feelings", "nervøs", "redd"], ["feelings", "bekymret", "redd"], ["feelings", "bekymring", "redd"], ["feelings", "frykt", "redd"], ["feelings", "utrygg", "redd"], ["feelings", "stress", "redd"], ["feelings", "trøtt", "kropp"], ["feelings", "sulten", "kropp"], ["feelings", "tørst", "kropp"], ["feelings", "mett", "kropp"], ["feelings", "sliten", "kropp"], ["feelings", "våken", "kropp"], ["feelings", "varm", "kropp"], ["feelings", "vondt", "kropp"], ["feelings", "overrasket", "sinn"], ["feelings", "sjenert", "sinn"], ["feelings", "forvirret", "sinn"], ["feelings", "flau", "sinn"], ["feelings", "modig", "sinn"], ["feelings", "tålmodig", "sinn"], ["feelings", "mot", "sinn"], ["feelings", "ydmyk", "sinn"], ["feelings", "selvsikker", "sinn"], ["feelings", "usikker", "sinn"], ["feelings", "sårbar", "sinn"], ["food", "kylling", "kjott"], ["food", "fisk", "kjott"], ["food", "kjøtt", "kjott"], ["food", "laks", "kjott"], ["food", "kjøttkaker", "kjott"], ["food", "skinke", "kjott"], ["food", "torsk", "kjott"], ["food", "reker", "kjott"], ["food", "svinekjøtt", "kjott"], ["food", "oksekjøtt", "kjott"], ["food", "lam", "kjott"], ["food", "bacon", "kjott"], ["food", "ørret", "kjott"], ["food", "sild", "kjott"], ["food", "makrell", "kjott"], ["food", "spekemat", "kjott"], ["food", "pølse", "kjott"], ["food", "leverpostei", "kjott"], ["food", "kaviar", "kjott"], ["food", "gulrot", "gront"], ["food", "potet", "gront"], ["food", "tomat", "gront"], ["food", "agurk", "gront"], ["food", "løk", "gront"], ["food", "brokkoli", "gront"], ["food", "mais", "gront"], ["food", "salat", "gront"], ["food", "pepper", "gront"], ["food", "eple", "frukt"], ["food", "banan", "frukt"], ["food", "jordbær", "frukt"], ["food", "appelsin", "frukt"], ["food", "blåbær", "frukt"], ["food", "pære", "frukt"], ["food", "druer", "frukt"], ["food", "vannmelon", "frukt"], ["food", "sitron", "frukt"], ["food", "ost", "meieri"], ["food", "melk", "meieri"], ["food", "egg", "meieri"], ["food", "brunost", "meieri"], ["food", "yoghurt", "meieri"], ["food", "rømme", "meieri"], ["food", "brød", "brod"], ["food", "ris", "brod"], ["food", "nudler", "brod"], ["food", "pasta", "brod"], ["food", "knekkebrød", "brod"], ["food", "rundstykke", "brod"], ["food", "havregrøt", "brod"], ["food", "müsli", "brod"], ["food", "cornflakes", "brod"], ["food", "vann", "drikke"], ["food", "kakao", "drikke"], ["food", "saft", "drikke"], ["food", "kaffe", "drikke"], ["food", "te", "drikke"], ["food", "taco", "retter"], ["food", "pizza", "retter"], ["food", "matpakke", "retter"], ["food", "suppe", "retter"], ["food", "frokost", "retter"], ["food", "lapskaus", "retter"], ["food", "pålegg", "retter"], ["food", "iskrem", "retter"], ["food", "pannekake", "retter"], ["food", "hamburger", "retter"], ["tech", "datamaskin", "enheter"], ["tech", "telefon", "enheter"], ["tech", "skjerm", "enheter"], ["tech", "tastatur", "enheter"], ["tech", "mus", "enheter"], ["tech", "skriver", "enheter"], ["tech", "nettbrett", "enheter"], ["tech", "bærbar PC", "enheter"], ["tech", "smarttelefon", "enheter"], ["tech", "smartklokke", "enheter"], ["tech", "skanner", "enheter"], ["tech", "projektor", "enheter"], ["tech", "robot", "enheter"], ["tech", "drone", "enheter"], ["tech", "fjernkontroll", "enheter"], ["tech", "harddisk", "enheter"], ["tech", "minnepinne", "enheter"], ["tech", "mobilcover", "enheter"], ["tech", "maskinvare", "enheter"], ["tech", "kamera", "enheter"], ["tech", "lader", "strom"], ["tech", "batteri", "strom"], ["tech", "strøm", "strom"], ["tech", "kabel", "strom"], ["tech", "stikkontakt", "strom"], ["tech", "ladekabel", "strom"], ["tech", "ladeport", "strom"], ["tech", "strømbryter", "strom"], ["tech", "solenergi", "strom"], ["tech", "internett", "nett"], ["tech", "wifi", "nett"], ["tech", "trådløs", "nett"], ["tech", "nettverk", "nett"], ["tech", "nettside", "nett"], ["tech", "nettleser", "nett"], ["tech", "sky", "nett"], ["tech", "e-post", "nett"], ["tech", "melding", "nett"], ["tech", "søk", "nett"], ["tech", "ruter", "nett"], ["tech", "server", "nett"], ["tech", "vedlegg", "nett"], ["tech", "nedlasting", "nett"], ["tech", "opplasting", "nett"], ["tech", "app", "program"], ["tech", "oppdatering", "program"], ["tech", "programvare", "program"], ["tech", "fil", "program"], ["tech", "mappe", "program"], ["tech", "lagre", "program"], ["tech", "klikke", "program"], ["tech", "sikkerhetskopi", "program"], ["tech", "passord", "sikkerhet"], ["tech", "bruker", "sikkerhet"], ["tech", "konto", "sikkerhet"], ["tech", "brannmur", "sikkerhet"], ["tech", "virus", "sikkerhet"], ["tech", "lyd", "media"], ["tech", "spill", "media"], ["tech", "bilde", "media"], ["tech", "video", "media"], ["tech", "musikk", "media"], ["tech", "film", "media"], ["tech", "tv", "media"], ["tech", "radio", "media"], ["tech", "mikrofon", "media"], ["tech", "høyttaler", "media"], ["tech", "hodetelefoner", "media"], ["tech", "skjermbilde", "media"], ["love", "kjærlighet", "folelser"], ["love", "hjerte", "folelser"], ["love", "lykke", "folelser"], ["love", "omsorg", "folelser"], ["love", "takknemlig", "folelser"], ["love", "respekt", "folelser"], ["love", "tilgivelse", "folelser"], ["love", "savn", "folelser"], ["love", "omtanke", "folelser"], ["love", "hjertelig", "folelser"], ["love", "hygge", "folelser"], ["love", "jeg savner deg", "ord"], ["love", "du er fin", "ord"], ["love", "jeg er glad i deg", "ord"], ["love", "du er best", "ord"], ["love", "pappa elsker deg", "ord"], ["love", "mamma elsker deg", "ord"], ["love", "gutten min", "ord"], ["love", "jenta mi", "ord"], ["love", "jeg er stolt av deg", "ord"], ["love", "jeg tenker på deg", "ord"], ["love", "kjære", "ord"], ["love", "elskling", "ord"], ["love", "klem", "gester"], ["love", "kyss", "gester"], ["love", "god klem", "gester"], ["love", "holde hender", "gester"], ["love", "smil", "gester"], ["love", "kose", "gester"], ["love", "omfavne", "gester"], ["love", "kjærtegn", "gester"], ["love", "dele", "gester"], ["love", "ta vare på", "gester"], ["love", "støtte", "gester"], ["love", "glede deg", "gester"], ["love", "tilgi", "gester"], ["love", "elske", "gester"], ["love", "venn", "venner"], ["love", "bestevenn", "venner"], ["love", "vennskap", "venner"], ["love", "sammen", "venner"], ["love", "bryllup", "romantikk"], ["love", "ring", "romantikk"], ["love", "rose", "romantikk"], ["love", "forlovet", "romantikk"], ["love", "brud", "romantikk"], ["love", "brudgom", "romantikk"], ["love", "blomsterbukett", "romantikk"], ["love", "kjærlighetsbrev", "romantikk"], ["love", "gaveeske", "romantikk"], ["love", "overraskelse", "romantikk"], ["love", "kjæreste", "romantikk"], ["love", "snill", "egenskaper"], ["love", "vennlig", "egenskaper"], ["love", "omtenksom", "egenskaper"], ["love", "raus", "egenskaper"], ["love", "hjelpsom", "egenskaper"], ["love", "ærlig", "egenskaper"], ["love", "hyggelig", "egenskaper"], ["love", "ekte", "egenskaper"], ["kids", "barn", "kid"], ["kids", "gutt", "kid"], ["kids", "jente", "kid"], ["kids", "baby", "kid"], ["kids", "nyfødt", "kid"], ["kids", "spedbarn", "kid"], ["kids", "småbarn", "kid"], ["kids", "lekekamerat", "kid"], ["kids", "smokk", "gear"], ["kids", "bleie", "gear"], ["kids", "barnevogn", "gear"], ["kids", "tåteflaske", "gear"], ["kids", "bæresele", "gear"], ["kids", "rangle", "gear"], ["kids", "lekegrind", "gear"], ["kids", "tiss", "gear"], ["kids", "ball", "toys"], ["kids", "bamse", "toys"], ["kids", "dukke", "toys"], ["kids", "klosser", "toys"], ["kids", "puslespill", "toys"], ["kids", "leketøy", "toys"], ["kids", "kosedyr", "toys"], ["kids", "badeand", "toys"], ["kids", "lego", "toys"], ["kids", "dukkehus", "toys"], ["kids", "lekebil", "toys"], ["kids", "leke", "move"], ["kids", "hoppe", "move"], ["kids", "løpe", "move"], ["kids", "synge", "move"], ["kids", "danse", "move"], ["kids", "gjemsel", "move"], ["kids", "klatre", "move"], ["kids", "sykle", "move"], ["kids", "tegne", "create"], ["kids", "tegning", "create"], ["kids", "fargestifter", "create"], ["kids", "klistremerke", "create"], ["kids", "fingermaling", "create"], ["kids", "leire", "create"], ["kids", "perler", "create"], ["kids", "sang", "create"], ["kids", "ballong", "fun"], ["kids", "drage", "fun"], ["kids", "såpebobler", "fun"], ["kids", "godteri", "fun"], ["kids", "snømann", "fun"], ["kids", "spøkelse", "fun"], ["kids", "tryllekunst", "fun"], ["kids", "klovn", "fun"], ["kids", "eventyr", "fun"], ["kids", "tegnefilm", "fun"], ["kids", "sirkus", "fun"], ["kids", "tivoli", "fun"], ["kids", "lekeplass", "place"], ["kids", "sklie", "place"], ["kids", "vippe", "place"], ["kids", "sandkasse", "place"], ["kids", "trampoline", "place"], ["kids", "karusell", "place"], ["kids", "barnehage", "place"], ["family", "familie", "core"], ["family", "mamma", "core"], ["family", "pappa", "core"], ["family", "mor", "core"], ["family", "far", "core"], ["family", "foreldre", "core"], ["family", "sønn", "core"], ["family", "datter", "core"], ["family", "kjernefamilie", "core"], ["family", "tvillinger", "core"], ["family", "bror", "sib"], ["family", "søster", "sib"], ["family", "storebror", "sib"], ["family", "lillebror", "sib"], ["family", "storesøster", "sib"], ["family", "lillesøster", "sib"], ["family", "søsken", "sib"], ["family", "halvbror", "sib"], ["family", "halvsøster", "sib"], ["family", "bestefar", "grand"], ["family", "bestemor", "grand"], ["family", "besteforeldre", "grand"], ["family", "barnebarn", "grand"], ["family", "farmor", "grand"], ["family", "farfar", "grand"], ["family", "mormor", "grand"], ["family", "morfar", "grand"], ["family", "oldemor", "grand"], ["family", "oldefar", "grand"], ["family", "oldebarn", "grand"], ["family", "onkel", "ext"], ["family", "tante", "ext"], ["family", "fetter", "ext"], ["family", "kusine", "ext"], ["family", "niese", "ext"], ["family", "nevø", "ext"], ["family", "slekt", "ext"], ["family", "slektning", "ext"], ["family", "søskenbarn", "ext"], ["family", "slektstre", "ext"], ["family", "tremenning", "ext"], ["family", "svigermor", "inlaw"], ["family", "svigerfar", "inlaw"], ["family", "svigerdatter", "inlaw"], ["family", "svigersønn", "inlaw"], ["family", "svoger", "inlaw"], ["family", "svigerinne", "inlaw"], ["family", "svigerforeldre", "inlaw"], ["family", "svigerfamilie", "inlaw"], ["family", "stefar", "step"], ["family", "stemor", "step"], ["family", "stebarn", "step"], ["family", "adoptivbarn", "step"], ["family", "fosterbarn", "step"], ["family", "gudfar", "step"], ["family", "gudmor", "step"], ["family", "kone", "couple"], ["family", "mann", "couple"], ["family", "ektefelle", "couple"], ["family", "samboer", "couple"], ["people", "menneske", "general"], ["people", "folk", "general"], ["people", "gjest", "general"], ["people", "nabo", "general"], ["people", "turist", "general"], ["people", "voksen", "general"], ["people", "tenåring", "general"], ["people", "kunde", "general"], ["people", "lege", "public"], ["people", "tannlege", "public"], ["people", "sykepleier", "public"], ["people", "dyrlege", "public"], ["people", "fysioterapeut", "public"], ["people", "psykolog", "public"], ["people", "brannmann", "public"], ["people", "politi", "public"], ["people", "soldat", "public"], ["people", "vakt", "public"], ["people", "postbud", "public"], ["people", "konge", "public"], ["people", "dronning", "public"], ["people", "prest", "public"], ["people", "politiker", "public"], ["people", "snekker", "trades"], ["people", "elektriker", "trades"], ["people", "rørlegger", "trades"], ["people", "murer", "trades"], ["people", "mekaniker", "trades"], ["people", "maler", "trades"], ["people", "vaktmester", "trades"], ["people", "renholder", "trades"], ["people", "bonde", "trades"], ["people", "fisker", "trades"], ["people", "sjåfør", "trades"], ["people", "pilot", "trades"], ["people", "kokk", "service"], ["people", "baker", "service"], ["people", "servitør", "service"], ["people", "bartender", "service"], ["people", "frisør", "service"], ["people", "kasserer", "service"], ["people", "selger", "service"], ["people", "lærer", "school"], ["people", "elev", "school"], ["people", "student", "school"], ["people", "forsker", "school"], ["people", "rektor", "school"], ["people", "barnehagelærer", "school"], ["people", "bibliotekar", "school"], ["people", "trener", "school"], ["people", "sjef", "office"], ["people", "kollega", "office"], ["people", "sekretær", "office"], ["people", "advokat", "office"], ["people", "regnskapsfører", "office"], ["people", "ingeniør", "office"], ["people", "arkitekt", "office"], ["people", "programmerer", "office"], ["people", "tolk", "office"], ["people", "journalist", "office"], ["people", "kunstner", "arts"], ["people", "sanger", "arts"], ["people", "musiker", "arts"], ["people", "skuespiller", "arts"], ["people", "forfatter", "arts"], ["people", "fotograf", "arts"], ["places", "hus", "home"], ["places", "hjem", "home"], ["places", "hytte", "home"], ["places", "leilighet", "home"], ["places", "gård", "home"], ["places", "slott", "home"], ["places", "butikk", "shops"], ["places", "kafé", "shops"], ["places", "restaurant", "shops"], ["places", "apotek", "shops"], ["places", "bakeri", "shops"], ["places", "kiosk", "shops"], ["places", "supermarked", "shops"], ["places", "vaskeri", "shops"], ["places", "sykehus", "public"], ["places", "brannstasjon", "public"], ["places", "politistasjon", "public"], ["places", "legekontor", "public"], ["places", "rådhus", "public"], ["places", "kirke", "public"], ["places", "bibliotek", "public"], ["places", "skole", "public"], ["places", "postkontor", "public"], ["places", "bank", "public"], ["places", "fabrikk", "public"], ["places", "strand", "nature"], ["places", "fjord", "nature"], ["places", "øy", "nature"], ["places", "kyst", "nature"], ["places", "fyr", "nature"], ["places", "park", "nature"], ["places", "by", "town"], ["places", "gate", "town"], ["places", "torg", "town"], ["places", "sentrum", "town"], ["places", "landsby", "town"], ["places", "bro", "town"], ["places", "tunnel", "town"], ["places", "gågate", "town"], ["places", "busstopp", "town"], ["places", "parkeringsplass", "town"], ["places", "havn", "town"], ["places", "flyplass", "town"], ["places", "togstasjon", "town"], ["places", "bensinstasjon", "town"], ["places", "hotell", "town"], ["places", "dyrepark", "leisure"], ["places", "kino", "leisure"], ["places", "svømmehall", "leisure"], ["places", "museum", "leisure"], ["places", "stadion", "leisure"], ["places", "fotballbane", "leisure"], ["places", "treningssenter", "leisure"], ["places", "idrettshall", "leisure"], ["places", "Norge", "countries"], ["places", "Oslo", "countries"], ["places", "Sverige", "countries"], ["places", "Danmark", "countries"], ["places", "Bergen", "countries"], ["places", "Trondheim", "countries"], ["places", "USA", "countries"], ["things", "bil", "vehicles"], ["things", "sykkel", "vehicles"], ["things", "tog", "vehicles"], ["things", "buss", "vehicles"], ["things", "båt", "vehicles"], ["things", "fly", "vehicles"], ["things", "traktor", "vehicles"], ["things", "helikopter", "vehicles"], ["things", "lastebil", "vehicles"], ["things", "brannbil", "vehicles"], ["things", "ambulanse", "vehicles"], ["things", "motorsykkel", "vehicles"], ["things", "skip", "vehicles"], ["things", "bobil", "vehicles"], ["things", "moped", "vehicles"], ["things", "ubåt", "vehicles"], ["things", "snøscooter", "vehicles"], ["things", "campingvogn", "vehicles"], ["things", "dekk", "parts"], ["things", "ratt", "parts"], ["things", "bilsete", "parts"], ["things", "sykkelhjelm", "parts"], ["things", "sykkellås", "parts"], ["things", "stol", "home"], ["things", "seng", "home"], ["things", "dør", "home"], ["things", "vindu", "home"], ["things", "lampe", "home"], ["things", "klokke", "home"], ["things", "speil", "home"], ["things", "vase", "home"], ["things", "vifte", "home"], ["things", "kleshenger", "home"], ["things", "magnet", "home"], ["things", "nøkkel", "personal"], ["things", "paraply", "personal"], ["things", "tannbørste", "personal"], ["things", "briller", "personal"], ["things", "ryggsekk", "personal"], ["things", "koffert", "personal"], ["things", "veske", "personal"], ["things", "lommetørkle", "personal"], ["things", "kam", "personal"], ["things", "tannkrem", "personal"], ["things", "nøkkelring", "personal"], ["things", "lommelykt", "personal"], ["things", "saks", "personal"], ["things", "gitar", "personal"], ["things", "pakke", "containers"], ["things", "boks", "containers"], ["things", "flaske", "containers"], ["things", "kurv", "containers"], ["things", "eske", "containers"], ["things", "krukke", "containers"], ["things", "spann", "containers"], ["things", "avis", "misc"], ["things", "papir", "misc"], ["things", "hengelås", "misc"], ["things", "lås", "misc"], ["things", "skilt", "misc"], ["gods", "Odin", "gods"], ["gods", "Tor", "gods"], ["gods", "Loke", "gods"], ["gods", "Balder", "gods"], ["gods", "Ty", "gods"], ["gods", "Heimdall", "gods"], ["gods", "Brage", "gods"], ["gods", "Njord", "gods"], ["gods", "Frøy", "gods"], ["gods", "Ull", "gods"], ["gods", "Vidar", "gods"], ["gods", "Hød", "gods"], ["gods", "Forsete", "gods"], ["gods", "Vale", "gods"], ["gods", "Frigg", "goddesses"], ["gods", "Frøya", "goddesses"], ["gods", "Hel", "goddesses"], ["gods", "Idunn", "goddesses"], ["gods", "Skade", "goddesses"], ["gods", "Sif", "goddesses"], ["gods", "Eir", "goddesses"], ["gods", "Nanna", "goddesses"], ["gods", "Ran", "goddesses"], ["gods", "Yggdrasil", "realms"], ["gods", "Valhall", "realms"], ["gods", "Åsgard", "realms"], ["gods", "Midgard", "realms"], ["gods", "Bifrost", "realms"], ["gods", "Jotunheim", "realms"], ["gods", "Helheim", "realms"], ["gods", "Mimes brønn", "realms"], ["gods", "Vanaheim", "realms"], ["gods", "Alvheim", "realms"], ["gods", "Muspelheim", "realms"], ["gods", "Niflheim", "realms"], ["gods", "Ginnungagap", "realms"], ["gods", "Urds brønn", "realms"], ["gods", "Mjølner", "treasures"], ["gods", "Gungnir", "treasures"], ["gods", "Draupnir", "treasures"], ["gods", "Gjallarhorn", "treasures"], ["gods", "Brisingamen", "treasures"], ["gods", "Gleipnir", "treasures"], ["gods", "troll", "beings"], ["gods", "Ragnarok", "beings"], ["gods", "Norner", "beings"], ["gods", "Mimir", "beings"], ["gods", "Ymir", "beings"], ["gods", "Surt", "beings"], ["gods", "Ask og Embla", "beings"], ["gods", "Einherjer", "beings"], ["gods", "Ægir", "beings"], ["vikings", "langskip", "ships"], ["vikings", "knarr", "ships"], ["vikings", "Osebergskipet", "ships"], ["vikings", "Gokstadskipet", "ships"], ["vikings", "seile", "ships"], ["vikings", "ro", "ships"], ["vikings", "mast", "ships"], ["vikings", "seil", "ships"], ["vikings", "åre", "ships"], ["vikings", "anker", "ships"], ["vikings", "skjold", "arms"], ["vikings", "sverd", "arms"], ["vikings", "spyd", "arms"], ["vikings", "bue", "arms"], ["vikings", "brynje", "arms"], ["vikings", "stridsøks", "arms"], ["vikings", "viking", "people"], ["vikings", "jarl", "people"], ["vikings", "skald", "people"], ["vikings", "kriger", "people"], ["vikings", "berserk", "people"], ["vikings", "skjoldmøy", "people"], ["vikings", "trell", "people"], ["vikings", "hirdmann", "people"], ["vikings", "smed", "people"], ["vikings", "Leiv Eiriksson", "kings"], ["vikings", "Harald Hårfagre", "kings"], ["vikings", "Erik den røde", "kings"], ["vikings", "Olav Tryggvason", "kings"], ["vikings", "Olav den hellige", "kings"], ["vikings", "Ragnar Lodbrok", "kings"], ["vikings", "Ivar Beinløse", "kings"], ["vikings", "Harald Hardråde", "kings"], ["vikings", "Harald Blåtand", "kings"], ["vikings", "Knut den mektige", "kings"], ["vikings", "Gange-Rolf", "kings"], ["vikings", "Gorm den gamle", "kings"], ["vikings", "Sigurd Fåvnesbane", "kings"], ["vikings", "Lindisfarne", "places"], ["vikings", "Island", "places"], ["vikings", "Grønland", "places"], ["vikings", "Hedeby", "places"], ["vikings", "Birka", "places"], ["vikings", "Kaupang", "places"], ["vikings", "Jorvik", "places"], ["vikings", "Vinland", "places"], ["vikings", "L'Anse aux Meadows", "places"], ["vikings", "Normandie", "places"], ["vikings", "runer", "life"], ["vikings", "runestein", "life"], ["vikings", "ting", "life"], ["vikings", "langhus", "life"], ["vikings", "mjød", "life"], ["vikings", "sølv", "life"], ["vikings", "gull", "life"], ["vikings", "drikkehorn", "life"], ["vikings", "handel", "life"], ["vikings", "plyndring", "life"], ["vikings", "gravhaug", "life"], ["vikings", "skipsgrav", "life"], ["vikings", "blot", "life"], ["vikings", "kongsgård", "life"], ["creatures", "Sleipner", "norse"], ["creatures", "Fenrisulven", "norse"], ["creatures", "Hugin og Munin", "norse"], ["creatures", "Gullinbursti", "norse"], ["creatures", "Ratatosk", "norse"], ["creatures", "Nidhogg", "norse"], ["creatures", "nisse", "folk"], ["creatures", "huldra", "folk"], ["creatures", "nøkken", "folk"], ["creatures", "draug", "folk"], ["creatures", "fossegrim", "folk"], ["creatures", "skogsrå", "folk"], ["creatures", "vette", "folk"], ["creatures", "havfrue", "folk"], ["creatures", "lyktemann", "folk"], ["creatures", "dverger", "giants"], ["creatures", "alver", "giants"], ["creatures", "jotner", "giants"], ["creatures", "tusse", "giants"], ["creatures", "kjempe", "giants"], ["creatures", "rimtusse", "giants"], ["creatures", "trollunge", "giants"], ["creatures", "trollkjerring", "giants"], ["creatures", "Valkyrjer", "giants"], ["creatures", "Midgardsormen", "monsters"], ["creatures", "lindorm", "monsters"], ["creatures", "sjøorm", "monsters"], ["creatures", "gjenganger", "monsters"], ["creatures", "skrømt", "monsters"], ["creatures", "mare", "monsters"], ["creatures", "varulv", "monsters"], ["creatures", "uhyre", "monsters"], ["creatures", "heks", "monsters"], ["creatures", "vampyr", "monsters"], ["creatures", "kraken", "monsters"], ["creatures", "enhjørning", "monsters"], ["creatures", "fabeldyr", "monsters"], ["animals", "kjæledyr", "farm"], ["animals", "hund", "farm"], ["animals", "katt", "farm"], ["animals", "ku", "farm"], ["animals", "gris", "farm"], ["animals", "sau", "farm"], ["animals", "hest", "farm"], ["animals", "geit", "farm"], ["animals", "høne", "farm"], ["animals", "kanin", "farm"], ["animals", "okse", "farm"], ["animals", "kalv", "farm"], ["animals", "hane", "farm"], ["animals", "kalkun", "farm"], ["animals", "elg", "wild"], ["animals", "rev", "wild"], ["animals", "ulv", "wild"], ["animals", "isbjørn", "wild"], ["animals", "bjørn", "wild"], ["animals", "ekorn", "wild"], ["animals", "hare", "wild"], ["animals", "hjort", "wild"], ["animals", "bever", "wild"], ["animals", "grevling", "wild"], ["animals", "pinnsvin", "wild"], ["animals", "rådyr", "wild"], ["animals", "rotte", "wild"], ["animals", "hval", "sea"], ["animals", "sel", "sea"], ["animals", "krabbe", "sea"], ["animals", "delfin", "sea"], ["animals", "hai", "sea"], ["animals", "blekksprut", "sea"], ["animals", "lundefugl", "birds"], ["animals", "ugle", "birds"], ["animals", "and", "birds"], ["animals", "fugl", "birds"], ["animals", "pingvin", "birds"], ["animals", "ørn", "birds"], ["animals", "kråke", "birds"], ["animals", "due", "birds"], ["animals", "måke", "birds"], ["animals", "svane", "birds"], ["animals", "gås", "birds"], ["animals", "spurv", "birds"], ["animals", "ravn", "birds"], ["animals", "sommerfugl", "bugs"], ["animals", "bie", "bugs"], ["animals", "edderkopp", "bugs"], ["animals", "snegle", "bugs"], ["animals", "maur", "bugs"], ["animals", "flue", "bugs"], ["animals", "mygg", "bugs"], ["animals", "marihøne", "bugs"], ["animals", "løve", "zoo"], ["animals", "elefant", "zoo"], ["animals", "ape", "zoo"], ["animals", "sjiraff", "zoo"], ["animals", "slange", "zoo"], ["animals", "skilpadde", "zoo"], ["animals", "tiger", "zoo"], ["animals", "sebra", "zoo"], ["animals", "flodhest", "zoo"], ["animals", "neshorn", "zoo"], ["animals", "kamel", "zoo"], ["animals", "kenguru", "zoo"], ["animals", "panda", "zoo"], ["animals", "krokodille", "zoo"], ["animals", "frosk", "zoo"], ["nature", "snø", "weather"], ["nature", "kald", "weather"], ["nature", "storm", "weather"], ["nature", "regn", "weather"], ["nature", "vind", "weather"], ["nature", "tåke", "weather"], ["nature", "lyn", "weather"], ["nature", "regnbue", "weather"], ["nature", "torden", "weather"], ["nature", "frost", "weather"], ["nature", "vær", "weather"], ["nature", "hagl", "weather"], ["nature", "sludd", "weather"], ["nature", "tordenvær", "weather"], ["nature", "dugg", "weather"], ["nature", "rim", "weather"], ["nature", "flom", "weather"], ["nature", "tørke", "weather"], ["nature", "skyet", "weather"], ["nature", "snøfnugg", "weather"], ["nature", "himmel", "sky"], ["nature", "vinter", "sky"], ["nature", "soloppgang", "sky"], ["nature", "vår", "sky"], ["nature", "sommer", "sky"], ["nature", "høst", "sky"], ["nature", "solskinn", "sky"], ["nature", "solstråle", "sky"], ["nature", "dagslys", "sky"], ["nature", "mørketid", "sky"], ["nature", "solnedgang", "sky"], ["nature", "daggry", "sky"], ["nature", "årstid", "sky"], ["nature", "nordlys", "sky"], ["nature", "hav", "water"], ["nature", "elv", "water"], ["nature", "innsjø", "water"], ["nature", "bølge", "water"], ["nature", "pytt", "water"], ["nature", "foss", "water"], ["nature", "bekk", "water"], ["nature", "sjø", "water"], ["nature", "bukt", "water"], ["nature", "dam", "water"], ["nature", "kilde", "water"], ["nature", "tjern", "water"], ["nature", "isbre", "water"], ["nature", "skog", "land"], ["nature", "fjell", "land"], ["nature", "stein", "land"], ["nature", "sand", "land"], ["nature", "dal", "land"], ["nature", "bakke", "land"], ["nature", "eng", "land"], ["nature", "vulkan", "land"], ["nature", "grotte", "land"], ["nature", "jordskjelv", "land"], ["nature", "jord", "land"], ["nature", "klippe", "land"], ["nature", "myr", "land"], ["nature", "åker", "land"], ["nature", "topp", "land"], ["nature", "natur", "land"], ["nature", "ild", "land"], ["nature", "oksygen", "land"], ["nature", "luft", "land"], ["nature", "gran", "plants"], ["nature", "blomst", "plants"], ["nature", "gress", "plants"], ["nature", "blad", "plants"], ["nature", "sopp", "plants"], ["nature", "bær", "plants"], ["nature", "rot", "plants"], ["nature", "bjørk", "plants"], ["nature", "furu", "plants"], ["nature", "mose", "plants"], ["nature", "gren", "plants"], ["nature", "kongle", "plants"], ["nature", "busk", "plants"], ["nature", "løvetann", "plants"], ["nature", "tulipan", "plants"], ["nature", "eik", "plants"], ["nature", "lyng", "plants"], ["nature", "frø", "plants"], ["nature", "knopp", "plants"], ["nature", "bark", "plants"], ["nature", "trestamme", "plants"], ["body", "skjegg", "head"], ["body", "hode", "head"], ["body", "øye", "head"], ["body", "øre", "head"], ["body", "nese", "head"], ["body", "munn", "head"], ["body", "tunge", "head"], ["body", "tann", "head"], ["body", "hår", "head"], ["body", "kinn", "head"], ["body", "hake", "head"], ["body", "panne", "head"], ["body", "ansikt", "head"], ["body", "leppe", "head"], ["body", "øyebryn", "head"], ["body", "kjeve", "head"], ["body", "pupill", "head"], ["body", "øyevipper", "head"], ["body", "øyelokk", "head"], ["body", "tannkjøtt", "head"], ["body", "nesebor", "head"], ["body", "hals", "head"], ["body", "mage", "torso"], ["body", "rygg", "torso"], ["body", "kropp", "torso"], ["body", "bryst", "torso"], ["body", "navle", "torso"], ["body", "midje", "torso"], ["body", "rumpe", "torso"], ["body", "hofte", "torso"], ["body", "hud", "torso"], ["body", "nakke", "torso"], ["body", "skulder", "arms"], ["body", "arm", "arms"], ["body", "albue", "arms"], ["body", "hånd", "arms"], ["body", "finger", "arms"], ["body", "tommel", "arms"], ["body", "negl", "arms"], ["body", "håndledd", "arms"], ["body", "håndflate", "arms"], ["body", "pekefinger", "arms"], ["body", "ringfinger", "arms"], ["body", "lillefinger", "arms"], ["body", "armhule", "arms"], ["body", "ben", "legs"], ["body", "kne", "legs"], ["body", "fot", "legs"], ["body", "tå", "legs"], ["body", "hæl", "legs"], ["body", "ankel", "legs"], ["body", "lår", "legs"], ["body", "legg", "legs"], ["body", "hjerne", "inside"], ["body", "lunge", "inside"], ["body", "tarm", "inside"], ["body", "nyre", "inside"], ["body", "lever", "inside"], ["body", "blod", "inside"], ["body", "skjelett", "inside"], ["body", "muskel", "inside"], ["body", "ledd", "inside"], ["body", "ribbein", "inside"], ["body", "ryggrad", "inside"], ["body", "puls", "inside"], ["body", "skalle", "inside"], ["colors", "rød", "basic"], ["colors", "blå", "basic"], ["colors", "gul", "basic"], ["colors", "grønn", "basic"], ["colors", "oransje", "basic"], ["colors", "lilla", "basic"], ["colors", "rosa", "basic"], ["colors", "brun", "basic"], ["colors", "svart", "basic"], ["colors", "hvit", "basic"], ["colors", "grå", "basic"], ["colors", "turkis", "basic"], ["colors", "farge", "basic"], ["colors", "fiolett", "basic"], ["colors", "beige", "basic"], ["colors", "fargerik", "basic"], ["colors", "lyseblå", "shades"], ["colors", "mørkeblå", "shades"], ["colors", "marineblå", "shades"], ["colors", "himmelblå", "shades"], ["colors", "lysegrå", "shades"], ["colors", "mørkegrå", "shades"], ["colors", "knallrød", "shades"], ["colors", "knallgul", "shades"], ["colors", "kremhvit", "shades"], ["colors", "lyserosa", "shades"], ["colors", "olivengrønn", "shades"], ["colors", "bordeaux", "shades"], ["colors", "mørkegrønn", "shades"], ["colors", "turkisgrønn", "shades"], ["colors", "lysegrønn", "shades"], ["colors", "mørk", "shades"], ["colors", "sirkel", "shapes"], ["colors", "firkant", "shapes"], ["colors", "trekant", "shapes"], ["colors", "rektangel", "shapes"], ["colors", "oval", "shapes"], ["colors", "stjerneform", "shapes"], ["colors", "hjerteform", "shapes"], ["colors", "kryss", "shapes"], ["colors", "diamant", "shapes"], ["colors", "halvmåne", "shapes"], ["colors", "linje", "shapes"], ["colors", "pil", "shapes"], ["colors", "terning", "solids"], ["colors", "kule", "solids"], ["colors", "sylinder", "solids"], ["colors", "kjegle", "solids"], ["colors", "pyramide", "solids"], ["colors", "stripe", "pattern"], ["colors", "prikk", "pattern"], ["colors", "stripete", "pattern"], ["colors", "rutete", "pattern"], ["colors", "prikkete", "pattern"], ["colors", "mønster", "pattern"], ["colors", "bølgete", "pattern"], ["colors", "rund", "look"], ["colors", "rett", "look"], ["colors", "buet", "look"], ["colors", "flat", "look"], ["colors", "spiss", "look"], ["colors", "gjennomsiktig", "look"], ["colors", "glitrende", "look"], ["colors", "kantet", "look"], ["numbers", "en", "tall"], ["numbers", "ett", "tall"], ["numbers", "to", "tall"], ["numbers", "tre", "tall"], ["numbers", "fire", "tall"], ["numbers", "fem", "tall"], ["numbers", "seks", "tall"], ["numbers", "syv", "tall"], ["numbers", "åtte", "tall"], ["numbers", "ni", "tall"], ["numbers", "ti", "tall"], ["numbers", "tjue", "tall"], ["numbers", "hundre", "tall"], ["numbers", "elleve", "tall"], ["numbers", "tolv", "tall"], ["numbers", "tretten", "tall"], ["numbers", "femten", "tall"], ["numbers", "tretti", "tall"], ["numbers", "tusen", "tall"], ["numbers", "tall", "tall"], ["numbers", "førti", "tall"], ["numbers", "femti", "tall"], ["numbers", "seksti", "tall"], ["numbers", "sytti", "tall"], ["numbers", "åtti", "tall"], ["numbers", "nitti", "tall"], ["numbers", "million", "tall"], ["numbers", "første", "rekke"], ["numbers", "andre", "rekke"], ["numbers", "tredje", "rekke"], ["numbers", "siste", "rekke"], ["numbers", "dobbel", "rekke"], ["numbers", "dusin", "rekke"], ["numbers", "mandag", "uke"], ["numbers", "tirsdag", "uke"], ["numbers", "onsdag", "uke"], ["numbers", "torsdag", "uke"], ["numbers", "fredag", "uke"], ["numbers", "lørdag", "uke"], ["numbers", "søndag", "uke"], ["numbers", "januar", "mnd"], ["numbers", "februar", "mnd"], ["numbers", "mars", "mnd"], ["numbers", "april", "mnd"], ["numbers", "mai", "mnd"], ["numbers", "juni", "mnd"], ["numbers", "juli", "mnd"], ["numbers", "august", "mnd"], ["numbers", "september", "mnd"], ["numbers", "oktober", "mnd"], ["numbers", "november", "mnd"], ["numbers", "desember", "mnd"], ["numbers", "time", "klokke"], ["numbers", "minutt", "klokke"], ["numbers", "sekund", "klokke"], ["numbers", "halv", "klokke"], ["numbers", "kvart", "klokke"], ["numbers", "morgen", "klokke"], ["numbers", "kveld", "klokke"], ["numbers", "natt", "klokke"], ["numbers", "ettermiddag", "klokke"], ["numbers", "i dag", "tid"], ["numbers", "i morgen", "tid"], ["numbers", "i går", "tid"], ["numbers", "uke", "tid"], ["numbers", "måned", "tid"], ["numbers", "år", "tid"], ["clothes", "jakke", "ytter"], ["clothes", "dunjakke", "ytter"], ["clothes", "frakk", "ytter"], ["clothes", "skalljakke", "ytter"], ["clothes", "vindjakke", "ytter"], ["clothes", "fleecejakke", "ytter"], ["clothes", "vinterjakke", "ytter"], ["clothes", "ullgenser", "topp"], ["clothes", "skjorte", "topp"], ["clothes", "genser", "topp"], ["clothes", "t-skjorte", "topp"], ["clothes", "ulltrøye", "topp"], ["clothes", "singlet", "topp"], ["clothes", "kardigan", "topp"], ["clothes", "hettegenser", "topp"], ["clothes", "bukse", "bunn"], ["clothes", "kjole", "bunn"], ["clothes", "skjørt", "bunn"], ["clothes", "shorts", "bunn"], ["clothes", "truse", "bunn"], ["clothes", "undertøy", "bunn"], ["clothes", "strømpebukse", "bunn"], ["clothes", "ullbukse", "bunn"], ["clothes", "sko", "fot"], ["clothes", "sokker", "fot"], ["clothes", "støvler", "fot"], ["clothes", "gummistøvler", "fot"], ["clothes", "sandaler", "fot"], ["clothes", "tøfler", "fot"], ["clothes", "joggesko", "fot"], ["clothes", "turstøvler", "fot"], ["clothes", "ullsokker", "fot"], ["clothes", "hansker", "tilbehor"], ["clothes", "lue", "tilbehor"], ["clothes", "votter", "tilbehor"], ["clothes", "skjerf", "tilbehor"], ["clothes", "hatt", "tilbehor"], ["clothes", "belte", "tilbehor"], ["clothes", "sløyfe", "tilbehor"], ["clothes", "pannebånd", "tilbehor"], ["clothes", "hårstrikk", "tilbehor"], ["clothes", "armbåndsur", "tilbehor"], ["clothes", "halskjede", "tilbehor"], ["clothes", "øredobb", "tilbehor"], ["clothes", "ringer", "tilbehor"], ["clothes", "caps", "tilbehor"], ["clothes", "slips", "tilbehor"], ["clothes", "bukseseler", "tilbehor"], ["clothes", "regntøy", "vaer"], ["clothes", "kjeledress", "vaer"], ["clothes", "pysj", "vaer"], ["clothes", "badedrakt", "vaer"], ["clothes", "regnjakke", "vaer"], ["clothes", "regnbukse", "vaer"], ["clothes", "flyverdress", "vaer"], ["clothes", "badehette", "vaer"], ["clothes", "badebukse", "vaer"], ["clothes", "bikini", "vaer"], ["clothes", "skidress", "vaer"], ["clothes", "klær", "deler"], ["clothes", "lomme", "deler"], ["clothes", "knapp", "deler"], ["clothes", "glidelås", "deler"], ["clothes", "smekke", "deler"], ["clothes", "hette", "deler"], ["home", "kjøkken", "rom"], ["home", "bad", "rom"], ["home", "stue", "rom"], ["home", "soverom", "rom"], ["home", "barnerom", "rom"], ["home", "gang", "rom"], ["home", "kjeller", "rom"], ["home", "loft", "rom"], ["home", "spisestue", "rom"], ["home", "sofa", "mobler"], ["home", "bord", "mobler"], ["home", "teppe", "mobler"], ["home", "pute", "mobler"], ["home", "dyne", "mobler"], ["home", "hylle", "mobler"], ["home", "gardin", "mobler"], ["home", "spisebord", "mobler"], ["home", "klesskap", "mobler"], ["home", "nattbord", "mobler"], ["home", "kommode", "mobler"], ["home", "bokhylle", "mobler"], ["home", "lenestol", "mobler"], ["home", "vekkerklokke", "mobler"], ["home", "kniv", "kjokken"], ["home", "tallerken", "kjokken"], ["home", "kopp", "kjokken"], ["home", "gaffel", "kjokken"], ["home", "skje", "kjokken"], ["home", "glass", "kjokken"], ["home", "gryte", "kjokken"], ["home", "vask", "kjokken"], ["home", "kjøkkenbenk", "kjokken"], ["home", "stekepanne", "kjokken"], ["home", "oppvaskmiddel", "kjokken"], ["home", "kjøleskap", "kjokken"], ["home", "komfyr", "kjokken"], ["home", "oppvaskmaskin", "kjokken"], ["home", "mikrobølgeovn", "kjokken"], ["home", "kaffetrakter", "kjokken"], ["home", "vannkoker", "kjokken"], ["home", "brødrister", "kjokken"], ["home", "dusj", "bad"], ["home", "toalett", "bad"], ["home", "badekar", "bad"], ["home", "håndkle", "bad"], ["home", "såpe", "bad"], ["home", "servant", "bad"], ["home", "toalettpapir", "bad"], ["home", "kran", "bad"], ["home", "hårføner", "bad"], ["home", "trapp", "hus"], ["home", "gulv", "hus"], ["home", "tak", "hus"], ["home", "vegg", "hus"], ["home", "peis", "hus"], ["home", "dørklokke", "hus"], ["home", "postkasse", "hus"], ["home", "knagg", "hus"], ["home", "dørmatte", "hus"], ["home", "lyspære", "hus"], ["home", "radiator", "hus"], ["home", "pipe", "hus"], ["home", "balkong", "hus"], ["home", "hage", "hage"], ["home", "hageslange", "hage"], ["home", "vannkanne", "hage"], ["home", "gjerde", "hage"], ["home", "terrasse", "hage"], ["home", "vaskemaskin", "hjelp"], ["home", "tørketrommel", "hjelp"], ["home", "strykejern", "hjelp"], ["home", "strykebrett", "hjelp"], ["home", "støvsuger", "hjelp"], ["home", "kost", "hjelp"], ["home", "mopp", "hjelp"], ["home", "bøtte", "hjelp"], ["home", "søppeldunk", "hjelp"], ["home", "brannslukker", "hjelp"], ["outdoors", "akebrett", "vinter"], ["outdoors", "ski", "vinter"], ["outdoors", "langrenn", "vinter"], ["outdoors", "skihopp", "vinter"], ["outdoors", "skistaver", "vinter"], ["outdoors", "skiløype", "vinter"], ["outdoors", "akebakke", "vinter"], ["outdoors", "snøball", "vinter"], ["outdoors", "skibakke", "vinter"], ["outdoors", "snowboard", "vinter"], ["outdoors", "ishockey", "vinter"], ["outdoors", "skitur", "vinter"], ["outdoors", "skøyter", "vinter"], ["outdoors", "svømme", "vann"], ["outdoors", "kano", "vann"], ["outdoors", "kajakk", "vann"], ["outdoors", "badeplass", "vann"], ["outdoors", "robåt", "vann"], ["outdoors", "seilbåt", "vann"], ["outdoors", "padle", "vann"], ["outdoors", "padleåre", "vann"], ["outdoors", "svømmevest", "vann"], ["outdoors", "fiske", "vann"], ["outdoors", "fiskestang", "vann"], ["outdoors", "fotball", "ball"], ["outdoors", "volleyball", "ball"], ["outdoors", "mål", "ball"], ["outdoors", "dommer", "ball"], ["outdoors", "håndball", "ball"], ["outdoors", "basketball", "ball"], ["outdoors", "tennis", "ball"], ["outdoors", "golf", "ball"], ["outdoors", "friluftsliv", "tur"], ["outdoors", "tur", "tur"], ["outdoors", "telt", "tur"], ["outdoors", "sovepose", "tur"], ["outdoors", "bål", "tur"], ["outdoors", "kvikklunsj", "tur"], ["outdoors", "kompass", "tur"], ["outdoors", "kart", "tur"], ["outdoors", "termos", "tur"], ["outdoors", "niste", "tur"], ["outdoors", "grill", "tur"], ["outdoors", "piknik", "tur"], ["outdoors", "hengekøye", "tur"], ["outdoors", "lykt", "tur"], ["outdoors", "sti", "tur"], ["outdoors", "fjelltur", "tur"], ["outdoors", "utsikt", "tur"], ["outdoors", "kikkert", "tur"], ["outdoors", "lommekniv", "tur"], ["outdoors", "fyrstikker", "tur"], ["outdoors", "sykkeltur", "tur"], ["outdoors", "vannflaske", "tur"], ["outdoors", "sparkesykkel", "lek"], ["outdoors", "gynge", "lek"], ["outdoors", "skateboard", "lek"], ["outdoors", "rulleskøyter", "lek"], ["outdoors", "hjelm", "utstyr"], ["outdoors", "solkrem", "utstyr"], ["outdoors", "solbriller", "utstyr"], ["baking", "mel", "ingr"], ["baking", "sukker", "ingr"], ["baking", "smør", "ingr"], ["baking", "gjær", "ingr"], ["baking", "vanilje", "ingr"], ["baking", "bakepulver", "ingr"], ["baking", "salt", "ingr"], ["baking", "rosiner", "ingr"], ["baking", "honning", "ingr"], ["baking", "kardemomme", "ingr"], ["baking", "mandel", "ingr"], ["baking", "hasselnøtter", "ingr"], ["baking", "valnøtter", "ingr"], ["baking", "kokosmel", "ingr"], ["baking", "sirup", "ingr"], ["baking", "tørrgjær", "ingr"], ["baking", "vaniljesukker", "ingr"], ["baking", "melis", "ingr"], ["baking", "krem", "ingr"], ["baking", "sjokolade", "ingr"], ["baking", "syltetøy", "ingr"], ["baking", "vaniljekrem", "ingr"], ["baking", "vaniljesaus", "ingr"], ["baking", "kanel", "ingr"], ["baking", "glasur", "ingr"], ["baking", "ovn", "tools"], ["baking", "kjevle", "tools"], ["baking", "vispe", "tools"], ["baking", "bakeform", "tools"], ["baking", "brødform", "tools"], ["baking", "kakeform", "tools"], ["baking", "bakeplate", "tools"], ["baking", "bakehansker", "tools"], ["baking", "kjøkkenvekt", "tools"], ["baking", "rørebolle", "tools"], ["baking", "bakepapir", "tools"], ["baking", "desiliter", "measure"], ["baking", "teskje", "measure"], ["baking", "spiseskje", "measure"], ["baking", "kake", "bakes"], ["baking", "bolle", "bakes"], ["baking", "vaffel", "bakes"], ["baking", "muffins", "bakes"], ["baking", "kanelbolle", "bakes"], ["baking", "lefse", "bakes"], ["baking", "kjeks", "bakes"], ["baking", "eplekake", "bakes"], ["baking", "fløtekake", "bakes"], ["baking", "sjokoladekake", "bakes"], ["baking", "lompe", "bakes"], ["baking", "kardemommeboller", "bakes"], ["baking", "sukkerbrød", "bakes"], ["baking", "kakestykke", "bakes"], ["baking", "deig", "method"], ["baking", "hevedeig", "method"], ["baking", "mørdeig", "method"], ["baking", "bake", "method"], ["baking", "røre", "method"], ["baking", "smake", "method"], ["baking", "søt", "method"], ["phrases", "ha en fin dag", "greet"], ["phrases", "vi ses!", "greet"], ["phrases", "god tur!", "greet"], ["phrases", "velkommen!", "greet"], ["phrases", "god helg!", "greet"], ["phrases", "sov godt", "greet"], ["phrases", "takk for sist", "greet"], ["phrases", "hvordan går det?", "greet"], ["phrases", "det går bra", "greet"], ["phrases", "hyggelig å møte deg", "greet"], ["phrases", "hyggelig å se deg", "greet"], ["phrases", "i like måte", "greet"], ["phrases", "samme til deg", "greet"], ["phrases", "bare hyggelig", "greet"], ["phrases", "tusen takk", "greet"], ["phrases", "vær så god", "greet"], ["phrases", "ta det rolig", "greet"], ["phrases", "gratulerer med dagen!", "wishes"], ["phrases", "lykke til!", "wishes"], ["phrases", "kos deg!", "wishes"], ["phrases", "skål!", "wishes"], ["phrases", "god bedring", "wishes"], ["phrases", "gratulerer", "wishes"], ["phrases", "jeg heter …", "intro"], ["phrases", "hva heter du?", "intro"], ["phrases", "hvor kommer du fra?", "intro"], ["phrases", "jeg kommer fra USA", "intro"], ["phrases", "jeg har en datter", "intro"], ["phrases", "jeg har en sønn", "intro"], ["phrases", "hvor bor du?", "intro"], ["phrases", "hvor gammel er du?", "intro"], ["phrases", "jeg lærer norsk", "intro"], ["phrases", "jeg snakker litt norsk", "intro"], ["phrases", "snakker du engelsk?", "lang"], ["phrases", "jeg forstår ikke", "lang"], ["phrases", "kan du gjenta?", "lang"], ["phrases", "snakk saktere, takk", "lang"], ["phrases", "hva betyr det?", "lang"], ["phrases", "hvordan sier man", "lang"], ["phrases", "hva er dette?", "lang"], ["phrases", "jeg vet ikke", "lang"], ["phrases", "hvor er toalettet?", "needs"], ["phrases", "hva koster det?", "needs"], ["phrases", "hva er klokka?", "needs"], ["phrases", "kan jeg få …?", "needs"], ["phrases", "jeg vil gjerne ha …", "needs"], ["phrases", "kan du hjelpe meg?", "needs"], ["phrases", "kan jeg få regningen?", "needs"], ["phrases", "kan jeg få vann?", "needs"], ["phrases", "jeg er sulten", "needs"], ["phrases", "jeg er tørst", "needs"], ["phrases", "jeg har det travelt", "needs"], ["phrases", "jeg liker det", "feel"], ["phrases", "jeg liker det ikke", "feel"], ["phrases", "er alt i orden?", "feel"], ["phrases", "det er greit", "feel"], ["phrases", "hva gjør du?", "feel"], ["phrases", "la oss gå", "kids"], ["phrases", "ikke gjør det", "kids"], ["phrases", "bra jobba", "kids"], ["bad", "pokker", "mild"], ["bad", "søren", "mild"], ["bad", "fillern", "mild"], ["bad", "fanden", "mild"], ["bad", "fandens", "mild"], ["bad", "skitt", "mild"], ["bad", "pingle", "mild"], ["bad", "kjeltring", "mild"], ["bad", "teit", "mild"], ["bad", "tulling", "mild"], ["bad", "søren klype!", "mild"], ["bad", "fy søren!", "mild"], ["bad", "pokker ta!", "mild"], ["bad", "drittvær", "mild"], ["bad", "faen", "strong"], ["bad", "helvete", "strong"], ["bad", "satan", "strong"], ["bad", "jævla", "strong"], ["bad", "føkk", "strong"], ["bad", "forbanna", "strong"], ["bad", "jævlig", "strong"], ["bad", "helvetes", "strong"], ["bad", "pissa", "strong"], ["bad", "drittlei", "strong"], ["bad", "pissfull", "strong"], ["bad", "dritt", "strong"], ["bad", "møkk", "strong"], ["bad", "drittsekk", "insult"], ["bad", "rasshøl", "insult"], ["bad", "dust", "insult"], ["bad", "tufs", "insult"], ["bad", "jævel", "insult"], ["bad", "tosk", "insult"], ["bad", "kødd", "insult"], ["bad", "drittunge", "insult"], ["bad", "tispe", "insult"], ["bad", "ludder", "insult"], ["bad", "dumskalle", "insult"], ["bad", "kjøtthue", "insult"], ["bad", "kjøter", "insult"], ["bad", "pakk", "insult"], ["bad", "hore", "insult"], ["bad", "idiot", "insult"], ["bad", "dumming", "insult"], ["bad", "kjerring", "insult"], ["bad", "hva faen?", "phrase"], ["bad", "fy faen!", "phrase"], ["bad", "faen ta deg!", "phrase"], ["bad", "dra til helvete!", "phrase"], ["bad", "hold kjeft!", "phrase"], ["bad", "for faen!", "phrase"], ["bad", "jeg driter i det", "phrase"], ["bad", "det var da som faen", "phrase"], ["bad", "din idiot!", "phrase"], ["bad", "faen heller!", "phrase"], ["bad", "helvete heller!", "phrase"], ["bad", "kyss meg i ræva!", "phrase"], ["bad", "kuk", "crude"], ["bad", "fitte", "crude"], ["bad", "knulle", "crude"], ["verbs", "være", "core"], ["verbs", "ha", "core"], ["verbs", "gjøre", "core"], ["verbs", "få", "core"], ["verbs", "ta", "core"], ["verbs", "gi", "core"], ["verbs", "kunne", "core"], ["verbs", "måtte", "core"], ["verbs", "skulle", "core"], ["verbs", "ville", "core"], ["verbs", "trenge", "core"], ["verbs", "hete", "core"], ["verbs", "bo", "core"], ["verbs", "lese", "talk"], ["verbs", "skrive", "talk"], ["verbs", "snakke", "talk"], ["verbs", "si", "talk"], ["verbs", "spørre", "talk"], ["verbs", "svare", "talk"], ["verbs", "ringe", "talk"], ["verbs", "sende", "talk"], ["verbs", "vise", "talk"], ["verbs", "invitere", "talk"], ["verbs", "lære", "mind"], ["verbs", "studere", "mind"], ["verbs", "forstå", "mind"], ["verbs", "vite", "mind"], ["verbs", "kjenne", "mind"], ["verbs", "tenke", "mind"], ["verbs", "tro", "mind"], ["verbs", "huske", "mind"], ["verbs", "glemme", "mind"], ["verbs", "like", "mind"], ["verbs", "føle", "mind"], ["verbs", "savne", "mind"], ["verbs", "smile", "mind"], ["verbs", "prøve", "mind"], ["verbs", "komme", "move"], ["verbs", "sitte", "move"], ["verbs", "stå", "move"], ["verbs", "ligge", "move"], ["verbs", "falle", "move"], ["verbs", "kjøre", "move"], ["verbs", "løfte", "move"], ["verbs", "kaste", "move"], ["verbs", "hente", "move"], ["verbs", "miste", "move"], ["verbs", "finne", "move"], ["verbs", "kjøpe", "daily"], ["verbs", "selge", "daily"], ["verbs", "betale", "daily"], ["verbs", "jobbe", "daily"], ["verbs", "bruke", "daily"], ["verbs", "lage", "daily"], ["verbs", "koke", "daily"], ["verbs", "steke", "daily"], ["verbs", "vaske", "daily"], ["verbs", "møte", "daily"], ["verbs", "besøke", "daily"], ["verbs", "bestille", "daily"], ["verbs", "vente", "daily"], ["verbs", "åpne", "daily"], ["verbs", "lukke", "daily"], ["verbs", "hjelpe", "daily"], ["verbs", "begynne", "daily"], ["verbs", "slutte", "daily"], ["travel", "venstre", "dir"], ["travel", "høyre", "dir"], ["travel", "rett fram", "dir"], ["travel", "sving til venstre", "dir"], ["travel", "sving til høyre", "dir"], ["travel", "hjørne", "dir"], ["travel", "nord", "dir"], ["travel", "sør", "dir"], ["travel", "øst", "dir"], ["travel", "vest", "dir"], ["travel", "nær", "dir"], ["travel", "langt", "dir"], ["travel", "her", "dir"], ["travel", "der", "dir"], ["travel", "rundkjøring", "road"], ["travel", "veikryss", "road"], ["travel", "vei", "road"], ["travel", "fortau", "road"], ["travel", "trafikklys", "road"], ["travel", "fotgjengerovergang", "road"], ["travel", "parkering", "road"], ["travel", "motorvei", "road"], ["travel", "bompenger", "road"], ["travel", "leiebil", "road"], ["travel", "førerkort", "road"], ["travel", "ladestasjon", "road"], ["travel", "kø", "road"], ["travel", "sykkelbane", "road"], ["travel", "billett", "transit"], ["travel", "enkeltbillett", "transit"], ["travel", "returbillett", "transit"], ["travel", "rutetabell", "transit"], ["travel", "holdeplass", "transit"], ["travel", "perrong", "transit"], ["travel", "avgang", "transit"], ["travel", "ankomst", "transit"], ["travel", "forsinket", "transit"], ["travel", "trikk", "transit"], ["travel", "T-bane", "transit"], ["travel", "ferge", "transit"], ["travel", "drosje", "transit"], ["travel", "pass", "air"], ["travel", "bagasje", "air"], ["travel", "innsjekking", "air"], ["travel", "utgang", "air"], ["travel", "boardingkort", "air"], ["travel", "toll", "air"], ["travel", "grense", "air"], ["travel", "dobbeltrom", "stay"], ["travel", "resepsjon", "stay"], ["travel", "sjekke ut", "stay"], ["travel", "turistinformasjon", "stay"], ["travel", "reservasjon", "stay"], ["travel", "ferie", "stay"], ["travel", "reise", "stay"], ["travel", "stengt", "stay"], ["travel", "åpent", "stay"], ["travel", "heis", "stay"], ["travel", "rolltrapp", "stay"], ["travel", "inngang", "stay"], ["travel", "hvor er …?", "phr"], ["travel", "hvordan kommer jeg til …?", "phr"], ["travel", "er det langt?", "phr"], ["travel", "en billett til …, takk", "phr"], ["travel", "når går neste tog?", "phr"], ["travel", "kan du vise meg på kartet?", "phr"], ["shopping", "penger", "money"], ["shopping", "kontanter", "money"], ["shopping", "bankkort", "money"], ["shopping", "mynt", "money"], ["shopping", "seddel", "money"], ["shopping", "veksle", "money"], ["shopping", "lommebok", "money"], ["shopping", "sparegris", "money"], ["shopping", "spare", "money"], ["shopping", "skatt", "money"], ["shopping", "regning", "money"], ["shopping", "lønn", "money"], ["shopping", "vekslepenger", "money"], ["shopping", "avgift", "money"], ["shopping", "pant", "money"], ["shopping", "pris", "price"], ["shopping", "billig", "price"], ["shopping", "dyr", "price"], ["shopping", "rabatt", "price"], ["shopping", "tilbud", "price"], ["shopping", "gratis", "price"], ["shopping", "utsalg", "price"], ["shopping", "gavekort", "price"], ["shopping", "garanti", "price"], ["shopping", "åpningstider", "shop"], ["shopping", "åpen", "shop"], ["shopping", "dagligvare", "shop"], ["shopping", "matbutikk", "shop"], ["shopping", "kjøpesenter", "shop"], ["shopping", "nettbutikk", "shop"], ["shopping", "frysedisk", "shop"], ["shopping", "kundeservice", "shop"], ["shopping", "kasse", "shop"], ["shopping", "prøverom", "shop"], ["shopping", "kvittering", "buy"], ["shopping", "handlekurv", "buy"], ["shopping", "handlevogn", "buy"], ["shopping", "pose", "buy"], ["shopping", "størrelse", "buy"], ["shopping", "liten", "buy"], ["shopping", "stor", "buy"], ["shopping", "middels", "buy"], ["shopping", "handleliste", "buy"], ["shopping", "vekt", "buy"], ["shopping", "handlenett", "buy"], ["shopping", "bytte", "buy"], ["shopping", "levering", "buy"], ["shopping", "Har du ...?", "phr"], ["shopping", "Hvor mye koster det?", "phr"], ["shopping", "Jeg tar den", "phr"], ["shopping", "Kan jeg betale med kort?", "phr"], ["shopping", "Kan jeg få en pose?", "phr"], ["shopping", "Kan jeg hjelpe deg?", "phr"], ["shopping", "Jeg bare ser", "phr"], ["shopping", "Det er for dyrt", "phr"], ["shopping", "Har du mindre?", "phr"], ["shopping", "Har du større?", "phr"], ["shopping", "Betaler du kontant?", "phr"], ["shopping", "Vil du ha kvittering?", "phr"], ["shopping", "takk for hjelpen", "phr"], ["health", "syk", "sick"], ["health", "frisk", "sick"], ["health", "feber", "sick"], ["health", "forkjølelse", "sick"], ["health", "hoste", "sick"], ["health", "snørr", "sick"], ["health", "influensa", "sick"], ["health", "magesyke", "sick"], ["health", "oppkast", "sick"], ["health", "diaré", "sick"], ["health", "forstoppelse", "sick"], ["health", "utslett", "sick"], ["health", "allergi", "sick"], ["health", "smerte", "sick"], ["health", "hodepine", "sick"], ["health", "vondt i magen", "sick"], ["health", "tannpine", "sick"], ["health", "svimmel", "sick"], ["health", "blødning", "sick"], ["health", "brannskade", "sick"], ["health", "brudd", "sick"], ["health", "sår", "sick"], ["health", "hodelus", "sick"], ["health", "blodtrykk", "sick"], ["health", "resept", "meds"], ["health", "medisin", "meds"], ["health", "tablett", "meds"], ["health", "smertestillende", "meds"], ["health", "hostesaft", "meds"], ["health", "plaster", "meds"], ["health", "bandasje", "meds"], ["health", "termometer", "meds"], ["health", "vaksine", "meds"], ["health", "sprøyte", "meds"], ["health", "drops", "meds"], ["health", "øredråper", "meds"], ["health", "nesespray", "meds"], ["health", "kald kompress", "meds"], ["health", "lusekam", "meds"], ["health", "munnbind", "meds"], ["health", "legevakt", "care"], ["health", "fastlege", "care"], ["health", "time hos legen", "care"], ["health", "førstehjelp", "care"], ["health", "hjertestarter", "care"], ["health", "operasjon", "care"], ["health", "røntgen", "care"], ["health", "fødsel", "care"], ["health", "gravid", "care"], ["health", "Ring 113!", "phr"], ["health", "Jeg trenger en lege", "phr"], ["health", "Jeg er syk", "phr"], ["health", "Jeg har vondt her", "phr"], ["health", "Jeg har feber", "phr"], ["health", "Hvordan har du det?", "phr"], ["health", "Jeg er allergisk mot ...", "phr"], ["health", "Barnet er sykt", "phr"], ["health", "Får jeg en time?", "phr"], ["health", "hvile", "healthy"], ["health", "drikke vann", "healthy"], ["health", "søvn", "healthy"], ["health", "trening", "healthy"], ["health", "sunn", "healthy"], ["health", "håndvask", "healthy"], ["health", "frisk luft", "healthy"], ["health", "vitaminer", "healthy"], ["health", "frukt og grønt", "healthy"], ["school", "blyant", "supplies"], ["school", "penn", "supplies"], ["school", "viskelær", "supplies"], ["school", "linjal", "supplies"], ["school", "tusj", "supplies"], ["school", "fargeblyant", "supplies"], ["school", "skrivebok", "supplies"], ["school", "tavle", "supplies"], ["school", "kritt", "supplies"], ["school", "pult", "supplies"], ["school", "skolesekk", "supplies"], ["school", "pennal", "supplies"], ["school", "kalkulator", "supplies"], ["school", "lærebok", "supplies"], ["school", "bok", "supplies"], ["school", "notat", "supplies"], ["school", "klasserom", "class"], ["school", "klasse", "class"], ["school", "friminutt", "class"], ["school", "timeplan", "class"], ["school", "gymtime", "class"], ["school", "musikktime", "class"], ["school", "matematikk", "class"], ["school", "foreldremøte", "class"], ["school", "skolebuss", "class"], ["school", "leksjon", "learn"], ["school", "lekse", "learn"], ["school", "eksamen", "learn"], ["school", "karakter", "learn"], ["school", "regne", "learn"], ["school", "spørsmål", "learn"], ["school", "svar", "learn"], ["school", "pensum", "learn"], ["school", "jobb", "work"], ["school", "kontor", "work"], ["school", "avtale", "work"], ["school", "kontrakt", "work"], ["school", "sykemelding", "work"], ["school", "overtid", "work"], ["school", "frist", "work"], ["school", "oppgave", "work"], ["school", "prosjekt", "work"], ["school", "rapport", "work"], ["school", "presentasjon", "work"], ["school", "arbeidsplass", "work"], ["school", "lunsj", "work"], ["school", "kaffepause", "work"], ["school", "videomøte", "work"], ["school", "hjemmekontor", "work"], ["school", "kalender", "work"], ["school", "referat", "work"], ["school", "fagforening", "work"], ["school", "arbeidstid", "work"], ["school", "pause", "work"], ["school", "søknad", "career"], ["school", "intervju", "career"], ["school", "CV", "career"], ["school", "bedrift", "career"], ["school", "ansatt", "career"], ["school", "arbeidsgiver", "career"]];
SUB_ASSIGN.forEach(([c, no, s]) => { const w = WORDS.find(x => x.cat === c && x.no === no); if (w) w.sub = s; });
const ADD21 = [
{
"id": "håndsag",
"cat": "tools",
"e": "",
"no": "håndsag",
"en": "handsaw",
"hook": "Hånd + sag: a saw you hold in your hand.",
"sub": "hand"
},
{
"id": "baufil",
"cat": "tools",
"e": "",
"no": "baufil",
"en": "hacksaw",
"hook": "Bau sounds like 'bow': a bow-shaped frame holds the blade.",
"sub": "hand",
"noChild": true
},
{
"id": "klohammer",
"cat": "tools",
"e": "",
"no": "klohammer",
"en": "claw hammer",
"hook": "Klo = claw: the hammer has a claw for pulling nails.",
"sub": "hand"
},
{
"id": "gummihammer",
"cat": "tools",
"e": "",
"no": "gummihammer",
"en": "rubber mallet",
"hook": "Gummi = rubber, like gummy bears: a soft hammer.",
"sub": "hand",
"noChild": true
},
{
"id": "rørtang",
"cat": "tools",
"e": "",
"no": "rørtang",
"en": "pipe wrench",
"hook": "Rør = pipe: pliers for pipes.",
"sub": "hand",
"noChild": true
},
{
"id": "stjerneskrutrekker",
"cat": "tools",
"e": "",
"no": "stjerneskrutrekker",
"en": "Phillips screwdriver",
"hook": "Stjerne = star: the screw head looks like a star.",
"sub": "hand",
"noChild": true
},
{
"id": "spikertrekker",
"cat": "tools",
"e": "",
"no": "spikertrekker",
"en": "nail puller",
"hook": "Spiker + trekker (puller): pulls out nails.",
"sub": "hand",
"noChild": true
},
{
"id": "stiftemaskin",
"cat": "tools",
"e": "",
"no": "stiftemaskin",
"en": "stapler",
"hook": "Stift = staple; maskin = machine.",
"sub": "hand"
},
{
"id": "sirkelsag",
"cat": "tools",
"e": "",
"no": "sirkelsag",
"en": "circular saw",
"hook": "Sirkel = circle: a round spinning saw blade.",
"sub": "power",
"noChild": true
},
{
"id": "kappsag",
"cat": "tools",
"e": "",
"no": "kappsag",
"en": "miter saw",
"hook": "Kapp = cut off: it chops boards to length.",
"sub": "power",
"noChild": true
},
{
"id": "båndsag",
"cat": "tools",
"e": "",
"no": "båndsag",
"en": "band saw",
"hook": "Bånd = band: the blade is a loop like a ribbon.",
"sub": "power",
"noChild": true
},
{
"id": "slagbor",
"cat": "tools",
"e": "",
"no": "slagbor",
"en": "hammer drill",
"hook": "Slag = blow: it hammers while it drills.",
"sub": "power",
"noChild": true
},
{
"id": "varmepistol",
"cat": "tools",
"e": "",
"no": "varmepistol",
"en": "heat gun",
"hook": "Varme = heat, pistol = gun: a hair dryer for paint.",
"sub": "power",
"noChild": true
},
{
"id": "kompressor",
"cat": "tools",
"e": "",
"no": "kompressor",
"en": "compressor",
"hook": "Sounds like compressor: it squeezes air.",
"sub": "power",
"noChild": true
},
{
"id": "veggplugg",
"cat": "tools",
"e": "",
"no": "veggplugg",
"en": "wall plug",
"hook": "Vegg = wall: a plug that holds a screw in the wall.",
"sub": "fix",
"noChild": true
},
{
"id": "hengsel",
"cat": "tools",
"e": "",
"no": "hengsel",
"en": "hinge",
"hook": "Hengsel = hinge: it lets a door hang and swing.",
"sub": "fix"
},
{
"id": "kabelbinder",
"cat": "tools",
"e": "",
"no": "kabelbinder",
"en": "cable tie",
"hook": "Kabel + binder (binds): a strap that ties cables.",
"sub": "fix",
"noChild": true
},
{
"id": "nagle",
"cat": "tools",
"e": "",
"no": "nagle",
"en": "rivet",
"hook": "Nagle ≈ nail: a metal pin that joins plates.",
"sub": "fix",
"noChild": true
},
{
"id": "planke",
"cat": "tools",
"e": "",
"no": "planke",
"en": "plank",
"hook": "Planke = plank: a long flat board.",
"sub": "fix"
},
{
"id": "sement",
"cat": "tools",
"e": "",
"no": "sement",
"en": "cement",
"hook": "Same as English: the gray powder in concrete.",
"sub": "fix",
"noChild": true
},
{
"id": "betong",
"cat": "tools",
"e": "",
"no": "betong",
"en": "concrete",
"hook": "Betong ≈ beton: hard gray building stuff.",
"sub": "fix"
},
{
"id": "stål",
"cat": "tools",
"e": "",
"no": "stål",
"en": "steel",
"hook": "Stål = steel: strong shiny metal.",
"sub": "fix",
"noChild": true
},
{
"id": "jern",
"cat": "tools",
"e": "",
"no": "jern",
"en": "iron",
"hook": "Jern = iron: heavy, strong metal.",
"sub": "fix",
"noChild": true
},
{
"id": "kitt",
"cat": "tools",
"e": "",
"no": "kitt",
"en": "putty",
"hook": "Kitt = putty: fills small holes and gaps.",
"sub": "paint",
"noChild": true
},
{
"id": "silikon",
"cat": "tools",
"e": "",
"no": "silikon",
"en": "silicone",
"hook": "Same as English: seals gaps in the bath.",
"sub": "paint",
"noChild": true
},
{
"id": "lakk",
"cat": "tools",
"e": "",
"no": "lakk",
"en": "varnish",
"hook": "Lakk = lacquer: a shiny clear coat.",
"sub": "paint",
"noChild": true
},
{
"id": "beis",
"cat": "tools",
"e": "",
"no": "beis",
"en": "wood stain",
"hook": "Beis = stain: color that soaks into wood.",
"sub": "paint",
"noChild": true
},
{
"id": "malerrulle",
"cat": "tools",
"e": "",
"no": "malerrulle",
"en": "paint roller",
"hook": "Maler = painter, rulle = roll: a roller for walls.",
"sub": "paint"
},
{
"id": "malerbøtte",
"cat": "tools",
"e": "",
"no": "malerbøtte",
"en": "paint bucket",
"hook": "Maler + bøtte (bucket): holds the paint.",
"sub": "paint"
},
{
"id": "sparkel",
"cat": "tools",
"e": "",
"no": "sparkel",
"en": "putty knife / filler",
"hook": "Sparkel ≈ spackle: smooths filler on walls.",
"sub": "paint",
"noChild": true
},
{
"id": "snekkerblyant",
"cat": "tools",
"e": "",
"no": "snekkerblyant",
"en": "carpenter's pencil",
"hook": "Snekker = carpenter, blyant = pencil: flat and thick.",
"sub": "meas",
"noChild": true
},
{
"id": "stillas",
"cat": "tools",
"e": "",
"no": "stillas",
"en": "scaffolding",
"hook": "Stillas ≈ stilts: a tall frame to work high up.",
"sub": "meas"
},
{
"id": "verktøybelte",
"cat": "tools",
"e": "",
"no": "verktøybelte",
"en": "tool belt",
"hook": "Verktøy + belte (belt): tools you wear.",
"sub": "meas",
"noChild": true
},
{
"id": "arbeidshansker",
"cat": "tools",
"e": "",
"no": "arbeidshansker",
"en": "work gloves",
"hook": "Arbeid = work, hansker = gloves.",
"sub": "safe"
},
{
"id": "vernehjelm",
"cat": "tools",
"e": "",
"no": "vernehjelm",
"en": "hard hat",
"hook": "Verne = protect, hjelm = helmet.",
"sub": "safe"
},
{
"id": "støvmaske",
"cat": "tools",
"e": "",
"no": "støvmaske",
"en": "dust mask",
"hook": "Støv = dust, maske = mask.",
"sub": "safe",
"noChild": true
},
{
"id": "sikkerhetssko",
"cat": "tools",
"e": "",
"no": "sikkerhetssko",
"en": "safety shoes",
"hook": "Sikkerhet = safety, sko = shoes: steel toes.",
"sub": "safe",
"noChild": true
},
{
"id": "hagesaks",
"cat": "tools",
"e": "",
"no": "hagesaks",
"en": "garden shears",
"hook": "Hage = garden, saks = scissors.",
"sub": "garden",
"noChild": true
},
{
"id": "greinsaks",
"cat": "tools",
"e": "",
"no": "greinsaks",
"en": "loppers",
"hook": "Grein = branch: scissors for branches.",
"sub": "garden",
"noChild": true
},
{
"id": "planteskje",
"cat": "tools",
"e": "",
"no": "planteskje",
"en": "trowel",
"hook": "Plante + skje (spoon): a small garden spoon.",
"sub": "garden",
"noChild": true
},
{
"id": "høygaffel",
"cat": "tools",
"e": "",
"no": "høygaffel",
"en": "pitchfork",
"hook": "Høy = hay, gaffel = fork: a fork for hay.",
"sub": "garden",
"noChild": true
},
{
"id": "ljå",
"cat": "tools",
"e": "",
"no": "ljå",
"en": "scythe",
"hook": "Ljå = scythe: the long curved blade for cutting grass.",
"sub": "garden",
"noChild": true
},
{
"id": "snøskuffe",
"cat": "tools",
"e": "",
"no": "snøskuffe",
"en": "snow shovel",
"hook": "Snø = snow, skuffe = shovel: a must in Norway.",
"sub": "garden"
},
{
"id": "hekksaks",
"cat": "tools",
"e": "",
"no": "hekksaks",
"en": "hedge shears",
"hook": "Hekk = hedge: big scissors for hedges.",
"sub": "garden",
"noChild": true
},
{
"id": "skuffe",
"cat": "tools",
"e": "",
"no": "skuffe",
"en": "shovel / scoop",
"hook": "Skuffe = scoop: you dig with it.",
"sub": "garden"
},
{
"id": "nymåne",
"cat": "space",
"e": "",
"no": "nymåne",
"en": "new moon",
"hook": "Ny = new, måne = moon: the dark moon.",
"sub": "planets"
},
{
"id": "månesigd",
"cat": "space",
"e": "",
"no": "månesigd",
"en": "crescent moon",
"hook": "Sigd = sickle: a moon shaped like a sickle.",
"sub": "planets"
},
{
"id": "månefase",
"cat": "space",
"e": "",
"no": "månefase",
"en": "moon phase",
"hook": "Måne + fase (phase): full, half, new.",
"sub": "planets",
"noChild": true
},
{
"id": "klode",
"cat": "space",
"e": "",
"no": "klode",
"en": "globe / planet",
"hook": "Klode ≈ globe: a ball like the Earth.",
"sub": "planets"
},
{
"id": "solvind",
"cat": "space",
"e": "",
"no": "solvind",
"en": "solar wind",
"hook": "Sol + vind: wind blowing from the sun.",
"sub": "phenom",
"noChild": true
},
{
"id": "solutbrudd",
"cat": "space",
"e": "",
"no": "solutbrudd",
"en": "solar flare",
"hook": "Utbrudd = outburst: the sun burps fire.",
"sub": "phenom",
"noChild": true
},
{
"id": "solstorm",
"cat": "space",
"e": "",
"no": "solstorm",
"en": "solar storm",
"hook": "Sol + storm: a storm from the sun.",
"sub": "phenom",
"noChild": true
},
{
"id": "stråling",
"cat": "space",
"e": "",
"no": "stråling",
"en": "radiation",
"hook": "Stråle = ray: rays that you cannot see.",
"sub": "phenom",
"noChild": true
},
{
"id": "mørk materie",
"cat": "space",
"e": "",
"no": "mørk materie",
"en": "dark matter",
"hook": "Mørk = dark, materie = matter: the unseen stuff.",
"sub": "phenom",
"noChild": true
},
{
"id": "lyshastighet",
"cat": "space",
"e": "",
"no": "lyshastighet",
"en": "speed of light",
"hook": "Lys = light, hastighet = speed.",
"sub": "phenom",
"noChild": true
},
{
"id": "vakuum",
"cat": "space",
"e": "",
"no": "vakuum",
"en": "vacuum",
"hook": "Same as English: space is empty.",
"sub": "phenom",
"noChild": true
},
{
"id": "tomrom",
"cat": "space",
"e": "",
"no": "tomrom",
"en": "void / empty space",
"hook": "Tom = empty, rom = room/space.",
"sub": "phenom",
"noChild": true
},
{
"id": "uendelig",
"cat": "space",
"e": "",
"no": "uendelig",
"en": "infinite",
"hook": "U = un, endelig = final: never ending.",
"sub": "phenom",
"noChild": true
},
{
"id": "solcelle",
"cat": "space",
"e": "",
"no": "solcelle",
"en": "solar cell",
"hook": "Sol + celle (cell): turns sunlight into power.",
"sub": "phenom",
"noChild": true
},
{
"id": "romfartøy",
"cat": "space",
"e": "",
"no": "romfartøy",
"en": "spacecraft",
"hook": "Rom + fartøy (vessel): a vessel for space.",
"sub": "craft"
},
{
"id": "landing",
"cat": "space",
"e": "",
"no": "landing",
"en": "landing",
"hook": "Same as English: touching down.",
"sub": "craft",
"noChild": true
},
{
"id": "rakettmotor",
"cat": "space",
"e": "",
"no": "rakettmotor",
"en": "rocket engine",
"hook": "Rakett + motor: the engine that blasts you up.",
"sub": "craft",
"noChild": true
},
{
"id": "kontrollsenter",
"cat": "space",
"e": "",
"no": "kontrollsenter",
"en": "control center",
"hook": "Kontroll + senter: where people guide the rocket.",
"sub": "craft",
"noChild": true
},
{
"id": "oppdrag",
"cat": "space",
"e": "",
"no": "oppdrag",
"en": "mission",
"hook": "Opp + drag: a job you are sent on.",
"sub": "craft",
"noChild": true
},
{
"id": "måneferd",
"cat": "space",
"e": "",
"no": "måneferd",
"en": "moon trip",
"hook": "Måne + ferd (trip): a journey to the moon.",
"sub": "craft",
"noChild": true
},
{
"id": "varmeskjold",
"cat": "space",
"e": "",
"no": "varmeskjold",
"en": "heat shield",
"hook": "Varme = heat, skjold = shield.",
"sub": "craft",
"noChild": true
},
{
"id": "romsøppel",
"cat": "space",
"e": "",
"no": "romsøppel",
"en": "space junk",
"hook": "Rom + søppel (trash): trash orbiting Earth.",
"sub": "craft",
"noChild": true
},
{
"id": "romfarer",
"cat": "space",
"e": "",
"no": "romfarer",
"en": "space traveler",
"hook": "Rom + farer (traveler).",
"sub": "people",
"noChild": true
},
{
"id": "romturist",
"cat": "space",
"e": "",
"no": "romturist",
"en": "space tourist",
"hook": "Rom + turist: a tourist in space.",
"sub": "people",
"noChild": true
},
{
"id": "astronomi",
"cat": "space",
"e": "",
"no": "astronomi",
"en": "astronomy",
"hook": "Same idea as English: the study of stars.",
"sub": "people",
"noChild": true
},
{
"id": "stjernekart",
"cat": "space",
"e": "",
"no": "stjernekart",
"en": "star chart",
"hook": "Stjerne + kart (map): a map of the sky.",
"sub": "people",
"noChild": true
},
{
"id": "planetarium",
"cat": "space",
"e": "",
"no": "planetarium",
"en": "planetarium",
"hook": "Same as English: a dome showing the stars.",
"sub": "people",
"noChild": true
},
{
"id": "ufo",
"cat": "space",
"e": "",
"no": "ufo",
"en": "UFO",
"hook": "Said \"OO-foo\": a flying saucer.",
"sub": "people"
},
{
"id": "flygende tallerken",
"cat": "space",
"e": "",
"no": "flygende tallerken",
"en": "flying saucer",
"hook": "Flygende = flying, tallerken = plate.",
"sub": "people"
},
{
"id": "utenomjordisk",
"cat": "space",
"e": "",
"no": "utenomjordisk",
"en": "extraterrestrial",
"hook": "Utenom = outside, jordisk = earthly.",
"sub": "people",
"noChild": true
},
{
"id": "Karlsvogna",
"cat": "space",
"e": "",
"no": "Karlsvogna",
"en": "the Big Dipper",
"hook": "Karls vogn = Charles's wagon, a star shape.",
"sub": "stars",
"noChild": true
},
{
"id": "Polarstjernen",
"cat": "space",
"e": "",
"no": "Polarstjernen",
"en": "the North Star",
"hook": "Polar + stjernen: points to the north.",
"sub": "stars",
"noChild": true
},
{
"id": "Orion",
"cat": "space",
"e": "",
"no": "Orion",
"en": "Orion",
"hook": "Same as English: the hunter's three-star belt.",
"sub": "stars",
"noChild": true
},
{
"id": "Sirius",
"cat": "space",
"e": "",
"no": "Sirius",
"en": "Sirius",
"hook": "Same as English: the brightest star at night.",
"sub": "stars",
"noChild": true
},
{
"id": "Halleys komet",
"cat": "space",
"e": "",
"no": "Halleys komet",
"en": "Halley's comet",
"hook": "A famous comet seen every 76 years.",
"sub": "stars",
"noChild": true
},
{
"id": "nattehimmel",
"cat": "space",
"e": "",
"no": "nattehimmel",
"en": "night sky",
"hook": "Natt = night, himmel = sky.",
"sub": "stars"
},
{
"id": "kretse",
"cat": "space",
"e": "",
"no": "kretse",
"en": "to orbit",
"hook": "Kretse = circle around: planets circle the sun.",
"sub": "act",
"noChild": true
},
{
"id": "lande",
"cat": "space",
"e": "",
"no": "lande",
"en": "to land",
"hook": "Lande ≈ land: touch down.",
"sub": "act"
},
{
"id": "utforske",
"cat": "space",
"e": "",
"no": "utforske",
"en": "to explore",
"hook": "Ut = out, forske = research: go out and find out.",
"sub": "act",
"noChild": true
},
{
"id": "tindre",
"cat": "space",
"e": "",
"no": "tindre",
"en": "to twinkle",
"hook": "Tindre = twinkle, like stars do.",
"sub": "act"
},
{
"id": "funkle",
"cat": "space",
"e": "",
"no": "funkle",
"en": "to sparkle",
"hook": "Funkle ≈ sparkle: glitter like a star.",
"sub": "act"
},
{
"id": "blinke",
"cat": "space",
"e": "",
"no": "blinke",
"en": "to blink / flash",
"hook": "Blinke = blink: stars blink at night.",
"sub": "act"
},
{
"id": "sveve",
"cat": "space",
"e": "",
"no": "sveve",
"en": "to float",
"hook": "Sveve = float: astronauts float.",
"sub": "act"
},
{
"id": "skyte opp",
"cat": "space",
"e": "",
"no": "skyte opp",
"en": "to launch",
"hook": "Skyte = shoot, opp = up: shoot it up.",
"sub": "act",
"noChild": true
},
{
"id": "nullgravitasjon",
"cat": "space",
"e": "",
"no": "nullgravitasjon",
"en": "zero gravity",
"hook": "Null = zero + gravitasjon.",
"sub": "act",
"noChild": true
},
{
"id": "krumkake",
"cat": "jul",
"e": "",
"no": "krumkake",
"en": "krumkake (rolled waffle cookie)",
"hook": "Krum = curved: a thin cookie rolled into a cone.",
"sub": "food"
},
{
"id": "fattigmann",
"cat": "jul",
"e": "",
"no": "fattigmann",
"en": "fattigmann (fried diamond cookie)",
"hook": "Literally 'poor man', but a rich treat.",
"sub": "food",
"noChild": true
},
{
"id": "surkål",
"cat": "jul",
"e": "",
"no": "surkål",
"en": "sweet-sour cabbage",
"hook": "Sur = sour, kål = cabbage: goes with ribbe.",
"sub": "food",
"noChild": true
},
{
"id": "rødkål",
"cat": "jul",
"e": "",
"no": "rødkål",
"en": "red cabbage",
"hook": "Rød = red, kål = cabbage: a Christmas side dish.",
"sub": "food"
},
{
"id": "juleskinke",
"cat": "jul",
"e": "",
"no": "juleskinke",
"en": "Christmas ham",
"hook": "Jule + skinke (ham).",
"sub": "food"
},
{
"id": "klementin",
"cat": "jul",
"e": "",
"no": "klementin",
"en": "clementine",
"hook": "Same as English: a little orange from the Jul box.",
"sub": "food"
},
{
"id": "julebrus",
"cat": "jul",
"e": "",
"no": "julebrus",
"en": "Christmas soda",
"hook": "Jule + brus (soda): the sweet red-brown drink.",
"sub": "food"
},
{
"id": "sukkertøy",
"cat": "jul",
"e": "",
"no": "sukkertøy",
"en": "candy",
"hook": "Sukker = sugar, tøy = stuff: sweets.",
"sub": "food"
},
{
"id": "grankvist",
"cat": "jul",
"e": "",
"no": "grankvist",
"en": "spruce twig",
"hook": "Gran = spruce, kvist = twig: used to decorate.",
"sub": "deco"
},
{
"id": "mistelten",
"cat": "jul",
"e": "",
"no": "mistelten",
"en": "mistletoe",
"hook": "Same as English: a plant you kiss under.",
"sub": "deco"
},
{
"id": "kristtorn",
"cat": "jul",
"e": "",
"no": "kristtorn",
"en": "holly",
"hook": "Krist + torn (thorn): spiky Christmas plant.",
"sub": "deco"
},
{
"id": "krans",
"cat": "jul",
"e": "",
"no": "krans",
"en": "wreath",
"hook": "Krans = wreath: a ring of twigs.",
"sub": "deco"
},
{
"id": "glitter",
"cat": "jul",
"e": "",
"no": "glitter",
"en": "glitter",
"hook": "Same as English: shiny sparkle.",
"sub": "deco"
},
{
"id": "telys",
"cat": "jul",
"e": "",
"no": "telys",
"en": "tealight",
"hook": "Te + lys: a tiny candle.",
"sub": "deco"
},
{
"id": "kalenderlys",
"cat": "jul",
"e": "",
"no": "kalenderlys",
"en": "countdown candle",
"hook": "Kalender + lys: burns down a bit each day.",
"sub": "deco"
},
{
"id": "advent",
"cat": "jul",
"e": "",
"no": "advent",
"en": "Advent",
"hook": "Same as English: the four weeks before Jul.",
"sub": "events",
"noChild": true
},
{
"id": "lillejulaften",
"cat": "jul",
"e": "",
"no": "lillejulaften",
"en": "Dec 23rd",
"hook": "Lille = little: 'little Christmas Eve'.",
"sub": "events",
"noChild": true
},
{
"id": "første juledag",
"cat": "jul",
"e": "",
"no": "første juledag",
"en": "Christmas Day (1st)",
"hook": "Første = first: Dec 25.",
"sub": "events",
"noChild": true
},
{
"id": "andre juledag",
"cat": "jul",
"e": "",
"no": "andre juledag",
"en": "Boxing Day (2nd Christmas Day)",
"hook": "Andre = second: Dec 26.",
"sub": "events",
"noChild": true
},
{
"id": "juletrefest",
"cat": "jul",
"e": "",
"no": "juletrefest",
"en": "Christmas tree party",
"hook": "Dance around the tree and sing.",
"sub": "events",
"noChild": true
},
{
"id": "julestemning",
"cat": "jul",
"e": "",
"no": "julestemning",
"en": "Christmas mood",
"hook": "Jule + stemning (mood): cozy feeling.",
"sub": "events",
"noChild": true
},
{
"id": "julegudstjeneste",
"cat": "jul",
"e": "",
"no": "julegudstjeneste",
"en": "Christmas church service",
"hook": "Jule + gudstjeneste (church service).",
"sub": "events",
"noChild": true
},
{
"id": "julenissen",
"cat": "jul",
"e": "",
"no": "julenissen",
"en": "Santa Claus",
"hook": "Jule + nissen: the gift-giving gnome.",
"sub": "gifts"
},
{
"id": "nissen",
"cat": "jul",
"e": "",
"no": "nissen",
"en": "the gnome",
"hook": "Nissen = the gnome (with -en).",
"sub": "gifts"
},
{
"id": "Rudolf",
"cat": "jul",
"e": "",
"no": "Rudolf",
"en": "Rudolph",
"hook": "The red-nosed reindeer.",
"sub": "gifts"
},
{
"id": "pakke inn",
"cat": "jul",
"e": "",
"no": "pakke inn",
"en": "to wrap",
"hook": "Pakke inn = wrap in.",
"sub": "acts",
"noChild": true
},
{
"id": "pynte",
"cat": "jul",
"e": "",
"no": "pynte",
"en": "to decorate",
"hook": "Pynte = decorate: dress up the tree.",
"sub": "acts",
"noChild": true
},
{
"id": "feire",
"cat": "jul",
"e": "",
"no": "feire",
"en": "to celebrate",
"hook": "Feire = celebrate.",
"sub": "acts",
"noChild": true
},
{
"id": "Jesusbarnet",
"cat": "jul",
"e": "",
"no": "Jesusbarnet",
"en": "baby Jesus",
"hook": "Jesus + barnet (the child).",
"sub": "story",
"noChild": true
},
{
"id": "Maria",
"cat": "jul",
"e": "",
"no": "Maria",
"en": "Mary",
"hook": "Same as English: the mother of Jesus.",
"sub": "story",
"noChild": true
},
{
"id": "Josef",
"cat": "jul",
"e": "",
"no": "Josef",
"en": "Joseph",
"hook": "Same as English: Mary's husband.",
"sub": "story",
"noChild": true
},
{
"id": "Betlehem",
"cat": "jul",
"e": "",
"no": "Betlehem",
"en": "Bethlehem",
"hook": "Same as English: the town of the story.",
"sub": "story",
"noChild": true
},
{
"id": "hyrde",
"cat": "jul",
"e": "",
"no": "hyrde",
"en": "shepherd",
"hook": "Hyrde = shepherd: watches sheep.",
"sub": "story"
},
{
"id": "de tre vise menn",
"cat": "jul",
"e": "",
"no": "de tre vise menn",
"en": "the three wise men",
"hook": "Tre = three, vise = wise, menn = men.",
"sub": "story",
"noChild": true
},
{
"id": "stjernen i Betlehem",
"cat": "jul",
"e": "",
"no": "stjernen i Betlehem",
"en": "star of Bethlehem",
"hook": "The star that guided the wise men.",
"sub": "story",
"noChild": true
},
{
"id": "juleevangeliet",
"cat": "jul",
"e": "",
"no": "juleevangeliet",
"en": "the Christmas gospel",
"hook": "Jule + evangelium: the story read at church.",
"sub": "story",
"noChild": true
},
{
"id": "kirkeklokke",
"cat": "jul",
"e": "",
"no": "kirkeklokke",
"en": "church bell",
"hook": "Kirke = church, klokke = bell.",
"sub": "story"
},
{
"id": "nyttårsdag",
"cat": "jul",
"e": "",
"no": "nyttårsdag",
"en": "New Year's Day",
"hook": "Nyttår + dag (day): Jan 1.",
"sub": "newyear",
"noChild": true
},
{
"id": "nyttårsfest",
"cat": "jul",
"e": "",
"no": "nyttårsfest",
"en": "New Year's party",
"hook": "Nyttår + fest (party).",
"sub": "newyear",
"noChild": true
},
{
"id": "stjernekaster",
"cat": "jul",
"e": "",
"no": "stjernekaster",
"en": "sparkler",
"hook": "Stjerne + kaster (thrower): tosses little stars.",
"sub": "newyear"
},
{
"id": "midnatt",
"cat": "jul",
"e": "",
"no": "midnatt",
"en": "midnight",
"hook": "Mid + natt (night): 12 at night.",
"sub": "newyear",
"noChild": true
},
{
"id": "skål",
"cat": "jul",
"e": "",
"no": "skål",
"en": "cheers",
"hook": "Skål = cheers (the same word as 'bowl').",
"sub": "newyear",
"noChild": true
},
{
"id": "nyttårsforsett",
"cat": "jul",
"e": "",
"no": "nyttårsforsett",
"en": "New Year's resolution",
"hook": "Forsett = intention: a promise to yourself.",
"sub": "newyear",
"noChild": true
},
{
"id": "nyttårstale",
"cat": "jul",
"e": "",
"no": "nyttårstale",
"en": "New Year's speech",
"hook": "Nyttår + tale (speech): the PM's speech on TV.",
"sub": "newyear",
"noChild": true
},
{
"id": "god dag",
"cat": "daily",
"e": "",
"no": "god dag",
"en": "good day",
"hook": "God dag ≈ good day: a polite hello.",
"sub": "greet",
"noChild": true
},
{
"id": "hei på deg",
"cat": "daily",
"e": "",
"no": "hei på deg",
"en": "hi there",
"hook": "Hei på deg = hi to you.",
"sub": "greet",
"noChild": true
},
{
"id": "ingen fare",
"cat": "daily",
"e": "",
"no": "ingen fare",
"en": "no worries",
"hook": "Ingen = no, fare = danger.",
"sub": "polite",
"noChild": true
},
{
"id": "gjerne",
"cat": "daily",
"e": "",
"no": "gjerne",
"en": "gladly",
"hook": "Gjerne = gladly.",
"sub": "polite",
"noChild": true
},
{
"id": "jeg vil ha",
"cat": "daily",
"e": "",
"no": "jeg vil ha",
"en": "I want",
"hook": "Vil = want, ha = have.",
"sub": "talk"
},
{
"id": "jeg liker",
"cat": "daily",
"e": "",
"no": "jeg liker",
"en": "I like",
"hook": "Liker = likes.",
"sub": "talk",
"noChild": true
},
{
"id": "kan jeg få?",
"cat": "daily",
"e": "",
"no": "kan jeg få?",
"en": "can I have?",
"hook": "Kan = can, få = get.",
"sub": "talk",
"noChild": true
},
{
"id": "oi!",
"cat": "daily",
"e": "",
"no": "oi!",
"en": "oh!",
"hook": "Oi = oh my!",
"sub": "react"
},
{
"id": "au!",
"cat": "daily",
"e": "",
"no": "au!",
"en": "ouch!",
"hook": "Au = ouch.",
"sub": "react"
},
{
"id": "æsj!",
"cat": "daily",
"e": "",
"no": "æsj!",
"en": "yuck!",
"hook": "Æsj = yuck: scrunch your nose.",
"sub": "react"
},
{
"id": "nam!",
"cat": "daily",
"e": "",
"no": "nam!",
"en": "yum!",
"hook": "Nam = yum.",
"sub": "react"
},
{
"id": "hurra!",
"cat": "daily",
"e": "",
"no": "hurra!",
"en": "hooray!",
"hook": "Sounds like hurray.",
"sub": "react"
},
{
"id": "hysj",
"cat": "daily",
"e": "",
"no": "hysj",
"en": "shush",
"hook": "Hysj = shush.",
"sub": "react"
},
{
"id": "vær stille",
"cat": "daily",
"e": "",
"no": "vær stille",
"en": "be quiet",
"hook": "Vær = be, stille = still.",
"sub": "react"
},
{
"id": "spise frokost",
"cat": "daily",
"e": "",
"no": "spise frokost",
"en": "eat breakfast",
"hook": "Frokost = breakfast.",
"sub": "routine"
},
{
"id": "kveldsmat",
"cat": "daily",
"e": "",
"no": "kveldsmat",
"en": "evening meal",
"hook": "Kveld = evening, mat = food.",
"sub": "routine"
},
{
"id": "legge seg",
"cat": "daily",
"e": "",
"no": "legge seg",
"en": "go to bed",
"hook": "Legge = lay, seg = oneself.",
"sub": "routine"
},
{
"id": "ta på",
"cat": "daily",
"e": "",
"no": "ta på",
"en": "put on",
"hook": "Ta = take, på = on.",
"sub": "routine"
},
{
"id": "dusje",
"cat": "daily",
"e": "",
"no": "dusje",
"en": "to shower",
"hook": "Sounds like douche/shower.",
"sub": "routine"
},
{
"id": "skifte bleie",
"cat": "daily",
"e": "",
"no": "skifte bleie",
"en": "change a diaper",
"hook": "Skifte = change, bleie = diaper.",
"sub": "routine"
},
{
"id": "slå på lyset",
"cat": "daily",
"e": "",
"no": "slå på lyset",
"en": "turn on the light",
"hook": "Slå på = hit on, lyset = the light.",
"sub": "routine"
},
{
"id": "til bords",
"cat": "daily",
"e": "",
"no": "til bords",
"en": "to the table",
"hook": "Til = to, bords = table: dinner's ready!",
"sub": "routine"
},
{
"id": "kom inn",
"cat": "daily",
"e": "",
"no": "kom inn",
"en": "come in",
"hook": "Kom = come, inn = in.",
"sub": "cmds"
},
{
"id": "sett deg",
"cat": "daily",
"e": "",
"no": "sett deg",
"en": "sit down",
"hook": "Sett = set, deg = yourself.",
"sub": "cmds"
},
{
"id": "gi meg",
"cat": "daily",
"e": "",
"no": "gi meg",
"en": "give me",
"hook": "Gi = give, meg = me.",
"sub": "cmds"
},
{
"id": "pass opp",
"cat": "daily",
"e": "",
"no": "pass opp",
"en": "watch out",
"hook": "Pass = watch, opp = up.",
"sub": "cmds"
},
{
"id": "hver dag",
"cat": "daily",
"e": "",
"no": "hver dag",
"en": "every day",
"hook": "Hver = every.",
"sub": "time",
"noChild": true
},
{
"id": "av og til",
"cat": "daily",
"e": "",
"no": "av og til",
"en": "now and then",
"hook": "Av og til = off and on.",
"sub": "time",
"noChild": true
},
{
"id": "som regel",
"cat": "daily",
"e": "",
"no": "som regel",
"en": "usually",
"hook": "Som regel = as a rule.",
"sub": "time",
"noChild": true
},
{
"id": "plutselig",
"cat": "daily",
"e": "",
"no": "plutselig",
"en": "suddenly",
"hook": "Sounds like 'plutz-lee': sudden.",
"sub": "time",
"noChild": true
},
{
"id": "fortsatt",
"cat": "daily",
"e": "",
"no": "fortsatt",
"en": "still",
"hook": "Fort = on, satt = set: still going.",
"sub": "time",
"noChild": true
},
{
"id": "allerede",
"cat": "daily",
"e": "",
"no": "allerede",
"en": "already",
"hook": "Aller = all, ede.",
"sub": "time",
"noChild": true
},
{
"id": "igjen",
"cat": "daily",
"e": "",
"no": "igjen",
"en": "again",
"hook": "I = in, gjen = back.",
"sub": "time"
},
{
"id": "fro",
"cat": "feelings",
"e": "",
"no": "fro",
"en": "cheerful / content",
"hook": "Fro ≈ 'frolic': frolicking is cheerful.",
"sub": "glad",
"noChild": true
},
{
"id": "munter",
"cat": "feelings",
"e": "",
"no": "munter",
"en": "cheerful / merry",
"hook": "Munter sounds like 'monster': a merry little monster.",
"sub": "glad",
"noChild": true
},
{
"id": "latter",
"cat": "feelings",
"e": "",
"no": "latter",
"en": "laughter",
"hook": "Latter ≈ 'ladder': laughing on a ladder.",
"sub": "glad",
"noChild": true
},
{
"id": "entusiastisk",
"cat": "feelings",
"e": "",
"no": "entusiastisk",
"en": "enthusiastic",
"hook": "Looks just like 'enthusiastic'.",
"sub": "glad",
"noChild": true
},
{
"id": "spenning",
"cat": "feelings",
"e": "",
"no": "spenning",
"en": "excitement / thrill",
"hook": "Spenning ≈ 'spinning': so excited you spin.",
"sub": "glad",
"noChild": true
},
{
"id": "forventning",
"cat": "feelings",
"e": "",
"no": "forventning",
"en": "expectation",
"hook": "For-vent: 'for' + 'wait', waiting for what's coming.",
"sub": "glad",
"noChild": true
},
{
"id": "stolthet",
"cat": "feelings",
"e": "",
"no": "stolthet",
"en": "pride",
"hook": "Stolt (proud) + het: the state of being proud.",
"sub": "glad",
"noChild": true
},
{
"id": "ulykkelig",
"cat": "feelings",
"e": "",
"no": "ulykkelig",
"en": "unhappy",
"hook": "U + lykkelig: un-lucky-ly, unhappy.",
"sub": "trist",
"noChild": true
},
{
"id": "deprimert",
"cat": "feelings",
"e": "",
"no": "deprimert",
"en": "depressed / down",
"hook": "Looks like 'depressed'.",
"sub": "trist",
"noChild": true
},
{
"id": "tårer",
"cat": "feelings",
"e": "",
"no": "tårer",
"en": "tears",
"hook": "Tårer ≈ 'tore-er': tears that tear down your cheeks.",
"sub": "trist"
},
{
"id": "skuffelse",
"cat": "feelings",
"e": "",
"no": "skuffelse",
"en": "disappointment",
"hook": "Skuff ≈ 'scuff': scuffed-up hopes.",
"sub": "trist",
"noChild": true
},
{
"id": "ensomhet",
"cat": "feelings",
"e": "",
"no": "ensomhet",
"en": "loneliness",
"hook": "En-som-het: 'one-some', being one on your own.",
"sub": "trist",
"noChild": true
},
{
"id": "nedfor",
"cat": "feelings",
"e": "",
"no": "nedfor",
"en": "feeling down",
"hook": "Ned + for: 'down for' the count, feeling low.",
"sub": "trist",
"noChild": true
},
{
"id": "hjemlengsel",
"cat": "feelings",
"e": "",
"no": "hjemlengsel",
"en": "homesickness",
"hook": "Hjem (home) + lengsel (longing).",
"sub": "trist",
"noChild": true
},
{
"id": "rasende",
"cat": "feelings",
"e": "",
"no": "rasende",
"en": "furious",
"hook": "Rasende ≈ 'raging'.",
"sub": "sint",
"noChild": true
},
{
"id": "frustrert",
"cat": "feelings",
"e": "",
"no": "frustrert",
"en": "frustrated",
"hook": "Looks like 'frustrated'.",
"sub": "sint",
"noChild": true
},
{
"id": "misunnelig",
"cat": "feelings",
"e": "",
"no": "misunnelig",
"en": "envious",
"hook": "Mis + unne: begrudging someone's good luck.",
"sub": "sint",
"noChild": true
},
{
"id": "gretten",
"cat": "feelings",
"e": "",
"no": "gretten",
"en": "grumpy / cranky",
"hook": "Gretten ≈ 'grouchy' + 'cranky'.",
"sub": "sint",
"noChild": true
},
{
"id": "vrede",
"cat": "feelings",
"e": "",
"no": "vrede",
"en": "wrath / rage",
"hook": "Vrede ≈ 'wrath'.",
"sub": "sint",
"noChild": true
},
{
"id": "irritasjon",
"cat": "feelings",
"e": "",
"no": "irritasjon",
"en": "irritation",
"hook": "Looks like 'irritation'.",
"sub": "sint",
"noChild": true
},
{
"id": "hissig",
"cat": "feelings",
"e": "",
"no": "hissig",
"en": "hot-tempered",
"hook": "Hissig ≈ 'hissing' like an angry cat.",
"sub": "sint",
"noChild": true
},
{
"id": "urolig",
"cat": "feelings",
"e": "",
"no": "urolig",
"en": "uneasy / restless",
"hook": "U + ro (calm) + lig: not calm.",
"sub": "redd",
"noChild": true
},
{
"id": "skremt",
"cat": "feelings",
"e": "",
"no": "skremt",
"en": "frightened",
"hook": "Skremt ≈ 'scream': frightened, you scream.",
"sub": "redd",
"noChild": true
},
{
"id": "panikk",
"cat": "feelings",
"e": "",
"no": "panikk",
"en": "panic",
"hook": "Looks like 'panic'.",
"sub": "redd",
"noChild": true
},
{
"id": "redsel",
"cat": "feelings",
"e": "",
"no": "redsel",
"en": "dread / terror",
"hook": "Redd (scared) + sel: the scary state.",
"sub": "redd",
"noChild": true
},
{
"id": "engstelig",
"cat": "feelings",
"e": "",
"no": "engstelig",
"en": "anxious",
"hook": "Engst ≈ 'angst'.",
"sub": "redd",
"noChild": true
},
{
"id": "uro",
"cat": "feelings",
"e": "",
"no": "uro",
"en": "unrest / worry",
"hook": "Uro ≈ 'ur-oh': oh no, unrest.",
"sub": "redd",
"noChild": true
},
{
"id": "uhyggelig",
"cat": "feelings",
"e": "",
"no": "uhyggelig",
"en": "creepy / eerie",
"hook": "U + hyggelig: the opposite of cozy.",
"sub": "redd",
"noChild": true
},
{
"id": "kvalm",
"cat": "feelings",
"e": "",
"no": "kvalm",
"en": "nauseous",
"hook": "Kvalm ≈ 'qualm': a queasy qualm.",
"sub": "kropp",
"noChild": true
},
{
"id": "sløv",
"cat": "feelings",
"e": "",
"no": "sløv",
"en": "groggy / dull",
"hook": "Sløv ≈ 'slow': slow and groggy.",
"sub": "kropp",
"noChild": true
},
{
"id": "energisk",
"cat": "feelings",
"e": "",
"no": "energisk",
"en": "energetic",
"hook": "Looks like 'energetic'.",
"sub": "kropp",
"noChild": true
},
{
"id": "uthvilt",
"cat": "feelings",
"e": "",
"no": "uthvilt",
"en": "well-rested",
"hook": "Ut + hvile: rested right out.",
"sub": "kropp",
"noChild": true
},
{
"id": "rastløs",
"cat": "feelings",
"e": "",
"no": "rastløs",
"en": "restless",
"hook": "Rast + løs: rest-less.",
"sub": "kropp",
"noChild": true
},
{
"id": "slapp",
"cat": "feelings",
"e": "",
"no": "slapp",
"en": "limp / slack",
"hook": "Slapp ≈ 'slap': floppy as a slapped noodle.",
"sub": "kropp",
"noChild": true
},
{
"id": "søvnig",
"cat": "feelings",
"e": "",
"no": "søvnig",
"en": "sleepy / drowsy",
"hook": "Søvn (sleep) + ig: sleepy.",
"sub": "kropp",
"noChild": true
},
{
"id": "nysgjerrig",
"cat": "feelings",
"e": "",
"no": "nysgjerrig",
"en": "curious",
"hook": "Ny + gjerrig: eager for new things.",
"sub": "sinn",
"noChild": true
},
{
"id": "skam",
"cat": "feelings",
"e": "",
"no": "skam",
"en": "shame",
"hook": "Skam ≈ 'shame'.",
"sub": "sinn",
"noChild": true
},
{
"id": "forlegen",
"cat": "feelings",
"e": "",
"no": "forlegen",
"en": "awkward / embarrassed",
"hook": "Forlegen: at a loss, 'forlorn' about what to say.",
"sub": "sinn",
"noChild": true
},
{
"id": "selvtillit",
"cat": "feelings",
"e": "",
"no": "selvtillit",
"en": "self-confidence",
"hook": "Selv (self) + tillit (trust): trust in yourself.",
"sub": "sinn",
"noChild": true
},
{
"id": "humør",
"cat": "feelings",
"e": "",
"no": "humør",
"en": "mood",
"hook": "Humør ≈ 'humor': your humor is your mood.",
"sub": "sinn",
"noChild": true
},
{
"id": "følelse",
"cat": "feelings",
"e": "",
"no": "følelse",
"en": "feeling",
"hook": "Føl ≈ 'feel'.",
"sub": "sinn",
"noChild": true
},
{
"id": "hummer",
"cat": "food",
"e": "",
"no": "hummer",
"en": "lobster",
"hook": "Hummer ≈ 'hummer': hum along while eating lobster.",
"sub": "kjott"
},
{
"id": "kjøttdeig",
"cat": "food",
"e": "",
"no": "kjøttdeig",
"en": "ground meat",
"hook": "Kjøtt (meat) + deig (dough): meat dough.",
"sub": "kjott",
"noChild": true
},
{
"id": "kotelett",
"cat": "food",
"e": "",
"no": "kotelett",
"en": "pork chop / cutlet",
"hook": "Looks like 'cutlet'.",
"sub": "kjott"
},
{
"id": "fiskepinner",
"cat": "food",
"e": "",
"no": "fiskepinner",
"en": "fish sticks",
"hook": "Fiske (fish) + pinner (sticks).",
"sub": "kjott"
},
{
"id": "blåskjell",
"cat": "food",
"e": "",
"no": "blåskjell",
"en": "mussels",
"hook": "Blå (blue) + skjell (shell): blue shells.",
"sub": "kjott"
},
{
"id": "blomkål",
"cat": "food",
"e": "",
"no": "blomkål",
"en": "cauliflower",
"hook": "Blom (flower) + kål (cabbage): flower cabbage.",
"sub": "gront"
},
{
"id": "kål",
"cat": "food",
"e": "",
"no": "kål",
"en": "cabbage",
"hook": "Kål ≈ 'kale'.",
"sub": "gront"
},
{
"id": "erter",
"cat": "food",
"e": "",
"no": "erter",
"en": "peas",
"hook": "Erter ≈ 'earth-ers': little green planets.",
"sub": "gront"
},
{
"id": "bønner",
"cat": "food",
"e": "",
"no": "bønner",
"en": "beans",
"hook": "Bønner ≈ 'bunners': beans on buns.",
"sub": "gront"
},
{
"id": "spinat",
"cat": "food",
"e": "",
"no": "spinat",
"en": "spinach",
"hook": "Looks like 'spinach'.",
"sub": "gront"
},
{
"id": "hvitløk",
"cat": "food",
"e": "",
"no": "hvitløk",
"en": "garlic",
"hook": "Hvit (white) + løk (onion): white onion.",
"sub": "gront"
},
{
"id": "paprika",
"cat": "food",
"e": "",
"no": "paprika",
"en": "bell pepper",
"hook": "Looks like 'paprika'.",
"sub": "gront"
},
{
"id": "selleri",
"cat": "food",
"e": "",
"no": "selleri",
"en": "celery",
"hook": "Looks like 'celery'.",
"sub": "gront"
},
{
"id": "bringebær",
"cat": "food",
"e": "",
"no": "bringebær",
"en": "raspberries",
"hook": "Bringe + bær: 'bring' berries!",
"sub": "frukt"
},
{
"id": "kirsebær",
"cat": "food",
"e": "",
"no": "kirsebær",
"en": "cherries",
"hook": "Kirse + bær ≈ 'cherry' berry.",
"sub": "frukt"
},
{
"id": "plomme",
"cat": "food",
"e": "",
"no": "plomme",
"en": "plum",
"hook": "Plomme ≈ 'plum'.",
"sub": "frukt"
},
{
"id": "ananas",
"cat": "food",
"e": "",
"no": "ananas",
"en": "pineapple",
"hook": "Same word in many languages: 'ananas'.",
"sub": "frukt"
},
{
"id": "kiwi",
"cat": "food",
"e": "",
"no": "kiwi",
"en": "kiwi",
"hook": "Same as English.",
"sub": "frukt"
},
{
"id": "multe",
"cat": "food",
"e": "",
"no": "multe",
"en": "cloudberry",
"hook": "Multe ≈ 'mull it': mull over a golden Arctic berry.",
"sub": "frukt"
},
{
"id": "fersken",
"cat": "food",
"e": "",
"no": "fersken",
"en": "peach",
"hook": "Fersken ≈ 'furs': fuzzy like fur.",
"sub": "frukt"
},
{
"id": "gulost",
"cat": "food",
"e": "",
"no": "gulost",
"en": "yellow cheese",
"hook": "Gul (yellow) + ost (cheese): everyday sliced cheese.",
"sub": "meieri"
},
{
"id": "fløte",
"cat": "food",
"e": "",
"no": "fløte",
"en": "cream",
"hook": "Fløte ≈ 'float': cream floats on milk.",
"sub": "meieri"
},
{
"id": "geitost",
"cat": "food",
"e": "",
"no": "geitost",
"en": "goat cheese",
"hook": "Geit (goat) + ost (cheese).",
"sub": "meieri"
},
{
"id": "kesam",
"cat": "food",
"e": "",
"no": "kesam",
"en": "cottage cheese",
"hook": "Kesam: the brand name Norwegians use for cottage cheese.",
"sub": "meieri"
},
{
"id": "loff",
"cat": "food",
"e": "",
"no": "loff",
"en": "white bread loaf",
"hook": "Loff ≈ 'loaf'.",
"sub": "brod"
},
{
"id": "grovbrød",
"cat": "food",
"e": "",
"no": "grovbrød",
"en": "whole-grain bread",
"hook": "Grov (coarse) + brød (bread).",
"sub": "brod"
},
{
"id": "rugbrød",
"cat": "food",
"e": "",
"no": "rugbrød",
"en": "rye bread",
"hook": "Rug ≈ 'rye'.",
"sub": "brod"
},
{
"id": "baguett",
"cat": "food",
"e": "",
"no": "baguett",
"en": "baguette",
"hook": "Looks like 'baguette'.",
"sub": "brod"
},
{
"id": "skolebrød",
"cat": "food",
"e": "",
"no": "skolebrød",
"en": "custard bun",
"hook": "Skole (school) + brød: the bun every kid wants.",
"sub": "brod"
},
{
"id": "juice",
"cat": "food",
"e": "",
"no": "juice",
"en": "juice",
"hook": "Same as English 'juice'.",
"sub": "drikke"
},
{
"id": "limonade",
"cat": "food",
"e": "",
"no": "limonade",
"en": "lemonade",
"hook": "Looks like 'lemonade'.",
"sub": "drikke"
},
{
"id": "mineralvann",
"cat": "food",
"e": "",
"no": "mineralvann",
"en": "sparkling water",
"hook": "Mineral + vann (water): fizzy mineral water.",
"sub": "drikke"
},
{
"id": "sjokolademelk",
"cat": "food",
"e": "",
"no": "sjokolademelk",
"en": "chocolate milk",
"hook": "Sjokolade + melk (milk).",
"sub": "drikke"
},
{
"id": "middag",
"cat": "food",
"e": "",
"no": "middag",
"en": "dinner",
"hook": "Middag ≈ 'mid-day': the main meal of the day.",
"sub": "retter",
"noChild": true
},
{
"id": "omelett",
"cat": "food",
"e": "",
"no": "omelett",
"en": "omelet",
"hook": "Looks like 'omelet'.",
"sub": "retter"
},
{
"id": "fårikål",
"cat": "food",
"e": "",
"no": "fårikål",
"en": "lamb and cabbage stew",
"hook": "Får (sheep) + i + kål (cabbage): the national dish.",
"sub": "retter"
},
{
"id": "spaghetti",
"cat": "food",
"e": "",
"no": "spaghetti",
"en": "spaghetti",
"hook": "Same as English.",
"sub": "retter"
},
{
"id": "spillkonsoll",
"cat": "tech",
"e": "",
"no": "spillkonsoll",
"en": "game console",
"hook": "Spill (game) + konsoll (console).",
"sub": "enheter"
},
{
"id": "webkamera",
"cat": "tech",
"e": "",
"no": "webkamera",
"en": "webcam",
"hook": "Web + kamera.",
"sub": "enheter"
},
{
"id": "minnekort",
"cat": "tech",
"e": "",
"no": "minnekort",
"en": "memory card",
"hook": "Minne (memory) + kort (card).",
"sub": "enheter"
},
{
"id": "pekeskjerm",
"cat": "tech",
"e": "",
"no": "pekeskjerm",
"en": "touchscreen",
"hook": "Peke (point) + skjerm (screen): a point-screen.",
"sub": "enheter"
},
{
"id": "multikontakt",
"cat": "tech",
"e": "",
"no": "multikontakt",
"en": "power strip",
"hook": "Multi + kontakt (plug): many plugs.",
"sub": "strom"
},
{
"id": "forlengerledning",
"cat": "tech",
"e": "",
"no": "forlengerledning",
"en": "extension cord",
"hook": "For-lenger: a 'lengthener' cord.",
"sub": "strom"
},
{
"id": "powerbank",
"cat": "tech",
"e": "",
"no": "powerbank",
"en": "power bank",
"hook": "English loan word.",
"sub": "strom"
},
{
"id": "adapter",
"cat": "tech",
"e": "",
"no": "adapter",
"en": "adapter",
"hook": "Looks like 'adapter'.",
"sub": "strom"
},
{
"id": "lenke",
"cat": "tech",
"e": "",
"no": "lenke",
"en": "link",
"hook": "Lenke ≈ 'link', like a chain link.",
"sub": "nett",
"noChild": true
},
{
"id": "chat",
"cat": "tech",
"e": "",
"no": "chat",
"en": "chat",
"hook": "Same as English.",
"sub": "nett",
"noChild": true
},
{
"id": "emoji",
"cat": "tech",
"e": "",
"no": "emoji",
"en": "emoji",
"hook": "Same as English.",
"sub": "nett",
"noChild": true
},
{
"id": "strømme",
"cat": "tech",
"e": "",
"no": "strømme",
"en": "to stream",
"hook": "Strøm ≈ 'stream': flowing.",
"sub": "nett",
"noChild": true
},
{
"id": "sosiale medier",
"cat": "tech",
"e": "",
"no": "sosiale medier",
"en": "social media",
"hook": "Sosiale ≈ 'social', medier ≈ 'media'.",
"sub": "nett",
"noChild": true
},
{
"id": "videosamtale",
"cat": "tech",
"e": "",
"no": "videosamtale",
"en": "video call",
"hook": "Video + samtale (conversation).",
"sub": "nett",
"noChild": true
},
{
"id": "innlegg",
"cat": "tech",
"e": "",
"no": "innlegg",
"en": "post",
"hook": "Inn + legg: you 'lay in' a post.",
"sub": "nett",
"noChild": true
},
{
"id": "nettadresse",
"cat": "tech",
"e": "",
"no": "nettadresse",
"en": "web address",
"hook": "Nett (net) + adresse.",
"sub": "nett",
"noChild": true
},
{
"id": "kode",
"cat": "tech",
"e": "",
"no": "kode",
"en": "code",
"hook": "Same as English 'code'.",
"sub": "program",
"noChild": true
},
{
"id": "programmere",
"cat": "tech",
"e": "",
"no": "programmere",
"en": "to program",
"hook": "Looks like 'program'.",
"sub": "program",
"noChild": true
},
{
"id": "innstillinger",
"cat": "tech",
"e": "",
"no": "innstillinger",
"en": "settings",
"hook": "Inn + stilling: things you set in place.",
"sub": "program",
"noChild": true
},
{
"id": "varsel",
"cat": "tech",
"e": "",
"no": "varsel",
"en": "notification",
"hook": "Varsel ≈ 'warn-sel': a little warning.",
"sub": "program",
"noChild": true
},
{
"id": "slette",
"cat": "tech",
"e": "",
"no": "slette",
"en": "to delete",
"hook": "Slette ≈ 'slate': wipe the slate clean.",
"sub": "program",
"noChild": true
},
{
"id": "kopiere",
"cat": "tech",
"e": "",
"no": "kopiere",
"en": "to copy",
"hook": "Looks like 'copy'.",
"sub": "program",
"noChild": true
},
{
"id": "logge inn",
"cat": "tech",
"e": "",
"no": "logge inn",
"en": "to log in",
"hook": "Logge ≈ 'log' + inn: log in.",
"sub": "sikkerhet",
"noChild": true
},
{
"id": "logge ut",
"cat": "tech",
"e": "",
"no": "logge ut",
"en": "to log out",
"hook": "Logge + ut (out): log out.",
"sub": "sikkerhet",
"noChild": true
},
{
"id": "brukernavn",
"cat": "tech",
"e": "",
"no": "brukernavn",
"en": "username",
"hook": "Bruker (user) + navn (name).",
"sub": "sikkerhet",
"noChild": true
},
{
"id": "kryptering",
"cat": "tech",
"e": "",
"no": "kryptering",
"en": "encryption",
"hook": "Krypt ≈ 'crypt': a secret locked in a crypt.",
"sub": "sikkerhet",
"noChild": true
},
{
"id": "podkast",
"cat": "tech",
"e": "",
"no": "podkast",
"en": "podcast",
"hook": "Say it like 'podcast'.",
"sub": "media",
"noChild": true
},
{
"id": "volum",
"cat": "tech",
"e": "",
"no": "volum",
"en": "volume",
"hook": "Looks like 'volume'.",
"sub": "media",
"noChild": true
},
{
"id": "spilleliste",
"cat": "tech",
"e": "",
"no": "spilleliste",
"en": "playlist",
"hook": "Spille (play) + liste (list).",
"sub": "media",
"noChild": true
},
{
"id": "opptak",
"cat": "tech",
"e": "",
"no": "opptak",
"en": "recording",
"hook": "Opp + tak: 'taking up' sound or picture.",
"sub": "media",
"noChild": true
},
{
"id": "animasjon",
"cat": "tech",
"e": "",
"no": "animasjon",
"en": "animation",
"hook": "Looks like 'animation'.",
"sub": "media",
"noChild": true
},
{
"id": "serie",
"cat": "tech",
"e": "",
"no": "serie",
"en": "TV series",
"hook": "Looks like 'series'.",
"sub": "media",
"noChild": true
},
{
"id": "filme",
"cat": "tech",
"e": "",
"no": "filme",
"en": "to film",
"hook": "Looks like 'film'.",
"sub": "media",
"noChild": true
},
{
"id": "foto",
"cat": "tech",
"e": "",
"no": "foto",
"en": "photo",
"hook": "Looks like 'photo'.",
"sub": "media"
},
{
"id": "lydbok",
"cat": "tech",
"e": "",
"no": "lydbok",
"en": "audiobook",
"hook": "Lyd (sound) + bok (book).",
"sub": "media"
},
{
"id": "kamerat",
"cat": "love",
"e": "",
"no": "kamerat",
"en": "buddy / pal",
"hook": "Kamerat ≈ 'comrade'.",
"sub": "venner",
"noChild": true
},
{
"id": "venninne",
"cat": "love",
"e": "",
"no": "venninne",
"en": "female friend",
"hook": "Venn + inne: a friend who is a she.",
"sub": "venner",
"noChild": true
},
{
"id": "kompis",
"cat": "love",
"e": "",
"no": "kompis",
"en": "buddy",
"hook": "Kompis ≈ 'compadre': your buddy.",
"sub": "venner",
"noChild": true
},
{
"id": "vennegjeng",
"cat": "love",
"e": "",
"no": "vennegjeng",
"en": "group of friends",
"hook": "Venne + gjeng ≈ 'gang' of friends.",
"sub": "venner",
"noChild": true
},
{
"id": "samhold",
"cat": "love",
"e": "",
"no": "samhold",
"en": "solidarity / togetherness",
"hook": "Sam (together) + hold: holding together.",
"sub": "venner",
"noChild": true
},
{
"id": "fellesskap",
"cat": "love",
"e": "",
"no": "fellesskap",
"en": "community / fellowship",
"hook": "Felles (shared) + skap: 'fellowship'.",
"sub": "venner",
"noChild": true
},
{
"id": "besøk",
"cat": "love",
"e": "",
"no": "besøk",
"en": "visit",
"hook": "Besøk ≈ 'be-such': what a nice visit.",
"sub": "venner",
"noChild": true
},
{
"id": "invitasjon",
"cat": "love",
"e": "",
"no": "invitasjon",
"en": "invitation",
"hook": "Looks like 'invitation'.",
"sub": "venner",
"noChild": true
},
{
"id": "forelskelse",
"cat": "love",
"e": "",
"no": "forelskelse",
"en": "crush / falling in love",
"hook": "For + elske: falling in love.",
"sub": "romantikk",
"noChild": true
},
{
"id": "gifte seg",
"cat": "love",
"e": "",
"no": "gifte seg",
"en": "to get married",
"hook": "Gift + seg: to marry.",
"sub": "romantikk",
"noChild": true
},
{
"id": "bryllupsreise",
"cat": "love",
"e": "",
"no": "bryllupsreise",
"en": "honeymoon",
"hook": "Bryllup (wedding) + reise (trip).",
"sub": "romantikk",
"noChild": true
},
{
"id": "bryllupsdag",
"cat": "love",
"e": "",
"no": "bryllupsdag",
"en": "wedding anniversary",
"hook": "Bryllup (wedding) + dag (day).",
"sub": "romantikk",
"noChild": true
},
{
"id": "stevnemøte",
"cat": "love",
"e": "",
"no": "stevnemøte",
"en": "date",
"hook": "Stevne ≈ 'summon': a summoned meeting, a date.",
"sub": "romantikk",
"noChild": true
},
{
"id": "romantisk",
"cat": "love",
"e": "",
"no": "romantisk",
"en": "romantic",
"hook": "Looks like 'romantic'.",
"sub": "romantikk",
"noChild": true
},
{
"id": "valentinsdag",
"cat": "love",
"e": "",
"no": "valentinsdag",
"en": "Valentine's Day",
"hook": "Valentin + dag.",
"sub": "romantikk",
"noChild": true
},
{
"id": "ektepar",
"cat": "love",
"e": "",
"no": "ektepar",
"en": "married couple",
"hook": "Ekte (true) + par: a legit pair.",
"sub": "romantikk",
"noChild": true
},
{
"id": "trøste",
"cat": "love",
"e": "",
"no": "trøste",
"en": "to comfort",
"hook": "Trøste ≈ 'trust': trust brings comfort.",
"sub": "gester",
"noChild": true
},
{
"id": "vinke",
"cat": "love",
"e": "",
"no": "vinke",
"en": "to wave",
"hook": "Vinke ≈ 'wink': a little wave.",
"sub": "gester"
},
{
"id": "klappe",
"cat": "love",
"e": "",
"no": "klappe",
"en": "to pat / clap",
"hook": "Klappe ≈ 'clap'.",
"sub": "gester"
},
{
"id": "godnattkyss",
"cat": "love",
"e": "",
"no": "godnattkyss",
"en": "goodnight kiss",
"hook": "God natt + kyss.",
"sub": "gester"
},
{
"id": "godnattklem",
"cat": "love",
"e": "",
"no": "godnattklem",
"en": "goodnight hug",
"hook": "God natt + klem.",
"sub": "gester"
},
{
"id": "bry seg om",
"cat": "love",
"e": "",
"no": "bry seg om",
"en": "to care about",
"hook": "Bry ≈ 'brew': care brewing in your heart.",
"sub": "gester",
"noChild": true
},
{
"id": "lytte",
"cat": "love",
"e": "",
"no": "lytte",
"en": "to listen",
"hook": "Lytte ≈ 'listen'.",
"sub": "gester",
"noChild": true
},
{
"id": "gratulere",
"cat": "love",
"e": "",
"no": "gratulere",
"en": "to congratulate",
"hook": "Gratulere ≈ 'congratulate'.",
"sub": "gester",
"noChild": true
},
{
"id": "ønske",
"cat": "love",
"e": "",
"no": "ønske",
"en": "to wish",
"hook": "Ønske ≈ 'wonsk': wish upon a star.",
"sub": "gester",
"noChild": true
},
{
"id": "kjærlig",
"cat": "love",
"e": "",
"no": "kjærlig",
"en": "loving / affectionate",
"hook": "Kjær + lig: love-ly.",
"sub": "folelser",
"noChild": true
},
{
"id": "hengivenhet",
"cat": "love",
"e": "",
"no": "hengivenhet",
"en": "devotion / affection",
"hook": "Hengi ≈ 'hang in there' with someone you love.",
"sub": "folelser",
"noChild": true
},
{
"id": "ømhet",
"cat": "love",
"e": "",
"no": "ømhet",
"en": "tenderness",
"hook": "Øm (tender) + het.",
"sub": "folelser",
"noChild": true
},
{
"id": "lengsel",
"cat": "love",
"e": "",
"no": "lengsel",
"en": "longing",
"hook": "Lengsel ≈ 'longing'.",
"sub": "folelser",
"noChild": true
},
{
"id": "nærhet",
"cat": "love",
"e": "",
"no": "nærhet",
"en": "closeness",
"hook": "Nær (near) + het: nearness.",
"sub": "folelser",
"noChild": true
},
{
"id": "trofast",
"cat": "love",
"e": "",
"no": "trofast",
"en": "faithful / loyal",
"hook": "Tro (faith) + fast (firm).",
"sub": "folelser",
"noChild": true
},
{
"id": "godhet",
"cat": "love",
"e": "",
"no": "godhet",
"en": "kindness / goodness",
"hook": "God (good) + het.",
"sub": "folelser",
"noChild": true
},
{
"id": "medfølelse",
"cat": "love",
"e": "",
"no": "medfølelse",
"en": "compassion",
"hook": "Med (with) + følelse (feeling): feeling with someone.",
"sub": "folelser",
"noChild": true
},
{
"id": "lojalitet",
"cat": "love",
"e": "",
"no": "lojalitet",
"en": "loyalty",
"hook": "Looks like 'loyalty'.",
"sub": "folelser",
"noChild": true
},
{
"id": "jeg liker deg",
"cat": "love",
"e": "",
"no": "jeg liker deg",
"en": "I like you",
"hook": "Jeg ≈ 'yay'; liker ≈ 'likes': I like you.",
"sub": "ord",
"noChild": true
},
{
"id": "skatten min",
"cat": "love",
"e": "",
"no": "skatten min",
"en": "my treasure",
"hook": "Skatt = treasure: a sweet nickname.",
"sub": "ord",
"noChild": true
},
{
"id": "gullet mitt",
"cat": "love",
"e": "",
"no": "gullet mitt",
"en": "my little gold",
"hook": "Gull (gold) + et: my golden one.",
"sub": "ord",
"noChild": true
},
{
"id": "hjertet mitt",
"cat": "love",
"e": "",
"no": "hjertet mitt",
"en": "my heart",
"hook": "Hjerte + mitt: a sweet nickname.",
"sub": "ord",
"noChild": true
},
{
"id": "du betyr alt",
"cat": "love",
"e": "",
"no": "du betyr alt",
"en": "you mean everything",
"hook": "Du (you) + betyr (mean) + alt (all).",
"sub": "ord",
"noChild": true
},
{
"id": "takk for alt",
"cat": "love",
"e": "",
"no": "takk for alt",
"en": "thanks for everything",
"hook": "Takk (thanks) for alt (all).",
"sub": "ord",
"noChild": true
},
{
"id": "høflig",
"cat": "love",
"e": "",
"no": "høflig",
"en": "polite",
"hook": "Høflig ≈ 'court-ly': polite as at court.",
"sub": "egenskaper",
"noChild": true
},
{
"id": "pålitelig",
"cat": "love",
"e": "",
"no": "pålitelig",
"en": "reliable",
"hook": "På (on) + lit (rely): you can rely on them.",
"sub": "egenskaper",
"noChild": true
},
{
"id": "grei",
"cat": "love",
"e": "",
"no": "grei",
"en": "decent / easygoing",
"hook": "Grei ≈ 'gray' but it means easy and decent.",
"sub": "egenskaper",
"noChild": true
},
{
"id": "flink",
"cat": "love",
"e": "",
"no": "flink",
"en": "skilled / good at",
"hook": "Flink ≈ 'flick': quick with a flick.",
"sub": "egenskaper",
"noChild": true
},
{
"id": "brettspill",
"cat": "kids",
"e": "",
"no": "brettspill",
"en": "board game",
"hook": "Brett = board, spill = game.",
"sub": "toys"
},
{
"id": "gyngehest",
"cat": "kids",
"e": "",
"no": "gyngehest",
"en": "rocking horse",
"hook": "Gynge = swing, hest = horse.",
"sub": "toys"
},
{
"id": "tøydyr",
"cat": "kids",
"e": "",
"no": "tøydyr",
"en": "stuffed animal",
"hook": "Tøy = cloth, dyr = animal.",
"sub": "toys"
},
{
"id": "leketog",
"cat": "kids",
"e": "",
"no": "leketog",
"en": "toy train",
"hook": "Leke = toy, tog = train.",
"sub": "toys"
},
{
"id": "lekekjøkken",
"cat": "kids",
"e": "",
"no": "lekekjøkken",
"en": "play kitchen",
"hook": "Leke + kjøkken: a toy kitchen.",
"sub": "toys"
},
{
"id": "spilledåse",
"cat": "kids",
"e": "",
"no": "spilledåse",
"en": "music box",
"hook": "Spille = play, dåse = tin: a tin that plays.",
"sub": "toys"
},
{
"id": "fløyte",
"cat": "kids",
"e": "",
"no": "fløyte",
"en": "whistle / flute",
"hook": "Fløyte ≈ 'flute', both toot.",
"sub": "toys"
},
{
"id": "tromme",
"cat": "kids",
"e": "",
"no": "tromme",
"en": "drum",
"hook": "Tromme ≈ 'drum', bang bang!",
"sub": "toys"
},
{
"id": "sparkebil",
"cat": "kids",
"e": "",
"no": "sparkebil",
"en": "ride-on car",
"hook": "Kick (sparke) it along: a kick car.",
"sub": "toys"
},
{
"id": "krype",
"cat": "kids",
"e": "",
"no": "krype",
"en": "to crawl",
"hook": "Krype ≈ 'creep': babies creep and crawl.",
"sub": "move"
},
{
"id": "rulle",
"cat": "kids",
"e": "",
"no": "rulle",
"en": "to roll",
"hook": "Rulle ≈ 'roll'.",
"sub": "move"
},
{
"id": "fange",
"cat": "kids",
"e": "",
"no": "fange",
"en": "to catch",
"hook": "Fange ≈ 'fang': grab it like a tiger.",
"sub": "move"
},
{
"id": "sparke",
"cat": "kids",
"e": "",
"no": "sparke",
"en": "to kick",
"hook": "Sparke ≈ 'spark': kick up sparks!",
"sub": "move"
},
{
"id": "skli",
"cat": "kids",
"e": "",
"no": "skli",
"en": "to slide",
"hook": "Skli ≈ 'ski': both slide!",
"sub": "move"
},
{
"id": "bygge",
"cat": "kids",
"e": "",
"no": "bygge",
"en": "to build",
"hook": "Bygge ≈ 'bridge': you build one.",
"sub": "move"
},
{
"id": "dytte",
"cat": "kids",
"e": "",
"no": "dytte",
"en": "to push",
"hook": "Dytte ≈ 'dud-eh': push the heavy thing.",
"sub": "move"
},
{
"id": "gjemme",
"cat": "kids",
"e": "",
"no": "gjemme",
"en": "to hide",
"hook": "Gjemme ≈ 'yummy': hide the treats!",
"sub": "move"
},
{
"id": "lete",
"cat": "kids",
"e": "",
"no": "lete",
"en": "to look for",
"hook": "Lete ≈ 'let's find it'.",
"sub": "move"
},
{
"id": "telle",
"cat": "kids",
"e": "",
"no": "telle",
"en": "to count",
"hook": "Telle ≈ 'tell': tell the numbers.",
"sub": "move"
},
{
"id": "hoppetau",
"cat": "kids",
"e": "",
"no": "hoppetau",
"en": "jump rope",
"hook": "Hoppe = jump, tau = rope.",
"sub": "move"
},
{
"id": "male",
"cat": "kids",
"e": "",
"no": "male",
"en": "to paint",
"hook": "Male ≈ 'mural': paint a wall.",
"sub": "create"
},
{
"id": "maleri",
"cat": "kids",
"e": "",
"no": "maleri",
"en": "painting",
"hook": "From male: a finished painting.",
"sub": "create"
},
{
"id": "fest",
"cat": "kids",
"e": "",
"no": "fest",
"en": "party",
"hook": "Fest ≈ 'feast' / 'festival'.",
"sub": "fun"
},
{
"id": "moro",
"cat": "kids",
"e": "",
"no": "moro",
"en": "fun",
"hook": "Moro ≈ 'more': more fun!",
"sub": "fun"
},
{
"id": "vits",
"cat": "kids",
"e": "",
"no": "vits",
"en": "joke",
"hook": "Vits ≈ 'wits': a witty joke.",
"sub": "fun"
},
{
"id": "prinsesse",
"cat": "kids",
"e": "",
"no": "prinsesse",
"en": "princess",
"hook": "Same as 'princess'.",
"sub": "fun"
},
{
"id": "prins",
"cat": "kids",
"e": "",
"no": "prins",
"en": "prince",
"hook": "Same as 'prince'.",
"sub": "fun"
},
{
"id": "ridder",
"cat": "kids",
"e": "",
"no": "ridder",
"en": "knight",
"hook": "Ridder ≈ 'rider': a knight rides.",
"sub": "fun"
},
{
"id": "fe",
"cat": "kids",
"e": "",
"no": "fe",
"en": "fairy",
"hook": "Fe ≈ 'fay': fairy.",
"sub": "fun"
},
{
"id": "pirat",
"cat": "kids",
"e": "",
"no": "pirat",
"en": "pirate",
"hook": "Same as 'pirate'.",
"sub": "fun"
},
{
"id": "dinosaur",
"cat": "kids",
"e": "",
"no": "dinosaur",
"en": "dinosaur",
"hook": "Same as English: roar!",
"sub": "fun"
},
{
"id": "superhelt",
"cat": "kids",
"e": "",
"no": "superhelt",
"en": "superhero",
"hook": "Super + helt (hero).",
"sub": "fun"
},
{
"id": "tryllestav",
"cat": "kids",
"e": "",
"no": "tryllestav",
"en": "magic wand",
"hook": "Trylle = cast a spell, stav = staff.",
"sub": "fun"
},
{
"id": "godnatthistorie",
"cat": "kids",
"e": "",
"no": "godnatthistorie",
"en": "bedtime story",
"hook": "God natt + historie.",
"sub": "fun"
},
{
"id": "nattlys",
"cat": "kids",
"e": "",
"no": "nattlys",
"en": "night light",
"hook": "Natt = night, lys = light.",
"sub": "fun"
},
{
"id": "barnestol",
"cat": "kids",
"e": "",
"no": "barnestol",
"en": "high chair",
"hook": "Barne = child's, stol = chair.",
"sub": "gear"
},
{
"id": "vugge",
"cat": "kids",
"e": "",
"no": "vugge",
"en": "cradle",
"hook": "Vugge ≈ 'wiggle': rock the cradle.",
"sub": "gear"
},
{
"id": "barneseng",
"cat": "kids",
"e": "",
"no": "barneseng",
"en": "crib",
"hook": "Barne + seng (bed).",
"sub": "gear"
},
{
"id": "potte",
"cat": "kids",
"e": "",
"no": "potte",
"en": "potty",
"hook": "Potte ≈ 'pot': baby's little pot.",
"sub": "gear"
},
{
"id": "partner",
"cat": "family",
"e": "",
"no": "partner",
"en": "partner",
"hook": "Same as English.",
"sub": "couple",
"noChild": true
},
{
"id": "gift",
"cat": "family",
"e": "",
"no": "gift",
"en": "married",
"hook": "Gift = married. Careful: it is not a present!",
"sub": "couple",
"noChild": true
},
{
"id": "skilsmisse",
"cat": "family",
"e": "",
"no": "skilsmisse",
"en": "divorce",
"hook": "Skille = to separate.",
"sub": "couple",
"noChild": true
},
{
"id": "enke",
"cat": "family",
"e": "",
"no": "enke",
"en": "widow",
"hook": "Enke ≈ 'inkle': a lonely one.",
"sub": "couple",
"noChild": true
},
{
"id": "enkemann",
"cat": "family",
"e": "",
"no": "enkemann",
"en": "widower",
"hook": "Enke + mann.",
"sub": "couple",
"noChild": true
},
{
"id": "par",
"cat": "family",
"e": "",
"no": "par",
"en": "couple",
"hook": "Par ≈ 'pair'.",
"sub": "couple",
"noChild": true
},
{
"id": "ekteskap",
"cat": "family",
"e": "",
"no": "ekteskap",
"en": "marriage",
"hook": "Ekte = true, skap = shape/state.",
"sub": "couple",
"noChild": true
},
{
"id": "eks",
"cat": "family",
"e": "",
"no": "eks",
"en": "ex",
"hook": "Same as 'ex'.",
"sub": "couple",
"noChild": true
},
{
"id": "bonusbarn",
"cat": "family",
"e": "",
"no": "bonusbarn",
"en": "stepchild (bonus child)",
"hook": "A bonus child: the modern word.",
"sub": "step",
"noChild": true
},
{
"id": "bonuspappa",
"cat": "family",
"e": "",
"no": "bonuspappa",
"en": "stepdad (bonus dad)",
"hook": "Bonus + pappa.",
"sub": "step",
"noChild": true
},
{
"id": "bonusmamma",
"cat": "family",
"e": "",
"no": "bonusmamma",
"en": "stepmom (bonus mom)",
"hook": "Bonus + mamma.",
"sub": "step",
"noChild": true
},
{
"id": "stesønn",
"cat": "family",
"e": "",
"no": "stesønn",
"en": "stepson",
"hook": "Ste + sønn.",
"sub": "step",
"noChild": true
},
{
"id": "stedatter",
"cat": "family",
"e": "",
"no": "stedatter",
"en": "stepdaughter",
"hook": "Ste + datter.",
"sub": "step",
"noChild": true
},
{
"id": "stebror",
"cat": "family",
"e": "",
"no": "stebror",
"en": "stepbrother",
"hook": "Ste + bror.",
"sub": "step",
"noChild": true
},
{
"id": "stesøster",
"cat": "family",
"e": "",
"no": "stesøster",
"en": "stepsister",
"hook": "Ste + søster.",
"sub": "step",
"noChild": true
},
{
"id": "fostermor",
"cat": "family",
"e": "",
"no": "fostermor",
"en": "foster mother",
"hook": "Foster + mor.",
"sub": "step",
"noChild": true
},
{
"id": "fosterfar",
"cat": "family",
"e": "",
"no": "fosterfar",
"en": "foster father",
"hook": "Foster + far.",
"sub": "step",
"noChild": true
},
{
"id": "fosterforeldre",
"cat": "family",
"e": "",
"no": "fosterforeldre",
"en": "foster parents",
"hook": "Foster + foreldre.",
"sub": "step",
"noChild": true
},
{
"id": "adopsjon",
"cat": "family",
"e": "",
"no": "adopsjon",
"en": "adoption",
"hook": "Same as 'adoption'.",
"sub": "step",
"noChild": true
},
{
"id": "gudbarn",
"cat": "family",
"e": "",
"no": "gudbarn",
"en": "godchild",
"hook": "Gud = God, barn = child.",
"sub": "step",
"noChild": true
},
{
"id": "fadder",
"cat": "family",
"e": "",
"no": "fadder",
"en": "godparent / sponsor",
"hook": "Fadder ≈ 'father': a father-like helper.",
"sub": "step",
"noChild": true
},
{
"id": "gudforeldre",
"cat": "family",
"e": "",
"no": "gudforeldre",
"en": "godparents",
"hook": "Gud + foreldre.",
"sub": "step",
"noChild": true
},
{
"id": "bonusfamilie",
"cat": "family",
"e": "",
"no": "bonusfamilie",
"en": "blended family",
"hook": "Bonus + familie.",
"sub": "step",
"noChild": true
},
{
"id": "familiemedlem",
"cat": "family",
"e": "",
"no": "familiemedlem",
"en": "family member",
"hook": "Familie + medlem (member).",
"sub": "core",
"noChild": true
},
{
"id": "familiemiddag",
"cat": "family",
"e": "",
"no": "familiemiddag",
"en": "family dinner",
"hook": "Familie + middag (dinner).",
"sub": "core",
"noChild": true
},
{
"id": "enebarn",
"cat": "family",
"e": "",
"no": "enebarn",
"en": "only child",
"hook": "Ene = alone, barn = child.",
"sub": "core",
"noChild": true
},
{
"id": "yngst",
"cat": "family",
"e": "",
"no": "yngst",
"en": "youngest",
"hook": "Yngst ≈ 'youngest'.",
"sub": "core",
"noChild": true
},
{
"id": "eldst",
"cat": "family",
"e": "",
"no": "eldst",
"en": "oldest",
"hook": "Eldst ≈ 'eldest'.",
"sub": "core",
"noChild": true
},
{
"id": "mellombarn",
"cat": "family",
"e": "",
"no": "mellombarn",
"en": "middle child",
"hook": "Mellom = between, barn = child.",
"sub": "core",
"noChild": true
},
{
"id": "førstefødte",
"cat": "family",
"e": "",
"no": "førstefødte",
"en": "firstborn",
"hook": "Første = first, fødte = born.",
"sub": "core",
"noChild": true
},
{
"id": "trillinger",
"cat": "family",
"e": "",
"no": "trillinger",
"en": "triplets",
"hook": "Think 'trio': three at once.",
"sub": "core",
"noChild": true
},
{
"id": "farsdag",
"cat": "family",
"e": "",
"no": "farsdag",
"en": "Father's Day",
"hook": "Fars + dag.",
"sub": "core",
"noChild": true
},
{
"id": "morsdag",
"cat": "family",
"e": "",
"no": "morsdag",
"en": "Mother's Day",
"hook": "Mors + dag.",
"sub": "core",
"noChild": true
},
{
"id": "familieferie",
"cat": "family",
"e": "",
"no": "familieferie",
"en": "family vacation",
"hook": "Familie + ferie.",
"sub": "core",
"noChild": true
},
{
"id": "foreldrepermisjon",
"cat": "family",
"e": "",
"no": "foreldrepermisjon",
"en": "parental leave",
"hook": "Foreldre + permisjon (leave).",
"sub": "core",
"noChild": true
},
{
"id": "barnetrygd",
"cat": "family",
"e": "",
"no": "barnetrygd",
"en": "child benefit",
"hook": "Barn + trygd (social security).",
"sub": "core",
"noChild": true
},
{
"id": "pårørende",
"cat": "family",
"e": "",
"no": "pårørende",
"en": "next of kin",
"hook": "Those 'touched' (rørt) by you.",
"sub": "core",
"noChild": true
},
{
"id": "familiebilde",
"cat": "family",
"e": "",
"no": "familiebilde",
"en": "family photo",
"hook": "Familie + bilde.",
"sub": "core"
},
{
"id": "søsterbarn",
"cat": "family",
"e": "",
"no": "søsterbarn",
"en": "sister's child",
"hook": "Søster + barn.",
"sub": "sib",
"noChild": true
},
{
"id": "storesøsken",
"cat": "family",
"e": "",
"no": "storesøsken",
"en": "older siblings",
"hook": "Store + søsken.",
"sub": "sib",
"noChild": true
},
{
"id": "lillesøsken",
"cat": "family",
"e": "",
"no": "lillesøsken",
"en": "younger siblings",
"hook": "Lille + søsken.",
"sub": "sib",
"noChild": true
},
{
"id": "oldeforeldre",
"cat": "family",
"e": "",
"no": "oldeforeldre",
"en": "great-grandparents",
"hook": "Olde + foreldre.",
"sub": "grand",
"noChild": true
},
{
"id": "farbror",
"cat": "family",
"e": "",
"no": "farbror",
"en": "uncle (dad's brother)",
"hook": "Far + bror.",
"sub": "ext",
"noChild": true
},
{
"id": "kvinne",
"cat": "people",
"e": "",
"no": "kvinne",
"en": "woman",
"hook": "Kvinne ≈ 'queen' (old root).",
"sub": "general",
"noChild": true
},
{
"id": "fremmed",
"cat": "people",
"e": "",
"no": "fremmed",
"en": "stranger",
"hook": "Fremmed ≈ 'from-med': from elsewhere.",
"sub": "general",
"noChild": true
},
{
"id": "person",
"cat": "people",
"e": "",
"no": "person",
"en": "person",
"hook": "Same as 'person'.",
"sub": "general",
"noChild": true
},
{
"id": "publikum",
"cat": "people",
"e": "",
"no": "publikum",
"en": "audience",
"hook": "Same as 'public'.",
"sub": "general",
"noChild": true
},
{
"id": "ungdom",
"cat": "people",
"e": "",
"no": "ungdom",
"en": "youth",
"hook": "Ung = young.",
"sub": "general",
"noChild": true
},
{
"id": "pensjonist",
"cat": "people",
"e": "",
"no": "pensjonist",
"en": "retiree",
"hook": "From pensjon (pension).",
"sub": "general",
"noChild": true
},
{
"id": "innbygger",
"cat": "people",
"e": "",
"no": "innbygger",
"en": "resident",
"hook": "Inn + bygge: one who builds a life in.",
"sub": "general",
"noChild": true
},
{
"id": "passasjer",
"cat": "people",
"e": "",
"no": "passasjer",
"en": "passenger",
"hook": "Same as 'passenger'.",
"sub": "general",
"noChild": true
},
{
"id": "vert",
"cat": "people",
"e": "",
"no": "vert",
"en": "host",
"hook": "The vert welcomes you into the house.",
"sub": "general",
"noChild": true
},
{
"id": "innvandrer",
"cat": "people",
"e": "",
"no": "innvandrer",
"en": "immigrant",
"hook": "Inn = in, vandre = wander.",
"sub": "general",
"noChild": true
},
{
"id": "utlending",
"cat": "people",
"e": "",
"no": "utlending",
"en": "foreigner",
"hook": "Ut = out, land = country.",
"sub": "general",
"noChild": true
},
{
"id": "nordmann",
"cat": "people",
"e": "",
"no": "nordmann",
"en": "Norwegian (man)",
"hook": "Nord + mann: a Northman.",
"sub": "general",
"noChild": true
},
{
"id": "amerikaner",
"cat": "people",
"e": "",
"no": "amerikaner",
"en": "American",
"hook": "Same as 'American'.",
"sub": "general",
"noChild": true
},
{
"id": "barnevakt",
"cat": "people",
"e": "",
"no": "barnevakt",
"en": "babysitter",
"hook": "Barn + vakt (guard).",
"sub": "general",
"noChild": true
},
{
"id": "dagmamma",
"cat": "people",
"e": "",
"no": "dagmamma",
"en": "childminder",
"hook": "Dag = day, mamma = mom.",
"sub": "general",
"noChild": true
},
{
"id": "frivillig",
"cat": "people",
"e": "",
"no": "frivillig",
"en": "volunteer",
"hook": "Fri + vilje: free will.",
"sub": "general",
"noChild": true
},
{
"id": "pasient",
"cat": "people",
"e": "",
"no": "pasient",
"en": "patient",
"hook": "Same as 'patient'.",
"sub": "general",
"noChild": true
},
{
"id": "jordmor",
"cat": "people",
"e": "",
"no": "jordmor",
"en": "midwife",
"hook": "Jord = earth, mor = mother.",
"sub": "public",
"noChild": true
},
{
"id": "kirurg",
"cat": "people",
"e": "",
"no": "kirurg",
"en": "surgeon",
"hook": "Same as 'surgeon'.",
"sub": "public",
"noChild": true
},
{
"id": "apoteker",
"cat": "people",
"e": "",
"no": "apoteker",
"en": "pharmacist",
"hook": "From apotek.",
"sub": "public",
"noChild": true
},
{
"id": "helsesøster",
"cat": "people",
"e": "",
"no": "helsesøster",
"en": "school / health nurse",
"hook": "Helse = health, søster = sister.",
"sub": "public",
"noChild": true
},
{
"id": "ordfører",
"cat": "people",
"e": "",
"no": "ordfører",
"en": "mayor",
"hook": "Ord = word, fører = leader.",
"sub": "public",
"noChild": true
},
{
"id": "statsminister",
"cat": "people",
"e": "",
"no": "statsminister",
"en": "prime minister",
"hook": "Stat + minister.",
"sub": "public",
"noChild": true
},
{
"id": "president",
"cat": "people",
"e": "",
"no": "president",
"en": "president",
"hook": "Same as English.",
"sub": "public",
"noChild": true
},
{
"id": "minister",
"cat": "people",
"e": "",
"no": "minister",
"en": "minister",
"hook": "Same as English.",
"sub": "public",
"noChild": true
},
{
"id": "politimann",
"cat": "people",
"e": "",
"no": "politimann",
"en": "policeman",
"hook": "Politi + mann.",
"sub": "public",
"noChild": true
},
{
"id": "vekter",
"cat": "people",
"e": "",
"no": "vekter",
"en": "security guard",
"hook": "Vekter ≈ 'watcher'.",
"sub": "public",
"noChild": true
},
{
"id": "tollbetjent",
"cat": "people",
"e": "",
"no": "tollbetjent",
"en": "customs officer",
"hook": "Toll = customs.",
"sub": "public",
"noChild": true
},
{
"id": "redningsmann",
"cat": "people",
"e": "",
"no": "redningsmann",
"en": "rescuer",
"hook": "Redning = rescue.",
"sub": "public",
"noChild": true
},
{
"id": "sveiser",
"cat": "people",
"e": "",
"no": "sveiser",
"en": "welder",
"hook": "Sveise = to weld.",
"sub": "trades",
"noChild": true
},
{
"id": "gartner",
"cat": "people",
"e": "",
"no": "gartner",
"en": "gardener",
"hook": "Gartner ≈ 'gardener'.",
"sub": "trades"
},
{
"id": "jeger",
"cat": "people",
"e": "",
"no": "jeger",
"en": "hunter",
"hook": "Jeger ≈ German 'Jäger'.",
"sub": "trades",
"noChild": true
},
{
"id": "lærling",
"cat": "people",
"e": "",
"no": "lærling",
"en": "apprentice",
"hook": "Lære = learn.",
"sub": "trades",
"noChild": true
},
{
"id": "arbeider",
"cat": "people",
"e": "",
"no": "arbeider",
"en": "worker",
"hook": "Arbeid = work.",
"sub": "trades",
"noChild": true
},
{
"id": "håndverker",
"cat": "people",
"e": "",
"no": "håndverker",
"en": "craftsman",
"hook": "Hånd + verk: hand work.",
"sub": "trades",
"noChild": true
},
{
"id": "bussjåfør",
"cat": "people",
"e": "",
"no": "bussjåfør",
"en": "bus driver",
"hook": "Buss + sjåfør.",
"sub": "trades"
},
{
"id": "drosjesjåfør",
"cat": "people",
"e": "",
"no": "drosjesjåfør",
"en": "taxi driver",
"hook": "Drosje = taxi.",
"sub": "trades",
"noChild": true
},
{
"id": "rekkehus",
"cat": "places",
"e": "",
"no": "rekkehus",
"en": "townhouse",
"hook": "Rekke = row, hus = house.",
"sub": "home"
},
{
"id": "blokk",
"cat": "places",
"e": "",
"no": "blokk",
"en": "apartment block",
"hook": "Blokk ≈ 'block'.",
"sub": "home"
},
{
"id": "bolig",
"cat": "places",
"e": "",
"no": "bolig",
"en": "home / dwelling",
"hook": "Bo = live.",
"sub": "home",
"noChild": true
},
{
"id": "hybel",
"cat": "places",
"e": "",
"no": "hybel",
"en": "rented room",
"hook": "A student's tiny rented room.",
"sub": "home",
"noChild": true
},
{
"id": "tomt",
"cat": "places",
"e": "",
"no": "tomt",
"en": "plot of land",
"hook": "Tomt: an empty plot waiting for a house.",
"sub": "home",
"noChild": true
},
{
"id": "nabolag",
"cat": "places",
"e": "",
"no": "nabolag",
"en": "neighborhood",
"hook": "Nabo + lag (group).",
"sub": "home",
"noChild": true
},
{
"id": "garasje",
"cat": "places",
"e": "",
"no": "garasje",
"en": "garage",
"hook": "Same as 'garage'.",
"sub": "home"
},
{
"id": "enebolig",
"cat": "places",
"e": "",
"no": "enebolig",
"en": "detached house",
"hook": "Ene = alone, bolig = home.",
"sub": "home"
},
{
"id": "bondegård",
"cat": "places",
"e": "",
"no": "bondegård",
"en": "farmhouse",
"hook": "Bonde + gård.",
"sub": "home"
},
{
"id": "bokhandel",
"cat": "places",
"e": "",
"no": "bokhandel",
"en": "bookstore",
"hook": "Bok = book, handel = trade.",
"sub": "shops"
},
{
"id": "blomsterbutikk",
"cat": "places",
"e": "",
"no": "blomsterbutikk",
"en": "flower shop",
"hook": "Blomster = flowers.",
"sub": "shops"
},
{
"id": "klesbutikk",
"cat": "places",
"e": "",
"no": "klesbutikk",
"en": "clothing store",
"hook": "Klær = clothes.",
"sub": "shops"
},
{
"id": "skobutikk",
"cat": "places",
"e": "",
"no": "skobutikk",
"en": "shoe store",
"hook": "Sko = shoe.",
"sub": "shops"
},
{
"id": "fiskebutikk",
"cat": "places",
"e": "",
"no": "fiskebutikk",
"en": "fish shop",
"hook": "Fisk = fish.",
"sub": "shops"
},
{
"id": "Vinmonopolet",
"cat": "places",
"e": "",
"no": "Vinmonopolet",
"en": "state wine and liquor store",
"hook": "Vin + monopol: the only place for strong drinks.",
"sub": "shops",
"noChild": true
},
{
"id": "lekebutikk",
"cat": "places",
"e": "",
"no": "lekebutikk",
"en": "toy store",
"hook": "Leke = toy.",
"sub": "shops"
},
{
"id": "frisørsalong",
"cat": "places",
"e": "",
"no": "frisørsalong",
"en": "hair salon",
"hook": "Frisør + salong.",
"sub": "shops"
},
{
"id": "pub",
"cat": "places",
"e": "",
"no": "pub",
"en": "pub",
"hook": "Same as English.",
"sub": "shops",
"noChild": true
},
{
"id": "bar",
"cat": "places",
"e": "",
"no": "bar",
"en": "bar",
"hook": "Same as English.",
"sub": "shops",
"noChild": true
},
{
"id": "kantine",
"cat": "places",
"e": "",
"no": "kantine",
"en": "canteen",
"hook": "Same as 'canteen'.",
"sub": "shops",
"noChild": true
},
{
"id": "pizzeria",
"cat": "places",
"e": "",
"no": "pizzeria",
"en": "pizzeria",
"hook": "Same as English.",
"sub": "shops"
},
{
"id": "marked",
"cat": "places",
"e": "",
"no": "marked",
"en": "market",
"hook": "Marked ≈ 'market'.",
"sub": "shops"
},
{
"id": "bilverksted",
"cat": "places",
"e": "",
"no": "bilverksted",
"en": "car repair shop",
"hook": "Bil + verksted.",
"sub": "shops"
},
{
"id": "verksted",
"cat": "places",
"e": "",
"no": "verksted",
"en": "workshop",
"hook": "Verk = work, sted = place.",
"sub": "shops"
},
{
"id": "lager",
"cat": "places",
"e": "",
"no": "lager",
"en": "warehouse",
"hook": "Lager ≈ 'lager': stored.",
"sub": "shops",
"noChild": true
},
{
"id": "dagligvarebutikk",
"cat": "places",
"e": "",
"no": "dagligvarebutikk",
"en": "grocery store",
"hook": "Daglig = daily, vare = goods.",
"sub": "shops"
},
{
"id": "universitet",
"cat": "places",
"e": "",
"no": "universitet",
"en": "university",
"hook": "Same as 'university'.",
"sub": "public"
},
{
"id": "ungdomsskole",
"cat": "places",
"e": "",
"no": "ungdomsskole",
"en": "middle school",
"hook": "Ungdom + skole.",
"sub": "public",
"noChild": true
},
{
"id": "barneskole",
"cat": "places",
"e": "",
"no": "barneskole",
"en": "elementary school",
"hook": "Barn + skole.",
"sub": "public"
},
{
"id": "videregående",
"cat": "places",
"e": "",
"no": "videregående",
"en": "high school",
"hook": "Further-going school.",
"sub": "public",
"noChild": true
},
{
"id": "fengsel",
"cat": "places",
"e": "",
"no": "fengsel",
"en": "prison",
"hook": "Fengsel: where you are 'fenced'.",
"sub": "public"
},
{
"id": "domstol",
"cat": "places",
"e": "",
"no": "domstol",
"en": "court",
"hook": "Dom = judgment, stol = chair.",
"sub": "public",
"noChild": true
},
{
"id": "ambassade",
"cat": "places",
"e": "",
"no": "ambassade",
"en": "embassy",
"hook": "Same as 'embassy'.",
"sub": "public"
},
{
"id": "sykehjem",
"cat": "places",
"e": "",
"no": "sykehjem",
"en": "nursing home",
"hook": "Syk = sick, hjem = home.",
"sub": "public",
"noChild": true
},
{
"id": "helsestasjon",
"cat": "places",
"e": "",
"no": "helsestasjon",
"en": "child health clinic",
"hook": "Helse = health, stasjon.",
"sub": "public",
"noChild": true
},
{
"id": "kommune",
"cat": "places",
"e": "",
"no": "kommune",
"en": "municipality",
"hook": "Same as 'commune'.",
"sub": "public",
"noChild": true
},
{
"id": "kirkegård",
"cat": "places",
"e": "",
"no": "kirkegård",
"en": "cemetery",
"hook": "Kirke + gård.",
"sub": "public"
},
{
"id": "stortinget",
"cat": "places",
"e": "",
"no": "stortinget",
"en": "the parliament",
"hook": "Stor = great, ting = assembly.",
"sub": "public"
},
{
"id": "tannlegekontor",
"cat": "places",
"e": "",
"no": "tannlegekontor",
"en": "dentist's office",
"hook": "Tannlege + kontor.",
"sub": "public"
},
{
"id": "laboratorium",
"cat": "places",
"e": "",
"no": "laboratorium",
"en": "laboratory",
"hook": "Same as 'laboratory'.",
"sub": "public"
},
{
"id": "moské",
"cat": "places",
"e": "",
"no": "moské",
"en": "mosque",
"hook": "Same as 'mosque'.",
"sub": "public"
},
{
"id": "ungdomsklubb",
"cat": "places",
"e": "",
"no": "ungdomsklubb",
"en": "youth club",
"hook": "Ungdom + klubb.",
"sub": "public",
"noChild": true
},
{
"id": "nasjonalpark",
"cat": "places",
"e": "",
"no": "nasjonalpark",
"en": "national park",
"hook": "Same as English.",
"sub": "nature"
},
{
"id": "bre",
"cat": "places",
"e": "",
"no": "bre",
"en": "glacier",
"hook": "Bre: a big sheet of ice.",
"sub": "nature"
},
{
"id": "skap",
"cat": "things",
"e": "",
"no": "skap",
"en": "cupboard / closet",
"hook": "Skap ≈ 'scoop': you scoop things out of a cupboard.",
"sub": "home"
},
{
"id": "benk",
"cat": "things",
"e": "",
"no": "benk",
"en": "bench",
"hook": "Benk ≈ 'bench': nearly the same word.",
"sub": "home"
},
{
"id": "ramme",
"cat": "things",
"e": "",
"no": "ramme",
"en": "frame",
"hook": "Ramme ≈ 'ram': a ram in a picture frame.",
"sub": "home"
},
{
"id": "madrass",
"cat": "things",
"e": "",
"no": "madrass",
"en": "mattress",
"hook": "Madrass ≈ 'mattress'.",
"sub": "home"
},
{
"id": "krakk",
"cat": "things",
"e": "",
"no": "krakk",
"en": "stool",
"hook": "Krakk sounds like a stool cracking when it breaks.",
"sub": "home"
},
{
"id": "sengetøy",
"cat": "things",
"e": "",
"no": "sengetøy",
"en": "bedding / sheets",
"hook": "Seng + tøy = bed + stuff.",
"sub": "home",
"noChild": true
},
{
"id": "dørhåndtak",
"cat": "things",
"e": "",
"no": "dørhåndtak",
"en": "door handle",
"hook": "Dør + håndtak = door + hand-grip.",
"sub": "home"
},
{
"id": "nøkkelhull",
"cat": "things",
"e": "",
"no": "nøkkelhull",
"en": "keyhole",
"hook": "Nøkkel + hull = key + hole.",
"sub": "home"
},
{
"id": "søppelkasse",
"cat": "things",
"e": "",
"no": "søppelkasse",
"en": "trash can",
"hook": "Søppel kasse: rubbish crate.",
"sub": "home"
},
{
"id": "plakat",
"cat": "things",
"e": "",
"no": "plakat",
"en": "poster",
"hook": "Plakat ≈ 'placard'.",
"sub": "home"
},
{
"id": "flagg",
"cat": "things",
"e": "",
"no": "flagg",
"en": "flag",
"hook": "Flagg ≈ 'flag': same word.",
"sub": "home"
},
{
"id": "rake",
"cat": "things",
"e": "",
"no": "rake",
"en": "rake",
"hook": "Rake ≈ 'rake'.",
"sub": "home"
},
{
"id": "børste",
"cat": "things",
"e": "",
"no": "børste",
"en": "brush",
"hook": "Børste ≈ 'burst' of bristles on a brush.",
"sub": "home"
},
{
"id": "sjampo",
"cat": "things",
"e": "",
"no": "sjampo",
"en": "shampoo",
"hook": "Sjampo ≈ 'shampoo' with the sh sound.",
"sub": "home"
},
{
"id": "kontakt",
"cat": "things",
"e": "",
"no": "kontakt",
"en": "electrical outlet / contact",
"hook": "Kontakt ≈ 'contact': plug makes contact.",
"sub": "home",
"noChild": true
},
{
"id": "vogn",
"cat": "things",
"e": "",
"no": "vogn",
"en": "cart / carriage",
"hook": "Vogn ≈ 'wagon'.",
"sub": "vehicles"
},
{
"id": "gravemaskin",
"cat": "things",
"e": "",
"no": "gravemaskin",
"en": "excavator",
"hook": "Grave + maskin = dig + machine.",
"sub": "vehicles"
},
{
"id": "lokomotiv",
"cat": "things",
"e": "",
"no": "lokomotiv",
"en": "locomotive",
"hook": "Lokomotiv ≈ 'locomotive'.",
"sub": "vehicles"
},
{
"id": "løpehjul",
"cat": "things",
"e": "",
"no": "løpehjul",
"en": "kick scooter",
"hook": "Løpe + hjul = run + wheel.",
"sub": "vehicles"
},
{
"id": "rullestol",
"cat": "things",
"e": "",
"no": "rullestol",
"en": "wheelchair",
"hook": "Rulle + stol = roll + chair.",
"sub": "vehicles",
"noChild": true
},
{
"id": "flåte",
"cat": "things",
"e": "",
"no": "flåte",
"en": "raft",
"hook": "Flåte ≈ 'float': a raft floats.",
"sub": "vehicles"
},
{
"id": "motor",
"cat": "things",
"e": "",
"no": "motor",
"en": "engine",
"hook": "Motor ≈ 'motor'.",
"sub": "parts"
},
{
"id": "hjul",
"cat": "things",
"e": "",
"no": "hjul",
"en": "wheel",
"hook": "Hjul: say 'yool', like a yule log rolling.",
"sub": "parts"
},
{
"id": "pedal",
"cat": "things",
"e": "",
"no": "pedal",
"en": "pedal",
"hook": "Pedal ≈ 'pedal'.",
"sub": "parts"
},
{
"id": "styre",
"cat": "things",
"e": "",
"no": "styre",
"en": "handlebars / steering",
"hook": "Styre ≈ 'steer'.",
"sub": "parts"
},
{
"id": "blinklys",
"cat": "things",
"e": "",
"no": "blinklys",
"en": "turn signal",
"hook": "Blink + lys = blink + light.",
"sub": "parts"
},
{
"id": "bilbelte",
"cat": "things",
"e": "",
"no": "bilbelte",
"en": "seat belt",
"hook": "Bil + belte = car + belt.",
"sub": "parts"
},
{
"id": "vindusvisker",
"cat": "things",
"e": "",
"no": "vindusvisker",
"en": "windshield wiper",
"hook": "Vindu + visker = window + wiper.",
"sub": "parts"
},
{
"id": "bensin",
"cat": "things",
"e": "",
"no": "bensin",
"en": "gasoline",
"hook": "Bensin ≈ 'benzine': fuel.",
"sub": "parts",
"noChild": true
},
{
"id": "nål",
"cat": "things",
"e": "",
"no": "nål",
"en": "needle",
"hook": "Nål ≈ 'nail' with a sharp point.",
"sub": "personal"
},
{
"id": "tråd",
"cat": "things",
"e": "",
"no": "tråd",
"en": "thread",
"hook": "Tråd ≈ 'thread': tråd sounds like 'thread' dropped.",
"sub": "personal"
},
{
"id": "sikkerhetsnål",
"cat": "things",
"e": "",
"no": "sikkerhetsnål",
"en": "safety pin",
"hook": "Sikkerhet + nål = safety + needle.",
"sub": "personal"
},
{
"id": "kleskrok",
"cat": "things",
"e": "",
"no": "kleskrok",
"en": "coat hook",
"hook": "Klær + krok = clothes + hook.",
"sub": "personal"
},
{
"id": "krus",
"cat": "things",
"e": "",
"no": "krus",
"en": "mug",
"hook": "Krus ≈ 'cruise': take a mug on a cruise.",
"sub": "containers"
},
{
"id": "sprayflaske",
"cat": "things",
"e": "",
"no": "sprayflaske",
"en": "spray bottle",
"hook": "Spray + flaske.",
"sub": "containers"
},
{
"id": "brev",
"cat": "things",
"e": "",
"no": "brev",
"en": "letter",
"hook": "Brev ≈ 'brief' note in an envelope.",
"sub": "misc",
"noChild": true
},
{
"id": "konvolutt",
"cat": "things",
"e": "",
"no": "konvolutt",
"en": "envelope",
"hook": "Konvolutt ≈ 'envelope'.",
"sub": "misc"
},
{
"id": "frimerke",
"cat": "things",
"e": "",
"no": "frimerke",
"en": "stamp (postage)",
"hook": "Fri + merke = free + mark: postage stamp.",
"sub": "misc"
},
{
"id": "stempel",
"cat": "things",
"e": "",
"no": "stempel",
"en": "stamp (rubber)",
"hook": "Stempel ≈ 'stamp'.",
"sub": "misc"
},
{
"id": "Aser",
"cat": "gods",
"e": "",
"no": "Aser",
"en": "the Æsir (main gods)",
"hook": "Aser ≈ 'Aesir', the main group of gods.",
"sub": "gods",
"noChild": true
},
{
"id": "Vaner",
"cat": "gods",
"e": "",
"no": "Vaner",
"en": "the Vanir (nature gods)",
"hook": "Vaner ≈ 'Vanir', gods of fertility.",
"sub": "gods",
"noChild": true
},
{
"id": "Hønir",
"cat": "gods",
"e": "",
"no": "Hønir",
"en": "Hoenir (god, Odin's companion)",
"hook": "Hønir walks with Odin and Loki in the myths.",
"sub": "gods",
"noChild": true
},
{
"id": "Kvase",
"cat": "gods",
"e": "",
"no": "Kvase",
"en": "Kvasir (wisest god)",
"hook": "Kvase was so wise his blood became the mead of poetry.",
"sub": "gods",
"noChild": true
},
{
"id": "Magne og Mode",
"cat": "gods",
"e": "",
"no": "Magne og Mode",
"en": "Magni and Modi (Tor's sons)",
"hook": "They inherit Tor's hammer after Ragnarok.",
"sub": "gods",
"noChild": true
},
{
"id": "Sigyn",
"cat": "gods",
"e": "",
"no": "Sigyn",
"en": "Sigyn (Loke's loyal wife)",
"hook": "She holds a bowl over Loke to catch the snake venom.",
"sub": "goddesses",
"noChild": true
},
{
"id": "Gerd",
"cat": "gods",
"e": "",
"no": "Gerd",
"en": "Gerd (giantess, Frøy's wife)",
"hook": "Gerd ≈ 'Gerd', the giantess who won Frøy's heart.",
"sub": "goddesses",
"noChild": true
},
{
"id": "Folkvang",
"cat": "gods",
"e": "",
"no": "Folkvang",
"en": "Folkvang (Frøya's hall)",
"hook": "Folk + vang = people's field: Frøya's hall.",
"sub": "realms",
"noChild": true
},
{
"id": "Gimle",
"cat": "gods",
"e": "",
"no": "Gimle",
"en": "Gimle (hall of the survivors)",
"hook": "Gimle is the bright hall after Ragnarok.",
"sub": "realms",
"noChild": true
},
{
"id": "Hlidskjalv",
"cat": "gods",
"e": "",
"no": "Hlidskjalv",
"en": "Hlidskjalv (Odin's high seat)",
"hook": "From this seat Odin sees all the nine worlds.",
"sub": "realms",
"noChild": true
},
{
"id": "Naglfar",
"cat": "gods",
"e": "",
"no": "Naglfar",
"en": "Naglfar (ship of nails)",
"hook": "A ship built from dead men's nails, sails at Ragnarok.",
"sub": "treasures",
"noChild": true
},
{
"id": "Vile og Ve",
"cat": "gods",
"e": "",
"no": "Vile og Ve",
"en": "Vili and Ve (Odin's brothers)",
"hook": "They help Odin make the world from Ymir.",
"sub": "beings",
"noChild": true
},
{
"id": "Angerboda",
"cat": "gods",
"e": "",
"no": "Angerboda",
"en": "Angrboda (giantess, mother of Fenrir)",
"hook": "Mother of Fenrir, Jörmungandr and Hel.",
"sub": "beings",
"noChild": true
},
{
"id": "saga",
"cat": "vikings",
"e": "",
"no": "saga",
"en": "saga (Norse story)",
"hook": "Saga ≈ 'saga': long heroic story.",
"sub": "life",
"noChild": true
},
{
"id": "Edda",
"cat": "vikings",
"e": "",
"no": "Edda",
"en": "the Edda (Norse myth poems)",
"hook": "Edda holds the old gods' stories.",
"sub": "life",
"noChild": true
},
{
"id": "vikingtid",
"cat": "vikings",
"e": "",
"no": "vikingtid",
"en": "the Viking Age",
"hook": "Viking + tid = Viking + time.",
"sub": "life",
"noChild": true
},
{
"id": "hnefatafl",
"cat": "vikings",
"e": "",
"no": "hnefatafl",
"en": "hnefatafl (Viking board game)",
"hook": "A Viking strategy game, a bit like chess.",
"sub": "life",
"noChild": true
},
{
"id": "dolk",
"cat": "vikings",
"e": "",
"no": "dolk",
"en": "dagger",
"hook": "Dolk ≈ 'dirk', a short blade.",
"sub": "arms",
"noChild": true
},
{
"id": "Eirik Blodøks",
"cat": "vikings",
"e": "",
"no": "Eirik Blodøks",
"en": "Eric Bloodaxe",
"hook": "Bloodaxe: blod + øks, a fearsome king.",
"sub": "kings",
"noChild": true
},
{
"id": "Håkon den gode",
"cat": "vikings",
"e": "",
"no": "Håkon den gode",
"en": "Haakon the Good",
"hook": "The 'good' king who raised Norway's first laws.",
"sub": "kings",
"noChild": true
},
{
"id": "Lagertha",
"cat": "vikings",
"e": "",
"no": "Lagertha",
"en": "Lagertha (legendary shieldmaiden)",
"hook": "Said to be Ragnar's fierce wife.",
"sub": "kings",
"noChild": true
},
{
"id": "Bjørn Jernside",
"cat": "vikings",
"e": "",
"no": "Bjørn Jernside",
"en": "Björn Ironside",
"hook": "Jern + side = iron + side: Ragnar's son.",
"sub": "kings",
"noChild": true
},
{
"id": "Hafrsfjord",
"cat": "vikings",
"e": "",
"no": "Hafrsfjord",
"en": "Hafrsfjord (battle that united Norway)",
"hook": "Harald Fairhair won here around 872.",
"sub": "places",
"noChild": true
},
{
"id": "Stiklestad",
"cat": "vikings",
"e": "",
"no": "Stiklestad",
"en": "Stiklestad (Saint Olav's last battle)",
"hook": "Olav fell here in 1030.",
"sub": "places",
"noChild": true
},
{
"id": "Stamford Bridge",
"cat": "vikings",
"e": "",
"no": "Stamford Bridge",
"en": "Stamford Bridge (1066 battle)",
"hook": "Where Harald Hardråde's invasion of England ended.",
"sub": "places",
"noChild": true
},
{
"id": "Jelling",
"cat": "vikings",
"e": "",
"no": "Jelling",
"en": "Jelling (Danish royal site)",
"hook": "Harald Bluetooth's rune stones stand here.",
"sub": "places",
"noChild": true
},
{
"id": "Trelleborg",
"cat": "vikings",
"e": "",
"no": "Trelleborg",
"en": "Trelleborg (Viking ring fortress)",
"hook": "Trell + borg = thrall + fort.",
"sub": "places",
"noChild": true
},
{
"id": "Dublin",
"cat": "vikings",
"e": "",
"no": "Dublin",
"en": "Dublin",
"hook": "The Vikings founded Dublin as a trading town.",
"sub": "places",
"noChild": true
},
{
"id": "Danelagen",
"cat": "vikings",
"e": "",
"no": "Danelagen",
"en": "the Danelaw (Viking England)",
"hook": "Dane + lag = the Danes' law-land in England.",
"sub": "places",
"noChild": true
},
{
"id": "væring",
"cat": "vikings",
"e": "",
"no": "væring",
"en": "Varangian (Viking in the East)",
"hook": "Væring: a Viking who served far east.",
"sub": "people",
"noChild": true
},
{
"id": "handelsmann",
"cat": "vikings",
"e": "",
"no": "handelsmann",
"en": "trader / merchant",
"hook": "Handel + mann = trade + man.",
"sub": "people",
"noChild": true
},
{
"id": "kjede",
"cat": "things",
"e": "",
"no": "kjede",
"en": "chain",
"hook": "Kjede ≈ 'shed' with a ch-sound: a chain.",
"sub": "parts"
},
{
"id": "sykkelpumpe",
"cat": "things",
"e": "",
"no": "sykkelpumpe",
"en": "bike pump",
"hook": "Sykkel + pumpe.",
"sub": "parts"
},
{
"id": "bag",
"cat": "things",
"e": "",
"no": "bag",
"en": "bag",
"hook": "Bag ≈ 'bag'.",
"sub": "personal"
},
{
"id": "gulvlampe",
"cat": "things",
"e": "",
"no": "gulvlampe",
"en": "floor lamp",
"hook": "Gulv + lampe = floor + lamp.",
"sub": "home"
},
{
"id": "Skoll og Hati",
"cat": "creatures",
"e": "",
"no": "Skoll og Hati",
"en": "Skoll and Hati (sun and moon wolves)",
"hook": "Two wolves chase the sun and the moon.",
"sub": "norse",
"noChild": true
},
{
"id": "Tanngnjost og Tanngrisner",
"cat": "creatures",
"e": "",
"no": "Tanngnjost og Tanngrisner",
"en": "Tanngnjost and Tanngrisnir (Tor's goats)",
"hook": "Tor's goats pull his chariot.",
"sub": "norse",
"noChild": true
},
{
"id": "Fåvne",
"cat": "creatures",
"e": "",
"no": "Fåvne",
"en": "Fafnir (dragon)",
"hook": "Fåvne: the dragon Sigurd slays.",
"sub": "norse",
"noChild": true
},
{
"id": "Svadilfare",
"cat": "creatures",
"e": "",
"no": "Svadilfare",
"en": "Svadilfari (giant's horse)",
"hook": "The horse whose child is Sleipner.",
"sub": "norse",
"noChild": true
},
{
"id": "havmann",
"cat": "creatures",
"e": "",
"no": "havmann",
"en": "merman",
"hook": "Hav + mann = sea + man.",
"sub": "folk",
"noChild": true
},
{
"id": "bergtroll",
"cat": "creatures",
"e": "",
"no": "bergtroll",
"en": "mountain troll",
"hook": "Berg + troll = mountain + troll.",
"sub": "giants",
"noChild": true
},
{
"id": "esel",
"cat": "animals",
"e": "",
"no": "esel",
"en": "donkey",
"hook": "Esel: picture a donkey standing like an easel.",
"sub": "farm"
},
{
"id": "hvalp",
"cat": "animals",
"e": "",
"no": "hvalp",
"en": "puppy",
"hook": "Hvalp = whelp, the old English word for a puppy.",
"sub": "farm"
},
{
"id": "kattunge",
"cat": "animals",
"e": "",
"no": "kattunge",
"en": "kitten",
"hook": "Katt (cat) + unge (young one) = kitten.",
"sub": "farm"
},
{
"id": "marsvin",
"cat": "animals",
"e": "",
"no": "marsvin",
"en": "guinea pig",
"hook": "Marsvin literally means 'sea pig'.",
"sub": "farm"
},
{
"id": "rein",
"cat": "animals",
"e": "",
"no": "rein",
"en": "reindeer",
"hook": "Rein sounds like 'rain': a rain-deer in the north.",
"sub": "wild"
},
{
"id": "gaupe",
"cat": "animals",
"e": "",
"no": "gaupe",
"en": "lynx",
"hook": "Gaupe: say 'GOW' like cow; the lynx is a big wild cat.",
"sub": "wild"
},
{
"id": "jerv",
"cat": "animals",
"e": "",
"no": "jerv",
"en": "wolverine",
"hook": "Jerv sounds like 'yarv': a tough, grumpy wolverine.",
"sub": "wild"
},
{
"id": "flaggermus",
"cat": "animals",
"e": "",
"no": "flaggermus",
"en": "bat",
"hook": "Flagger-mus = 'flutter mouse', a bat.",
"sub": "wild"
},
{
"id": "oter",
"cat": "animals",
"e": "",
"no": "oter",
"en": "otter",
"hook": "Oter is otter with one t dropped.",
"sub": "wild"
},
{
"id": "manet",
"cat": "animals",
"e": "",
"no": "manet",
"en": "jellyfish",
"hook": "Manet: you'd moan if it stung you.",
"sub": "sea"
},
{
"id": "sjøstjerne",
"cat": "animals",
"e": "",
"no": "sjøstjerne",
"en": "starfish",
"hook": "Sjø (sea) + stjerne (star) = starfish.",
"sub": "sea"
},
{
"id": "hvalross",
"cat": "animals",
"e": "",
"no": "hvalross",
"en": "walrus",
"hook": "Hval-ross: a 'whale-horse' with tusks.",
"sub": "sea"
},
{
"id": "papegøye",
"cat": "animals",
"e": "",
"no": "papegøye",
"en": "parrot",
"hook": "Papegøye: the bird that repeats everything like a papa.",
"sub": "birds"
},
{
"id": "påfugl",
"cat": "animals",
"e": "",
"no": "påfugl",
"en": "peacock",
"hook": "På + fugl: 'pea-fowl', the peacock.",
"sub": "birds"
},
{
"id": "struts",
"cat": "animals",
"e": "",
"no": "struts",
"en": "ostrich",
"hook": "Struts: an ostrich struts around.",
"sub": "birds"
},
{
"id": "flamingo",
"cat": "animals",
"e": "",
"no": "flamingo",
"en": "flamingo",
"hook": "Same word as English: a free one.",
"sub": "birds"
},
{
"id": "stork",
"cat": "animals",
"e": "",
"no": "stork",
"en": "stork",
"hook": "Same word as English: a free one.",
"sub": "birds"
},
{
"id": "veps",
"cat": "animals",
"e": "",
"no": "veps",
"en": "wasp",
"hook": "Veps is 'wasp' with the letters shuffled.",
"sub": "bugs"
},
{
"id": "humle",
"cat": "animals",
"e": "",
"no": "humle",
"en": "bumblebee",
"hook": "Humle: a 'humble' bumblebee.",
"sub": "bugs"
},
{
"id": "bille",
"cat": "animals",
"e": "",
"no": "bille",
"en": "beetle",
"hook": "Bille: Billy the beetle.",
"sub": "bugs"
},
{
"id": "gresshoppe",
"cat": "animals",
"e": "",
"no": "gresshoppe",
"en": "grasshopper",
"hook": "Gress (grass) + hoppe (hop) = grasshopper.",
"sub": "bugs"
},
{
"id": "flått",
"cat": "animals",
"e": "",
"no": "flått",
"en": "tick",
"hook": "Flått: check for ticks after a hike!",
"sub": "bugs"
},
{
"id": "gorilla",
"cat": "animals",
"e": "",
"no": "gorilla",
"en": "gorilla",
"hook": "Same word as English: a free one.",
"sub": "zoo"
},
{
"id": "leopard",
"cat": "animals",
"e": "",
"no": "leopard",
"en": "leopard",
"hook": "Same word as English, with spots.",
"sub": "zoo"
},
{
"id": "gepard",
"cat": "animals",
"e": "",
"no": "gepard",
"en": "cheetah",
"hook": "Gepard: the fast cousin of the leopard.",
"sub": "zoo"
},
{
"id": "øgle",
"cat": "animals",
"e": "",
"no": "øgle",
"en": "lizard",
"hook": "Øgle: say 'uh-gleh', an 'ugly' lizard.",
"sub": "zoo"
},
{
"id": "kameleon",
"cat": "animals",
"e": "",
"no": "kameleon",
"en": "chameleon",
"hook": "Same word as English: it changes color.",
"sub": "zoo"
},
{
"id": "hamster",
"cat": "animals",
"e": "",
"no": "hamster",
"en": "hamster",
"hook": "Same word as English: a free one.",
"sub": "farm"
},
{
"id": "ponni",
"cat": "animals",
"e": "",
"no": "ponni",
"en": "pony",
"hook": "Ponni is a pony with a Norwegian spelling.",
"sub": "farm"
},
{
"id": "muldvarp",
"cat": "animals",
"e": "",
"no": "muldvarp",
"en": "mole",
"hook": "Muld = soil, varp = thrower: the soil-thrower.",
"sub": "wild"
},
{
"id": "villsvin",
"cat": "animals",
"e": "",
"no": "villsvin",
"en": "wild boar",
"hook": "Vill = wild, svin = swine: wild swine.",
"sub": "wild"
},
{
"id": "spekkhogger",
"cat": "animals",
"e": "",
"no": "spekkhogger",
"en": "orca",
"hook": "Spekk = blubber, hogger = chopper: the blubber-chopper.",
"sub": "sea"
},
{
"id": "reke",
"cat": "animals",
"e": "",
"no": "reke",
"en": "shrimp",
"hook": "Reke sounds like 'rake': a shrimp raking the sea floor.",
"sub": "sea"
},
{
"id": "sjøhest",
"cat": "animals",
"e": "",
"no": "sjøhest",
"en": "seahorse",
"hook": "Sjø (sea) + hest (horse) = seahorse.",
"sub": "sea"
},
{
"id": "snøstorm",
"cat": "nature",
"e": "",
"no": "snøstorm",
"en": "blizzard",
"hook": "Snø (snow) + storm = blizzard.",
"sub": "weather"
},
{
"id": "skygge",
"cat": "nature",
"e": "",
"no": "skygge",
"en": "shadow",
"hook": "Skygge: a shadow in the shade.",
"sub": "weather"
},
{
"id": "midnattssol",
"cat": "nature",
"e": "",
"no": "midnattssol",
"en": "midnight sun",
"hook": "Midnatt (midnight) + sol (sun): summer sun at midnight.",
"sub": "sky"
},
{
"id": "tidevann",
"cat": "nature",
"e": "",
"no": "tidevann",
"en": "tide",
"hook": "Tide + vann (water) = the tide.",
"sub": "water"
},
{
"id": "lava",
"cat": "nature",
"e": "",
"no": "lava",
"en": "lava",
"hook": "Same word as English: hot!",
"sub": "land"
},
{
"id": "plante",
"cat": "nature",
"e": "",
"no": "plante",
"en": "plant",
"hook": "Plante is plant with an 'e' added.",
"sub": "plants"
},
{
"id": "bregne",
"cat": "nature",
"e": "",
"no": "bregne",
"en": "fern",
"hook": "Bregne: a fern in the forest.",
"sub": "plants"
},
{
"id": "solsikke",
"cat": "nature",
"e": "",
"no": "solsikke",
"en": "sunflower",
"hook": "Sol (sun) + sikke = sunflower.",
"sub": "plants"
},
{
"id": "kløver",
"cat": "nature",
"e": "",
"no": "kløver",
"en": "clover",
"hook": "Kløver: sounds like 'clover'.",
"sub": "plants"
},
{
"id": "duskregn",
"cat": "nature",
"e": "",
"no": "duskregn",
"en": "drizzle",
"hook": "Dusk + regn: a light dusting of rain.",
"sub": "weather",
"noChild": true
},
{
"id": "temperatur",
"cat": "nature",
"e": "",
"no": "temperatur",
"en": "temperature",
"hook": "Same word as English, with a rolled r.",
"sub": "weather",
"noChild": true
},
{
"id": "våt",
"cat": "nature",
"e": "",
"no": "våt",
"en": "wet",
"hook": "Våt: say 'vawt' and think wet.",
"sub": "weather",
"noChild": true
},
{
"id": "tørr",
"cat": "nature",
"e": "",
"no": "tørr",
"en": "dry",
"hook": "Tørr: 'turr' like a dry cough.",
"sub": "weather",
"noChild": true
},
{
"id": "skumring",
"cat": "nature",
"e": "",
"no": "skumring",
"en": "twilight",
"hook": "Skumring: the dim 'scum-ring' of dusk.",
"sub": "sky",
"noChild": true
},
{
"id": "fossefall",
"cat": "nature",
"e": "",
"no": "fossefall",
"en": "large waterfall",
"hook": "Fosse (rushing) + fall = a rushing waterfall.",
"sub": "water",
"noChild": true
},
{
"id": "tinning",
"cat": "body",
"e": "",
"no": "tinning",
"en": "temple",
"hook": "Tinning: the side of your head by the eye.",
"sub": "head",
"noChild": true
},
{
"id": "bart",
"cat": "body",
"e": "",
"no": "bart",
"en": "moustache",
"hook": "Bart: a bushy moustache like a bear's beard.",
"sub": "head"
},
{
"id": "øyeeple",
"cat": "body",
"e": "",
"no": "øyeeple",
"en": "eyeball",
"hook": "Øye (eye) + eple (apple) = eyeball.",
"sub": "head"
},
{
"id": "melketann",
"cat": "body",
"e": "",
"no": "melketann",
"en": "baby tooth",
"hook": "Melk + tann = 'milk tooth', a baby tooth.",
"sub": "head"
},
{
"id": "ørelapp",
"cat": "body",
"e": "",
"no": "ørelapp",
"en": "earlobe",
"hook": "Øre (ear) + lapp (patch) = earlobe.",
"sub": "head"
},
{
"id": "visdomstann",
"cat": "body",
"e": "",
"no": "visdomstann",
"en": "wisdom tooth",
"hook": "Visdom (wisdom) + tann (tooth).",
"sub": "head",
"noChild": true
},
{
"id": "smilehull",
"cat": "body",
"e": "",
"no": "smilehull",
"en": "dimple",
"hook": "Smile + hull (hole): a smile hole.",
"sub": "head"
},
{
"id": "skulderblad",
"cat": "body",
"e": "",
"no": "skulderblad",
"en": "shoulder blade",
"hook": "Skulder + blad (leaf): a leaf on your shoulder.",
"sub": "torso"
},
{
"id": "brystkasse",
"cat": "body",
"e": "",
"no": "brystkasse",
"en": "chest cavity",
"hook": "Bryst (chest) + kasse (box): the rib-cage box.",
"sub": "torso",
"noChild": true
},
{
"id": "kroppsdel",
"cat": "body",
"e": "",
"no": "kroppsdel",
"en": "body part",
"hook": "Kropp (body) + del (part).",
"sub": "torso",
"noChild": true
},
{
"id": "overkropp",
"cat": "body",
"e": "",
"no": "overkropp",
"en": "upper body",
"hook": "Over (above) + kropp (body).",
"sub": "torso",
"noChild": true
},
{
"id": "underarm",
"cat": "body",
"e": "",
"no": "underarm",
"en": "forearm",
"hook": "Under + arm: the arm below the elbow.",
"sub": "arms"
},
{
"id": "overarm",
"cat": "body",
"e": "",
"no": "overarm",
"en": "upper arm",
"hook": "Over + arm: the arm above the elbow.",
"sub": "arms"
},
{
"id": "knyttneve",
"cat": "body",
"e": "",
"no": "knyttneve",
"en": "fist",
"hook": "Knytt (clench) + neve (fist): a clenched fist.",
"sub": "arms"
},
{
"id": "fingertupp",
"cat": "body",
"e": "",
"no": "fingertupp",
"en": "fingertip",
"hook": "Finger + tupp (tip).",
"sub": "arms"
},
{
"id": "mellomfinger",
"cat": "body",
"e": "",
"no": "mellomfinger",
"en": "middle finger",
"hook": "Mellom (middle) + finger.",
"sub": "arms"
},
{
"id": "fingeravtrykk",
"cat": "body",
"e": "",
"no": "fingeravtrykk",
"en": "fingerprint",
"hook": "Finger + avtrykk (imprint).",
"sub": "arms",
"noChild": true
},
{
"id": "sål",
"cat": "body",
"e": "",
"no": "sål",
"en": "sole",
"hook": "Sål sounds like 'sole': the bottom of your foot.",
"sub": "legs"
},
{
"id": "kneskjell",
"cat": "body",
"e": "",
"no": "kneskjell",
"en": "kneecap",
"hook": "Kne + skjell (shell): a knee shell.",
"sub": "legs"
},
{
"id": "stortå",
"cat": "body",
"e": "",
"no": "stortå",
"en": "big toe",
"hook": "Stor (big) + tå (toe).",
"sub": "legs"
},
{
"id": "lilletå",
"cat": "body",
"e": "",
"no": "lilletå",
"en": "little toe",
"hook": "Lille (little) + tå (toe).",
"sub": "legs"
},
{
"id": "skinneben",
"cat": "body",
"e": "",
"no": "skinneben",
"en": "shin",
"hook": "Skinneben sounds like 'shin-bone'.",
"sub": "legs"
},
{
"id": "lårbein",
"cat": "body",
"e": "",
"no": "lårbein",
"en": "thigh bone",
"hook": "Lår (thigh) + bein (bone).",
"sub": "legs",
"noChild": true
},
{
"id": "magesekk",
"cat": "body",
"e": "",
"no": "magesekk",
"en": "stomach",
"hook": "Mage (tummy) + sekk (sack).",
"sub": "inside",
"noChild": true
},
{
"id": "spiserør",
"cat": "body",
"e": "",
"no": "spiserør",
"en": "esophagus",
"hook": "Spise (eat) + rør (pipe): the eating pipe.",
"sub": "inside",
"noChild": true
},
{
"id": "blære",
"cat": "body",
"e": "",
"no": "blære",
"en": "bladder",
"hook": "Blære: a bladder, like a balloon.",
"sub": "inside",
"noChild": true
},
{
"id": "nerve",
"cat": "body",
"e": "",
"no": "nerve",
"en": "nerve",
"hook": "Same word as English: a free one.",
"sub": "inside",
"noChild": true
},
{
"id": "blodåre",
"cat": "body",
"e": "",
"no": "blodåre",
"en": "blood vessel",
"hook": "Blod (blood) + åre (vein).",
"sub": "inside",
"noChild": true
},
{
"id": "organ",
"cat": "body",
"e": "",
"no": "organ",
"en": "organ",
"hook": "Same word as English.",
"sub": "inside",
"noChild": true
},
{
"id": "syn",
"cat": "body",
"e": "",
"no": "syn",
"en": "sight",
"hook": "Syn: 'seen'! Sight is how you see.",
"sub": "senses",
"noChild": true
},
{
"id": "hørsel",
"cat": "body",
"e": "",
"no": "hørsel",
"en": "hearing",
"hook": "Hørsel comes from høre (to hear).",
"sub": "senses",
"noChild": true
},
{
"id": "lukt",
"cat": "body",
"e": "",
"no": "lukt",
"en": "smell",
"hook": "Lukt: the sense you use with your nose.",
"sub": "senses",
"noChild": true
},
{
"id": "smak",
"cat": "body",
"e": "",
"no": "smak",
"en": "taste",
"hook": "Smak sounds like 'smack': smack your lips.",
"sub": "senses",
"noChild": true
},
{
"id": "berøring",
"cat": "body",
"e": "",
"no": "berøring",
"en": "touch",
"hook": "Berøring: touching, like 'be-rubbing'.",
"sub": "senses",
"noChild": true
},
{
"id": "pust",
"cat": "body",
"e": "",
"no": "pust",
"en": "breath",
"hook": "Pust: a puff of breath.",
"sub": "senses",
"noChild": true
},
{
"id": "svette",
"cat": "body",
"e": "",
"no": "svette",
"en": "sweat",
"hook": "Svette is sweat with an 'sv'.",
"sub": "senses",
"noChild": true
},
{
"id": "tåre",
"cat": "body",
"e": "",
"no": "tåre",
"en": "tear",
"hook": "Tåre: a drop from your eye.",
"sub": "senses",
"noChild": true
},
{
"id": "hårstrå",
"cat": "body",
"e": "",
"no": "hårstrå",
"en": "strand of hair",
"hook": "Hår (hair) + strå (straw).",
"sub": "head",
"noChild": true
},
{
"id": "mørkebrun",
"cat": "colors",
"e": "",
"no": "mørkebrun",
"en": "dark brown",
"hook": "Mørke (dark) + brun (brown).",
"sub": "shades"
},
{
"id": "lysebrun",
"cat": "colors",
"e": "",
"no": "lysebrun",
"en": "light brown",
"hook": "Lyse (light) + brun (brown).",
"sub": "shades"
},
{
"id": "mørkerød",
"cat": "colors",
"e": "",
"no": "mørkerød",
"en": "dark red",
"hook": "Mørke (dark) + rød (red).",
"sub": "shades"
},
{
"id": "vinrød",
"cat": "colors",
"e": "",
"no": "vinrød",
"en": "wine red",
"hook": "Vin (wine) + rød (red).",
"sub": "shades"
},
{
"id": "lysegul",
"cat": "colors",
"e": "",
"no": "lysegul",
"en": "light yellow",
"hook": "Lyse (light) + gul (yellow).",
"sub": "shades"
},
{
"id": "sennepsgul",
"cat": "colors",
"e": "",
"no": "sennepsgul",
"en": "mustard yellow",
"hook": "Sennep (mustard) + gul (yellow).",
"sub": "shades"
},
{
"id": "knallblå",
"cat": "colors",
"e": "",
"no": "knallblå",
"en": "bright blue",
"hook": "Knall (bang) + blå: a bang of blue.",
"sub": "shades"
},
{
"id": "knallgrønn",
"cat": "colors",
"e": "",
"no": "knallgrønn",
"en": "bright green",
"hook": "Knall (bang) + grønn: a bang of green.",
"sub": "shades"
},
{
"id": "mintgrønn",
"cat": "colors",
"e": "",
"no": "mintgrønn",
"en": "mint green",
"hook": "Mint + grønn: the color of mint.",
"sub": "shades"
},
{
"id": "mørkelilla",
"cat": "colors",
"e": "",
"no": "mørkelilla",
"en": "dark purple",
"hook": "Mørke (dark) + lilla (purple).",
"sub": "shades"
},
{
"id": "lyselilla",
"cat": "colors",
"e": "",
"no": "lyselilla",
"en": "light purple",
"hook": "Lyse (light) + lilla (purple).",
"sub": "shades"
},
{
"id": "femkant",
"cat": "colors",
"e": "",
"no": "femkant",
"en": "pentagon",
"hook": "Fem (five) + kant (edge).",
"sub": "shapes"
},
{
"id": "sekskant",
"cat": "colors",
"e": "",
"no": "sekskant",
"en": "hexagon",
"hook": "Seks (six) + kant (edge).",
"sub": "shapes"
},
{
"id": "åttekant",
"cat": "colors",
"e": "",
"no": "åttekant",
"en": "octagon",
"hook": "Åtte (eight) + kant (edge).",
"sub": "shapes"
},
{
"id": "kvadrat",
"cat": "colors",
"e": "",
"no": "kvadrat",
"en": "square (perfect)",
"hook": "Kvadrat sounds like 'quadrat(ic)': four equal sides.",
"sub": "shapes"
},
{
"id": "halvsirkel",
"cat": "colors",
"e": "",
"no": "halvsirkel",
"en": "semicircle",
"hook": "Halv (half) + sirkel (circle).",
"sub": "shapes"
},
{
"id": "ellipse",
"cat": "colors",
"e": "",
"no": "ellipse",
"en": "ellipse",
"hook": "Ellipse is ellipse with an 'e' at the end.",
"sub": "shapes"
},
{
"id": "trapes",
"cat": "colors",
"e": "",
"no": "trapes",
"en": "trapezoid",
"hook": "Trapes: a trapezoid.",
"sub": "shapes"
},
{
"id": "spiral",
"cat": "colors",
"e": "",
"no": "spiral",
"en": "spiral",
"hook": "Same word as English: round and round.",
"sub": "shapes"
},
{
"id": "sikksakk",
"cat": "colors",
"e": "",
"no": "sikksakk",
"en": "zigzag",
"hook": "Sikksakk is zigzag in Norwegian.",
"sub": "shapes"
},
{
"id": "prisme",
"cat": "colors",
"e": "",
"no": "prisme",
"en": "prism",
"hook": "Prisme is prism with an 'e' at the end.",
"sub": "solids"
},
{
"id": "halvkule",
"cat": "colors",
"e": "",
"no": "halvkule",
"en": "hemisphere",
"hook": "Halv (half) + kule (ball).",
"sub": "solids"
},
{
"id": "flekk",
"cat": "colors",
"e": "",
"no": "flekk",
"en": "spot / stain",
"hook": "Flekk: a fleck, a spot.",
"sub": "pattern"
},
{
"id": "flekkete",
"cat": "colors",
"e": "",
"no": "flekkete",
"en": "spotted",
"hook": "Flekkete: covered in flecks.",
"sub": "pattern"
},
{
"id": "ensfarget",
"cat": "colors",
"e": "",
"no": "ensfarget",
"en": "one-colored",
"hook": "Ens (alike) + farget (colored).",
"sub": "pattern",
"noChild": true
},
{
"id": "blomstrete",
"cat": "colors",
"e": "",
"no": "blomstrete",
"en": "flowery",
"hook": "Blomst (flower) + rete: flowery.",
"sub": "pattern"
},
{
"id": "glatt",
"cat": "colors",
"e": "",
"no": "glatt",
"en": "smooth / slippery",
"hook": "Glatt sounds like 'glad': a smooth glad surface.",
"sub": "look",
"noChild": true
},
{
"id": "ru",
"cat": "colors",
"e": "",
"no": "ru",
"en": "rough",
"hook": "Ru: say 'roo' and think 'rough'.",
"sub": "look",
"noChild": true
},
{
"id": "myk",
"cat": "colors",
"e": "",
"no": "myk",
"en": "soft",
"hook": "Myk sounds like 'mook': a soft cushion.",
"sub": "look",
"noChild": true
},
{
"id": "hard",
"cat": "colors",
"e": "",
"no": "hard",
"en": "hard",
"hook": "Same word as English: a free one.",
"sub": "look",
"noChild": true
},
{
"id": "blank",
"cat": "colors",
"e": "",
"no": "blank",
"en": "shiny",
"hook": "Blank: a blank shiny mirror.",
"sub": "look",
"noChild": true
},
{
"id": "matt",
"cat": "colors",
"e": "",
"no": "matt",
"en": "matte",
"hook": "Matt: no shine, like a matte finish.",
"sub": "look",
"noChild": true
},
{
"id": "skarp",
"cat": "colors",
"e": "",
"no": "skarp",
"en": "sharp",
"hook": "Skarp is sharp with an 'sk'.",
"sub": "look",
"noChild": true
},
{
"id": "tykk",
"cat": "colors",
"e": "",
"no": "tykk",
"en": "thick",
"hook": "Tykk: thick, like 'took' with a 'ew'.",
"sub": "look",
"noChild": true
},
{
"id": "tynn",
"cat": "colors",
"e": "",
"no": "tynn",
"en": "thin",
"hook": "Tynn: thin, like 'tin' with a 'ew'.",
"sub": "look",
"noChild": true
},
{
"id": "fargelegge",
"cat": "colors",
"e": "",
"no": "fargelegge",
"en": "to color in",
"hook": "Farge (color) + legge (to lay).",
"sub": "art"
},
{
"id": "bronse",
"cat": "colors",
"e": "",
"no": "bronse",
"en": "bronze",
"hook": "Bronse is bronze with an 's'.",
"sub": "basic",
"noChild": true
},
{
"id": "kobber",
"cat": "colors",
"e": "",
"no": "kobber",
"en": "copper",
"hook": "Kobber: copper, the orange-brown metal.",
"sub": "basic",
"noChild": true
},
{
"id": "sandfarget",
"cat": "colors",
"e": "",
"no": "sandfarget",
"en": "sand-colored",
"hook": "Sand + farget: sand-colored.",
"sub": "shades"
},
{
"id": "khaki",
"cat": "colors",
"e": "",
"no": "khaki",
"en": "khaki",
"hook": "Same word as English.",
"sub": "shades",
"noChild": true
},
{
"id": "null",
"cat": "numbers",
"e": "",
"no": "null",
"en": "zero",
"hook": "Null ≈ 'null and void': nothing there.",
"sub": "tall",
"noChild": true
},
{
"id": "fjorten",
"cat": "numbers",
"e": "",
"no": "fjorten",
"en": "fourteen",
"hook": "Fjorten: 'fyor' plus 'ten', like four-teen.",
"sub": "tall",
"noChild": true
},
{
"id": "seksten",
"cat": "numbers",
"e": "",
"no": "seksten",
"en": "sixteen",
"hook": "Seks + ten, like six-teen.",
"sub": "tall",
"noChild": true
},
{
"id": "sytten",
"cat": "numbers",
"e": "",
"no": "sytten",
"en": "seventeen",
"hook": "Sounds like 'SUT-ten': seventeen in a hurry.",
"sub": "tall",
"noChild": true
},
{
"id": "atten",
"cat": "numbers",
"e": "",
"no": "atten",
"en": "eighteen",
"hook": "Atten: 'AH-ten', eighteen with a doctor's 'ah'.",
"sub": "tall",
"noChild": true
},
{
"id": "nitten",
"cat": "numbers",
"e": "",
"no": "nitten",
"en": "nineteen",
"hook": "Nitten ≈ 'nit-ten': nine plus ten.",
"sub": "tall",
"noChild": true
},
{
"id": "tjueen",
"cat": "numbers",
"e": "",
"no": "tjueen",
"en": "twenty-one",
"hook": "Tjue + en: twenty plus one.",
"sub": "tall",
"noChild": true
},
{
"id": "tjuefem",
"cat": "numbers",
"e": "",
"no": "tjuefem",
"en": "twenty-five",
"hook": "Tjue + fem: twenty plus five.",
"sub": "tall",
"noChild": true
},
{
"id": "tjuefire",
"cat": "numbers",
"e": "",
"no": "tjuefire",
"en": "twenty-four",
"hook": "Tjue + fire: the hours in a day.",
"sub": "tall",
"noChild": true
},
{
"id": "milliard",
"cat": "numbers",
"e": "",
"no": "milliard",
"en": "billion",
"hook": "Milliard: a thousand millions, a giant number.",
"sub": "tall",
"noChild": true
},
{
"id": "fjerde",
"cat": "numbers",
"e": "",
"no": "fjerde",
"en": "fourth",
"hook": "Fjerde comes after tredje, like fire is four.",
"sub": "rekke",
"noChild": true
},
{
"id": "femte",
"cat": "numbers",
"e": "",
"no": "femte",
"en": "fifth",
"hook": "Femte: from fem, five.",
"sub": "rekke",
"noChild": true
},
{
"id": "sjette",
"cat": "numbers",
"e": "",
"no": "sjette",
"en": "sixth",
"hook": "Sjette: from seks, six.",
"sub": "rekke",
"noChild": true
},
{
"id": "sjuende",
"cat": "numbers",
"e": "",
"no": "sjuende",
"en": "seventh",
"hook": "Sjuende: from sju, seven.",
"sub": "rekke",
"noChild": true
},
{
"id": "åttende",
"cat": "numbers",
"e": "",
"no": "åttende",
"en": "eighth",
"hook": "Åttende: from åtte, eight.",
"sub": "rekke",
"noChild": true
},
{
"id": "niende",
"cat": "numbers",
"e": "",
"no": "niende",
"en": "ninth",
"hook": "Niende: from ni, nine.",
"sub": "rekke",
"noChild": true
},
{
"id": "tiende",
"cat": "numbers",
"e": "",
"no": "tiende",
"en": "tenth",
"hook": "Tiende: from ti, ten.",
"sub": "rekke",
"noChild": true
},
{
"id": "neste",
"cat": "numbers",
"e": "",
"no": "neste",
"en": "next",
"hook": "Neste ≈ 'next': same idea, same sound.",
"sub": "rekke",
"noChild": true
},
{
"id": "forrige",
"cat": "numbers",
"e": "",
"no": "forrige",
"en": "previous",
"hook": "Forrige ≈ 'former': the one before.",
"sub": "rekke",
"noChild": true
},
{
"id": "mange",
"cat": "numbers",
"e": "",
"no": "mange",
"en": "many",
"hook": "Mange ≈ 'many': nearly the same word.",
"sub": "rekke",
"noChild": true
},
{
"id": "noen",
"cat": "numbers",
"e": "",
"no": "noen",
"en": "some",
"hook": "Noen: 'NOO-en', some of them.",
"sub": "rekke",
"noChild": true
},
{
"id": "mindre",
"cat": "numbers",
"e": "",
"no": "mindre",
"en": "less / smaller",
"hook": "Mindre ≈ 'minor': the smaller amount.",
"sub": "rekke",
"noChild": true
},
{
"id": "nok",
"cat": "numbers",
"e": "",
"no": "nok",
"en": "enough",
"hook": "Nok ≈ 'knock': knock it off, that's enough.",
"sub": "rekke",
"noChild": true
},
{
"id": "begge",
"cat": "numbers",
"e": "",
"no": "begge",
"en": "both",
"hook": "Begge: 'BEG-geh', you beg for both.",
"sub": "rekke",
"noChild": true
},
{
"id": "ingen",
"cat": "numbers",
"e": "",
"no": "ingen",
"en": "none / nobody",
"hook": "Ingen: 'ING-en', zero of them.",
"sub": "rekke",
"noChild": true
},
{
"id": "formiddag",
"cat": "numbers",
"e": "",
"no": "formiddag",
"en": "late morning",
"hook": "For + middag: before the midday meal.",
"sub": "klokke",
"noChild": true
},
{
"id": "døgn",
"cat": "numbers",
"e": "",
"no": "døgn",
"en": "24 hours",
"hook": "Døgn: a full day and night in one word.",
"sub": "klokke",
"noChild": true
},
{
"id": "halvtime",
"cat": "numbers",
"e": "",
"no": "halvtime",
"en": "half hour",
"hook": "Halv + time: half an hour.",
"sub": "klokke",
"noChild": true
},
{
"id": "timeglass",
"cat": "numbers",
"e": "",
"no": "timeglass",
"en": "hourglass",
"hook": "Time + glass: the glass of the hour.",
"sub": "klokke"
},
{
"id": "stoppeklokke",
"cat": "numbers",
"e": "",
"no": "stoppeklokke",
"en": "stopwatch",
"hook": "Stoppe + klokke: a clock you stop.",
"sub": "klokke"
},
{
"id": "helg",
"cat": "numbers",
"e": "",
"no": "helg",
"en": "weekend",
"hook": "Helg ≈ 'holy day': a rest day.",
"sub": "tid",
"noChild": true
},
{
"id": "dag",
"cat": "numbers",
"e": "",
"no": "dag",
"en": "day",
"hook": "Dag ≈ 'day': nearly the same word.",
"sub": "tid",
"noChild": true
},
{
"id": "dato",
"cat": "numbers",
"e": "",
"no": "dato",
"en": "date",
"hook": "Dato ≈ 'date' on the calendar.",
"sub": "tid",
"noChild": true
},
{
"id": "tidlig",
"cat": "numbers",
"e": "",
"no": "tidlig",
"en": "early",
"hook": "Tidlig ≈ 'tidy-lee': early is tidy.",
"sub": "tid",
"noChild": true
},
{
"id": "i kveld",
"cat": "numbers",
"e": "",
"no": "i kveld",
"en": "tonight",
"hook": "I + kveld: in the evening.",
"sub": "tid",
"noChild": true
},
{
"id": "i natt",
"cat": "numbers",
"e": "",
"no": "i natt",
"en": "last night / tonight",
"hook": "I + natt: in the night.",
"sub": "tid",
"noChild": true
},
{
"id": "poncho",
"cat": "clothes",
"e": "",
"no": "poncho",
"en": "poncho",
"hook": "Poncho: same word, a rain cape.",
"sub": "ytter"
},
{
"id": "parkas",
"cat": "clothes",
"e": "",
"no": "parkas",
"en": "parka",
"hook": "Parkas ≈ 'parka': the same warm coat.",
"sub": "ytter"
},
{
"id": "anorakk",
"cat": "clothes",
"e": "",
"no": "anorakk",
"en": "anorak",
"hook": "Anorakk ≈ 'anorak': a hooded jacket.",
"sub": "ytter"
},
{
"id": "skinnjakke",
"cat": "clothes",
"e": "",
"no": "skinnjakke",
"en": "leather jacket",
"hook": "Skinn is skin: a jacket of skin.",
"sub": "ytter"
},
{
"id": "trenchcoat",
"cat": "clothes",
"e": "",
"no": "trenchcoat",
"en": "trench coat",
"hook": "Trenchcoat: same as English.",
"sub": "ytter"
},
{
"id": "bluse",
"cat": "clothes",
"e": "",
"no": "bluse",
"en": "blouse",
"hook": "Bluse ≈ 'blouse': nearly the same.",
"sub": "topp"
},
{
"id": "trøye",
"cat": "clothes",
"e": "",
"no": "trøye",
"en": "top / jersey",
"hook": "Trøye ≈ 'try-uh': try on a top.",
"sub": "topp"
},
{
"id": "body",
"cat": "clothes",
"e": "",
"no": "body",
"en": "bodysuit",
"hook": "Body: same word, a baby one-piece.",
"sub": "topp"
},
{
"id": "polotrøye",
"cat": "clothes",
"e": "",
"no": "polotrøye",
"en": "polo shirt",
"hook": "Polo + trøye: a polo top.",
"sub": "topp"
},
{
"id": "fleecegenser",
"cat": "clothes",
"e": "",
"no": "fleecegenser",
"en": "fleece sweater",
"hook": "Fleece + genser: a soft sweater.",
"sub": "topp"
},
{
"id": "langermet",
"cat": "clothes",
"e": "",
"no": "langermet",
"en": "long-sleeved",
"hook": "Lang + ermet: long armed.",
"sub": "topp",
"noChild": true
},
{
"id": "kortermet",
"cat": "clothes",
"e": "",
"no": "kortermet",
"en": "short-sleeved",
"hook": "Kort + ermet: short armed.",
"sub": "topp",
"noChild": true
},
{
"id": "jeans",
"cat": "clothes",
"e": "",
"no": "jeans",
"en": "jeans",
"hook": "Jeans: same word.",
"sub": "bunn"
},
{
"id": "joggebukse",
"cat": "clothes",
"e": "",
"no": "joggebukse",
"en": "sweatpants",
"hook": "Jogge + bukse: jogging pants.",
"sub": "bunn"
},
{
"id": "leggings",
"cat": "clothes",
"e": "",
"no": "leggings",
"en": "leggings",
"hook": "Leggings: same word.",
"sub": "bunn"
},
{
"id": "boksershorts",
"cat": "clothes",
"e": "",
"no": "boksershorts",
"en": "boxer shorts",
"hook": "Boxer + shorts: same idea.",
"sub": "bunn"
},
{
"id": "bh",
"cat": "clothes",
"e": "",
"no": "bh",
"en": "bra",
"hook": "BH: 'bay-hoh', the short name.",
"sub": "bunn",
"noChild": true
},
{
"id": "nattkjole",
"cat": "clothes",
"e": "",
"no": "nattkjole",
"en": "nightgown",
"hook": "Natt + kjole: a night dress.",
"sub": "bunn"
},
{
"id": "morgenkåpe",
"cat": "clothes",
"e": "",
"no": "morgenkåpe",
"en": "bathrobe",
"hook": "Morgen + kåpe: a morning coat.",
"sub": "bunn"
},
{
"id": "tennissko",
"cat": "clothes",
"e": "",
"no": "tennissko",
"en": "tennis shoes",
"hook": "Tennis + sko: shoes for sport.",
"sub": "fot"
},
{
"id": "fotballsko",
"cat": "clothes",
"e": "",
"no": "fotballsko",
"en": "soccer cleats",
"hook": "Fotball + sko: shoes for football.",
"sub": "fot"
},
{
"id": "skisko",
"cat": "clothes",
"e": "",
"no": "skisko",
"en": "ski boots",
"hook": "Ski + sko: boots for skis.",
"sub": "fot"
},
{
"id": "høyhælte sko",
"cat": "clothes",
"e": "",
"no": "høyhælte sko",
"en": "high heels",
"hook": "Høy + hæl: a high heel.",
"sub": "fot"
},
{
"id": "ballettsko",
"cat": "clothes",
"e": "",
"no": "ballettsko",
"en": "ballet shoes",
"hook": "Ballett + sko: shoes for dancing.",
"sub": "fot"
},
{
"id": "innesko",
"cat": "clothes",
"e": "",
"no": "innesko",
"en": "indoor shoes",
"hook": "Inne + sko: shoes for inside.",
"sub": "fot"
},
{
"id": "såle",
"cat": "clothes",
"e": "",
"no": "såle",
"en": "sole",
"hook": "Såle ≈ 'sole': the bottom of the shoe.",
"sub": "fot",
"noChild": true
},
{
"id": "skolisse",
"cat": "clothes",
"e": "",
"no": "skolisse",
"en": "shoelace",
"hook": "Sko + lisse: a lace for the shoe.",
"sub": "fot"
},
{
"id": "balaklava",
"cat": "clothes",
"e": "",
"no": "balaklava",
"en": "balaclava",
"hook": "Balaklava: same word, a face-warmer.",
"sub": "tilbehor"
},
{
"id": "buff",
"cat": "clothes",
"e": "",
"no": "buff",
"en": "neck gaiter",
"hook": "Buff: a tube scarf, same word.",
"sub": "tilbehor"
},
{
"id": "øreklokker",
"cat": "clothes",
"e": "",
"no": "øreklokker",
"en": "earmuffs",
"hook": "Øre + klokker: ear bells.",
"sub": "tilbehor"
},
{
"id": "smykke",
"cat": "clothes",
"e": "",
"no": "smykke",
"en": "jewelry",
"hook": "Smykke: a pretty thing to wear.",
"sub": "tilbehor"
},
{
"id": "armbånd",
"cat": "clothes",
"e": "",
"no": "armbånd",
"en": "bracelet",
"hook": "Arm + bånd: a band for the arm.",
"sub": "tilbehor"
},
{
"id": "solhatt",
"cat": "clothes",
"e": "",
"no": "solhatt",
"en": "sun hat",
"hook": "Sol + hatt: a hat for the sun.",
"sub": "tilbehor"
},
{
"id": "skyggelue",
"cat": "clothes",
"e": "",
"no": "skyggelue",
"en": "sun cap",
"hook": "Skygge + lue: a cap that shades.",
"sub": "tilbehor"
},
{
"id": "brosje",
"cat": "clothes",
"e": "",
"no": "brosje",
"en": "brooch",
"hook": "Brosje ≈ 'brooch'.",
"sub": "tilbehor"
},
{
"id": "bunad",
"cat": "clothes",
"e": "",
"no": "bunad",
"en": "bunad (folk costume)",
"hook": "Bunad: Norway's festive national dress.",
"sub": "tilbehor"
},
{
"id": "sydvest",
"cat": "clothes",
"e": "",
"no": "sydvest",
"en": "sou'wester hat",
"hook": "Sydvest: the sailor's rain hat.",
"sub": "vaer"
},
{
"id": "våtdrakt",
"cat": "clothes",
"e": "",
"no": "våtdrakt",
"en": "wetsuit",
"hook": "Våt + drakt: a wet suit.",
"sub": "vaer"
},
{
"id": "truger",
"cat": "outdoors",
"e": "",
"no": "truger",
"en": "snowshoes",
"hook": "Truger: shoes for deep snow.",
"sub": "vinter"
},
{
"id": "skiheis",
"cat": "outdoors",
"e": "",
"no": "skiheis",
"en": "ski lift",
"hook": "Ski + heis.",
"sub": "vinter"
},
{
"id": "isfiske",
"cat": "outdoors",
"e": "",
"no": "isfiske",
"en": "ice fishing",
"hook": "Is + fiske.",
"sub": "vinter"
},
{
"id": "alpint",
"cat": "outdoors",
"e": "",
"no": "alpint",
"en": "alpine skiing",
"hook": "Alpint ≈ 'alpine'.",
"sub": "vinter",
"noChild": true
},
{
"id": "slalåm",
"cat": "outdoors",
"e": "",
"no": "slalåm",
"en": "slalom",
"hook": "Slalåm ≈ 'slalom'.",
"sub": "vinter",
"noChild": true
},
{
"id": "skiskyting",
"cat": "outdoors",
"e": "",
"no": "skiskyting",
"en": "biathlon",
"hook": "Ski + skyting.",
"sub": "vinter",
"noChild": true
},
{
"id": "ishall",
"cat": "outdoors",
"e": "",
"no": "ishall",
"en": "ice rink",
"hook": "Is + hall.",
"sub": "vinter"
},
{
"id": "skispor",
"cat": "outdoors",
"e": "",
"no": "skispor",
"en": "ski track",
"hook": "Ski + spor.",
"sub": "vinter"
},
{
"id": "skismøring",
"cat": "outdoors",
"e": "",
"no": "skismøring",
"en": "ski wax",
"hook": "Ski + smøring.",
"sub": "vinter"
},
{
"id": "isbane",
"cat": "outdoors",
"e": "",
"no": "isbane",
"en": "skating rink",
"hook": "Is + bane.",
"sub": "vinter"
},
{
"id": "pulk",
"cat": "outdoors",
"e": "",
"no": "pulk",
"en": "pulk (sled)",
"hook": "Pulk: a little sled you pull.",
"sub": "vinter"
},
{
"id": "basseng",
"cat": "outdoors",
"e": "",
"no": "basseng",
"en": "pool",
"hook": "Basseng ≈ 'basin'.",
"sub": "vann"
},
{
"id": "dykking",
"cat": "outdoors",
"e": "",
"no": "dykking",
"en": "diving",
"hook": "Dykk ≈ 'dive'.",
"sub": "vann",
"noChild": true
},
{
"id": "surfing",
"cat": "outdoors",
"e": "",
"no": "surfing",
"en": "surfing",
"hook": "Surfing: same word.",
"sub": "vann",
"noChild": true
},
{
"id": "surfebrett",
"cat": "outdoors",
"e": "",
"no": "surfebrett",
"en": "surfboard",
"hook": "Surfe + brett.",
"sub": "vann"
},
{
"id": "fiskekrok",
"cat": "outdoors",
"e": "",
"no": "fiskekrok",
"en": "fishhook",
"hook": "Fiske + krok.",
"sub": "vann"
},
{
"id": "fiskesnøre",
"cat": "outdoors",
"e": "",
"no": "fiskesnøre",
"en": "fishing line",
"hook": "Fiske + snøre.",
"sub": "vann"
},
{
"id": "vannski",
"cat": "outdoors",
"e": "",
"no": "vannski",
"en": "water skiing",
"hook": "Vann + ski.",
"sub": "vann",
"noChild": true
},
{
"id": "brygge",
"cat": "outdoors",
"e": "",
"no": "brygge",
"en": "dock",
"hook": "Brygge ≈ 'bridge' out to the water.",
"sub": "vann"
},
{
"id": "livredder",
"cat": "outdoors",
"e": "",
"no": "livredder",
"en": "lifeguard",
"hook": "Liv + redder.",
"sub": "vann",
"noChild": true
},
{
"id": "motorbåt",
"cat": "outdoors",
"e": "",
"no": "motorbåt",
"en": "motorboat",
"hook": "Motor + båt.",
"sub": "vann"
},
{
"id": "årer",
"cat": "outdoors",
"e": "",
"no": "årer",
"en": "oars",
"hook": "Årer: oars.",
"sub": "vann"
},
{
"id": "lag",
"cat": "outdoors",
"e": "",
"no": "lag",
"en": "team",
"hook": "Lag ≈ 'lag'.",
"sub": "ball",
"noChild": true
},
{
"id": "kamp",
"cat": "outdoors",
"e": "",
"no": "kamp",
"en": "match",
"hook": "Kamp ≈ 'camp'.",
"sub": "ball",
"noChild": true
},
{
"id": "spiller",
"cat": "outdoors",
"e": "",
"no": "spiller",
"en": "player",
"hook": "Spiller ≈ 'spiller'.",
"sub": "ball",
"noChild": true
},
{
"id": "keeper",
"cat": "outdoors",
"e": "",
"no": "keeper",
"en": "goalkeeper",
"hook": "Keeper: same.",
"sub": "ball",
"noChild": true
},
{
"id": "badminton",
"cat": "outdoors",
"e": "",
"no": "badminton",
"en": "badminton",
"hook": "Badminton: same.",
"sub": "ball",
"noChild": true
},
{
"id": "bordtennis",
"cat": "outdoors",
"e": "",
"no": "bordtennis",
"en": "table tennis",
"hook": "Bord + tennis.",
"sub": "ball",
"noChild": true
},
{
"id": "rugby",
"cat": "outdoors",
"e": "",
"no": "rugby",
"en": "rugby",
"hook": "Rugby: same.",
"sub": "ball",
"noChild": true
},
{
"id": "baseball",
"cat": "outdoors",
"e": "",
"no": "baseball",
"en": "baseball",
"hook": "Baseball: same.",
"sub": "ball",
"noChild": true
},
{
"id": "cricket",
"cat": "outdoors",
"e": "",
"no": "cricket",
"en": "cricket",
"hook": "Cricket: same.",
"sub": "ball",
"noChild": true
},
{
"id": "bandy",
"cat": "outdoors",
"e": "",
"no": "bandy",
"en": "bandy",
"hook": "Bandy: a hockey-like sport.",
"sub": "ball",
"noChild": true
},
{
"id": "straffe",
"cat": "outdoors",
"e": "",
"no": "straffe",
"en": "penalty",
"hook": "Straffe ≈ 'strafe'.",
"sub": "ball",
"noChild": true
},
{
"id": "turkart",
"cat": "outdoors",
"e": "",
"no": "turkart",
"en": "hiking map",
"hook": "Tur + kart.",
"sub": "tur"
},
{
"id": "campingplass",
"cat": "outdoors",
"e": "",
"no": "campingplass",
"en": "campground",
"hook": "Camping + plass.",
"sub": "tur"
},
{
"id": "vandring",
"cat": "outdoors",
"e": "",
"no": "vandring",
"en": "hiking",
"hook": "Vandring ≈ 'wander'.",
"sub": "tur",
"noChild": true
},
{
"id": "nistepakke",
"cat": "outdoors",
"e": "",
"no": "nistepakke",
"en": "packed lunch",
"hook": "Niste + pakke.",
"sub": "tur"
},
{
"id": "rutsjebane",
"cat": "outdoors",
"e": "",
"no": "rutsjebane",
"en": "slide",
"hook": "Rutsje: slide.",
"sub": "lek"
},
{
"id": "klatrestativ",
"cat": "outdoors",
"e": "",
"no": "klatrestativ",
"en": "climbing frame",
"hook": "Klatre + stativ.",
"sub": "lek"
},
{
"id": "frisbee",
"cat": "outdoors",
"e": "",
"no": "frisbee",
"en": "frisbee",
"hook": "Frisbee: same.",
"sub": "lek"
},
{
"id": "trehus",
"cat": "outdoors",
"e": "",
"no": "trehus",
"en": "tree house",
"hook": "Tre + hus.",
"sub": "lek"
},
{
"id": "sandleker",
"cat": "outdoors",
"e": "",
"no": "sandleker",
"en": "sand toys",
"hook": "Sand + leker.",
"sub": "lek"
},
{
"id": "rom",
"cat": "home",
"e": "",
"no": "rom",
"en": "room",
"hook": "Rom ≈ 'room': same word.",
"sub": "rom",
"noChild": true
},
{
"id": "plen",
"cat": "home",
"e": "",
"no": "plen",
"en": "lawn",
"hook": "Plen ≈ 'plain': a flat lawn.",
"sub": "hage"
},
{
"id": "gressklipper",
"cat": "home",
"e": "",
"no": "gressklipper",
"en": "lawn mower",
"hook": "Gress + klipper.",
"sub": "hage"
},
{
"id": "klesvask",
"cat": "home",
"e": "",
"no": "klesvask",
"en": "laundry",
"hook": "Klær + vask.",
"sub": "hjelp",
"noChild": true
},
{
"id": "gjesterom",
"cat": "home",
"e": "",
"no": "gjesterom",
"en": "guest room",
"hook": "Gjest + rom: room for a guest.",
"sub": "rom",
"noChild": true
},
{
"id": "sleiv",
"cat": "home",
"e": "",
"no": "sleiv",
"en": "ladle",
"hook": "Sleiv: a stirring spoon.",
"sub": "kjokken"
},
{
"id": "blomsterbed",
"cat": "home",
"e": "",
"no": "blomsterbed",
"en": "flower bed",
"hook": "Blomster + bed.",
"sub": "hage"
},
{
"id": "vaskekurv",
"cat": "home",
"e": "",
"no": "vaskekurv",
"en": "laundry basket",
"hook": "Vaske + kurv.",
"sub": "hjelp"
},
{
"id": "bryggers",
"cat": "home",
"e": "",
"no": "bryggers",
"en": "utility room",
"hook": "Bryggers: the laundry room.",
"sub": "rom",
"noChild": true
},
{
"id": "hagestol",
"cat": "home",
"e": "",
"no": "hagestol",
"en": "garden chair",
"hook": "Hage + stol.",
"sub": "hage"
},
{
"id": "klesklype",
"cat": "home",
"e": "",
"no": "klesklype",
"en": "clothespin",
"hook": "Kles + klype.",
"sub": "hjelp"
},
{
"id": "brett",
"cat": "home",
"e": "",
"no": "brett",
"en": "tray",
"hook": "Brett ≈ 'bret': a flat tray.",
"sub": "kjokken"
},
{
"id": "drivhus",
"cat": "home",
"e": "",
"no": "drivhus",
"en": "greenhouse",
"hook": "Driv + hus.",
"sub": "hage"
},
{
"id": "tørkestativ",
"cat": "home",
"e": "",
"no": "tørkestativ",
"en": "drying rack",
"hook": "Tørke + stativ.",
"sub": "hjelp"
},
{
"id": "entré",
"cat": "home",
"e": "",
"no": "entré",
"en": "entrance hall",
"hook": "Entré ≈ 'entry'.",
"sub": "rom",
"noChild": true
},
{
"id": "serviett",
"cat": "home",
"e": "",
"no": "serviett",
"en": "napkin",
"hook": "Serviett ≈ 'serviette'.",
"sub": "kjokken"
},
{
"id": "oppvask",
"cat": "home",
"e": "",
"no": "oppvask",
"en": "dishes",
"hook": "Opp + vask.",
"sub": "hjelp",
"noChild": true
},
{
"id": "laken",
"cat": "home",
"e": "",
"no": "laken",
"en": "sheet",
"hook": "Laken ≈ 'linen'.",
"sub": "mobler"
},
{
"id": "mugge",
"cat": "home",
"e": "",
"no": "mugge",
"en": "pitcher",
"hook": "Mugge ≈ 'mug'.",
"sub": "kjokken"
},
{
"id": "vaskeklut",
"cat": "home",
"e": "",
"no": "vaskeklut",
"en": "washcloth",
"hook": "Vaske + klut.",
"sub": "bad"
},
{
"id": "lysbryter",
"cat": "home",
"e": "",
"no": "lysbryter",
"en": "light switch",
"hook": "Lys + bryter.",
"sub": "hus"
},
{
"id": "rengjøring",
"cat": "home",
"e": "",
"no": "rengjøring",
"en": "cleaning",
"hook": "Rengjøring: making clean.",
"sub": "hjelp",
"noChild": true
},
{
"id": "olje",
"cat": "baking",
"e": "",
"no": "olje",
"en": "oil",
"hook": "Olje 'OL-yeh': say 'oil' with a Y in it.",
"sub": "ingr"
},
{
"id": "hvetemel",
"cat": "baking",
"e": "",
"no": "hvetemel",
"en": "wheat flour",
"hook": "Hvete = wheat, mel = flour.",
"sub": "ingr",
"noChild": true
},
{
"id": "rugmel",
"cat": "baking",
"e": "",
"no": "rugmel",
"en": "rye flour",
"hook": "Rug = rye, mel = flour; makes dark bread.",
"sub": "ingr",
"noChild": true
},
{
"id": "havregryn",
"cat": "baking",
"e": "",
"no": "havregryn",
"en": "rolled oats",
"hook": "Havre = oats, gryn = grains: porridge flakes.",
"sub": "ingr",
"noChild": true
},
{
"id": "potetmel",
"cat": "baking",
"e": "",
"no": "potetmel",
"en": "potato starch",
"hook": "Potet = potato, mel = flour: potato flour for thickening.",
"sub": "ingr",
"noChild": true
},
{
"id": "strøssel",
"cat": "baking",
"e": "",
"no": "strøssel",
"en": "sprinkles",
"hook": "Strøssel 'STRUH-sel': you strø (scatter) it on top.",
"sub": "ingr"
},
{
"id": "farin",
"cat": "baking",
"e": "",
"no": "farin",
"en": "brown sugar",
"hook": "Farin 'fah-REEN': dark, damp sugar.",
"sub": "ingr",
"noChild": true
},
{
"id": "eggehvite",
"cat": "baking",
"e": "",
"no": "eggehvite",
"en": "egg white",
"hook": "Egg + hvit (white): 'EH-geh-VEE-teh'.",
"sub": "ingr",
"noChild": true
},
{
"id": "eggeplomme",
"cat": "baking",
"e": "",
"no": "eggeplomme",
"en": "egg yolk",
"hook": "Egg + plomme: the 'plum' of the egg is the yolk.",
"sub": "ingr",
"noChild": true
},
{
"id": "gelatin",
"cat": "baking",
"e": "",
"no": "gelatin",
"en": "gelatin",
"hook": "Gelatin is gelatin; used for jelly and cold cakes.",
"sub": "ingr",
"noChild": true
},
{
"id": "peanøtter",
"cat": "baking",
"e": "",
"no": "peanøtter",
"en": "peanuts",
"hook": "Pea-nøtter: peanuts with an ø.",
"sub": "ingr"
},
{
"id": "gjærdeig",
"cat": "baking",
"e": "",
"no": "gjærdeig",
"en": "yeast dough (batter)",
"hook": "Gjær (yeast) + deig (dough).",
"sub": "ingr",
"noChild": true
},
{
"id": "mikser",
"cat": "baking",
"e": "",
"no": "mikser",
"en": "mixer",
"hook": "Mikser is 'mixer': it mixes.",
"sub": "tools"
},
{
"id": "sil",
"cat": "baking",
"e": "",
"no": "sil",
"en": "sieve / strainer",
"hook": "Sil 'SEEL': you sift flour through a sieve.",
"sub": "tools"
},
{
"id": "slikkepott",
"cat": "baking",
"e": "",
"no": "slikkepott",
"en": "spatula",
"hook": "Slikkepott: the pot you slikke (lick) clean.",
"sub": "tools"
},
{
"id": "treskje",
"cat": "baking",
"e": "",
"no": "treskje",
"en": "wooden spoon",
"hook": "Tre = wood, skje = spoon.",
"sub": "tools"
},
{
"id": "rivjern",
"cat": "baking",
"e": "",
"no": "rivjern",
"en": "grater",
"hook": "Riv = grate, jern = iron: a grating iron.",
"sub": "tools"
},
{
"id": "kjøkkenmaskin",
"cat": "baking",
"e": "",
"no": "kjøkkenmaskin",
"en": "food processor / stand mixer",
"hook": "Kjøkken = kitchen, maskin = machine.",
"sub": "tools",
"noChild": true
},
{
"id": "springform",
"cat": "baking",
"e": "",
"no": "springform",
"en": "springform pan",
"hook": "Springform is the same as the English 'springform' pan.",
"sub": "tools",
"noChild": true
},
{
"id": "muffinsform",
"cat": "baking",
"e": "",
"no": "muffinsform",
"en": "muffin tin",
"hook": "Muffins + form (mold).",
"sub": "tools",
"noChild": true
},
{
"id": "oppskrift",
"cat": "baking",
"e": "",
"no": "oppskrift",
"en": "recipe",
"hook": "Opp + skrift: written up, a recipe.",
"sub": "tools",
"noChild": true
},
{
"id": "kokebok",
"cat": "baking",
"e": "",
"no": "kokebok",
"en": "cookbook",
"hook": "Koke = cook, bok = book.",
"sub": "tools"
},
{
"id": "forkle",
"cat": "baking",
"e": "",
"no": "forkle",
"en": "apron",
"hook": "Forkle ≈ 'for-cloth': cloth in front of you.",
"sub": "tools"
},
{
"id": "kakerist",
"cat": "baking",
"e": "",
"no": "kakerist",
"en": "cooling rack",
"hook": "Kake + rist (grate): cakes cool on it.",
"sub": "tools",
"noChild": true
},
{
"id": "gram",
"cat": "baking",
"e": "",
"no": "gram",
"en": "gram",
"hook": "Gram is gram.",
"sub": "measure",
"noChild": true
},
{
"id": "kilo",
"cat": "baking",
"e": "",
"no": "kilo",
"en": "kilo",
"hook": "Kilo is kilo; flour comes in a kilo bag.",
"sub": "measure",
"noChild": true
},
{
"id": "liter",
"cat": "baking",
"e": "",
"no": "liter",
"en": "liter",
"hook": "Liter is the same word as in English.",
"sub": "measure",
"noChild": true
},
{
"id": "klype",
"cat": "baking",
"e": "",
"no": "klype",
"en": "a pinch",
"hook": "Klype ≈ 'clip': a pinch between two fingers.",
"sub": "measure",
"noChild": true
},
{
"id": "porsjon",
"cat": "baking",
"e": "",
"no": "porsjon",
"en": "portion",
"hook": "Porsjon ≈ 'portion'.",
"sub": "measure",
"noChild": true
},
{
"id": "mengde",
"cat": "baking",
"e": "",
"no": "mengde",
"en": "amount",
"hook": "Mengde 'MENG-deh': how much of something.",
"sub": "measure",
"noChild": true
},
{
"id": "bløtkake",
"cat": "baking",
"e": "",
"no": "bløtkake",
"en": "cream sponge cake",
"hook": "Bløt = soft: a soft, creamy layer cake.",
"sub": "bakes",
"noChild": true
},
{
"id": "ostekake",
"cat": "baking",
"e": "",
"no": "ostekake",
"en": "cheesecake",
"hook": "Ost = cheese, kake = cake.",
"sub": "bakes"
},
{
"id": "gulrotkake",
"cat": "baking",
"e": "",
"no": "gulrotkake",
"en": "carrot cake",
"hook": "Gulrot = carrot, kake = cake.",
"sub": "bakes"
},
{
"id": "bursdagskake",
"cat": "baking",
"e": "",
"no": "bursdagskake",
"en": "birthday cake",
"hook": "Bursdag = birthday, kake = cake.",
"sub": "bakes"
},
{
"id": "eplepai",
"cat": "baking",
"e": "",
"no": "eplepai",
"en": "apple pie",
"hook": "Eple + pai: apple pie.",
"sub": "bakes"
},
{
"id": "smultring",
"cat": "baking",
"e": "",
"no": "smultring",
"en": "doughnut",
"hook": "Smult = lard: a fried ring of dough.",
"sub": "bakes"
},
{
"id": "wienerbrød",
"cat": "baking",
"e": "",
"no": "wienerbrød",
"en": "Danish pastry",
"hook": "Wiener + brød: 'Viennese bread', their name for Danish pastry.",
"sub": "bakes",
"noChild": true
},
{
"id": "skolebolle",
"cat": "baking",
"e": "",
"no": "skolebolle",
"en": "custard bun with coconut",
"hook": "Skole = school: a school-lunch favorite.",
"sub": "bakes",
"noChild": true
},
{
"id": "skillingsbolle",
"cat": "baking",
"e": "",
"no": "skillingsbolle",
"en": "Bergen cinnamon roll",
"hook": "Skilling = old coin: a big bun from Bergen.",
"sub": "bakes",
"noChild": true
},
{
"id": "terte",
"cat": "baking",
"e": "",
"no": "terte",
"en": "tart",
"hook": "Terte ≈ 'tart'.",
"sub": "bakes",
"noChild": true
},
{
"id": "bakverk",
"cat": "baking",
"e": "",
"no": "bakverk",
"en": "baked goods",
"hook": "Bak + verk: bakery work.",
"sub": "bakes",
"noChild": true
},
{
"id": "kringle",
"cat": "baking",
"e": "",
"no": "kringle",
"en": "pretzel-shaped pastry",
"hook": "Kringle: a twisted pastry, said 'KRING-leh'.",
"sub": "bakes",
"noChild": true
},
{
"id": "kaffebrød",
"cat": "baking",
"e": "",
"no": "kaffebrød",
"en": "coffee bread",
"hook": "Kaffe + brød: something sweet with coffee.",
"sub": "bakes",
"noChild": true
},
{
"id": "på gjensyn",
"cat": "phrases",
"e": "",
"no": "på gjensyn",
"en": "until we meet again",
"hook": "Gjen = again, syn = sight: till we see again.",
"sub": "greet",
"noChild": true
},
{
"id": "til i morgen",
"cat": "phrases",
"e": "",
"no": "til i morgen",
"en": "until tomorrow",
"hook": "Til = until, i morgen = tomorrow.",
"sub": "greet",
"noChild": true
},
{
"id": "vi snakkes",
"cat": "phrases",
"e": "",
"no": "vi snakkes",
"en": "talk to you later",
"hook": "Literally 'we will be talked'.",
"sub": "greet",
"noChild": true
},
{
"id": "takk for i dag",
"cat": "phrases",
"e": "",
"no": "takk for i dag",
"en": "thanks for today",
"hook": "Said after a shared day.",
"sub": "greet",
"noChild": true
},
{
"id": "takk for besøket",
"cat": "phrases",
"e": "",
"no": "takk for besøket",
"en": "thanks for the visit",
"hook": "Besøket = the visit.",
"sub": "greet",
"noChild": true
},
{
"id": "det gjør ingenting",
"cat": "phrases",
"e": "",
"no": "det gjør ingenting",
"en": "it doesn't matter",
"hook": "Literally 'it does nothing'.",
"sub": "greet",
"noChild": true
},
{
"id": "hjertelig velkommen",
"cat": "phrases",
"e": "",
"no": "hjertelig velkommen",
"en": "warmly welcome",
"hook": "Hjertelig: from the heart.",
"sub": "greet",
"noChild": true
},
{
"id": "god jul!",
"cat": "phrases",
"e": "",
"no": "god jul!",
"en": "merry Christmas!",
"hook": "Jul = Yule.",
"sub": "wishes",
"noChild": true
},
{
"id": "godt nytt år!",
"cat": "phrases",
"e": "",
"no": "godt nytt år!",
"en": "happy New Year!",
"hook": "Nytt år = new year.",
"sub": "wishes",
"noChild": true
},
{
"id": "god påske!",
"cat": "phrases",
"e": "",
"no": "god påske!",
"en": "happy Easter!",
"hook": "Påske ≈ 'Pascha'.",
"sub": "wishes",
"noChild": true
},
{
"id": "god sommer!",
"cat": "phrases",
"e": "",
"no": "god sommer!",
"en": "have a good summer!",
"hook": "Sommer = summer.",
"sub": "wishes",
"noChild": true
},
{
"id": "god fornøyelse!",
"cat": "phrases",
"e": "",
"no": "god fornøyelse!",
"en": "enjoy yourself!",
"hook": "Fornøyelse: fun.",
"sub": "wishes",
"noChild": true
},
{
"id": "god appetitt!",
"cat": "phrases",
"e": "",
"no": "god appetitt!",
"en": "enjoy your meal!",
"hook": "Looks like 'good appetite'.",
"sub": "wishes",
"noChild": true
},
{
"id": "lykke til med eksamen",
"cat": "phrases",
"e": "",
"no": "lykke til med eksamen",
"en": "good luck on the exam",
"hook": "Eksamen = exam.",
"sub": "wishes",
"noChild": true
},
{
"id": "fint vær i dag",
"cat": "phrases",
"e": "",
"no": "fint vær i dag",
"en": "nice weather today",
"hook": "Fint = nice, vær = weather.",
"sub": "wishes",
"noChild": true
},
{
"id": "jeg er fra …",
"cat": "phrases",
"e": "",
"no": "jeg er fra …",
"en": "I am from …",
"hook": "Fra = from.",
"sub": "intro",
"noChild": true
},
{
"id": "jeg bor i …",
"cat": "phrases",
"e": "",
"no": "jeg bor i …",
"en": "I live in …",
"hook": "Bor = live.",
"sub": "intro",
"noChild": true
},
{
"id": "jeg jobber som …",
"cat": "phrases",
"e": "",
"no": "jeg jobber som …",
"en": "I work as …",
"hook": "Jobber = work.",
"sub": "intro",
"noChild": true
},
{
"id": "jeg er amerikaner",
"cat": "phrases",
"e": "",
"no": "jeg er amerikaner",
"en": "I am American",
"hook": "Same word as American.",
"sub": "intro",
"noChild": true
},
{
"id": "jeg har to barn",
"cat": "phrases",
"e": "",
"no": "jeg har to barn",
"en": "I have two kids",
"hook": "To = two, barn = child.",
"sub": "intro",
"noChild": true
},
{
"id": "dette er min sønn",
"cat": "phrases",
"e": "",
"no": "dette er min sønn",
"en": "this is my son",
"hook": "Min = my.",
"sub": "intro",
"noChild": true
},
{
"id": "dette er min datter",
"cat": "phrases",
"e": "",
"no": "dette er min datter",
"en": "this is my daughter",
"hook": "Datter ≈ 'daughter'.",
"sub": "intro",
"noChild": true
},
{
"id": "dette er min kone",
"cat": "phrases",
"e": "",
"no": "dette er min kone",
"en": "this is my wife",
"hook": "Kone = wife.",
"sub": "intro",
"noChild": true
},
{
"id": "hva jobber du med?",
"cat": "phrases",
"e": "",
"no": "hva jobber du med?",
"en": "what do you do for work?",
"hook": "Jobber = work.",
"sub": "intro",
"noChild": true
},
{
"id": "hvor mange barn har du?",
"cat": "phrases",
"e": "",
"no": "hvor mange barn har du?",
"en": "how many kids do you have?",
"hook": "Barn = child.",
"sub": "intro",
"noChild": true
},
{
"id": "jeg skjønner ikke",
"cat": "phrases",
"e": "",
"no": "jeg skjønner ikke",
"en": "I don't get it",
"hook": "Skjønne = get/grasp.",
"sub": "lang",
"noChild": true
},
{
"id": "jeg skjønner",
"cat": "phrases",
"e": "",
"no": "jeg skjønner",
"en": "I understand",
"hook": "Short and friendly.",
"sub": "lang",
"noChild": true
},
{
"id": "hva mener du?",
"cat": "phrases",
"e": "",
"no": "hva mener du?",
"en": "what do you mean?",
"hook": "Mener = mean.",
"sub": "lang",
"noChild": true
},
{
"id": "kan du skrive det ned?",
"cat": "phrases",
"e": "",
"no": "kan du skrive det ned?",
"en": "can you write it down?",
"hook": "Skrive = write.",
"sub": "lang",
"noChild": true
},
{
"id": "kan du vise meg?",
"cat": "phrases",
"e": "",
"no": "kan du vise meg?",
"en": "can you show me?",
"hook": "Vise = show.",
"sub": "lang",
"noChild": true
},
{
"id": "hva heter det på norsk?",
"cat": "phrases",
"e": "",
"no": "hva heter det på norsk?",
"en": "what is it called in Norwegian?",
"hook": "Heter = is called.",
"sub": "lang",
"noChild": true
},
{
"id": "hvordan staves det?",
"cat": "phrases",
"e": "",
"no": "hvordan staves det?",
"en": "how is it spelled?",
"hook": "Staves = spelled.",
"sub": "lang",
"noChild": true
},
{
"id": "det stemmer",
"cat": "phrases",
"e": "",
"no": "det stemmer",
"en": "that's right",
"hook": "Stemmer = matches.",
"sub": "lang",
"noChild": true
},
{
"id": "hvor langt er det?",
"cat": "phrases",
"e": "",
"no": "hvor langt er det?",
"en": "how far is it?",
"hook": "Langt = far.",
"sub": "needs",
"noChild": true
},
{
"id": "hvilken vei?",
"cat": "phrases",
"e": "",
"no": "hvilken vei?",
"en": "which way?",
"hook": "Vei = way.",
"sub": "needs",
"noChild": true
},
{
"id": "jeg har gått meg bort",
"cat": "phrases",
"e": "",
"no": "jeg har gått meg bort",
"en": "I am lost",
"hook": "Literally 'I have walked myself away'.",
"sub": "needs",
"noChild": true
},
{
"id": "ring en lege!",
"cat": "phrases",
"e": "",
"no": "ring en lege!",
"en": "call a doctor!",
"hook": "Lege = doctor.",
"sub": "needs",
"noChild": true
},
{
"id": "har du …?",
"cat": "phrases",
"e": "",
"no": "har du …?",
"en": "do you have …?",
"hook": "Har = have.",
"sub": "needs",
"noChild": true
},
{
"id": "har dere …?",
"cat": "phrases",
"e": "",
"no": "har dere …?",
"en": "do you (all) have …?",
"hook": "Dere = you (plural).",
"sub": "needs",
"noChild": true
},
{
"id": "jeg ser bare",
"cat": "phrases",
"e": "",
"no": "jeg ser bare",
"en": "I'm just looking",
"hook": "Ser = see.",
"sub": "needs",
"noChild": true
},
{
"id": "når åpner det?",
"cat": "phrases",
"e": "",
"no": "når åpner det?",
"en": "when does it open?",
"hook": "Åpner = opens.",
"sub": "needs",
"noChild": true
},
{
"id": "når kommer bussen?",
"cat": "phrases",
"e": "",
"no": "når kommer bussen?",
"en": "when does the bus come?",
"hook": "Bussen = the bus.",
"sub": "needs",
"noChild": true
},
{
"id": "hvor mange?",
"cat": "phrases",
"e": "",
"no": "hvor mange?",
"en": "how many?",
"hook": "Mange = many.",
"sub": "needs",
"noChild": true
},
{
"id": "et øyeblikk",
"cat": "phrases",
"e": "",
"no": "et øyeblikk",
"en": "one moment",
"hook": "Øye-blikk: an eye-blink.",
"sub": "needs",
"noChild": true
},
{
"id": "bad:fanken",
"cat": "bad",
"e": "",
"no": "fanken",
"en": "dang / darn (mild)",
"hook": "Mild euphemism for faen; fine around most adults.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:herregud",
"cat": "bad",
"e": "",
"no": "herregud",
"en": "oh my God (mild)",
"hook": "Mild, very common; some find it blasphemous.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:jøss",
"cat": "bad",
"e": "",
"no": "jøss",
"en": "gosh (very mild)",
"hook": "Old-fashioned, sounds comic.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:jøsses",
"cat": "bad",
"e": "",
"no": "jøsses",
"en": "golly (very mild)",
"hook": "Harmless, a bit old-timey.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:bæsj",
"cat": "bad",
"e": "",
"no": "bæsj",
"en": "poop (mild)",
"hook": "Childish, not really a swear.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:pyse",
"cat": "bad",
"e": "",
"no": "pyse",
"en": "wimp (mild)",
"hook": "Mild insult for a scaredy-cat.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:dott",
"cat": "bad",
"e": "",
"no": "dott",
"en": "dolt (mild)",
"hook": "Mildly insulting, teasing.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:naut",
"cat": "bad",
"e": "",
"no": "naut",
"en": "dolt (mild)",
"hook": "Literally 'cattle'; a mild put-down.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:drite seg ut",
"cat": "bad",
"e": "",
"no": "drite seg ut",
"en": "to embarrass yourself (mild/medium)",
"hook": "Literally 'to shit yourself out'; very common.",
"sub": "mild",
"noChild": true
},
{
"id": "bad:dritbra",
"cat": "bad",
"e": "",
"no": "dritbra",
"en": "damn good (medium)",
"hook": "Drit- as an intensifier; positive, casual.",
"sub": "strong",
"noChild": true
},
{
"id": "bad:jækla",
"cat": "bad",
"e": "",
"no": "jækla",
"en": "damn (medium)",
"hook": "Spoken form of jævla; casual.",
"sub": "strong",
"noChild": true
},
{
"id": "bad:for helvete",
"cat": "bad",
"e": "",
"no": "for helvete",
"en": "for hell's sake (medium)",
"hook": "Medium-strength.",
"sub": "strong",
"noChild": true
},
{
"id": "bad:faen i helvete",
"cat": "bad",
"e": "",
"no": "faen i helvete",
"en": "f***ing hell (very strong)",
"hook": "Very strong, only among friends.",
"sub": "strong",
"noChild": true
},
{
"id": "bad:drita",
"cat": "bad",
"e": "",
"no": "drita",
"en": "wasted / drunk (medium)",
"hook": "Crude slang for very drunk.",
"sub": "strong",
"noChild": true
},
{
"id": "bad:drite",
"cat": "bad",
"e": "",
"no": "drite",
"en": "to shit (strong)",
"hook": "Crude verb.",
"sub": "strong",
"noChild": true
},
{
"id": "bad:bastard",
"cat": "bad",
"e": "",
"no": "bastard",
"en": "bastard (medium)",
"hook": "Same as English.",
"sub": "insult",
"noChild": true
},
{
"id": "bad:horunge",
"cat": "bad",
"e": "",
"no": "horunge",
"en": "bastard (very strong)",
"hook": "Very rude; avoid.",
"sub": "insult",
"noChild": true
},
{
"id": "bad:slappfisk",
"cat": "bad",
"e": "",
"no": "slappfisk",
"en": "slacker (mild)",
"hook": "Literally 'limp fish'; lazy person.",
"sub": "insult",
"noChild": true
},
{
"id": "bad:tryne",
"cat": "bad",
"e": "",
"no": "tryne",
"en": "snout / mug (medium)",
"hook": "Rude word for someone's face.",
"sub": "insult",
"noChild": true
},
{
"id": "bad:kjeft",
"cat": "bad",
"e": "",
"no": "kjeft",
"en": "trap / lip (medium)",
"hook": "Rude word for mouth; as in 'hold kjeft'.",
"sub": "insult",
"noChild": true
},
{
"id": "bad:ræv",
"cat": "bad",
"e": "",
"no": "ræv",
"en": "ass (strong)",
"hook": "Crude word for butt.",
"sub": "crude",
"noChild": true
},
{
"id": "bad:pupper",
"cat": "bad",
"e": "",
"no": "pupper",
"en": "boobs (medium)",
"hook": "Crude slang for breasts.",
"sub": "crude",
"noChild": true
},
{
"id": "bad:pule",
"cat": "bad",
"e": "",
"no": "pule",
"en": "to f*** (very strong)",
"hook": "Very crude verb.",
"sub": "crude",
"noChild": true
},
{
"id": "bad:runke",
"cat": "bad",
"e": "",
"no": "runke",
"en": "to jerk off (very strong)",
"hook": "Very crude.",
"sub": "crude",
"noChild": true
},
{
"id": "bli",
"cat": "verbs",
"e": "",
"no": "bli",
"en": "to become",
"hook": "Bli ≈ 'be': become.",
"sub": "core",
"noChild": true
},
{
"id": "dra",
"cat": "verbs",
"e": "",
"no": "dra",
"en": "to go / pull",
"hook": "Dra = pull or leave.",
"sub": "core"
},
{
"id": "la",
"cat": "verbs",
"e": "",
"no": "la",
"en": "to let",
"hook": "La: let it be.",
"sub": "core",
"noChild": true
},
{
"id": "burde",
"cat": "verbs",
"e": "",
"no": "burde",
"en": "should",
"hook": "Burde ≈ 'ought'.",
"sub": "core",
"noChild": true
},
{
"id": "tørre",
"cat": "verbs",
"e": "",
"no": "tørre",
"en": "to dare",
"hook": "Tørre ≈ 'dare'.",
"sub": "core",
"noChild": true
},
{
"id": "leve",
"cat": "verbs",
"e": "",
"no": "leve",
"en": "to live (be alive)",
"hook": "Leve ≈ 'live'.",
"sub": "core",
"noChild": true
},
{
"id": "dø",
"cat": "verbs",
"e": "",
"no": "dø",
"en": "to die",
"hook": "Dø ≈ 'die'.",
"sub": "core",
"noChild": true
},
{
"id": "rope",
"cat": "verbs",
"e": "",
"no": "rope",
"en": "to shout",
"hook": "Rope ≈ 'roar'.",
"sub": "talk"
},
{
"id": "hviske",
"cat": "verbs",
"e": "",
"no": "hviske",
"en": "to whisper",
"hook": "Hviske ≈ 'whisk': soft sound.",
"sub": "talk"
},
{
"id": "love",
"cat": "verbs",
"e": "",
"no": "love",
"en": "to promise",
"hook": "Love ≈ 'love' a vow.",
"sub": "talk",
"noChild": true
},
{
"id": "lyve",
"cat": "verbs",
"e": "",
"no": "lyve",
"en": "to lie (not truth)",
"hook": "Lyve ≈ 'lie'.",
"sub": "talk",
"noChild": true
},
{
"id": "fortelle",
"cat": "verbs",
"e": "",
"no": "fortelle",
"en": "to tell",
"hook": "Fortelle ≈ 'for-tell'.",
"sub": "talk",
"noChild": true
},
{
"id": "hate",
"cat": "verbs",
"e": "",
"no": "hate",
"en": "to hate",
"hook": "Hate ≈ 'hate'.",
"sub": "mind",
"noChild": true
},
{
"id": "håpe",
"cat": "verbs",
"e": "",
"no": "håpe",
"en": "to hope",
"hook": "Håpe ≈ 'hope'.",
"sub": "mind",
"noChild": true
},
{
"id": "drømme",
"cat": "verbs",
"e": "",
"no": "drømme",
"en": "to dream",
"hook": "Drømme ≈ 'dream'.",
"sub": "mind",
"noChild": true
},
{
"id": "bestemme",
"cat": "verbs",
"e": "",
"no": "bestemme",
"en": "to decide",
"hook": "Be-stemme: set the vote.",
"sub": "mind",
"noChild": true
},
{
"id": "velge",
"cat": "verbs",
"e": "",
"no": "velge",
"en": "to choose",
"hook": "Velge ≈ 'select'.",
"sub": "mind",
"noChild": true
},
{
"id": "oppdage",
"cat": "verbs",
"e": "",
"no": "oppdage",
"en": "to discover",
"hook": "Opp-dage: bring up.",
"sub": "mind",
"noChild": true
},
{
"id": "passe",
"cat": "verbs",
"e": "",
"no": "passe",
"en": "to fit / suit",
"hook": "Passe ≈ 'pass'/fit.",
"sub": "mind",
"noChild": true
},
{
"id": "trekke",
"cat": "verbs",
"e": "",
"no": "trekke",
"en": "to pull",
"hook": "Trekke ≈ 'trek'.",
"sub": "move"
},
{
"id": "bære",
"cat": "verbs",
"e": "",
"no": "bære",
"en": "to carry",
"hook": "Bære ≈ 'bear'.",
"sub": "move"
},
{
"id": "legge",
"cat": "verbs",
"e": "",
"no": "legge",
"en": "to lay / put",
"hook": "Legge ≈ 'lay'.",
"sub": "move"
},
{
"id": "sette",
"cat": "verbs",
"e": "",
"no": "sette",
"en": "to set / place",
"hook": "Sette ≈ 'set'.",
"sub": "move"
},
{
"id": "holde",
"cat": "verbs",
"e": "",
"no": "holde",
"en": "to hold",
"hook": "Holde ≈ 'hold'.",
"sub": "move"
},
{
"id": "slå",
"cat": "verbs",
"e": "",
"no": "slå",
"en": "to hit",
"hook": "Slå ≈ 'slay'.",
"sub": "move"
},
{
"id": "klemme",
"cat": "verbs",
"e": "",
"no": "klemme",
"en": "to hug / squeeze",
"hook": "Klemme ≈ 'clamp'.",
"sub": "move"
},
{
"id": "kysse",
"cat": "verbs",
"e": "",
"no": "kysse",
"en": "to kiss",
"hook": "Kysse ≈ 'kiss'.",
"sub": "move"
},
{
"id": "spille",
"cat": "verbs",
"e": "",
"no": "spille",
"en": "to play (game/music)",
"hook": "Spille ≈ 'spiel'.",
"sub": "daily"
},
{
"id": "vinne",
"cat": "verbs",
"e": "",
"no": "vinne",
"en": "to win",
"hook": "Vinne ≈ 'win'.",
"sub": "daily",
"noChild": true
},
{
"id": "tape",
"cat": "verbs",
"e": "",
"no": "tape",
"en": "to lose (a game)",
"hook": "Tape ≈ 'tap out'.",
"sub": "daily",
"noChild": true
},
{
"id": "feie",
"cat": "verbs",
"e": "",
"no": "feie",
"en": "to sweep",
"hook": "Feie: sweep with a broom.",
"sub": "daily"
},
{
"id": "pusse",
"cat": "verbs",
"e": "",
"no": "pusse",
"en": "to brush / polish",
"hook": "Pusse ≈ 'puss'.",
"sub": "daily"
},
{
"id": "skjære",
"cat": "verbs",
"e": "",
"no": "skjære",
"en": "to cut (slice)",
"hook": "Skjære ≈ 'shear'.",
"sub": "daily"
},
{
"id": "forbi",
"cat": "travel",
"e": "",
"no": "forbi",
"en": "past / by",
"hook": "Forbi: you walk past the bee.",
"sub": "dir",
"noChild": true
},
{
"id": "flyreise",
"cat": "travel",
"e": "",
"no": "flyreise",
"en": "flight",
"hook": "Fly + reise: a flying trip.",
"sub": "air",
"noChild": true
},
{
"id": "overnatting",
"cat": "travel",
"e": "",
"no": "overnatting",
"en": "overnight stay",
"hook": "Over + natt: over the night.",
"sub": "stay",
"noChild": true
},
{
"id": "Går dette toget til …?",
"cat": "travel",
"e": "",
"no": "Går dette toget til …?",
"en": "Does this train go to …?",
"hook": "Ask the conductor on the platform.",
"sub": "phr",
"noChild": true
},
{
"id": "tilbake",
"cat": "travel",
"e": "",
"no": "tilbake",
"en": "back",
"hook": "Til + bake: 'to back', you go back.",
"sub": "dir",
"noChild": true
},
{
"id": "flytog",
"cat": "travel",
"e": "",
"no": "flytog",
"en": "airport express train",
"hook": "Fly + tog: plane train.",
"sub": "transit",
"noChild": true
},
{
"id": "sikkerhetskontroll",
"cat": "travel",
"e": "",
"no": "sikkerhetskontroll",
"en": "security check",
"hook": "Sikkerhet + kontroll.",
"sub": "air",
"noChild": true
},
{
"id": "enkeltrom",
"cat": "travel",
"e": "",
"no": "enkeltrom",
"en": "single room",
"hook": "Enkelt + rom.",
"sub": "stay",
"noChild": true
},
{
"id": "Hvor lenge tar det?",
"cat": "travel",
"e": "",
"no": "Hvor lenge tar det?",
"en": "How long does it take?",
"hook": "Lenge = long, tar = takes.",
"sub": "phr",
"noChild": true
},
{
"id": "ved siden av",
"cat": "travel",
"e": "",
"no": "ved siden av",
"en": "next to",
"hook": "'Siden' hides the word side: on the side of.",
"sub": "dir",
"noChild": true
},
{
"id": "fartsgrense",
"cat": "travel",
"e": "",
"no": "fartsgrense",
"en": "speed limit",
"hook": "Fart = speed, grense = limit.",
"sub": "road",
"noChild": true
},
{
"id": "hurtigbåt",
"cat": "travel",
"e": "",
"no": "hurtigbåt",
"en": "express boat",
"hook": "Hurtig = quick, båt = boat.",
"sub": "transit",
"noChild": true
},
{
"id": "håndbagasje",
"cat": "travel",
"e": "",
"no": "håndbagasje",
"en": "carry-on bag",
"hook": "Hånd + bagasje: hand luggage.",
"sub": "air",
"noChild": true
},
{
"id": "nøkkelkort",
"cat": "travel",
"e": "",
"no": "nøkkelkort",
"en": "key card",
"hook": "Nøkkel + kort: key card.",
"sub": "stay",
"noChild": true
},
{
"id": "mellom",
"cat": "travel",
"e": "",
"no": "mellom",
"en": "between",
"hook": "Mellom: a mellow spot in the middle.",
"sub": "dir",
"noChild": true
},
{
"id": "ulykke",
"cat": "travel",
"e": "",
"no": "ulykke",
"en": "accident",
"hook": "U-lykke: un-luck.",
"sub": "road",
"noChild": true
},
{
"id": "billettautomat",
"cat": "travel",
"e": "",
"no": "billettautomat",
"en": "ticket machine",
"hook": "Billett + automat.",
"sub": "transit",
"noChild": true
},
{
"id": "visum",
"cat": "travel",
"e": "",
"no": "visum",
"en": "visa",
"hook": "Visum = visa.",
"sub": "air",
"noChild": true
},
{
"id": "Har dere ledige rom?",
"cat": "travel",
"e": "",
"no": "Har dere ledige rom?",
"en": "Do you have free rooms?",
"hook": "Ledig = free.",
"sub": "phr",
"noChild": true
},
{
"id": "foran",
"cat": "travel",
"e": "",
"no": "foran",
"en": "in front of",
"hook": "Foran ≈ 'for-an': the front.",
"sub": "dir",
"noChild": true
},
{
"id": "omvei",
"cat": "travel",
"e": "",
"no": "omvei",
"en": "detour",
"hook": "Om = around, vei = way.",
"sub": "road",
"noChild": true
},
{
"id": "månedskort",
"cat": "travel",
"e": "",
"no": "månedskort",
"en": "monthly pass",
"hook": "Måned = month, kort = card.",
"sub": "transit",
"noChild": true
},
{
"id": "mellomlanding",
"cat": "travel",
"e": "",
"no": "mellomlanding",
"en": "layover",
"hook": "Mellom + landing: between landings.",
"sub": "air",
"noChild": true
},
{
"id": "vandrerhjem",
"cat": "travel",
"e": "",
"no": "vandrerhjem",
"en": "hostel",
"hook": "Vandrer = wanderer, hjem = home.",
"sub": "stay"
},
{
"id": "Jeg har mistet bagasjen min",
"cat": "travel",
"e": "",
"no": "Jeg har mistet bagasjen min",
"en": "I lost my luggage",
"hook": "Mistet = missed/lost.",
"sub": "phr",
"noChild": true
},
{
"id": "adresse",
"cat": "travel",
"e": "",
"no": "adresse",
"en": "address",
"hook": "Adresse = address with an e on the end.",
"sub": "dir",
"noChild": true
},
{
"id": "veiarbeid",
"cat": "travel",
"e": "",
"no": "veiarbeid",
"en": "roadwork",
"hook": "Vei + arbeid: road work.",
"sub": "road",
"noChild": true
},
{
"id": "sete",
"cat": "travel",
"e": "",
"no": "sete",
"en": "seat",
"hook": "Sete ≈ 'seat'.",
"sub": "transit"
},
{
"id": "severdighet",
"cat": "travel",
"e": "",
"no": "severdighet",
"en": "sight / attraction",
"hook": "Se + verdig: worth seeing.",
"sub": "stay",
"noChild": true
},
{
"id": "Kan jeg parkere her?",
"cat": "travel",
"e": "",
"no": "Kan jeg parkere her?",
"en": "Can I park here?",
"hook": "Parkere = park.",
"sub": "phr",
"noChild": true
},
{
"id": "retning",
"cat": "travel",
"e": "",
"no": "retning",
"en": "direction",
"hook": "Retning: the right ning (way).",
"sub": "dir",
"noChild": true
},
{
"id": "parkere",
"cat": "travel",
"e": "",
"no": "parkere",
"en": "to park",
"hook": "Parkere = to park.",
"sub": "road",
"noChild": true
},
{
"id": "spor",
"cat": "travel",
"e": "",
"no": "spor",
"en": "track / platform",
"hook": "Spor ≈ 'spoor': the trail.",
"sub": "transit",
"noChild": true
},
{
"id": "kreditkort",
"cat": "shopping",
"e": "",
"no": "kreditkort",
"en": "credit card",
"hook": "Kreditt + kort.",
"sub": "money",
"noChild": true
},
{
"id": "gunstig",
"cat": "shopping",
"e": "",
"no": "gunstig",
"en": "good value",
"hook": "Gunstig = favorable price.",
"sub": "price",
"noChild": true
},
{
"id": "bærepose",
"cat": "shopping",
"e": "",
"no": "bærepose",
"en": "carrier bag",
"hook": "Bære + pose: carry bag.",
"sub": "buy",
"noChild": true
},
{
"id": "Er det på tilbud?",
"cat": "shopping",
"e": "",
"no": "Er det på tilbud?",
"en": "Is it on sale?",
"hook": "Tilbud = offer.",
"sub": "phr",
"noChild": true
},
{
"id": "minibank",
"cat": "shopping",
"e": "",
"no": "minibank",
"en": "ATM",
"hook": "Mini + bank: a tiny bank.",
"sub": "money",
"noChild": true
},
{
"id": "rimelig",
"cat": "shopping",
"e": "",
"no": "rimelig",
"en": "affordable",
"hook": "Rimelig ≈ 'reasonable'.",
"sub": "price",
"noChild": true
},
{
"id": "retur",
"cat": "shopping",
"e": "",
"no": "retur",
"en": "return",
"hook": "Retur = return.",
"sub": "buy",
"noChild": true
},
{
"id": "Kan jeg prøve den?",
"cat": "shopping",
"e": "",
"no": "Kan jeg prøve den?",
"en": "Can I try it on?",
"hook": "Prøve = try.",
"sub": "phr",
"noChild": true
},
{
"id": "Vipps",
"cat": "shopping",
"e": "",
"no": "Vipps",
"en": "Vipps (mobile payment)",
"hook": "Everyone in Norway pays with the Vipps app.",
"sub": "money",
"noChild": true
},
{
"id": "billigere",
"cat": "shopping",
"e": "",
"no": "billigere",
"en": "cheaper",
"hook": "Billig + ere: cheaper.",
"sub": "price",
"noChild": true
},
{
"id": "handle",
"cat": "shopping",
"e": "",
"no": "handle",
"en": "to shop",
"hook": "Handle: handle the goods.",
"sub": "buy",
"noChild": true
},
{
"id": "Jeg skal ha denne",
"cat": "shopping",
"e": "",
"no": "Jeg skal ha denne",
"en": "I'll have this one",
"hook": "Denne = this one.",
"sub": "phr",
"noChild": true
},
{
"id": "krone",
"cat": "shopping",
"e": "",
"no": "krone",
"en": "krone",
"hook": "Krone = crown, Norway's money.",
"sub": "money"
},
{
"id": "salg",
"cat": "shopping",
"e": "",
"no": "salg",
"en": "sale",
"hook": "Salg: a sale.",
"sub": "price",
"noChild": true
},
{
"id": "Kan du pakke den inn?",
"cat": "shopping",
"e": "",
"no": "Kan du pakke den inn?",
"en": "Can you wrap it?",
"hook": "Pakke inn = pack in.",
"sub": "phr",
"noChild": true
},
{
"id": "valuta",
"cat": "shopping",
"e": "",
"no": "valuta",
"en": "currency",
"hook": "Valuta ≈ 'value'.",
"sub": "money",
"noChild": true
},
{
"id": "vare",
"cat": "shopping",
"e": "",
"no": "vare",
"en": "item / product",
"hook": "Vare ≈ 'ware'.",
"sub": "price",
"noChild": true
},
{
"id": "Har dere dette i en annen farge?",
"cat": "shopping",
"e": "",
"no": "Har dere dette i en annen farge?",
"en": "Do you have this in another color?",
"hook": "Annen farge = another color.",
"sub": "phr",
"noChild": true
},
{
"id": "beløp",
"cat": "shopping",
"e": "",
"no": "beløp",
"en": "amount",
"hook": "Beløp: the amount to pay.",
"sub": "money",
"noChild": true
},
{
"id": "varer",
"cat": "shopping",
"e": "",
"no": "varer",
"en": "goods",
"hook": "Plural of vare: wares.",
"sub": "price",
"noChild": true
},
{
"id": "leketøysbutikk",
"cat": "shopping",
"e": "",
"no": "leketøysbutikk",
"en": "toy store",
"hook": "Leketøy (toys) + butikk.",
"sub": "shop",
"noChild": true
},
{
"id": "Beklager, vi har ikke det",
"cat": "shopping",
"e": "",
"no": "Beklager, vi har ikke det",
"en": "Sorry, we don't have it",
"hook": "Beklager = I regret.",
"sub": "phr",
"noChild": true
},
{
"id": "betaling",
"cat": "shopping",
"e": "",
"no": "betaling",
"en": "payment",
"hook": "Betaling = payment.",
"sub": "money",
"noChild": true
},
{
"id": "kvalitet",
"cat": "shopping",
"e": "",
"no": "kvalitet",
"en": "quality",
"hook": "Kvalitet = quality.",
"sub": "price",
"noChild": true
},
{
"id": "bruktbutikk",
"cat": "shopping",
"e": "",
"no": "bruktbutikk",
"en": "second-hand shop",
"hook": "Brukt = used.",
"sub": "shop",
"noChild": true
},
{
"id": "Jeg vil gjerne bytte denne",
"cat": "shopping",
"e": "",
"no": "Jeg vil gjerne bytte denne",
"en": "I'd like to exchange this",
"hook": "Gjerne = gladly.",
"sub": "phr",
"noChild": true
},
{
"id": "moms",
"cat": "shopping",
"e": "",
"no": "moms",
"en": "VAT",
"hook": "Moms = tax added to prices.",
"sub": "money",
"noChild": true
},
{
"id": "merke",
"cat": "shopping",
"e": "",
"no": "merke",
"en": "brand",
"hook": "Merke = mark, a brand mark.",
"sub": "price",
"noChild": true
},
{
"id": "slakter",
"cat": "shopping",
"e": "",
"no": "slakter",
"en": "butcher",
"hook": "Slakter: slaughter, the meat man.",
"sub": "shop",
"noChild": true
},
{
"id": "lån",
"cat": "shopping",
"e": "",
"no": "lån",
"en": "loan",
"hook": "Lån ≈ 'loan'.",
"sub": "money",
"noChild": true
},
{
"id": "kupong",
"cat": "shopping",
"e": "",
"no": "kupong",
"en": "coupon",
"hook": "Kupong = coupon.",
"sub": "price",
"noChild": true
},
{
"id": "disk",
"cat": "shopping",
"e": "",
"no": "disk",
"en": "counter",
"hook": "Disk ≈ disc-shaped counter.",
"sub": "shop",
"noChild": true
},
{
"id": "gjeld",
"cat": "shopping",
"e": "",
"no": "gjeld",
"en": "debt",
"hook": "Gjeld ≈ 'yield' owed.",
"sub": "money",
"noChild": true
},
{
"id": "medlemskort",
"cat": "shopping",
"e": "",
"no": "medlemskort",
"en": "membership card",
"hook": "Medlem = member, kort = card.",
"sub": "price",
"noChild": true
},
{
"id": "varehus",
"cat": "shopping",
"e": "",
"no": "varehus",
"en": "department store",
"hook": "Vare + hus: house of goods.",
"sub": "shop",
"noChild": true
},
{
"id": "rik",
"cat": "shopping",
"e": "",
"no": "rik",
"en": "rich",
"hook": "Rik ≈ rich.",
"sub": "money",
"noChild": true
},
{
"id": "utsolgt",
"cat": "shopping",
"e": "",
"no": "utsolgt",
"en": "sold out",
"hook": "Ut + solgt: out of sold.",
"sub": "price",
"noChild": true
},
{
"id": "fattig",
"cat": "shopping",
"e": "",
"no": "fattig",
"en": "poor",
"hook": "Fattig: fat-tee, an empty wallet.",
"sub": "money",
"noChild": true
},
{
"id": "på lager",
"cat": "shopping",
"e": "",
"no": "på lager",
"en": "in stock",
"hook": "Lager = stock, like a warehouse.",
"sub": "price",
"noChild": true
},
{
"id": "budsjett",
"cat": "shopping",
"e": "",
"no": "budsjett",
"en": "budget",
"hook": "Budsjett = budget.",
"sub": "money",
"noChild": true
},
{
"id": "vondt i halsen",
"cat": "health",
"e": "",
"no": "vondt i halsen",
"en": "sore throat",
"hook": "Hals = throat.",
"sub": "sick",
"noChild": true
},
{
"id": "salve",
"cat": "health",
"e": "",
"no": "salve",
"en": "ointment",
"hook": "Salve ≈ salve.",
"sub": "meds",
"noChild": true
},
{
"id": "akuttmottak",
"cat": "health",
"e": "",
"no": "akuttmottak",
"en": "emergency room",
"hook": "Akutt = acute, mottak = reception.",
"sub": "care",
"noChild": true
},
{
"id": "mosjon",
"cat": "health",
"e": "",
"no": "mosjon",
"en": "exercise",
"hook": "Mosjon = motion.",
"sub": "healthy",
"noChild": true
},
{
"id": "Det gjør vondt",
"cat": "health",
"e": "",
"no": "Det gjør vondt",
"en": "It hurts",
"hook": "Gjør = does, vondt = hurt.",
"sub": "phr",
"noChild": true
},
{
"id": "tett nese",
"cat": "health",
"e": "",
"no": "tett nese",
"en": "stuffy nose",
"hook": "Tett = tight, nese = nose.",
"sub": "sick",
"noChild": true
},
{
"id": "antibiotika",
"cat": "health",
"e": "",
"no": "antibiotika",
"en": "antibiotics",
"hook": "Antibiotika = antibiotics.",
"sub": "meds",
"noChild": true
},
{
"id": "kosthold",
"cat": "health",
"e": "",
"no": "kosthold",
"en": "diet",
"hook": "Kost + hold: food hold.",
"sub": "healthy",
"noChild": true
},
{
"id": "Han har vondt i øret",
"cat": "health",
"e": "",
"no": "Han har vondt i øret",
"en": "He has an earache",
"hook": "Øret = the ear.",
"sub": "phr",
"noChild": true
},
{
"id": "nyse",
"cat": "health",
"e": "",
"no": "nyse",
"en": "to sneeze",
"hook": "Nyse: new-seh, achoo!",
"sub": "sick",
"noChild": true
},
{
"id": "dose",
"cat": "health",
"e": "",
"no": "dose",
"en": "dose",
"hook": "Dose = dose.",
"sub": "meds",
"noChild": true
},
{
"id": "helse",
"cat": "health",
"e": "",
"no": "helse",
"en": "health",
"hook": "Helse ≈ health.",
"sub": "healthy",
"noChild": true
},
{
"id": "Jeg må kaste opp",
"cat": "health",
"e": "",
"no": "Jeg må kaste opp",
"en": "I'm going to throw up",
"hook": "Kaste opp = throw up.",
"sub": "phr",
"noChild": true
},
{
"id": "bivirkning",
"cat": "health",
"e": "",
"no": "bivirkning",
"en": "side effect",
"hook": "Bi = side, virkning = effect.",
"sub": "meds",
"noChild": true
},
{
"id": "barnelege",
"cat": "health",
"e": "",
"no": "barnelege",
"en": "pediatrician",
"hook": "Barn + lege: child doctor.",
"sub": "care",
"noChild": true
},
{
"id": "yoga",
"cat": "health",
"e": "",
"no": "yoga",
"en": "yoga",
"hook": "Yoga = yoga.",
"sub": "healthy",
"noChild": true
},
{
"id": "Hvor er apoteket?",
"cat": "health",
"e": "",
"no": "Hvor er apoteket?",
"en": "Where is the pharmacy?",
"hook": "Apoteket = the pharmacy.",
"sub": "phr",
"noChild": true
},
{
"id": "frysninger",
"cat": "health",
"e": "",
"no": "frysninger",
"en": "chills",
"hook": "Fryse = freeze.",
"sub": "sick",
"noChild": true
},
{
"id": "kapsel",
"cat": "health",
"e": "",
"no": "kapsel",
"en": "capsule",
"hook": "Kapsel = capsule.",
"sub": "meds",
"noChild": true
},
{
"id": "venterom",
"cat": "health",
"e": "",
"no": "venterom",
"en": "waiting room",
"hook": "Vente + rom: wait room.",
"sub": "care",
"noChild": true
},
{
"id": "håndsprit",
"cat": "health",
"e": "",
"no": "håndsprit",
"en": "hand sanitizer",
"hook": "Hånd + sprit: hand spirit.",
"sub": "healthy",
"noChild": true
},
{
"id": "Jeg trenger en ambulanse",
"cat": "health",
"e": "",
"no": "Jeg trenger en ambulanse",
"en": "I need an ambulance",
"hook": "Trenger = need.",
"sub": "phr",
"noChild": true
},
{
"id": "ørebetennelse",
"cat": "health",
"e": "",
"no": "ørebetennelse",
"en": "ear infection",
"hook": "Øre = ear, betennelse = infection.",
"sub": "sick",
"noChild": true
},
{
"id": "øyedråper",
"cat": "health",
"e": "",
"no": "øyedråper",
"en": "eye drops",
"hook": "Øye + dråper: eye drops.",
"sub": "meds",
"noChild": true
},
{
"id": "undersøkelse",
"cat": "health",
"e": "",
"no": "undersøkelse",
"en": "examination",
"hook": "Under + søke: look under.",
"sub": "care",
"noChild": true
},
{
"id": "gå tur",
"cat": "health",
"e": "",
"no": "gå tur",
"en": "to go for a walk",
"hook": "Gå + tur: go on a tour.",
"sub": "healthy",
"noChild": true
},
{
"id": "God bedring!",
"cat": "health",
"e": "",
"no": "God bedring!",
"en": "Get well soon!",
"hook": "Bedring = betterment.",
"sub": "phr",
"noChild": true
},
{
"id": "vannkopper",
"cat": "health",
"e": "",
"no": "vannkopper",
"en": "chickenpox",
"hook": "Vann + kopper: water pox.",
"sub": "sick",
"noChild": true
},
{
"id": "febernedsettende",
"cat": "health",
"e": "",
"no": "febernedsettende",
"en": "fever reducer",
"hook": "Feber + nedsettende: lowering fever.",
"sub": "meds",
"noChild": true
},
{
"id": "blodprøve",
"cat": "health",
"e": "",
"no": "blodprøve",
"en": "blood test",
"hook": "Blod + prøve: blood sample.",
"sub": "care",
"noChild": true
},
{
"id": "massasje",
"cat": "health",
"e": "",
"no": "massasje",
"en": "massage",
"hook": "Massasje = massage.",
"sub": "healthy",
"noChild": true
},
{
"id": "Jeg føler meg bedre",
"cat": "health",
"e": "",
"no": "Jeg føler meg bedre",
"en": "I feel better",
"hook": "Bedre = better.",
"sub": "phr",
"noChild": true
},
{
"id": "migrene",
"cat": "health",
"e": "",
"no": "migrene",
"en": "migraine",
"hook": "Migrene = migraine.",
"sub": "sick",
"noChild": true
},
{
"id": "paracet",
"cat": "health",
"e": "",
"no": "paracet",
"en": "Paracet (acetaminophen)",
"hook": "Paracet: the usual Norwegian painkiller.",
"sub": "meds",
"noChild": true
},
{
"id": "diagnose",
"cat": "health",
"e": "",
"no": "diagnose",
"en": "diagnosis",
"hook": "Diagnose = diagnosis.",
"sub": "care",
"noChild": true
},
{
"id": "perm",
"cat": "school",
"e": "",
"no": "perm",
"en": "binder",
"hook": "Perm: a permanent binder.",
"sub": "supplies",
"noChild": true
},
{
"id": "fag",
"cat": "school",
"e": "",
"no": "fag",
"en": "subject",
"hook": "Fag: a subject in school.",
"sub": "class",
"noChild": true
},
{
"id": "undervise",
"cat": "school",
"e": "",
"no": "undervise",
"en": "to teach",
"hook": "Under + vise: show.",
"sub": "learn",
"noChild": true
},
{
"id": "fridag",
"cat": "school",
"e": "",
"no": "fridag",
"en": "day off",
"hook": "Fri + dag: free day.",
"sub": "work",
"noChild": true
},
{
"id": "stilling",
"cat": "school",
"e": "",
"no": "stilling",
"en": "position",
"hook": "Stilling = a standing post.",
"sub": "career",
"noChild": true
},
{
"id": "Gjør leksene dine!",
"cat": "school",
"e": "",
"no": "Gjør leksene dine!",
"en": "Do your homework!",
"hook": "Leksene = the homework.",
"sub": "phr",
"noChild": true
},
{
"id": "blyantspisser",
"cat": "school",
"e": "",
"no": "blyantspisser",
"en": "pencil sharpener",
"hook": "Blyant + spisser: pencil pointer.",
"sub": "supplies",
"noChild": true
},
{
"id": "engelsk",
"cat": "school",
"e": "",
"no": "engelsk",
"en": "English",
"hook": "Engelsk = English.",
"sub": "class",
"noChild": true
},
{
"id": "øve",
"cat": "school",
"e": "",
"no": "øve",
"en": "to practice",
"hook": "Øve: a short 'uh' to practice.",
"sub": "learn",
"noChild": true
},
{
"id": "permisjon",
"cat": "school",
"e": "",
"no": "permisjon",
"en": "leave",
"hook": "Permisjon ≈ permission to be away.",
"sub": "work",
"noChild": true
},
{
"id": "ledig stilling",
"cat": "school",
"e": "",
"no": "ledig stilling",
"en": "job opening",
"hook": "Ledig = free, open.",
"sub": "career",
"noChild": true
},
{
"id": "Rekk opp hånden",
"cat": "school",
"e": "",
"no": "Rekk opp hånden",
"en": "Raise your hand",
"hook": "Rekk opp = reach up.",
"sub": "phr",
"noChild": true
},
{
"id": "ordbok",
"cat": "school",
"e": "",
"no": "ordbok",
"en": "dictionary",
"hook": "Ord + bok: word book.",
"sub": "supplies",
"noChild": true
},
{
"id": "naturfag",
"cat": "school",
"e": "",
"no": "naturfag",
"en": "science",
"hook": "Natur + fag: nature subject.",
"sub": "class",
"noChild": true
},
{
"id": "test",
"cat": "school",
"e": "",
"no": "test",
"en": "test",
"hook": "Test = test.",
"sub": "learn",
"noChild": true
},
{
"id": "heltid",
"cat": "school",
"e": "",
"no": "heltid",
"en": "full-time",
"hook": "Hel + tid: whole time.",
"sub": "career",
"noChild": true
},
{
"id": "Hva betyr dette?",
"cat": "school",
"e": "",
"no": "Hva betyr dette?",
"en": "What does this mean?",
"hook": "Betyr = means.",
"sub": "phr",
"noChild": true
},
{
"id": "globus",
"cat": "school",
"e": "",
"no": "globus",
"en": "globe",
"hook": "Globus = globe.",
"sub": "supplies"
},
{
"id": "samfunnsfag",
"cat": "school",
"e": "",
"no": "samfunnsfag",
"en": "social studies",
"hook": "Samfunn = society.",
"sub": "class",
"noChild": true
},
{
"id": "bestå",
"cat": "school",
"e": "",
"no": "bestå",
"en": "to pass",
"hook": "Bestå = to stand (the test).",
"sub": "learn",
"noChild": true
},
{
"id": "arbeid",
"cat": "school",
"e": "",
"no": "arbeid",
"en": "work",
"hook": "Arbeid ≈ 'arbite': work.",
"sub": "work",
"noChild": true
},
{
"id": "deltid",
"cat": "school",
"e": "",
"no": "deltid",
"en": "part-time",
"hook": "Del + tid: part time.",
"sub": "career",
"noChild": true
},
{
"id": "Hvordan staver du det?",
"cat": "school",
"e": "",
"no": "Hvordan staver du det?",
"en": "How do you spell that?",
"hook": "Staver = spell.",
"sub": "phr",
"noChild": true
},
{
"id": "atlas",
"cat": "school",
"e": "",
"no": "atlas",
"en": "atlas",
"hook": "Atlas = atlas.",
"sub": "supplies",
"noChild": true
},
{
"id": "historie",
"cat": "school",
"e": "",
"no": "historie",
"en": "history",
"hook": "Historie = history.",
"sub": "class",
"noChild": true
},
{
"id": "stryke",
"cat": "school",
"e": "",
"no": "stryke",
"en": "to fail",
"hook": "Stryke = strike out.",
"sub": "learn",
"noChild": true
},
{
"id": "yrke",
"cat": "school",
"e": "",
"no": "yrke",
"en": "profession",
"hook": "Yrke = profession.",
"sub": "work",
"noChild": true
},
{
"id": "oppsigelse",
"cat": "school",
"e": "",
"no": "oppsigelse",
"en": "resignation",
"hook": "Opp + si: say up.",
"sub": "career",
"noChild": true
},
{
"id": "Hva er leksa?",
"cat": "school",
"e": "",
"no": "Hva er leksa?",
"en": "What's the homework?",
"hook": "Leksa = the lesson.",
"sub": "phr",
"noChild": true
},
{
"id": "limstift",
"cat": "school",
"e": "",
"no": "limstift",
"en": "glue stick",
"hook": "Lim + stift: glue stick.",
"sub": "supplies",
"noChild": true
},
{
"id": "geografi",
"cat": "school",
"e": "",
"no": "geografi",
"en": "geography",
"hook": "Geografi = geography.",
"sub": "class",
"noChild": true
},
{
"id": "vikar",
"cat": "school",
"e": "",
"no": "vikar",
"en": "substitute",
"hook": "Vikar = vicar, who stands in.",
"sub": "work",
"noChild": true
},
{
"id": "pensjon",
"cat": "school",
"e": "",
"no": "pensjon",
"en": "pension",
"hook": "Pensjon = pension.",
"sub": "career",
"noChild": true
},
{
"id": "Jeg har møte nå",
"cat": "school",
"e": "",
"no": "Jeg har møte nå",
"en": "I have a meeting now",
"hook": "Nå = now.",
"sub": "phr",
"noChild": true
},
{
"id": "skriveblokk",
"cat": "school",
"e": "",
"no": "skriveblokk",
"en": "notepad",
"hook": "Skrive + blokk: write block.",
"sub": "supplies",
"noChild": true
},
{
"id": "skolegård",
"cat": "school",
"e": "",
"no": "skolegård",
"en": "schoolyard",
"hook": "Skole + gård: school yard.",
"sub": "class",
"noChild": true
},
{
"id": "høyskole",
"cat": "school",
"e": "",
"no": "høyskole",
"en": "college",
"hook": "Høy + skole: high school.",
"sub": "learn",
"noChild": true
},
{
"id": "lønnsøkning",
"cat": "school",
"e": "",
"no": "lønnsøkning",
"en": "raise",
"hook": "Lønn + økning: pay increase.",
"sub": "career",
"noChild": true
},
{
"id": "Jeg jobber hjemmefra",
"cat": "school",
"e": "",
"no": "Jeg jobber hjemmefra",
"en": "I work from home",
"hook": "Hjemmefra = from home.",
"sub": "phr",
"noChild": true
},
{
"id": "malebok",
"cat": "school",
"e": "",
"no": "malebok",
"en": "coloring book",
"hook": "Male = paint, bok = book.",
"sub": "supplies"
},
{
"id": "bokstav",
"cat": "school",
"e": "",
"no": "bokstav",
"en": "letter",
"hook": "Bok + stav: book stick.",
"sub": "class",
"noChild": true
}
];
ADD21.forEach(w => WORDS.push(w));

// ---------- BUSINESS set (2026-12-10) ----------
CATS.splice(CATS.findIndex(c => c.id === "school") + 1, 0, {"id": "business", "e": "💼", "no": "Forretning", "en": "Business", "desc": "Meetings, money, email and office life in Norwegian workplaces.", "noChild": true});
SUBS.business = [{"id": "office", "no": "Kontor og arbeidsplass", "en": "Office & workplace"}, {"id": "meet", "no": "Møter", "en": "Meetings"}, {"id": "mail", "no": "E-post og telefon", "en": "Email & phone"}, {"id": "money", "no": "Penger og økonomi", "en": "Money & finance"}, {"id": "deal", "no": "Avtaler og salg", "en": "Contracts & sales"}, {"id": "career", "no": "Jobb og karriere", "en": "Job & career"}, {"id": "phrase", "no": "Arbeidsfraser og kultur", "en": "Workplace phrases & culture"}];
const ADDBIZ = [
{
"id": "leder",
"cat": "business",
"e": "",
"no": "leder",
"en": "manager / leader",
"hook": "Leder = leader, almost.",
"sub": "office",
"noChild": true
},
{
"id": "avdeling",
"cat": "business",
"e": "",
"no": "avdeling",
"en": "department",
"hook": "Av-deling: 'divide-ling', a divided part.",
"sub": "office",
"noChild": true
},
{
"id": "firma",
"cat": "business",
"e": "",
"no": "firma",
"en": "company / firm",
"hook": "Same as 'firm'.",
"sub": "office",
"noChild": true
},
{
"id": "skrivebord",
"cat": "business",
"e": "",
"no": "skrivebord",
"en": "desk",
"hook": "Skrive = write, bord = table.",
"sub": "office",
"noChild": true
},
{
"id": "kontorstol",
"cat": "business",
"e": "",
"no": "kontorstol",
"en": "office chair",
"hook": "Kontor + stol (stool).",
"sub": "office",
"noChild": true
},
{
"id": "kopimaskin",
"cat": "business",
"e": "",
"no": "kopimaskin",
"en": "copier",
"hook": "Kopi = copy, maskin = machine.",
"sub": "office",
"noChild": true
},
{
"id": "agenda",
"cat": "business",
"e": "",
"no": "agenda",
"en": "agenda",
"hook": "Same as English.",
"sub": "meet",
"noChild": true
},
{
"id": "prosjektor",
"cat": "business",
"e": "",
"no": "prosjektor",
"en": "projector",
"hook": "Sounds like 'projector'.",
"sub": "meet",
"noChild": true
},
{
"id": "konferanse",
"cat": "business",
"e": "",
"no": "konferanse",
"en": "conference",
"hook": "Sounds like 'conference'.",
"sub": "meet",
"noChild": true
},
{
"id": "møterom",
"cat": "business",
"e": "",
"no": "møterom",
"en": "meeting room",
"hook": "Møte + rom (room).",
"sub": "meet",
"noChild": true
},
{
"id": "innspill",
"cat": "business",
"e": "",
"no": "innspill",
"en": "input / suggestion",
"hook": "Inn = in, spill = play: your play in the talk.",
"sub": "meet",
"noChild": true
},
{
"id": "forslag",
"cat": "business",
"e": "",
"no": "forslag",
"en": "proposal / suggestion",
"hook": "For-slag: something you 'strike' up for others.",
"sub": "meet",
"noChild": true
},
{
"id": "beslutning",
"cat": "business",
"e": "",
"no": "beslutning",
"en": "decision",
"hook": "Be-slutning ≈ 'conclusion'.",
"sub": "meet",
"noChild": true
},
{
"id": "oppsummering",
"cat": "business",
"e": "",
"no": "oppsummering",
"en": "summary",
"hook": "Opp = up, summering ≈ summing up.",
"sub": "meet",
"noChild": true
},
{
"id": "videresende",
"cat": "business",
"e": "",
"no": "videresende",
"en": "to forward",
"hook": "Videre = further, sende = send.",
"sub": "mail",
"noChild": true
},
{
"id": "innboks",
"cat": "business",
"e": "",
"no": "innboks",
"en": "inbox",
"hook": "Same as 'inbox'.",
"sub": "mail",
"noChild": true
},
{
"id": "regneark",
"cat": "business",
"e": "",
"no": "regneark",
"en": "spreadsheet",
"hook": "Regne = calculate, ark = sheet.",
"sub": "mail",
"noChild": true
},
{
"id": "dokument",
"cat": "business",
"e": "",
"no": "dokument",
"en": "document",
"hook": "Sounds like 'document'.",
"sub": "mail",
"noChild": true
},
{
"id": "signatur",
"cat": "business",
"e": "",
"no": "signatur",
"en": "signature",
"hook": "Sounds like 'signature'.",
"sub": "mail",
"noChild": true
},
{
"id": "hilsen",
"cat": "business",
"e": "",
"no": "hilsen",
"en": "regards / greeting",
"hook": "Sign-off: 'Med vennlig hilsen' = kind regards.",
"sub": "mail",
"noChild": true
},
{
"id": "med vennlig hilsen",
"cat": "business",
"e": "",
"no": "med vennlig hilsen",
"en": "kind regards",
"hook": "Med = with, vennlig = friendly, hilsen = greeting.",
"sub": "mail",
"noChild": true
},
{
"id": "ta kontakt",
"cat": "business",
"e": "",
"no": "ta kontakt",
"en": "get in touch",
"hook": "Ta = take, kontakt = contact.",
"sub": "mail",
"noChild": true
},
{
"id": "regnskap",
"cat": "business",
"e": "",
"no": "regnskap",
"en": "accounting",
"hook": "Regn = calculate, skap = shape/state.",
"sub": "money",
"noChild": true
},
{
"id": "faktura",
"cat": "business",
"e": "",
"no": "faktura",
"en": "invoice",
"hook": "Sounds like 'factor': bill for the work.",
"sub": "money",
"noChild": true
},
{
"id": "kostnad",
"cat": "business",
"e": "",
"no": "kostnad",
"en": "cost",
"hook": "Kost = cost, nad = -ness.",
"sub": "money",
"noChild": true
},
{
"id": "utgift",
"cat": "business",
"e": "",
"no": "utgift",
"en": "expense",
"hook": "Ut = out, gift = money given.",
"sub": "money",
"noChild": true
},
{
"id": "inntekt",
"cat": "business",
"e": "",
"no": "inntekt",
"en": "income",
"hook": "Inn = in, tekt = taken: what comes in.",
"sub": "money",
"noChild": true
},
{
"id": "fortjeneste",
"cat": "business",
"e": "",
"no": "fortjeneste",
"en": "profit",
"hook": "For-tjene = earn.",
"sub": "money",
"noChild": true
},
{
"id": "investering",
"cat": "business",
"e": "",
"no": "investering",
"en": "investment",
"hook": "Sounds like 'investing'.",
"sub": "money",
"noChild": true
},
{
"id": "rente",
"cat": "business",
"e": "",
"no": "rente",
"en": "interest (on money)",
"hook": "Rente: rent you pay on borrowed money.",
"sub": "money",
"noChild": true
},
{
"id": "leverandør",
"cat": "business",
"e": "",
"no": "leverandør",
"en": "supplier",
"hook": "Levere = deliver.",
"sub": "deal",
"noChild": true
},
{
"id": "produkt",
"cat": "business",
"e": "",
"no": "produkt",
"en": "product",
"hook": "Same as product.",
"sub": "deal",
"noChild": true
},
{
"id": "tjeneste",
"cat": "business",
"e": "",
"no": "tjeneste",
"en": "service",
"hook": "Tjene = serve.",
"sub": "deal",
"noChild": true
},
{
"id": "konkurrent",
"cat": "business",
"e": "",
"no": "konkurrent",
"en": "competitor",
"hook": "Sounds like 'concurrent', running alongside you.",
"sub": "deal",
"noChild": true
},
{
"id": "klage",
"cat": "business",
"e": "",
"no": "klage",
"en": "complaint",
"hook": "Klage ≈ 'clatter': a noisy complaint.",
"sub": "deal",
"noChild": true
},
{
"id": "søke",
"cat": "business",
"e": "",
"no": "søke",
"en": "to apply / to search",
"hook": "Søke ≈ 'seek'.",
"sub": "career",
"noChild": true
},
{
"id": "jobbintervju",
"cat": "business",
"e": "",
"no": "jobbintervju",
"en": "job interview",
"hook": "Jobb + intervju.",
"sub": "career",
"noChild": true
},
{
"id": "erfaring",
"cat": "business",
"e": "",
"no": "erfaring",
"en": "experience",
"hook": "Erfare = experience, learn by going.",
"sub": "career",
"noChild": true
},
{
"id": "utdanning",
"cat": "business",
"e": "",
"no": "utdanning",
"en": "education",
"hook": "Ut = out, danning = forming.",
"sub": "career",
"noChild": true
},
{
"id": "kompetanse",
"cat": "business",
"e": "",
"no": "kompetanse",
"en": "skills / competence",
"hook": "Sounds like 'competence'.",
"sub": "career",
"noChild": true
},
{
"id": "sluttvederlag",
"cat": "business",
"e": "",
"no": "sluttvederlag",
"en": "severance pay",
"hook": "Slutt = end, vederlag = payment.",
"sub": "career",
"noChild": true
},
{
"id": "praksis",
"cat": "business",
"e": "",
"no": "praksis",
"en": "internship / practice",
"hook": "Same root as 'practice'.",
"sub": "career",
"noChild": true
},
{
"id": "opplæring",
"cat": "business",
"e": "",
"no": "opplæring",
"en": "training",
"hook": "Opp = up, læring = learning.",
"sub": "career",
"noChild": true
},
{
"id": "forfremmelse",
"cat": "business",
"e": "",
"no": "forfremmelse",
"en": "promotion",
"hook": "For-fremme = move forward.",
"sub": "career",
"noChild": true
},
{
"id": "fellesferie",
"cat": "business",
"e": "",
"no": "fellesferie",
"en": "summer shutdown (July)",
"hook": "Felles = shared, ferie = holiday: all of Norway holidays together in July.",
"sub": "phrase",
"noChild": true
},
{
"id": "dugnad",
"cat": "business",
"e": "",
"no": "dugnad",
"en": "volunteer work day",
"hook": "A communal clean-up where everybody pitches in.",
"sub": "phrase",
"noChild": true
},
{
"id": "tillitskultur",
"cat": "business",
"e": "",
"no": "tillitskultur",
"en": "trust culture",
"hook": "Tillit = trust, kultur = culture: Norwegian bosses trust staff.",
"sub": "phrase",
"noChild": true
},
{
"id": "fleksitid",
"cat": "business",
"e": "",
"no": "fleksitid",
"en": "flextime",
"hook": "Fleksi = flexi, tid = time.",
"sub": "phrase",
"noChild": true
},
{
"id": "fri",
"cat": "business",
"e": "",
"no": "fri",
"en": "off work / free",
"hook": "Fri = free, as in 'free time'.",
"sub": "phrase",
"noChild": true
},
{
"id": "arbeidsmiljø",
"cat": "business",
"e": "",
"no": "arbeidsmiljø",
"en": "work environment",
"hook": "Arbeid + miljø (environment).",
"sub": "office",
"noChild": true
},
{
"id": "binders",
"cat": "business",
"e": "",
"no": "binders",
"en": "paper clip",
"hook": "Sounds like 'binder': it binds paper.",
"sub": "office",
"noChild": true
},
{
"id": "kontorlandskap",
"cat": "business",
"e": "",
"no": "kontorlandskap",
"en": "open-plan office",
"hook": "Kontor + landskap (landscape).",
"sub": "office",
"noChild": true
},
{
"id": "teamet",
"cat": "business",
"e": "",
"no": "teamet",
"en": "the team",
"hook": "Same as 'team'.",
"sub": "office",
"noChild": true
},
{
"id": "sak",
"cat": "business",
"e": "",
"no": "sak",
"en": "matter / issue",
"hook": "Sak = a 'sake', a thing at stake.",
"sub": "meet",
"noChild": true
},
{
"id": "diskusjon",
"cat": "business",
"e": "",
"no": "diskusjon",
"en": "discussion",
"hook": "Sounds like 'discussion'.",
"sub": "meet",
"noChild": true
},
{
"id": "ansvar",
"cat": "business",
"e": "",
"no": "ansvar",
"en": "responsibility",
"hook": "An = on, svar = answer: you answer for it.",
"sub": "meet",
"noChild": true
},
{
"id": "plan",
"cat": "business",
"e": "",
"no": "plan",
"en": "plan",
"hook": "Same as 'plan'.",
"sub": "meet",
"noChild": true
},
{
"id": "tidsplan",
"cat": "business",
"e": "",
"no": "tidsplan",
"en": "schedule / timeline",
"hook": "Tid = time, plan = plan.",
"sub": "meet",
"noChild": true
},
{
"id": "status",
"cat": "business",
"e": "",
"no": "status",
"en": "status",
"hook": "Same as 'status'.",
"sub": "meet",
"noChild": true
},
{
"id": "tilbakemelding",
"cat": "business",
"e": "",
"no": "tilbakemelding",
"en": "feedback",
"hook": "Tilbake = back, melding = message.",
"sub": "meet",
"noChild": true
},
{
"id": "samarbeid",
"cat": "business",
"e": "",
"no": "samarbeid",
"en": "collaboration",
"hook": "Sam = together, arbeid = work.",
"sub": "meet",
"noChild": true
},
{
"id": "e-postadresse",
"cat": "business",
"e": "",
"no": "e-postadresse",
"en": "email address",
"hook": "E-post + adresse.",
"sub": "mail",
"noChild": true
},
{
"id": "mottaker",
"cat": "business",
"e": "",
"no": "mottaker",
"en": "recipient",
"hook": "Motta = receive.",
"sub": "mail",
"noChild": true
},
{
"id": "avsender",
"cat": "business",
"e": "",
"no": "avsender",
"en": "sender",
"hook": "Av = from, sender = sender.",
"sub": "mail",
"noChild": true
},
{
"id": "emne",
"cat": "business",
"e": "",
"no": "emne",
"en": "subject (of email)",
"hook": "Emne = topic.",
"sub": "mail",
"noChild": true
},
{
"id": "tilgang",
"cat": "business",
"e": "",
"no": "tilgang",
"en": "access",
"hook": "Til = to, gang = going: a way in.",
"sub": "mail",
"noChild": true
},
{
"id": "oppdatere",
"cat": "business",
"e": "",
"no": "oppdatere",
"en": "to update",
"hook": "Opp-datere: bring up to date.",
"sub": "mail",
"noChild": true
},
{
"id": "økonomi",
"cat": "business",
"e": "",
"no": "økonomi",
"en": "economy / finances",
"hook": "Sounds like 'economy'.",
"sub": "money",
"noChild": true
},
{
"id": "aksje",
"cat": "business",
"e": "",
"no": "aksje",
"en": "share / stock",
"hook": "Aksje: your 'action' in the firm.",
"sub": "money",
"noChild": true
},
{
"id": "overføring",
"cat": "business",
"e": "",
"no": "overføring",
"en": "transfer",
"hook": "Over = across, føring = carrying.",
"sub": "money",
"noChild": true
},
{
"id": "refusjon",
"cat": "business",
"e": "",
"no": "refusjon",
"en": "refund / reimbursement",
"hook": "Sounds like 'refusion', money back.",
"sub": "money",
"noChild": true
},
{
"id": "gevinst",
"cat": "business",
"e": "",
"no": "gevinst",
"en": "gain / win",
"hook": "Ge = give, vinst = win.",
"sub": "money",
"noChild": true
},
{
"id": "verdi",
"cat": "business",
"e": "",
"no": "verdi",
"en": "value",
"hook": "Same as 'value'.",
"sub": "money",
"noChild": true
},
{
"id": "trekk",
"cat": "business",
"e": "",
"no": "trekk",
"en": "deduction",
"hook": "Trekk = pull, as pulled from pay.",
"sub": "money",
"noChild": true
},
{
"id": "utbytte",
"cat": "business",
"e": "",
"no": "utbytte",
"en": "dividend / yield",
"hook": "Ut = out, bytte = swap: what comes out.",
"sub": "money",
"noChild": true
},
{
"id": "lønnsslipp",
"cat": "business",
"e": "",
"no": "lønnsslipp",
"en": "pay slip",
"hook": "Lønn + slipp (slip).",
"sub": "money",
"noChild": true
},
{
"id": "skattemelding",
"cat": "business",
"e": "",
"no": "skattemelding",
"en": "tax return",
"hook": "Skatt + melding (notice).",
"sub": "money",
"noChild": true
},
{
"id": "vilkår",
"cat": "business",
"e": "",
"no": "vilkår",
"en": "terms and conditions",
"hook": "Vil = will, kår = conditions.",
"sub": "deal",
"noChild": true
},
{
"id": "fordel",
"cat": "business",
"e": "",
"no": "fordel",
"en": "advantage",
"hook": "For = for, del = share.",
"sub": "deal",
"noChild": true
},
{
"id": "ulempe",
"cat": "business",
"e": "",
"no": "ulempe",
"en": "disadvantage",
"hook": "U- = un-, lempe = ease: not easy.",
"sub": "deal",
"noChild": true
},
{
"id": "leveringstid",
"cat": "business",
"e": "",
"no": "leveringstid",
"en": "delivery time",
"hook": "Levering + tid.",
"sub": "deal",
"noChild": true
},
{
"id": "forretning",
"cat": "business",
"e": "",
"no": "forretning",
"en": "business / shop",
"hook": "For-retning = 'for-doing' of trade.",
"sub": "deal",
"noChild": true
},
{
"id": "ordre",
"cat": "business",
"e": "",
"no": "ordre",
"en": "order (sales)",
"hook": "Same as 'order'.",
"sub": "deal",
"noChild": true
},
{
"id": "ansettelse",
"cat": "business",
"e": "",
"no": "ansettelse",
"en": "hiring / employment",
"hook": "Ansette = hire.",
"sub": "career",
"noChild": true
},
{
"id": "referanse",
"cat": "business",
"e": "",
"no": "referanse",
"en": "reference",
"hook": "Same as 'reference'.",
"sub": "career",
"noChild": true
},
{
"id": "karriere",
"cat": "business",
"e": "",
"no": "karriere",
"en": "career",
"hook": "Sounds like 'career'.",
"sub": "career",
"noChild": true
},
{
"id": "prøvetid",
"cat": "business",
"e": "",
"no": "prøvetid",
"en": "probation period",
"hook": "Prøve = test, tid = time.",
"sub": "career",
"noChild": true
},
{
"id": "arbeidskontrakt",
"cat": "business",
"e": "",
"no": "arbeidskontrakt",
"en": "employment contract",
"hook": "Arbeid + kontrakt.",
"sub": "career",
"noChild": true
},
{
"id": "startdato",
"cat": "business",
"e": "",
"no": "startdato",
"en": "start date",
"hook": "Start + dato.",
"sub": "career",
"noChild": true
},
{
"id": "mentor",
"cat": "business",
"e": "",
"no": "mentor",
"en": "mentor",
"hook": "Same as 'mentor'.",
"sub": "career",
"noChild": true
},
{
"id": "kurs",
"cat": "business",
"e": "",
"no": "kurs",
"en": "course",
"hook": "Sounds like 'course'.",
"sub": "career",
"noChild": true
},
{
"id": "mulighet",
"cat": "business",
"e": "",
"no": "mulighet",
"en": "opportunity",
"hook": "Mulig = possible.",
"sub": "career",
"noChild": true
},
{
"id": "god jobb",
"cat": "business",
"e": "",
"no": "god jobb",
"en": "good job",
"hook": "God = good, jobb = job.",
"sub": "phrase",
"noChild": true
},
{
"id": "bra jobbet",
"cat": "business",
"e": "",
"no": "bra jobbet",
"en": "well done",
"hook": "Bra = good, jobbet = the job.",
"sub": "phrase",
"noChild": true
},
{
"id": "det haster",
"cat": "business",
"e": "",
"no": "det haster",
"en": "it's urgent",
"hook": "Haste = hurry.",
"sub": "phrase",
"noChild": true
},
{
"id": "regn med meg",
"cat": "business",
"e": "",
"no": "regn med meg",
"en": "count me in",
"hook": "Regn med = count on.",
"sub": "phrase",
"noChild": true
},
{
"id": "har du et øyeblikk?",
"cat": "business",
"e": "",
"no": "har du et øyeblikk?",
"en": "do you have a moment?",
"hook": "Øyeblikk = eye-blink.",
"sub": "phrase",
"noChild": true
},
{
"id": "jeg følger opp",
"cat": "business",
"e": "",
"no": "jeg følger opp",
"en": "I'll follow up",
"hook": "Følge = follow, opp = up.",
"sub": "phrase",
"noChild": true
},
{
"id": "å du hverandre",
"cat": "business",
"e": "",
"no": "å du hverandre",
"en": "to use first names",
"hook": "Nordic work culture: everyone, even bosses, says 'du'.",
"sub": "phrase",
"noChild": true
},
{
"id": "lunsjpause",
"cat": "business",
"e": "",
"no": "lunsjpause",
"en": "lunch break",
"hook": "Lunsj + pause: often a packed sandwich.",
"sub": "phrase",
"noChild": true
},
{
"id": "greit",
"cat": "business",
"e": "",
"no": "greit",
"en": "okay / fine",
"hook": "Used all day at work: 'greit!' = okay.",
"sub": "phrase",
"noChild": true
},
{
"id": "i orden",
"cat": "business",
"e": "",
"no": "i orden",
"en": "in order / all good",
"hook": "I = in, orden = order.",
"sub": "phrase",
"noChild": true
}
];
ADDBIZ.forEach(w => WORDS.push(w));
