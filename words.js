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
  ["animals","🦆","ærfugl","eider duck","Ær + fugl (bird): the sea duck whose soft down fills Norwegian duvets."],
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
const SUB_ASSIGN = [["tools", "skrutrekker", "hand"], ["tools", "hammer", "hand"], ["tools", "sag", "hand"], ["tools", "skiftenøkkel", "hand"], ["tools", "tang", "hand"], ["tools", "øks", "hand"], ["tools", "tollekniv", "hand"], ["tools", "meisel", "hand"], ["tools", "mutternøkkel", "hand"], ["tools", "unbrakonøkkel", "hand"], ["tools", "spett", "hand"], ["tools", "høvel", "hand"], ["tools", "skrutvinge", "hand"], ["tools", "slegge", "hand"], ["tools", "klubbe", "hand"], ["tools", "kniptang", "hand"], ["tools", "kubein", "hand"], ["tools", "rasp", "hand"], ["tools", "boremaskin", "power"], ["tools", "motorsag", "power"], ["tools", "fres", "power"], ["tools", "skjøteledning", "power"], ["tools", "ledning", "power"], ["tools", "spikerpistol", "power"], ["tools", "slipemaskin", "power"], ["tools", "vinkelsliper", "power"], ["tools", "hullsag", "power"], ["tools", "bor", "power"], ["tools", "limpistol", "power"], ["tools", "loddebolt", "power"], ["tools", "stikksag", "power"], ["tools", "skrue", "fix"], ["tools", "spiker", "fix"], ["tools", "mutter", "fix"], ["tools", "bolt", "fix"], ["tools", "tau", "fix"], ["tools", "kjetting", "fix"], ["tools", "lim", "paint"], ["tools", "pensel", "paint"], ["tools", "maling", "paint"], ["tools", "sandpapir", "paint"], ["tools", "teip", "paint"], ["tools", "gaffateip", "paint"], ["tools", "målebånd", "meas"], ["tools", "vater", "meas"], ["tools", "vinkelhake", "meas"], ["tools", "tommestokk", "meas"], ["tools", "verktøy", "meas"], ["tools", "verktøykasse", "meas"], ["tools", "stige", "meas"], ["tools", "arbeidsbenk", "meas"], ["tools", "skruestikke", "meas"], ["tools", "refleksvest", "safe"], ["tools", "vernebriller", "safe"], ["tools", "ørevern", "safe"], ["tools", "spade", "garden"], ["tools", "rive", "garden"], ["tools", "trillebår", "garden"], ["tools", "plenklipper", "garden"], ["tools", "hakke", "garden"], ["space", "planet", "planets"], ["space", "jorden", "planets"], ["space", "Mars", "planets"], ["space", "Saturn", "planets"], ["space", "Jupiter", "planets"], ["space", "Venus", "planets"], ["space", "Merkur", "planets"], ["space", "Uranus", "planets"], ["space", "Neptun", "planets"], ["space", "Pluto", "planets"], ["space", "dvergplanet", "planets"], ["space", "måne", "planets"], ["space", "fullmåne", "planets"], ["space", "solsystem", "planets"], ["space", "stjerne", "stars"], ["space", "sol", "stars"], ["space", "stjerneskudd", "stars"], ["space", "galakse", "stars"], ["space", "sort hull", "stars"], ["space", "Melkeveien", "stars"], ["space", "stjernebilde", "stars"], ["space", "univers", "stars"], ["space", "verdensrommet", "stars"], ["space", "stjernehimmel", "stars"], ["space", "kosmos", "stars"], ["space", "stjernetåke", "stars"], ["space", "lysår", "stars"], ["space", "stjernelys", "stars"], ["space", "komet", "phenom"], ["space", "asteroide", "phenom"], ["space", "meteor", "phenom"], ["space", "meteoritt", "phenom"], ["space", "krater", "phenom"], ["space", "solformørkelse", "phenom"], ["space", "måneformørkelse", "phenom"], ["space", "månelys", "phenom"], ["space", "solflekk", "phenom"], ["space", "bane", "phenom"], ["space", "tyngdekraft", "phenom"], ["space", "vektløshet", "phenom"], ["space", "atmosfære", "phenom"], ["space", "rakett", "craft"], ["space", "romskip", "craft"], ["space", "satellitt", "craft"], ["space", "nedtelling", "craft"], ["space", "romdrakt", "craft"], ["space", "romstasjon", "craft"], ["space", "romferd", "craft"], ["space", "romsonde", "craft"], ["space", "oppskyting", "craft"], ["space", "romkapsel", "craft"], ["space", "romferge", "craft"], ["space", "månelanding", "craft"], ["space", "rover", "craft"], ["space", "astronaut", "people"], ["space", "romvesen", "people"], ["space", "teleskop", "people"], ["space", "astronom", "people"], ["space", "observatorium", "people"], ["space", "kosmonaut", "people"], ["jul", "gløgg", "food"], ["jul", "pepperkake", "food"], ["jul", "risgrøt", "food"], ["jul", "ribbe", "food"], ["jul", "nøtter", "food"], ["jul", "mandarin", "food"], ["jul", "julekake", "food"], ["jul", "lussekatt", "food"], ["jul", "pinnekjøtt", "food"], ["jul", "lutefisk", "food"], ["jul", "medisterkaker", "food"], ["jul", "multekrem", "food"], ["jul", "marsipan", "food"], ["jul", "juleøl", "food"], ["jul", "brus", "food"], ["jul", "kransekake", "food"], ["jul", "sandkake", "food"], ["jul", "berlinerkrans", "food"], ["jul", "peppernøtter", "food"], ["jul", "pepperkakehus", "food"], ["jul", "juletre", "deco"], ["jul", "lys", "deco"], ["jul", "bjelle", "deco"], ["jul", "adventskrans", "deco"], ["jul", "lyslenke", "deco"], ["jul", "julepynt", "deco"], ["jul", "adventslys", "deco"], ["jul", "julenek", "deco"], ["jul", "julekule", "deco"], ["jul", "julegran", "deco"], ["jul", "julestjerne", "deco"], ["jul", "stjerne på treet", "deco"], ["jul", "julaften", "events"], ["jul", "god jul", "events"], ["jul", "julekalender", "events"], ["jul", "julemarked", "events"], ["jul", "julebord", "events"], ["jul", "julekort", "events"], ["jul", "julesang", "events"], ["jul", "julemiddag", "events"], ["jul", "førjul", "events"], ["jul", "juletid", "events"], ["jul", "juledag", "events"], ["jul", "romjul", "events"], ["jul", "juleferie", "events"], ["jul", "julebukk", "events"], ["jul", "gave", "gifts"], ["jul", "reinsdyr", "gifts"], ["jul", "tomten", "gifts"], ["jul", "pakkepapir", "gifts"], ["jul", "sløyfeband", "gifts"], ["jul", "ønskeliste", "gifts"], ["jul", "nissehue", "gifts"], ["jul", "slede", "gifts"], ["jul", "engel", "story"], ["jul", "krybbe", "story"], ["jul", "nyttår", "newyear"], ["jul", "nyttårsaften", "newyear"], ["jul", "fyrverkeri", "newyear"], ["jul", "godt nyttår!", "newyear"], ["daily", "hei", "greet"], ["daily", "god morgen", "greet"], ["daily", "god natt", "greet"], ["daily", "god kveld", "greet"], ["daily", "ha det", "greet"], ["daily", "hallo", "greet"], ["daily", "hei hei", "greet"], ["daily", "ha det bra", "greet"], ["daily", "takk for maten", "polite"], ["daily", "unnskyld", "polite"], ["daily", "vær så snill", "polite"], ["daily", "ja", "polite"], ["daily", "nei", "polite"], ["daily", "takk", "polite"], ["daily", "ja takk", "polite"], ["daily", "nei takk", "polite"], ["daily", "beklager", "polite"], ["daily", "ingen årsak", "polite"], ["daily", "selvfølgelig", "polite"], ["daily", "kanskje", "polite"], ["daily", "sikkert", "polite"], ["daily", "akkurat", "polite"], ["daily", "jeg forstår", "polite"], ["daily", "ikke noe problem", "polite"], ["daily", "bare bra", "talk"], ["daily", "jeg har det bra", "talk"], ["daily", "ikke så verst", "talk"], ["daily", "hva skjer?", "talk"], ["daily", "hva sa du?", "talk"], ["daily", "jeg trenger hjelp", "talk"], ["daily", "hjelp!", "talk"], ["daily", "jeg elsker deg", "talk"], ["daily", "kjempefint", "talk"], ["daily", "bursdag", "talk"], ["daily", "sove", "routine"], ["daily", "spise", "routine"], ["daily", "bade", "routine"], ["daily", "kle på deg", "routine"], ["daily", "vaske hendene", "routine"], ["daily", "pusse tennene", "routine"], ["daily", "drikke", "routine"], ["daily", "do", "routine"], ["daily", "rydde", "routine"], ["daily", "stå opp", "routine"], ["daily", "våkne", "routine"], ["daily", "forsiktig", "cmds"], ["daily", "kom hit", "cmds"], ["daily", "vent", "cmds"], ["daily", "se", "cmds"], ["daily", "høre", "cmds"], ["daily", "gå", "cmds"], ["daily", "kom igjen", "cmds"], ["daily", "stopp", "cmds"], ["daily", "mer", "cmds"], ["daily", "ferdig", "cmds"], ["daily", "se her", "cmds"], ["daily", "sitt", "cmds"], ["daily", "vent litt", "cmds"], ["daily", "nå", "time"], ["daily", "senere", "time"], ["daily", "snart", "time"], ["daily", "alltid", "time"], ["daily", "aldri", "time"], ["daily", "noen ganger", "time"], ["daily", "ofte", "time"], ["daily", "sjelden", "time"], ["feelings", "glad", "glad"], ["feelings", "fornøyd", "glad"], ["feelings", "stolt", "glad"], ["feelings", "morsom", "glad"], ["feelings", "spent", "glad"], ["feelings", "begeistret", "glad"], ["feelings", "lettet", "glad"], ["feelings", "heldig", "glad"], ["feelings", "glede", "glad"], ["feelings", "håp", "glad"], ["feelings", "koselig", "glad"], ["feelings", "forelsket", "glad"], ["feelings", "le", "glad"], ["feelings", "trygg", "glad"], ["feelings", "avslappet", "glad"], ["feelings", "rolig", "glad"], ["feelings", "tillit", "glad"], ["feelings", "lei seg", "trist"], ["feelings", "gråte", "trist"], ["feelings", "ensom", "trist"], ["feelings", "alene", "trist"], ["feelings", "sorg", "trist"], ["feelings", "skuffet", "trist"], ["feelings", "anger", "trist"], ["feelings", "kjeder meg", "trist"], ["feelings", "lei", "trist"], ["feelings", "kjedelig", "trist"], ["feelings", "sint", "sint"], ["feelings", "sur", "sint"], ["feelings", "irritert", "sint"], ["feelings", "sinne", "sint"], ["feelings", "sjalu", "sint"], ["feelings", "fornærmet", "sint"], ["feelings", "oppgitt", "sint"], ["feelings", "utålmodig", "sint"], ["feelings", "redd", "redd"], ["feelings", "nervøs", "redd"], ["feelings", "bekymret", "redd"], ["feelings", "bekymring", "redd"], ["feelings", "frykt", "redd"], ["feelings", "utrygg", "redd"], ["feelings", "stress", "redd"], ["feelings", "trøtt", "kropp"], ["feelings", "sulten", "kropp"], ["feelings", "tørst", "kropp"], ["feelings", "mett", "kropp"], ["feelings", "sliten", "kropp"], ["feelings", "våken", "kropp"], ["feelings", "varm", "kropp"], ["feelings", "vondt", "kropp"], ["feelings", "overrasket", "sinn"], ["feelings", "sjenert", "sinn"], ["feelings", "forvirret", "sinn"], ["feelings", "flau", "sinn"], ["feelings", "modig", "sinn"], ["feelings", "tålmodig", "sinn"], ["feelings", "mot", "sinn"], ["feelings", "ydmyk", "sinn"], ["feelings", "selvsikker", "sinn"], ["feelings", "usikker", "sinn"], ["feelings", "sårbar", "sinn"], ["food", "kylling", "kjott"], ["food", "fisk", "kjott"], ["food", "kjøtt", "kjott"], ["food", "laks", "kjott"], ["food", "kjøttkaker", "kjott"], ["food", "skinke", "kjott"], ["food", "torsk", "kjott"], ["food", "reker", "kjott"], ["food", "svinekjøtt", "kjott"], ["food", "oksekjøtt", "kjott"], ["food", "lam", "kjott"], ["food", "bacon", "kjott"], ["food", "ørret", "kjott"], ["food", "sild", "kjott"], ["food", "makrell", "kjott"], ["food", "spekemat", "kjott"], ["food", "pølse", "kjott"], ["food", "leverpostei", "kjott"], ["food", "kaviar", "kjott"], ["food", "gulrot", "gront"], ["food", "potet", "gront"], ["food", "tomat", "gront"], ["food", "agurk", "gront"], ["food", "løk", "gront"], ["food", "brokkoli", "gront"], ["food", "mais", "gront"], ["food", "salat", "gront"], ["food", "pepper", "gront"], ["food", "eple", "frukt"], ["food", "banan", "frukt"], ["food", "jordbær", "frukt"], ["food", "appelsin", "frukt"], ["food", "blåbær", "frukt"], ["food", "pære", "frukt"], ["food", "druer", "frukt"], ["food", "vannmelon", "frukt"], ["food", "sitron", "frukt"], ["food", "ost", "meieri"], ["food", "melk", "meieri"], ["food", "egg", "meieri"], ["food", "brunost", "meieri"], ["food", "yoghurt", "meieri"], ["food", "rømme", "meieri"], ["food", "brød", "brod"], ["food", "ris", "brod"], ["food", "nudler", "brod"], ["food", "pasta", "brod"], ["food", "knekkebrød", "brod"], ["food", "rundstykke", "brod"], ["food", "havregrøt", "brod"], ["food", "müsli", "brod"], ["food", "cornflakes", "brod"], ["food", "vann", "drikke"], ["food", "kakao", "drikke"], ["food", "saft", "drikke"], ["food", "kaffe", "drikke"], ["food", "te", "drikke"], ["food", "taco", "retter"], ["food", "pizza", "retter"], ["food", "matpakke", "retter"], ["food", "suppe", "retter"], ["food", "frokost", "retter"], ["food", "lapskaus", "retter"], ["food", "pålegg", "retter"], ["food", "iskrem", "retter"], ["food", "pannekake", "retter"], ["food", "hamburger", "retter"], ["tech", "datamaskin", "enheter"], ["tech", "telefon", "enheter"], ["tech", "skjerm", "enheter"], ["tech", "tastatur", "enheter"], ["tech", "mus", "enheter"], ["tech", "skriver", "enheter"], ["tech", "nettbrett", "enheter"], ["tech", "bærbar PC", "enheter"], ["tech", "smarttelefon", "enheter"], ["tech", "smartklokke", "enheter"], ["tech", "skanner", "enheter"], ["tech", "projektor", "enheter"], ["tech", "robot", "enheter"], ["tech", "drone", "enheter"], ["tech", "fjernkontroll", "enheter"], ["tech", "harddisk", "enheter"], ["tech", "minnepinne", "enheter"], ["tech", "mobilcover", "enheter"], ["tech", "maskinvare", "enheter"], ["tech", "kamera", "enheter"], ["tech", "lader", "strom"], ["tech", "batteri", "strom"], ["tech", "strøm", "strom"], ["tech", "kabel", "strom"], ["tech", "stikkontakt", "strom"], ["tech", "ladekabel", "strom"], ["tech", "ladeport", "strom"], ["tech", "strømbryter", "strom"], ["tech", "solenergi", "strom"], ["tech", "internett", "nett"], ["tech", "wifi", "nett"], ["tech", "trådløs", "nett"], ["tech", "nettverk", "nett"], ["tech", "nettside", "nett"], ["tech", "nettleser", "nett"], ["tech", "sky", "nett"], ["tech", "e-post", "nett"], ["tech", "melding", "nett"], ["tech", "søk", "nett"], ["tech", "ruter", "nett"], ["tech", "server", "nett"], ["tech", "vedlegg", "nett"], ["tech", "nedlasting", "nett"], ["tech", "opplasting", "nett"], ["tech", "app", "program"], ["tech", "oppdatering", "program"], ["tech", "programvare", "program"], ["tech", "fil", "program"], ["tech", "mappe", "program"], ["tech", "lagre", "program"], ["tech", "klikke", "program"], ["tech", "sikkerhetskopi", "program"], ["tech", "passord", "sikkerhet"], ["tech", "bruker", "sikkerhet"], ["tech", "konto", "sikkerhet"], ["tech", "brannmur", "sikkerhet"], ["tech", "virus", "sikkerhet"], ["tech", "lyd", "media"], ["tech", "spill", "media"], ["tech", "bilde", "media"], ["tech", "video", "media"], ["tech", "musikk", "media"], ["tech", "film", "media"], ["tech", "tv", "media"], ["tech", "radio", "media"], ["tech", "mikrofon", "media"], ["tech", "høyttaler", "media"], ["tech", "hodetelefoner", "media"], ["tech", "skjermbilde", "media"], ["love", "kjærlighet", "folelser"], ["love", "hjerte", "folelser"], ["love", "lykke", "folelser"], ["love", "omsorg", "folelser"], ["love", "takknemlig", "folelser"], ["love", "respekt", "folelser"], ["love", "tilgivelse", "folelser"], ["love", "savn", "folelser"], ["love", "omtanke", "folelser"], ["love", "hjertelig", "folelser"], ["love", "hygge", "folelser"], ["love", "jeg savner deg", "ord"], ["love", "du er fin", "ord"], ["love", "jeg er glad i deg", "ord"], ["love", "du er best", "ord"], ["love", "pappa elsker deg", "ord"], ["love", "mamma elsker deg", "ord"], ["love", "gutten min", "ord"], ["love", "jenta mi", "ord"], ["love", "jeg er stolt av deg", "ord"], ["love", "jeg tenker på deg", "ord"], ["love", "kjære", "ord"], ["love", "elskling", "ord"], ["love", "klem", "gester"], ["love", "kyss", "gester"], ["love", "god klem", "gester"], ["love", "holde hender", "gester"], ["love", "smil", "gester"], ["love", "kose", "gester"], ["love", "omfavne", "gester"], ["love", "kjærtegn", "gester"], ["love", "dele", "gester"], ["love", "ta vare på", "gester"], ["love", "støtte", "gester"], ["love", "glede deg", "gester"], ["love", "tilgi", "gester"], ["love", "elske", "gester"], ["love", "venn", "venner"], ["love", "bestevenn", "venner"], ["love", "vennskap", "venner"], ["love", "sammen", "venner"], ["love", "bryllup", "romantikk"], ["love", "ring", "romantikk"], ["love", "rose", "romantikk"], ["love", "forlovet", "romantikk"], ["love", "brud", "romantikk"], ["love", "brudgom", "romantikk"], ["love", "blomsterbukett", "romantikk"], ["love", "kjærlighetsbrev", "romantikk"], ["love", "gaveeske", "romantikk"], ["love", "overraskelse", "romantikk"], ["love", "kjæreste", "romantikk"], ["love", "snill", "egenskaper"], ["love", "vennlig", "egenskaper"], ["love", "omtenksom", "egenskaper"], ["love", "raus", "egenskaper"], ["love", "hjelpsom", "egenskaper"], ["love", "ærlig", "egenskaper"], ["love", "hyggelig", "egenskaper"], ["love", "ekte", "egenskaper"], ["kids", "barn", "kid"], ["kids", "gutt", "kid"], ["kids", "jente", "kid"], ["kids", "baby", "kid"], ["kids", "nyfødt", "kid"], ["kids", "spedbarn", "kid"], ["kids", "småbarn", "kid"], ["kids", "lekekamerat", "kid"], ["kids", "smokk", "gear"], ["kids", "bleie", "gear"], ["kids", "barnevogn", "gear"], ["kids", "tåteflaske", "gear"], ["kids", "bæresele", "gear"], ["kids", "rangle", "gear"], ["kids", "lekegrind", "gear"], ["kids", "tiss", "gear"], ["kids", "ball", "toys"], ["kids", "bamse", "toys"], ["kids", "dukke", "toys"], ["kids", "klosser", "toys"], ["kids", "puslespill", "toys"], ["kids", "leketøy", "toys"], ["kids", "kosedyr", "toys"], ["kids", "badeand", "toys"], ["kids", "lego", "toys"], ["kids", "dukkehus", "toys"], ["kids", "lekebil", "toys"], ["kids", "leke", "move"], ["kids", "hoppe", "move"], ["kids", "løpe", "move"], ["kids", "synge", "move"], ["kids", "danse", "move"], ["kids", "gjemsel", "move"], ["kids", "klatre", "move"], ["kids", "sykle", "move"], ["kids", "tegne", "create"], ["kids", "tegning", "create"], ["kids", "fargestifter", "create"], ["kids", "klistremerke", "create"], ["kids", "fingermaling", "create"], ["kids", "leire", "create"], ["kids", "perler", "create"], ["kids", "sang", "create"], ["kids", "ballong", "fun"], ["kids", "drage", "fun"], ["kids", "såpebobler", "fun"], ["kids", "godteri", "fun"], ["kids", "snømann", "fun"], ["kids", "spøkelse", "fun"], ["kids", "tryllekunst", "fun"], ["kids", "klovn", "fun"], ["kids", "eventyr", "fun"], ["kids", "tegnefilm", "fun"], ["kids", "sirkus", "fun"], ["kids", "tivoli", "fun"], ["kids", "lekeplass", "place"], ["kids", "sklie", "place"], ["kids", "vippe", "place"], ["kids", "sandkasse", "place"], ["kids", "trampoline", "place"], ["kids", "karusell", "place"], ["kids", "barnehage", "place"], ["family", "familie", "core"], ["family", "mamma", "core"], ["family", "pappa", "core"], ["family", "mor", "core"], ["family", "far", "core"], ["family", "foreldre", "core"], ["family", "sønn", "core"], ["family", "datter", "core"], ["family", "kjernefamilie", "core"], ["family", "tvillinger", "core"], ["family", "bror", "sib"], ["family", "søster", "sib"], ["family", "storebror", "sib"], ["family", "lillebror", "sib"], ["family", "storesøster", "sib"], ["family", "lillesøster", "sib"], ["family", "søsken", "sib"], ["family", "halvbror", "sib"], ["family", "halvsøster", "sib"], ["family", "bestefar", "grand"], ["family", "bestemor", "grand"], ["family", "besteforeldre", "grand"], ["family", "barnebarn", "grand"], ["family", "farmor", "grand"], ["family", "farfar", "grand"], ["family", "mormor", "grand"], ["family", "morfar", "grand"], ["family", "oldemor", "grand"], ["family", "oldefar", "grand"], ["family", "oldebarn", "grand"], ["family", "onkel", "ext"], ["family", "tante", "ext"], ["family", "fetter", "ext"], ["family", "kusine", "ext"], ["family", "niese", "ext"], ["family", "nevø", "ext"], ["family", "slekt", "ext"], ["family", "slektning", "ext"], ["family", "søskenbarn", "ext"], ["family", "slektstre", "ext"], ["family", "tremenning", "ext"], ["family", "svigermor", "inlaw"], ["family", "svigerfar", "inlaw"], ["family", "svigerdatter", "inlaw"], ["family", "svigersønn", "inlaw"], ["family", "svoger", "inlaw"], ["family", "svigerinne", "inlaw"], ["family", "svigerforeldre", "inlaw"], ["family", "svigerfamilie", "inlaw"], ["family", "stefar", "step"], ["family", "stemor", "step"], ["family", "stebarn", "step"], ["family", "adoptivbarn", "step"], ["family", "fosterbarn", "step"], ["family", "gudfar", "step"], ["family", "gudmor", "step"], ["family", "kone", "couple"], ["family", "mann", "couple"], ["family", "ektefelle", "couple"], ["family", "samboer", "couple"], ["people", "menneske", "general"], ["people", "folk", "general"], ["people", "gjest", "general"], ["people", "nabo", "general"], ["people", "turist", "general"], ["people", "voksen", "general"], ["people", "tenåring", "general"], ["people", "kunde", "general"], ["people", "lege", "public"], ["people", "tannlege", "public"], ["people", "sykepleier", "public"], ["people", "dyrlege", "public"], ["people", "fysioterapeut", "public"], ["people", "psykolog", "public"], ["people", "brannmann", "public"], ["people", "politi", "public"], ["people", "soldat", "public"], ["people", "vakt", "public"], ["people", "postbud", "public"], ["people", "konge", "public"], ["people", "dronning", "public"], ["people", "prest", "public"], ["people", "politiker", "public"], ["people", "snekker", "trades"], ["people", "elektriker", "trades"], ["people", "rørlegger", "trades"], ["people", "murer", "trades"], ["people", "mekaniker", "trades"], ["people", "maler", "trades"], ["people", "vaktmester", "trades"], ["people", "renholder", "trades"], ["people", "bonde", "trades"], ["people", "fisker", "trades"], ["people", "sjåfør", "trades"], ["people", "pilot", "trades"], ["people", "kokk", "service"], ["people", "baker", "service"], ["people", "servitør", "service"], ["people", "bartender", "service"], ["people", "frisør", "service"], ["people", "kasserer", "service"], ["people", "selger", "service"], ["people", "lærer", "school"], ["people", "elev", "school"], ["people", "student", "school"], ["people", "forsker", "school"], ["people", "rektor", "school"], ["people", "barnehagelærer", "school"], ["people", "bibliotekar", "school"], ["people", "trener", "school"], ["people", "sjef", "office"], ["people", "kollega", "office"], ["people", "sekretær", "office"], ["people", "advokat", "office"], ["people", "regnskapsfører", "office"], ["people", "ingeniør", "office"], ["people", "arkitekt", "office"], ["people", "programmerer", "office"], ["people", "tolk", "office"], ["people", "journalist", "office"], ["people", "kunstner", "arts"], ["people", "sanger", "arts"], ["people", "musiker", "arts"], ["people", "skuespiller", "arts"], ["people", "forfatter", "arts"], ["people", "fotograf", "arts"], ["places", "hus", "home"], ["places", "hjem", "home"], ["places", "hytte", "home"], ["places", "leilighet", "home"], ["places", "gård", "home"], ["places", "slott", "home"], ["places", "butikk", "shops"], ["places", "kafé", "shops"], ["places", "restaurant", "shops"], ["places", "apotek", "shops"], ["places", "bakeri", "shops"], ["places", "kiosk", "shops"], ["places", "supermarked", "shops"], ["places", "vaskeri", "shops"], ["places", "sykehus", "public"], ["places", "brannstasjon", "public"], ["places", "politistasjon", "public"], ["places", "legekontor", "public"], ["places", "rådhus", "public"], ["places", "kirke", "public"], ["places", "bibliotek", "public"], ["places", "skole", "public"], ["places", "postkontor", "public"], ["places", "bank", "public"], ["places", "fabrikk", "public"], ["places", "strand", "nature"], ["places", "fjord", "nature"], ["places", "øy", "nature"], ["places", "kyst", "nature"], ["places", "fyr", "nature"], ["places", "park", "nature"], ["places", "by", "town"], ["places", "gate", "town"], ["places", "torg", "town"], ["places", "sentrum", "town"], ["places", "landsby", "town"], ["places", "bro", "town"], ["places", "tunnel", "town"], ["places", "gågate", "town"], ["places", "busstopp", "town"], ["places", "parkeringsplass", "town"], ["places", "havn", "town"], ["places", "flyplass", "town"], ["places", "togstasjon", "town"], ["places", "bensinstasjon", "town"], ["places", "hotell", "town"], ["places", "dyrepark", "leisure"], ["places", "kino", "leisure"], ["places", "svømmehall", "leisure"], ["places", "museum", "leisure"], ["places", "stadion", "leisure"], ["places", "fotballbane", "leisure"], ["places", "treningssenter", "leisure"], ["places", "idrettshall", "leisure"], ["places", "Norge", "countries"], ["places", "Oslo", "countries"], ["places", "Sverige", "countries"], ["places", "Danmark", "countries"], ["places", "Bergen", "countries"], ["places", "Trondheim", "countries"], ["places", "USA", "countries"], ["things", "bil", "vehicles"], ["things", "sykkel", "vehicles"], ["things", "tog", "vehicles"], ["things", "buss", "vehicles"], ["things", "båt", "vehicles"], ["things", "fly", "vehicles"], ["things", "traktor", "vehicles"], ["things", "helikopter", "vehicles"], ["things", "lastebil", "vehicles"], ["things", "brannbil", "vehicles"], ["things", "ambulanse", "vehicles"], ["things", "motorsykkel", "vehicles"], ["things", "skip", "vehicles"], ["things", "bobil", "vehicles"], ["things", "moped", "vehicles"], ["things", "ubåt", "vehicles"], ["things", "snøscooter", "vehicles"], ["things", "campingvogn", "vehicles"], ["things", "dekk", "parts"], ["things", "ratt", "parts"], ["things", "bilsete", "parts"], ["things", "sykkelhjelm", "parts"], ["things", "sykkellås", "parts"], ["things", "stol", "home"], ["things", "seng", "home"], ["things", "dør", "home"], ["things", "vindu", "home"], ["things", "lampe", "home"], ["things", "klokke", "home"], ["things", "speil", "home"], ["things", "vase", "home"], ["things", "vifte", "home"], ["things", "kleshenger", "home"], ["things", "magnet", "home"], ["things", "nøkkel", "personal"], ["things", "paraply", "personal"], ["things", "tannbørste", "personal"], ["things", "briller", "personal"], ["things", "ryggsekk", "personal"], ["things", "koffert", "personal"], ["things", "veske", "personal"], ["things", "lommetørkle", "personal"], ["things", "kam", "personal"], ["things", "tannkrem", "personal"], ["things", "nøkkelring", "personal"], ["things", "lommelykt", "personal"], ["things", "saks", "personal"], ["things", "gitar", "personal"], ["things", "pakke", "containers"], ["things", "boks", "containers"], ["things", "flaske", "containers"], ["things", "kurv", "containers"], ["things", "eske", "containers"], ["things", "krukke", "containers"], ["things", "spann", "containers"], ["things", "avis", "misc"], ["things", "papir", "misc"], ["things", "hengelås", "misc"], ["things", "lås", "misc"], ["things", "skilt", "misc"], ["gods", "Odin", "gods"], ["gods", "Tor", "gods"], ["gods", "Loke", "gods"], ["gods", "Balder", "gods"], ["gods", "Ty", "gods"], ["gods", "Heimdall", "gods"], ["gods", "Brage", "gods"], ["gods", "Njord", "gods"], ["gods", "Frøy", "gods"], ["gods", "Ull", "gods"], ["gods", "Vidar", "gods"], ["gods", "Hød", "gods"], ["gods", "Forsete", "gods"], ["gods", "Vale", "gods"], ["gods", "Frigg", "goddesses"], ["gods", "Frøya", "goddesses"], ["gods", "Hel", "goddesses"], ["gods", "Idunn", "goddesses"], ["gods", "Skade", "goddesses"], ["gods", "Sif", "goddesses"], ["gods", "Eir", "goddesses"], ["gods", "Nanna", "goddesses"], ["gods", "Ran", "goddesses"], ["gods", "Yggdrasil", "realms"], ["gods", "Valhall", "realms"], ["gods", "Åsgard", "realms"], ["gods", "Midgard", "realms"], ["gods", "Bifrost", "realms"], ["gods", "Jotunheim", "realms"], ["gods", "Helheim", "realms"], ["gods", "Mimes brønn", "realms"], ["gods", "Vanaheim", "realms"], ["gods", "Alvheim", "realms"], ["gods", "Muspelheim", "realms"], ["gods", "Niflheim", "realms"], ["gods", "Ginnungagap", "realms"], ["gods", "Urds brønn", "realms"], ["gods", "Mjølner", "treasures"], ["gods", "Gungnir", "treasures"], ["gods", "Draupnir", "treasures"], ["gods", "Gjallarhorn", "treasures"], ["gods", "Brisingamen", "treasures"], ["gods", "Gleipnir", "treasures"], ["gods", "troll", "beings"], ["gods", "Ragnarok", "beings"], ["gods", "Norner", "beings"], ["gods", "Mimir", "beings"], ["gods", "Ymir", "beings"], ["gods", "Surt", "beings"], ["gods", "Ask og Embla", "beings"], ["gods", "Einherjer", "beings"], ["gods", "Ægir", "beings"], ["vikings", "langskip", "ships"], ["vikings", "knarr", "ships"], ["vikings", "Osebergskipet", "ships"], ["vikings", "Gokstadskipet", "ships"], ["vikings", "seile", "ships"], ["vikings", "ro", "ships"], ["vikings", "mast", "ships"], ["vikings", "seil", "ships"], ["vikings", "åre", "ships"], ["vikings", "anker", "ships"], ["vikings", "skjold", "arms"], ["vikings", "sverd", "arms"], ["vikings", "spyd", "arms"], ["vikings", "bue", "arms"], ["vikings", "brynje", "arms"], ["vikings", "stridsøks", "arms"], ["vikings", "viking", "people"], ["vikings", "jarl", "people"], ["vikings", "skald", "people"], ["vikings", "kriger", "people"], ["vikings", "berserk", "people"], ["vikings", "skjoldmøy", "people"], ["vikings", "trell", "people"], ["vikings", "hirdmann", "people"], ["vikings", "smed", "people"], ["vikings", "Leiv Eiriksson", "kings"], ["vikings", "Harald Hårfagre", "kings"], ["vikings", "Erik den røde", "kings"], ["vikings", "Olav Tryggvason", "kings"], ["vikings", "Olav den hellige", "kings"], ["vikings", "Ragnar Lodbrok", "kings"], ["vikings", "Ivar Beinløse", "kings"], ["vikings", "Harald Hardråde", "kings"], ["vikings", "Harald Blåtand", "kings"], ["vikings", "Knut den mektige", "kings"], ["vikings", "Gange-Rolf", "kings"], ["vikings", "Gorm den gamle", "kings"], ["vikings", "Sigurd Fåvnesbane", "kings"], ["vikings", "Lindisfarne", "places"], ["vikings", "Island", "places"], ["vikings", "Grønland", "places"], ["vikings", "Hedeby", "places"], ["vikings", "Birka", "places"], ["vikings", "Kaupang", "places"], ["vikings", "Jorvik", "places"], ["vikings", "Vinland", "places"], ["vikings", "L'Anse aux Meadows", "places"], ["vikings", "Normandie", "places"], ["vikings", "runer", "life"], ["vikings", "runestein", "life"], ["vikings", "ting", "life"], ["vikings", "langhus", "life"], ["vikings", "mjød", "life"], ["vikings", "sølv", "life"], ["vikings", "gull", "life"], ["vikings", "drikkehorn", "life"], ["vikings", "handel", "life"], ["vikings", "plyndring", "life"], ["vikings", "gravhaug", "life"], ["vikings", "skipsgrav", "life"], ["vikings", "blot", "life"], ["vikings", "kongsgård", "life"], ["creatures", "Sleipner", "norse"], ["creatures", "Fenrisulven", "norse"], ["creatures", "Hugin og Munin", "norse"], ["creatures", "Gullinbursti", "norse"], ["creatures", "Ratatosk", "norse"], ["creatures", "Nidhogg", "norse"], ["creatures", "nisse", "folk"], ["creatures", "huldra", "folk"], ["creatures", "nøkken", "folk"], ["creatures", "draug", "folk"], ["creatures", "fossegrim", "folk"], ["creatures", "skogsrå", "folk"], ["creatures", "vette", "folk"], ["creatures", "havfrue", "folk"], ["creatures", "lyktemann", "folk"], ["creatures", "dverger", "giants"], ["creatures", "alver", "giants"], ["creatures", "jotner", "giants"], ["creatures", "tusse", "giants"], ["creatures", "kjempe", "giants"], ["creatures", "rimtusse", "giants"], ["creatures", "trollunge", "giants"], ["creatures", "trollkjerring", "giants"], ["creatures", "Valkyrjer", "giants"], ["creatures", "Midgardsormen", "monsters"], ["creatures", "lindorm", "monsters"], ["creatures", "sjøorm", "monsters"], ["creatures", "gjenganger", "monsters"], ["creatures", "skrømt", "monsters"], ["creatures", "mare", "monsters"], ["creatures", "varulv", "monsters"], ["creatures", "uhyre", "monsters"], ["creatures", "heks", "monsters"], ["creatures", "vampyr", "monsters"], ["creatures", "kraken", "monsters"], ["creatures", "enhjørning", "monsters"], ["creatures", "fabeldyr", "monsters"], ["animals", "kjæledyr", "farm"], ["animals", "hund", "farm"], ["animals", "katt", "farm"], ["animals", "ku", "farm"], ["animals", "gris", "farm"], ["animals", "sau", "farm"], ["animals", "hest", "farm"], ["animals", "geit", "farm"], ["animals", "høne", "farm"], ["animals", "kanin", "farm"], ["animals", "okse", "farm"], ["animals", "kalv", "farm"], ["animals", "hane", "farm"], ["animals", "kalkun", "farm"], ["animals", "elg", "wild"], ["animals", "rev", "wild"], ["animals", "ulv", "wild"], ["animals", "isbjørn", "wild"], ["animals", "bjørn", "wild"], ["animals", "ekorn", "wild"], ["animals", "hare", "wild"], ["animals", "hjort", "wild"], ["animals", "bever", "wild"], ["animals", "grevling", "wild"], ["animals", "pinnsvin", "wild"], ["animals", "rådyr", "wild"], ["animals", "rotte", "wild"], ["animals", "hval", "sea"], ["animals", "sel", "sea"], ["animals", "krabbe", "sea"], ["animals", "delfin", "sea"], ["animals", "hai", "sea"], ["animals", "blekksprut", "sea"], ["animals", "lundefugl", "birds"], ["animals", "ugle", "birds"], ["animals", "and", "birds"], ["animals", "ærfugl", "birds"], ["animals", "fugl", "birds"], ["animals", "pingvin", "birds"], ["animals", "ørn", "birds"], ["animals", "kråke", "birds"], ["animals", "due", "birds"], ["animals", "måke", "birds"], ["animals", "svane", "birds"], ["animals", "gås", "birds"], ["animals", "spurv", "birds"], ["animals", "ravn", "birds"], ["animals", "sommerfugl", "bugs"], ["animals", "bie", "bugs"], ["animals", "edderkopp", "bugs"], ["animals", "snegle", "bugs"], ["animals", "maur", "bugs"], ["animals", "flue", "bugs"], ["animals", "mygg", "bugs"], ["animals", "marihøne", "bugs"], ["animals", "løve", "zoo"], ["animals", "elefant", "zoo"], ["animals", "ape", "zoo"], ["animals", "sjiraff", "zoo"], ["animals", "slange", "zoo"], ["animals", "skilpadde", "zoo"], ["animals", "tiger", "zoo"], ["animals", "sebra", "zoo"], ["animals", "flodhest", "zoo"], ["animals", "neshorn", "zoo"], ["animals", "kamel", "zoo"], ["animals", "kenguru", "zoo"], ["animals", "panda", "zoo"], ["animals", "krokodille", "zoo"], ["animals", "frosk", "zoo"], ["nature", "snø", "weather"], ["nature", "kald", "weather"], ["nature", "storm", "weather"], ["nature", "regn", "weather"], ["nature", "vind", "weather"], ["nature", "tåke", "weather"], ["nature", "lyn", "weather"], ["nature", "regnbue", "weather"], ["nature", "torden", "weather"], ["nature", "frost", "weather"], ["nature", "vær", "weather"], ["nature", "hagl", "weather"], ["nature", "sludd", "weather"], ["nature", "tordenvær", "weather"], ["nature", "dugg", "weather"], ["nature", "rim", "weather"], ["nature", "flom", "weather"], ["nature", "tørke", "weather"], ["nature", "skyet", "weather"], ["nature", "snøfnugg", "weather"], ["nature", "himmel", "sky"], ["nature", "vinter", "sky"], ["nature", "soloppgang", "sky"], ["nature", "vår", "sky"], ["nature", "sommer", "sky"], ["nature", "høst", "sky"], ["nature", "solskinn", "sky"], ["nature", "solstråle", "sky"], ["nature", "dagslys", "sky"], ["nature", "mørketid", "sky"], ["nature", "solnedgang", "sky"], ["nature", "daggry", "sky"], ["nature", "årstid", "sky"], ["nature", "nordlys", "sky"], ["nature", "hav", "water"], ["nature", "elv", "water"], ["nature", "innsjø", "water"], ["nature", "bølge", "water"], ["nature", "pytt", "water"], ["nature", "foss", "water"], ["nature", "bekk", "water"], ["nature", "sjø", "water"], ["nature", "bukt", "water"], ["nature", "dam", "water"], ["nature", "kilde", "water"], ["nature", "tjern", "water"], ["nature", "isbre", "water"], ["nature", "skog", "land"], ["nature", "fjell", "land"], ["nature", "stein", "land"], ["nature", "sand", "land"], ["nature", "dal", "land"], ["nature", "bakke", "land"], ["nature", "eng", "land"], ["nature", "vulkan", "land"], ["nature", "grotte", "land"], ["nature", "jordskjelv", "land"], ["nature", "jord", "land"], ["nature", "klippe", "land"], ["nature", "myr", "land"], ["nature", "åker", "land"], ["nature", "topp", "land"], ["nature", "natur", "land"], ["nature", "ild", "land"], ["nature", "oksygen", "land"], ["nature", "luft", "land"], ["nature", "gran", "plants"], ["nature", "blomst", "plants"], ["nature", "gress", "plants"], ["nature", "blad", "plants"], ["nature", "sopp", "plants"], ["nature", "bær", "plants"], ["nature", "rot", "plants"], ["nature", "bjørk", "plants"], ["nature", "furu", "plants"], ["nature", "mose", "plants"], ["nature", "gren", "plants"], ["nature", "kongle", "plants"], ["nature", "busk", "plants"], ["nature", "løvetann", "plants"], ["nature", "tulipan", "plants"], ["nature", "eik", "plants"], ["nature", "lyng", "plants"], ["nature", "frø", "plants"], ["nature", "knopp", "plants"], ["nature", "bark", "plants"], ["nature", "trestamme", "plants"], ["body", "skjegg", "head"], ["body", "hode", "head"], ["body", "øye", "head"], ["body", "øre", "head"], ["body", "nese", "head"], ["body", "munn", "head"], ["body", "tunge", "head"], ["body", "tann", "head"], ["body", "hår", "head"], ["body", "kinn", "head"], ["body", "hake", "head"], ["body", "panne", "head"], ["body", "ansikt", "head"], ["body", "leppe", "head"], ["body", "øyebryn", "head"], ["body", "kjeve", "head"], ["body", "pupill", "head"], ["body", "øyevipper", "head"], ["body", "øyelokk", "head"], ["body", "tannkjøtt", "head"], ["body", "nesebor", "head"], ["body", "hals", "head"], ["body", "mage", "torso"], ["body", "rygg", "torso"], ["body", "kropp", "torso"], ["body", "bryst", "torso"], ["body", "navle", "torso"], ["body", "midje", "torso"], ["body", "rumpe", "torso"], ["body", "hofte", "torso"], ["body", "hud", "torso"], ["body", "nakke", "torso"], ["body", "skulder", "arms"], ["body", "arm", "arms"], ["body", "albue", "arms"], ["body", "hånd", "arms"], ["body", "finger", "arms"], ["body", "tommel", "arms"], ["body", "negl", "arms"], ["body", "håndledd", "arms"], ["body", "håndflate", "arms"], ["body", "pekefinger", "arms"], ["body", "ringfinger", "arms"], ["body", "lillefinger", "arms"], ["body", "armhule", "arms"], ["body", "ben", "legs"], ["body", "kne", "legs"], ["body", "fot", "legs"], ["body", "tå", "legs"], ["body", "hæl", "legs"], ["body", "ankel", "legs"], ["body", "lår", "legs"], ["body", "legg", "legs"], ["body", "hjerne", "inside"], ["body", "lunge", "inside"], ["body", "tarm", "inside"], ["body", "nyre", "inside"], ["body", "lever", "inside"], ["body", "blod", "inside"], ["body", "skjelett", "inside"], ["body", "muskel", "inside"], ["body", "ledd", "inside"], ["body", "ribbein", "inside"], ["body", "ryggrad", "inside"], ["body", "puls", "inside"], ["body", "skalle", "inside"], ["colors", "rød", "basic"], ["colors", "blå", "basic"], ["colors", "gul", "basic"], ["colors", "grønn", "basic"], ["colors", "oransje", "basic"], ["colors", "lilla", "basic"], ["colors", "rosa", "basic"], ["colors", "brun", "basic"], ["colors", "svart", "basic"], ["colors", "hvit", "basic"], ["colors", "grå", "basic"], ["colors", "turkis", "basic"], ["colors", "farge", "basic"], ["colors", "fiolett", "basic"], ["colors", "beige", "basic"], ["colors", "fargerik", "basic"], ["colors", "lyseblå", "shades"], ["colors", "mørkeblå", "shades"], ["colors", "marineblå", "shades"], ["colors", "himmelblå", "shades"], ["colors", "lysegrå", "shades"], ["colors", "mørkegrå", "shades"], ["colors", "knallrød", "shades"], ["colors", "knallgul", "shades"], ["colors", "kremhvit", "shades"], ["colors", "lyserosa", "shades"], ["colors", "olivengrønn", "shades"], ["colors", "bordeaux", "shades"], ["colors", "mørkegrønn", "shades"], ["colors", "turkisgrønn", "shades"], ["colors", "lysegrønn", "shades"], ["colors", "mørk", "shades"], ["colors", "sirkel", "shapes"], ["colors", "firkant", "shapes"], ["colors", "trekant", "shapes"], ["colors", "rektangel", "shapes"], ["colors", "oval", "shapes"], ["colors", "stjerneform", "shapes"], ["colors", "hjerteform", "shapes"], ["colors", "kryss", "shapes"], ["colors", "diamant", "shapes"], ["colors", "halvmåne", "shapes"], ["colors", "linje", "shapes"], ["colors", "pil", "shapes"], ["colors", "terning", "solids"], ["colors", "kule", "solids"], ["colors", "sylinder", "solids"], ["colors", "kjegle", "solids"], ["colors", "pyramide", "solids"], ["colors", "stripe", "pattern"], ["colors", "prikk", "pattern"], ["colors", "stripete", "pattern"], ["colors", "rutete", "pattern"], ["colors", "prikkete", "pattern"], ["colors", "mønster", "pattern"], ["colors", "bølgete", "pattern"], ["colors", "rund", "look"], ["colors", "rett", "look"], ["colors", "buet", "look"], ["colors", "flat", "look"], ["colors", "spiss", "look"], ["colors", "gjennomsiktig", "look"], ["colors", "glitrende", "look"], ["colors", "kantet", "look"], ["numbers", "en", "tall"], ["numbers", "ett", "tall"], ["numbers", "to", "tall"], ["numbers", "tre", "tall"], ["numbers", "fire", "tall"], ["numbers", "fem", "tall"], ["numbers", "seks", "tall"], ["numbers", "syv", "tall"], ["numbers", "åtte", "tall"], ["numbers", "ni", "tall"], ["numbers", "ti", "tall"], ["numbers", "tjue", "tall"], ["numbers", "hundre", "tall"], ["numbers", "elleve", "tall"], ["numbers", "tolv", "tall"], ["numbers", "tretten", "tall"], ["numbers", "femten", "tall"], ["numbers", "tretti", "tall"], ["numbers", "tusen", "tall"], ["numbers", "tall", "tall"], ["numbers", "førti", "tall"], ["numbers", "femti", "tall"], ["numbers", "seksti", "tall"], ["numbers", "sytti", "tall"], ["numbers", "åtti", "tall"], ["numbers", "nitti", "tall"], ["numbers", "million", "tall"], ["numbers", "første", "rekke"], ["numbers", "andre", "rekke"], ["numbers", "tredje", "rekke"], ["numbers", "siste", "rekke"], ["numbers", "dobbel", "rekke"], ["numbers", "dusin", "rekke"], ["numbers", "mandag", "uke"], ["numbers", "tirsdag", "uke"], ["numbers", "onsdag", "uke"], ["numbers", "torsdag", "uke"], ["numbers", "fredag", "uke"], ["numbers", "lørdag", "uke"], ["numbers", "søndag", "uke"], ["numbers", "januar", "mnd"], ["numbers", "februar", "mnd"], ["numbers", "mars", "mnd"], ["numbers", "april", "mnd"], ["numbers", "mai", "mnd"], ["numbers", "juni", "mnd"], ["numbers", "juli", "mnd"], ["numbers", "august", "mnd"], ["numbers", "september", "mnd"], ["numbers", "oktober", "mnd"], ["numbers", "november", "mnd"], ["numbers", "desember", "mnd"], ["numbers", "time", "klokke"], ["numbers", "minutt", "klokke"], ["numbers", "sekund", "klokke"], ["numbers", "halv", "klokke"], ["numbers", "kvart", "klokke"], ["numbers", "morgen", "klokke"], ["numbers", "kveld", "klokke"], ["numbers", "natt", "klokke"], ["numbers", "ettermiddag", "klokke"], ["numbers", "i dag", "tid"], ["numbers", "i morgen", "tid"], ["numbers", "i går", "tid"], ["numbers", "uke", "tid"], ["numbers", "måned", "tid"], ["numbers", "år", "tid"], ["clothes", "jakke", "ytter"], ["clothes", "dunjakke", "ytter"], ["clothes", "frakk", "ytter"], ["clothes", "skalljakke", "ytter"], ["clothes", "vindjakke", "ytter"], ["clothes", "fleecejakke", "ytter"], ["clothes", "vinterjakke", "ytter"], ["clothes", "ullgenser", "topp"], ["clothes", "skjorte", "topp"], ["clothes", "genser", "topp"], ["clothes", "t-skjorte", "topp"], ["clothes", "ulltrøye", "topp"], ["clothes", "singlet", "topp"], ["clothes", "kardigan", "topp"], ["clothes", "hettegenser", "topp"], ["clothes", "bukse", "bunn"], ["clothes", "kjole", "bunn"], ["clothes", "skjørt", "bunn"], ["clothes", "shorts", "bunn"], ["clothes", "truse", "bunn"], ["clothes", "undertøy", "bunn"], ["clothes", "strømpebukse", "bunn"], ["clothes", "ullbukse", "bunn"], ["clothes", "sko", "fot"], ["clothes", "sokker", "fot"], ["clothes", "støvler", "fot"], ["clothes", "gummistøvler", "fot"], ["clothes", "sandaler", "fot"], ["clothes", "tøfler", "fot"], ["clothes", "joggesko", "fot"], ["clothes", "turstøvler", "fot"], ["clothes", "ullsokker", "fot"], ["clothes", "hansker", "tilbehor"], ["clothes", "lue", "tilbehor"], ["clothes", "votter", "tilbehor"], ["clothes", "skjerf", "tilbehor"], ["clothes", "hatt", "tilbehor"], ["clothes", "belte", "tilbehor"], ["clothes", "sløyfe", "tilbehor"], ["clothes", "pannebånd", "tilbehor"], ["clothes", "hårstrikk", "tilbehor"], ["clothes", "armbåndsur", "tilbehor"], ["clothes", "halskjede", "tilbehor"], ["clothes", "øredobb", "tilbehor"], ["clothes", "ringer", "tilbehor"], ["clothes", "caps", "tilbehor"], ["clothes", "slips", "tilbehor"], ["clothes", "bukseseler", "tilbehor"], ["clothes", "regntøy", "vaer"], ["clothes", "kjeledress", "vaer"], ["clothes", "pysj", "vaer"], ["clothes", "badedrakt", "vaer"], ["clothes", "regnjakke", "vaer"], ["clothes", "regnbukse", "vaer"], ["clothes", "flyverdress", "vaer"], ["clothes", "badehette", "vaer"], ["clothes", "badebukse", "vaer"], ["clothes", "bikini", "vaer"], ["clothes", "skidress", "vaer"], ["clothes", "klær", "deler"], ["clothes", "lomme", "deler"], ["clothes", "knapp", "deler"], ["clothes", "glidelås", "deler"], ["clothes", "smekke", "deler"], ["clothes", "hette", "deler"], ["home", "kjøkken", "rom"], ["home", "bad", "rom"], ["home", "stue", "rom"], ["home", "soverom", "rom"], ["home", "barnerom", "rom"], ["home", "gang", "rom"], ["home", "kjeller", "rom"], ["home", "loft", "rom"], ["home", "spisestue", "rom"], ["home", "sofa", "mobler"], ["home", "bord", "mobler"], ["home", "teppe", "mobler"], ["home", "pute", "mobler"], ["home", "dyne", "mobler"], ["home", "hylle", "mobler"], ["home", "gardin", "mobler"], ["home", "spisebord", "mobler"], ["home", "klesskap", "mobler"], ["home", "nattbord", "mobler"], ["home", "kommode", "mobler"], ["home", "bokhylle", "mobler"], ["home", "lenestol", "mobler"], ["home", "vekkerklokke", "mobler"], ["home", "kniv", "kjokken"], ["home", "tallerken", "kjokken"], ["home", "kopp", "kjokken"], ["home", "gaffel", "kjokken"], ["home", "skje", "kjokken"], ["home", "glass", "kjokken"], ["home", "gryte", "kjokken"], ["home", "vask", "kjokken"], ["home", "kjøkkenbenk", "kjokken"], ["home", "stekepanne", "kjokken"], ["home", "oppvaskmiddel", "kjokken"], ["home", "kjøleskap", "kjokken"], ["home", "komfyr", "kjokken"], ["home", "oppvaskmaskin", "kjokken"], ["home", "mikrobølgeovn", "kjokken"], ["home", "kaffetrakter", "kjokken"], ["home", "vannkoker", "kjokken"], ["home", "brødrister", "kjokken"], ["home", "dusj", "bad"], ["home", "toalett", "bad"], ["home", "badekar", "bad"], ["home", "håndkle", "bad"], ["home", "såpe", "bad"], ["home", "servant", "bad"], ["home", "toalettpapir", "bad"], ["home", "kran", "bad"], ["home", "hårføner", "bad"], ["home", "trapp", "hus"], ["home", "gulv", "hus"], ["home", "tak", "hus"], ["home", "vegg", "hus"], ["home", "peis", "hus"], ["home", "dørklokke", "hus"], ["home", "postkasse", "hus"], ["home", "knagg", "hus"], ["home", "dørmatte", "hus"], ["home", "lyspære", "hus"], ["home", "radiator", "hus"], ["home", "pipe", "hus"], ["home", "balkong", "hus"], ["home", "hage", "hage"], ["home", "hageslange", "hage"], ["home", "vannkanne", "hage"], ["home", "gjerde", "hage"], ["home", "terrasse", "hage"], ["home", "vaskemaskin", "hjelp"], ["home", "tørketrommel", "hjelp"], ["home", "strykejern", "hjelp"], ["home", "strykebrett", "hjelp"], ["home", "støvsuger", "hjelp"], ["home", "kost", "hjelp"], ["home", "mopp", "hjelp"], ["home", "bøtte", "hjelp"], ["home", "søppeldunk", "hjelp"], ["home", "brannslukker", "hjelp"], ["outdoors", "akebrett", "vinter"], ["outdoors", "ski", "vinter"], ["outdoors", "langrenn", "vinter"], ["outdoors", "skihopp", "vinter"], ["outdoors", "skistaver", "vinter"], ["outdoors", "skiløype", "vinter"], ["outdoors", "akebakke", "vinter"], ["outdoors", "snøball", "vinter"], ["outdoors", "skibakke", "vinter"], ["outdoors", "snowboard", "vinter"], ["outdoors", "ishockey", "vinter"], ["outdoors", "skitur", "vinter"], ["outdoors", "skøyter", "vinter"], ["outdoors", "svømme", "vann"], ["outdoors", "kano", "vann"], ["outdoors", "kajakk", "vann"], ["outdoors", "badeplass", "vann"], ["outdoors", "robåt", "vann"], ["outdoors", "seilbåt", "vann"], ["outdoors", "padle", "vann"], ["outdoors", "padleåre", "vann"], ["outdoors", "svømmevest", "vann"], ["outdoors", "fiske", "vann"], ["outdoors", "fiskestang", "vann"], ["outdoors", "fotball", "ball"], ["outdoors", "volleyball", "ball"], ["outdoors", "mål", "ball"], ["outdoors", "dommer", "ball"], ["outdoors", "håndball", "ball"], ["outdoors", "basketball", "ball"], ["outdoors", "tennis", "ball"], ["outdoors", "golf", "ball"], ["outdoors", "friluftsliv", "tur"], ["outdoors", "tur", "tur"], ["outdoors", "telt", "tur"], ["outdoors", "sovepose", "tur"], ["outdoors", "bål", "tur"], ["outdoors", "kvikklunsj", "tur"], ["outdoors", "kompass", "tur"], ["outdoors", "kart", "tur"], ["outdoors", "termos", "tur"], ["outdoors", "niste", "tur"], ["outdoors", "grill", "tur"], ["outdoors", "piknik", "tur"], ["outdoors", "hengekøye", "tur"], ["outdoors", "lykt", "tur"], ["outdoors", "sti", "tur"], ["outdoors", "fjelltur", "tur"], ["outdoors", "utsikt", "tur"], ["outdoors", "kikkert", "tur"], ["outdoors", "lommekniv", "tur"], ["outdoors", "fyrstikker", "tur"], ["outdoors", "sykkeltur", "tur"], ["outdoors", "vannflaske", "tur"], ["outdoors", "sparkesykkel", "lek"], ["outdoors", "gynge", "lek"], ["outdoors", "skateboard", "lek"], ["outdoors", "rulleskøyter", "lek"], ["outdoors", "hjelm", "utstyr"], ["outdoors", "solkrem", "utstyr"], ["outdoors", "solbriller", "utstyr"], ["baking", "mel", "ingr"], ["baking", "sukker", "ingr"], ["baking", "smør", "ingr"], ["baking", "gjær", "ingr"], ["baking", "vanilje", "ingr"], ["baking", "bakepulver", "ingr"], ["baking", "salt", "ingr"], ["baking", "rosiner", "ingr"], ["baking", "honning", "ingr"], ["baking", "kardemomme", "ingr"], ["baking", "mandel", "ingr"], ["baking", "hasselnøtter", "ingr"], ["baking", "valnøtter", "ingr"], ["baking", "kokosmel", "ingr"], ["baking", "sirup", "ingr"], ["baking", "tørrgjær", "ingr"], ["baking", "vaniljesukker", "ingr"], ["baking", "melis", "ingr"], ["baking", "krem", "ingr"], ["baking", "sjokolade", "ingr"], ["baking", "syltetøy", "ingr"], ["baking", "vaniljekrem", "ingr"], ["baking", "vaniljesaus", "ingr"], ["baking", "kanel", "ingr"], ["baking", "glasur", "ingr"], ["baking", "ovn", "tools"], ["baking", "kjevle", "tools"], ["baking", "vispe", "tools"], ["baking", "bakeform", "tools"], ["baking", "brødform", "tools"], ["baking", "kakeform", "tools"], ["baking", "bakeplate", "tools"], ["baking", "bakehansker", "tools"], ["baking", "kjøkkenvekt", "tools"], ["baking", "rørebolle", "tools"], ["baking", "bakepapir", "tools"], ["baking", "desiliter", "measure"], ["baking", "teskje", "measure"], ["baking", "spiseskje", "measure"], ["baking", "kake", "bakes"], ["baking", "bolle", "bakes"], ["baking", "vaffel", "bakes"], ["baking", "muffins", "bakes"], ["baking", "kanelbolle", "bakes"], ["baking", "lefse", "bakes"], ["baking", "kjeks", "bakes"], ["baking", "eplekake", "bakes"], ["baking", "fløtekake", "bakes"], ["baking", "sjokoladekake", "bakes"], ["baking", "lompe", "bakes"], ["baking", "kardemommeboller", "bakes"], ["baking", "sukkerbrød", "bakes"], ["baking", "kakestykke", "bakes"], ["baking", "deig", "method"], ["baking", "hevedeig", "method"], ["baking", "mørdeig", "method"], ["baking", "bake", "method"], ["baking", "røre", "method"], ["baking", "smake", "method"], ["baking", "søt", "method"], ["phrases", "ha en fin dag", "greet"], ["phrases", "vi ses!", "greet"], ["phrases", "god tur!", "greet"], ["phrases", "velkommen!", "greet"], ["phrases", "god helg!", "greet"], ["phrases", "sov godt", "greet"], ["phrases", "takk for sist", "greet"], ["phrases", "hvordan går det?", "greet"], ["phrases", "det går bra", "greet"], ["phrases", "hyggelig å møte deg", "greet"], ["phrases", "hyggelig å se deg", "greet"], ["phrases", "i like måte", "greet"], ["phrases", "samme til deg", "greet"], ["phrases", "bare hyggelig", "greet"], ["phrases", "tusen takk", "greet"], ["phrases", "vær så god", "greet"], ["phrases", "ta det rolig", "greet"], ["phrases", "gratulerer med dagen!", "wishes"], ["phrases", "lykke til!", "wishes"], ["phrases", "kos deg!", "wishes"], ["phrases", "skål!", "wishes"], ["phrases", "god bedring", "wishes"], ["phrases", "gratulerer", "wishes"], ["phrases", "jeg heter …", "intro"], ["phrases", "hva heter du?", "intro"], ["phrases", "hvor kommer du fra?", "intro"], ["phrases", "jeg kommer fra USA", "intro"], ["phrases", "jeg har en datter", "intro"], ["phrases", "jeg har en sønn", "intro"], ["phrases", "hvor bor du?", "intro"], ["phrases", "hvor gammel er du?", "intro"], ["phrases", "jeg lærer norsk", "intro"], ["phrases", "jeg snakker litt norsk", "intro"], ["phrases", "snakker du engelsk?", "lang"], ["phrases", "jeg forstår ikke", "lang"], ["phrases", "kan du gjenta?", "lang"], ["phrases", "snakk saktere, takk", "lang"], ["phrases", "hva betyr det?", "lang"], ["phrases", "hvordan sier man", "lang"], ["phrases", "hva er dette?", "lang"], ["phrases", "jeg vet ikke", "lang"], ["phrases", "hvor er toalettet?", "needs"], ["phrases", "hva koster det?", "needs"], ["phrases", "hva er klokka?", "needs"], ["phrases", "kan jeg få …?", "needs"], ["phrases", "jeg vil gjerne ha …", "needs"], ["phrases", "kan du hjelpe meg?", "needs"], ["phrases", "kan jeg få regningen?", "needs"], ["phrases", "kan jeg få vann?", "needs"], ["phrases", "jeg er sulten", "needs"], ["phrases", "jeg er tørst", "needs"], ["phrases", "jeg har det travelt", "needs"], ["phrases", "jeg liker det", "feel"], ["phrases", "jeg liker det ikke", "feel"], ["phrases", "er alt i orden?", "feel"], ["phrases", "det er greit", "feel"], ["phrases", "hva gjør du?", "feel"], ["phrases", "la oss gå", "kids"], ["phrases", "ikke gjør det", "kids"], ["phrases", "bra jobba", "kids"], ["bad", "pokker", "mild"], ["bad", "søren", "mild"], ["bad", "fillern", "mild"], ["bad", "fanden", "mild"], ["bad", "fandens", "mild"], ["bad", "skitt", "mild"], ["bad", "pingle", "mild"], ["bad", "kjeltring", "mild"], ["bad", "teit", "mild"], ["bad", "tulling", "mild"], ["bad", "søren klype!", "mild"], ["bad", "fy søren!", "mild"], ["bad", "pokker ta!", "mild"], ["bad", "drittvær", "mild"], ["bad", "faen", "strong"], ["bad", "helvete", "strong"], ["bad", "satan", "strong"], ["bad", "jævla", "strong"], ["bad", "føkk", "strong"], ["bad", "forbanna", "strong"], ["bad", "jævlig", "strong"], ["bad", "helvetes", "strong"], ["bad", "pissa", "strong"], ["bad", "drittlei", "strong"], ["bad", "pissfull", "strong"], ["bad", "dritt", "strong"], ["bad", "møkk", "strong"], ["bad", "drittsekk", "insult"], ["bad", "rasshøl", "insult"], ["bad", "dust", "insult"], ["bad", "tufs", "insult"], ["bad", "jævel", "insult"], ["bad", "tosk", "insult"], ["bad", "kødd", "insult"], ["bad", "drittunge", "insult"], ["bad", "tispe", "insult"], ["bad", "ludder", "insult"], ["bad", "dumskalle", "insult"], ["bad", "kjøtthue", "insult"], ["bad", "kjøter", "insult"], ["bad", "pakk", "insult"], ["bad", "hore", "insult"], ["bad", "idiot", "insult"], ["bad", "dumming", "insult"], ["bad", "kjerring", "insult"], ["bad", "hva faen?", "phrase"], ["bad", "fy faen!", "phrase"], ["bad", "faen ta deg!", "phrase"], ["bad", "dra til helvete!", "phrase"], ["bad", "hold kjeft!", "phrase"], ["bad", "for faen!", "phrase"], ["bad", "jeg driter i det", "phrase"], ["bad", "det var da som faen", "phrase"], ["bad", "din idiot!", "phrase"], ["bad", "faen heller!", "phrase"], ["bad", "helvete heller!", "phrase"], ["bad", "kyss meg i ræva!", "phrase"], ["bad", "kuk", "crude"], ["bad", "fitte", "crude"], ["bad", "knulle", "crude"], ["verbs", "være", "core"], ["verbs", "ha", "core"], ["verbs", "gjøre", "core"], ["verbs", "få", "core"], ["verbs", "ta", "core"], ["verbs", "gi", "core"], ["verbs", "kunne", "core"], ["verbs", "måtte", "core"], ["verbs", "skulle", "core"], ["verbs", "ville", "core"], ["verbs", "trenge", "core"], ["verbs", "hete", "core"], ["verbs", "bo", "core"], ["verbs", "lese", "talk"], ["verbs", "skrive", "talk"], ["verbs", "snakke", "talk"], ["verbs", "si", "talk"], ["verbs", "spørre", "talk"], ["verbs", "svare", "talk"], ["verbs", "ringe", "talk"], ["verbs", "sende", "talk"], ["verbs", "vise", "talk"], ["verbs", "invitere", "talk"], ["verbs", "lære", "mind"], ["verbs", "studere", "mind"], ["verbs", "forstå", "mind"], ["verbs", "vite", "mind"], ["verbs", "kjenne", "mind"], ["verbs", "tenke", "mind"], ["verbs", "tro", "mind"], ["verbs", "huske", "mind"], ["verbs", "glemme", "mind"], ["verbs", "like", "mind"], ["verbs", "føle", "mind"], ["verbs", "savne", "mind"], ["verbs", "smile", "mind"], ["verbs", "prøve", "mind"], ["verbs", "komme", "move"], ["verbs", "sitte", "move"], ["verbs", "stå", "move"], ["verbs", "ligge", "move"], ["verbs", "falle", "move"], ["verbs", "kjøre", "move"], ["verbs", "løfte", "move"], ["verbs", "kaste", "move"], ["verbs", "hente", "move"], ["verbs", "miste", "move"], ["verbs", "finne", "move"], ["verbs", "kjøpe", "daily"], ["verbs", "selge", "daily"], ["verbs", "betale", "daily"], ["verbs", "jobbe", "daily"], ["verbs", "bruke", "daily"], ["verbs", "lage", "daily"], ["verbs", "koke", "daily"], ["verbs", "steke", "daily"], ["verbs", "vaske", "daily"], ["verbs", "møte", "daily"], ["verbs", "besøke", "daily"], ["verbs", "bestille", "daily"], ["verbs", "vente", "daily"], ["verbs", "åpne", "daily"], ["verbs", "lukke", "daily"], ["verbs", "hjelpe", "daily"], ["verbs", "begynne", "daily"], ["verbs", "slutte", "daily"], ["travel", "venstre", "dir"], ["travel", "høyre", "dir"], ["travel", "rett fram", "dir"], ["travel", "sving til venstre", "dir"], ["travel", "sving til høyre", "dir"], ["travel", "hjørne", "dir"], ["travel", "nord", "dir"], ["travel", "sør", "dir"], ["travel", "øst", "dir"], ["travel", "vest", "dir"], ["travel", "nær", "dir"], ["travel", "langt", "dir"], ["travel", "her", "dir"], ["travel", "der", "dir"], ["travel", "rundkjøring", "road"], ["travel", "veikryss", "road"], ["travel", "vei", "road"], ["travel", "fortau", "road"], ["travel", "trafikklys", "road"], ["travel", "fotgjengerovergang", "road"], ["travel", "parkering", "road"], ["travel", "motorvei", "road"], ["travel", "bompenger", "road"], ["travel", "leiebil", "road"], ["travel", "førerkort", "road"], ["travel", "ladestasjon", "road"], ["travel", "kø", "road"], ["travel", "sykkelbane", "road"], ["travel", "billett", "transit"], ["travel", "enkeltbillett", "transit"], ["travel", "returbillett", "transit"], ["travel", "rutetabell", "transit"], ["travel", "holdeplass", "transit"], ["travel", "perrong", "transit"], ["travel", "avgang", "transit"], ["travel", "ankomst", "transit"], ["travel", "forsinket", "transit"], ["travel", "trikk", "transit"], ["travel", "T-bane", "transit"], ["travel", "ferge", "transit"], ["travel", "drosje", "transit"], ["travel", "pass", "air"], ["travel", "bagasje", "air"], ["travel", "innsjekking", "air"], ["travel", "utgang", "air"], ["travel", "boardingkort", "air"], ["travel", "toll", "air"], ["travel", "grense", "air"], ["travel", "dobbeltrom", "stay"], ["travel", "resepsjon", "stay"], ["travel", "sjekke ut", "stay"], ["travel", "turistinformasjon", "stay"], ["travel", "reservasjon", "stay"], ["travel", "ferie", "stay"], ["travel", "reise", "stay"], ["travel", "stengt", "stay"], ["travel", "åpent", "stay"], ["travel", "heis", "stay"], ["travel", "rolltrapp", "stay"], ["travel", "inngang", "stay"], ["travel", "hvor er …?", "phr"], ["travel", "hvordan kommer jeg til …?", "phr"], ["travel", "er det langt?", "phr"], ["travel", "en billett til …, takk", "phr"], ["travel", "når går neste tog?", "phr"], ["travel", "kan du vise meg på kartet?", "phr"], ["shopping", "penger", "money"], ["shopping", "kontanter", "money"], ["shopping", "bankkort", "money"], ["shopping", "mynt", "money"], ["shopping", "seddel", "money"], ["shopping", "veksle", "money"], ["shopping", "lommebok", "money"], ["shopping", "sparegris", "money"], ["shopping", "spare", "money"], ["shopping", "skatt", "money"], ["shopping", "regning", "money"], ["shopping", "lønn", "money"], ["shopping", "vekslepenger", "money"], ["shopping", "avgift", "money"], ["shopping", "pant", "money"], ["shopping", "pris", "price"], ["shopping", "billig", "price"], ["shopping", "dyr", "price"], ["shopping", "rabatt", "price"], ["shopping", "tilbud", "price"], ["shopping", "gratis", "price"], ["shopping", "utsalg", "price"], ["shopping", "gavekort", "price"], ["shopping", "garanti", "price"], ["shopping", "åpningstider", "shop"], ["shopping", "åpen", "shop"], ["shopping", "dagligvare", "shop"], ["shopping", "matbutikk", "shop"], ["shopping", "kjøpesenter", "shop"], ["shopping", "nettbutikk", "shop"], ["shopping", "frysedisk", "shop"], ["shopping", "kundeservice", "shop"], ["shopping", "kasse", "shop"], ["shopping", "prøverom", "shop"], ["shopping", "kvittering", "buy"], ["shopping", "handlekurv", "buy"], ["shopping", "handlevogn", "buy"], ["shopping", "pose", "buy"], ["shopping", "størrelse", "buy"], ["shopping", "liten", "buy"], ["shopping", "stor", "buy"], ["shopping", "middels", "buy"], ["shopping", "handleliste", "buy"], ["shopping", "vekt", "buy"], ["shopping", "handlenett", "buy"], ["shopping", "bytte", "buy"], ["shopping", "levering", "buy"], ["shopping", "Har du ...?", "phr"], ["shopping", "Hvor mye koster det?", "phr"], ["shopping", "Jeg tar den", "phr"], ["shopping", "Kan jeg betale med kort?", "phr"], ["shopping", "Kan jeg få en pose?", "phr"], ["shopping", "Kan jeg hjelpe deg?", "phr"], ["shopping", "Jeg bare ser", "phr"], ["shopping", "Det er for dyrt", "phr"], ["shopping", "Har du mindre?", "phr"], ["shopping", "Har du større?", "phr"], ["shopping", "Betaler du kontant?", "phr"], ["shopping", "Vil du ha kvittering?", "phr"], ["shopping", "takk for hjelpen", "phr"], ["health", "syk", "sick"], ["health", "frisk", "sick"], ["health", "feber", "sick"], ["health", "forkjølelse", "sick"], ["health", "hoste", "sick"], ["health", "snørr", "sick"], ["health", "influensa", "sick"], ["health", "magesyke", "sick"], ["health", "oppkast", "sick"], ["health", "diaré", "sick"], ["health", "forstoppelse", "sick"], ["health", "utslett", "sick"], ["health", "allergi", "sick"], ["health", "smerte", "sick"], ["health", "hodepine", "sick"], ["health", "vondt i magen", "sick"], ["health", "tannpine", "sick"], ["health", "svimmel", "sick"], ["health", "blødning", "sick"], ["health", "brannskade", "sick"], ["health", "brudd", "sick"], ["health", "sår", "sick"], ["health", "hodelus", "sick"], ["health", "blodtrykk", "sick"], ["health", "resept", "meds"], ["health", "medisin", "meds"], ["health", "tablett", "meds"], ["health", "smertestillende", "meds"], ["health", "hostesaft", "meds"], ["health", "plaster", "meds"], ["health", "bandasje", "meds"], ["health", "termometer", "meds"], ["health", "vaksine", "meds"], ["health", "sprøyte", "meds"], ["health", "drops", "meds"], ["health", "øredråper", "meds"], ["health", "nesespray", "meds"], ["health", "kald kompress", "meds"], ["health", "lusekam", "meds"], ["health", "munnbind", "meds"], ["health", "legevakt", "care"], ["health", "fastlege", "care"], ["health", "time hos legen", "care"], ["health", "førstehjelp", "care"], ["health", "hjertestarter", "care"], ["health", "operasjon", "care"], ["health", "røntgen", "care"], ["health", "fødsel", "care"], ["health", "gravid", "care"], ["health", "Ring 113!", "phr"], ["health", "Jeg trenger en lege", "phr"], ["health", "Jeg er syk", "phr"], ["health", "Jeg har vondt her", "phr"], ["health", "Jeg har feber", "phr"], ["health", "Hvordan har du det?", "phr"], ["health", "Jeg er allergisk mot ...", "phr"], ["health", "Barnet er sykt", "phr"], ["health", "Får jeg en time?", "phr"], ["health", "hvile", "healthy"], ["health", "drikke vann", "healthy"], ["health", "søvn", "healthy"], ["health", "trening", "healthy"], ["health", "sunn", "healthy"], ["health", "håndvask", "healthy"], ["health", "frisk luft", "healthy"], ["health", "vitaminer", "healthy"], ["health", "frukt og grønt", "healthy"], ["school", "blyant", "supplies"], ["school", "penn", "supplies"], ["school", "viskelær", "supplies"], ["school", "linjal", "supplies"], ["school", "tusj", "supplies"], ["school", "fargeblyant", "supplies"], ["school", "skrivebok", "supplies"], ["school", "tavle", "supplies"], ["school", "kritt", "supplies"], ["school", "pult", "supplies"], ["school", "skolesekk", "supplies"], ["school", "pennal", "supplies"], ["school", "kalkulator", "supplies"], ["school", "lærebok", "supplies"], ["school", "bok", "supplies"], ["school", "notat", "supplies"], ["school", "klasserom", "class"], ["school", "klasse", "class"], ["school", "friminutt", "class"], ["school", "timeplan", "class"], ["school", "gymtime", "class"], ["school", "musikktime", "class"], ["school", "matematikk", "class"], ["school", "foreldremøte", "class"], ["school", "skolebuss", "class"], ["school", "leksjon", "learn"], ["school", "lekse", "learn"], ["school", "eksamen", "learn"], ["school", "karakter", "learn"], ["school", "regne", "learn"], ["school", "spørsmål", "learn"], ["school", "svar", "learn"], ["school", "pensum", "learn"], ["school", "jobb", "work"], ["school", "kontor", "work"], ["school", "avtale", "work"], ["school", "kontrakt", "work"], ["school", "sykemelding", "work"], ["school", "overtid", "work"], ["school", "frist", "work"], ["school", "oppgave", "work"], ["school", "prosjekt", "work"], ["school", "rapport", "work"], ["school", "presentasjon", "work"], ["school", "arbeidsplass", "work"], ["school", "lunsj", "work"], ["school", "kaffepause", "work"], ["school", "videomøte", "work"], ["school", "hjemmekontor", "work"], ["school", "kalender", "work"], ["school", "referat", "work"], ["school", "fagforening", "work"], ["school", "arbeidstid", "work"], ["school", "pause", "work"], ["school", "søknad", "career"], ["school", "intervju", "career"], ["school", "CV", "career"], ["school", "bedrift", "career"], ["school", "ansatt", "career"], ["school", "arbeidsgiver", "career"]];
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

// ---------- GROWTH TO 5,000 (2026-12-10): 12 new sets + top-ups ----------
CATS.push(...[{"id": "describe", "e": "📏", "no": "Beskrive", "en": "Describing words", "desc": "Big, small, soft, sweet, old, fast: words that describe things."}, {"id": "small", "e": "🔗", "no": "Småord", "en": "Little words", "desc": "I, you, in, on, and, but, who, what: the glue of every sentence.", "noChild": true}, {"id": "talk", "e": "💬", "no": "Samtale", "en": "Conversation", "desc": "Agree, disagree, ask for help and keep a chat going.", "noChild": true}, {"id": "cooking", "e": "🍳", "no": "Matlaging", "en": "Cooking", "desc": "Chop, fry, boil, bake: cooking at home together."}, {"id": "looks", "e": "🪞", "no": "Utseende", "en": "Looks & personality", "desc": "Describing people kindly: hair, height, character.", "noChild": true}, {"id": "restaurant", "e": "🍽️", "no": "Restaurant og kafé", "en": "Restaurant & café", "desc": "Ordering, the menu, the table and paying the bill.", "noChild": true}, {"id": "city", "e": "🏙️", "no": "Byen", "en": "Around town", "desc": "Buildings, streets, services and getting around a city."}, {"id": "emergency", "e": "🚑", "no": "Nødsituasjoner", "en": "Emergencies & safety", "desc": "Help numbers, accidents, safety gear and phrases you hope you never need.", "noChild": true}, {"id": "media", "e": "📰", "no": "Medier og nyheter", "en": "Media & news", "desc": "TV, radio, newspapers, the internet and phone messages.", "noChild": true}, {"id": "hobbies", "e": "🧶", "no": "Hobbyer", "en": "Hobbies", "desc": "Crafts, games, collecting, gardening and other free-time fun."}, {"id": "music", "e": "🎻", "no": "Musikk og kunst", "en": "Music & arts", "desc": "Instruments, songs, art, theater and museums."}, {"id": "holidays", "e": "🎉", "no": "Høytider og fest", "en": "Celebrations", "desc": "Birthdays, weddings, Easter, 17th of May and New Year."}]);
Object.assign(SUBS, {"describe": [{"id": "size", "no": "Størrelse og form", "en": "Size and shape"}, {"id": "quality", "no": "Godt og dårlig", "en": "Good, bad and everyday quality"}, {"id": "touch", "no": "Følelse og føling", "en": "Touch and feel"}, {"id": "taste", "no": "Smak og mat", "en": "Taste and food"}, {"id": "time", "no": "Alder og fart", "en": "Age and speed"}, {"id": "state", "no": "Tilstand", "en": "Condition"}], "small": [{"id": "pron", "no": "Pronomen", "en": "Pronouns"}, {"id": "poss", "no": "Eiendomsord", "en": "Possessives"}, {"id": "prep", "no": "Preposisjoner", "en": "Prepositions"}, {"id": "q", "no": "Spørreord", "en": "Question words"}, {"id": "conj", "no": "Konjunksjoner", "en": "Conjunctions"}, {"id": "adv", "no": "Adverb", "en": "Common adverbs"}, {"id": "det", "no": "Artikler og mengdeord", "en": "Articles and quantity words"}], "hobbies": [{"id": "handverk", "no": "Håndverk", "en": "Crafts"}, {"id": "spill", "no": "Spill og leker", "en": "Games and play"}, {"id": "samling", "no": "Samling og lesing", "en": "Collecting and reading"}, {"id": "hage", "no": "Hage", "en": "Gardening"}, {"id": "matlaging", "no": "Matlaging for moro skyld", "en": "Cooking for fun"}, {"id": "uttrykk", "no": "Uttrykk om fritid", "en": "Free-time phrases"}], "music": [{"id": "instrument", "no": "Instrumenter", "en": "Instruments"}, {"id": "musikk", "no": "Musikkord", "en": "Music words"}, {"id": "sang", "no": "Sang og dans", "en": "Singing and dancing"}, {"id": "kunst", "no": "Maling og tegning", "en": "Painting and drawing"}, {"id": "teater", "no": "Teater og film", "en": "Theatre and film"}, {"id": "museum", "no": "Museum", "en": "Museum"}], "restaurant": [{"id": "bestilling", "no": "Bestilling", "en": "Ordering"}, {"id": "meny", "no": "Menyord", "en": "Menu words"}, {"id": "bord", "no": "På bordet", "en": "Table items"}, {"id": "betaling", "no": "Betaling", "en": "Paying"}, {"id": "kafe", "no": "Kafé", "en": "Café drinks and snacks"}], "city": [{"id": "bygninger", "no": "Bygninger", "en": "Buildings"}, {"id": "gate", "no": "Gate og vei", "en": "Street things"}, {"id": "tjenester", "no": "Tjenester", "en": "Services"}, {"id": "transport", "no": "Transport", "en": "Getting around"}, {"id": "uttrykk", "no": "Uttrykk", "en": "City phrases"}], "emergency": [{"id": "nummer", "no": "Nødnumre og hjelp", "en": "Emergency numbers & help"}, {"id": "skade", "no": "Ulykker og skader", "en": "Accidents & injuries"}, {"id": "utstyr", "no": "Sikkerhetsutstyr", "en": "Safety gear"}, {"id": "vaer", "no": "Vær og farer", "en": "Weather & hazards"}, {"id": "frase", "no": "Nødfraser", "en": "Key emergency phrases"}], "media": [{"id": "tv", "no": "TV og radio", "en": "TV & radio"}, {"id": "avis", "no": "Aviser og nyheter", "en": "Newspapers & news"}, {"id": "nett", "no": "Internett og sosiale medier", "en": "Internet & social media"}, {"id": "tema", "no": "Nyhetstemaer", "en": "News topics"}, {"id": "telefon", "no": "Telefon og meldinger", "en": "Phone & messaging"}], "holidays": [{"id": "bursdag", "no": "Bursdag og fest", "en": "Birthdays and parties"}, {"id": "bryllup", "no": "Bryllup og store dager", "en": "Weddings and big days"}, {"id": "paaske", "no": "Påske og vår", "en": "Easter and spring"}, {"id": "mai17", "no": "17. mai", "en": "17th of May"}, {"id": "nyttar", "no": "St. Hans og nyttår", "en": "Midsummer and New Year"}, {"id": "ønsker", "no": "Ønsker og festord", "en": "Wishes and party words"}], "talk": [{"id": "mening", "no": "Mene og synes", "en": "Giving opinions"}, {"id": "enig", "no": "Enig og uenig", "en": "Agreeing and disagreeing"}, {"id": "hjelp", "no": "Be om hjelp", "en": "Asking for help"}, {"id": "bindeord", "no": "Bindeord", "en": "Linking words"}, {"id": "hoflig", "no": "Høflighet", "en": "Polite softeners"}, {"id": "prat", "no": "Hold praten i gang", "en": "Keeping a chat going"}], "cooking": [{"id": "kverb", "no": "Kjøkkenverb", "en": "Cooking verbs"}, {"id": "kutstyr", "no": "Kjøkkenutstyr", "en": "Kitchen tools"}, {"id": "oppskr", "no": "Oppskriftsord", "en": "Recipe words"}, {"id": "smak", "no": "Smak og konsistens", "en": "Tastes & textures"}, {"id": "fras", "no": "Fraser på kjøkkenet", "en": "Kitchen phrases"}], "looks": [{"id": "kropp", "no": "Høyde og bygning", "en": "Height & build"}, {"id": "hodet", "no": "Hår, øyne og ansikt", "en": "Hair, eyes & face"}, {"id": "stil", "no": "Klær og stil", "en": "Clothes & style"}, {"id": "alder", "no": "Alder", "en": "Age"}, {"id": "person", "no": "Personlighet", "en": "Personality"}, {"id": "beskr", "no": "Beskrive noen", "en": "Describing someone"}]});
const GROW5K = [
{
"id": "kort",
"cat": "describe",
"e": "",
"no": "kort",
"en": "short",
"say": "KORT",
"hook": "Used like: 'et kort skjørt' = a short skirt.",
"sub": "size",
"noChild": true
},
{
"id": "høy",
"cat": "describe",
"e": "",
"no": "høy",
"en": "tall / high",
"say": "HUH-ew",
"hook": "Use it for tall people and high places.",
"sub": "size",
"noChild": true
},
{
"id": "lav",
"cat": "describe",
"e": "",
"no": "lav",
"en": "low / short (height)",
"say": "LAHV",
"hook": "Cousin of English 'low'.",
"sub": "size",
"noChild": true
},
{
"id": "bred",
"cat": "describe",
"e": "",
"no": "bred",
"en": "wide / broad",
"say": "BRAY",
"hook": "English 'broad' is its cousin.",
"sub": "size",
"noChild": true
},
{
"id": "smal",
"cat": "describe",
"e": "",
"no": "smal",
"en": "narrow",
"say": "SMAHL",
"hook": "Looks like 'small' but means narrow, not little.",
"sub": "size",
"noChild": true
},
{
"id": "dyp",
"cat": "describe",
"e": "",
"no": "dyp",
"en": "deep",
"say": "DEWP",
"hook": "English 'deep' is the same word.",
"sub": "size",
"noChild": true
},
{
"id": "grunn",
"cat": "describe",
"e": "",
"no": "grunn",
"en": "shallow",
"say": "GROON",
"hook": "Think 'ground': you can touch the bottom.",
"sub": "size",
"noChild": true
},
{
"id": "firkantet",
"cat": "describe",
"e": "",
"no": "firkantet",
"en": "square",
"say": "FEER-kahn-teh",
"hook": "Literally 'four-cornered': fire = four.",
"sub": "size",
"noChild": true
},
{
"id": "skjev",
"cat": "describe",
"e": "",
"no": "skjev",
"en": "crooked",
"say": "SHAYV",
"hook": "Used like: 'et skjevt bilde' = a crooked picture.",
"sub": "size",
"noChild": true
},
{
"id": "kjempestor",
"cat": "describe",
"e": "",
"no": "kjempestor",
"en": "huge",
"say": "SHEM-peh-stoor",
"hook": "'Kjempe' means giant, so giant-big.",
"sub": "size"
},
{
"id": "bitteliten",
"cat": "describe",
"e": "",
"no": "bitteliten",
"en": "tiny",
"say": "BIT-eh-lee-ten",
"hook": "'Bitte' means teeny, so teeny-little.",
"sub": "size"
},
{
"id": "trang",
"cat": "describe",
"e": "",
"no": "trang",
"en": "narrow / tight",
"say": "TRAHNG",
"hook": "Used for tight spaces and tight clothes.",
"sub": "size",
"noChild": true
},
{
"id": "enorm",
"cat": "describe",
"e": "",
"no": "enorm",
"en": "enormous",
"say": "eh-NORM",
"hook": "Looks and sounds like English 'enormous'.",
"sub": "size",
"noChild": true
},
{
"id": "massiv",
"cat": "describe",
"e": "",
"no": "massiv",
"en": "massive / solid",
"say": "mah-SEEV",
"hook": "Looks like English 'massive'.",
"sub": "size",
"noChild": true
},
{
"id": "tom",
"cat": "describe",
"e": "",
"no": "tom",
"en": "empty",
"say": "TOM",
"hook": "An empty glass is 'et tomt glass'.",
"sub": "size"
},
{
"id": "full",
"cat": "describe",
"e": "",
"no": "full",
"en": "full",
"say": "FOOL",
"hook": "Same word as English 'full'; the u is 'oo'.",
"sub": "size"
},
{
"id": "lett",
"cat": "describe",
"e": "",
"no": "lett",
"en": "light / easy",
"say": "LET",
"hook": "Light as a feather, and also easy.",
"sub": "size",
"noChild": true
},
{
"id": "kompakt",
"cat": "describe",
"e": "",
"no": "kompakt",
"en": "compact",
"say": "kom-PAHKT",
"hook": "Looks like English 'compact'.",
"sub": "size",
"noChild": true
},
{
"id": "kjempeliten",
"cat": "describe",
"e": "",
"no": "kjempeliten",
"en": "very small",
"say": "SHEM-peh-lee-ten",
"hook": "Giant-little: a funny word that people really use.",
"sub": "size",
"noChild": true
},
{
"id": "god",
"cat": "describe",
"e": "",
"no": "god",
"en": "good",
"say": "GOO",
"hook": "English 'good' is a cousin.",
"sub": "quality",
"noChild": true
},
{
"id": "dårlig",
"cat": "describe",
"e": "",
"no": "dårlig",
"en": "bad / poor",
"say": "DAW-lee",
"hook": "Common: 'Det er ikke dårlig' means 'That's not bad.'",
"sub": "quality",
"noChild": true
},
{
"id": "bra",
"cat": "describe",
"e": "",
"no": "bra",
"en": "good / fine",
"say": "BRAH",
"hook": "Super common: 'Det er bra!' means 'That's good!'",
"sub": "quality",
"noChild": true
},
{
"id": "fin",
"cat": "describe",
"e": "",
"no": "fin",
"en": "nice / fine",
"say": "FEEN",
"hook": "A favorite compliment, like 'fine'.",
"sub": "quality",
"noChild": true
},
{
"id": "pen",
"cat": "describe",
"e": "",
"no": "pen",
"en": "pretty / neat",
"say": "PEHN",
"hook": "Sounds like 'pen' but means pretty.",
"sub": "quality",
"noChild": true
},
{
"id": "stygg",
"cat": "describe",
"e": "",
"no": "stygg",
"en": "ugly / naughty",
"say": "STEWG",
"hook": "Also what you call a naughty child or dog.",
"sub": "quality",
"noChild": true
},
{
"id": "ny",
"cat": "describe",
"e": "",
"no": "ny",
"en": "new",
"say": "NEW",
"hook": "Sounds just like English 'new'.",
"sub": "quality",
"noChild": true
},
{
"id": "gammel",
"cat": "describe",
"e": "",
"no": "gammel",
"en": "old",
"say": "GAH-mel",
"hook": "'Gamle Oslo' means Old Oslo.",
"sub": "quality",
"noChild": true
},
{
"id": "ren",
"cat": "describe",
"e": "",
"no": "ren",
"en": "clean / pure",
"say": "RAYN",
"hook": "Think of rain: it keeps things clean.",
"sub": "quality",
"noChild": true
},
{
"id": "skitten",
"cat": "describe",
"e": "",
"no": "skitten",
"en": "dirty",
"say": "SHIH-ten",
"hook": "Used like: 'Hendene er skitne' = The hands are dirty.",
"sub": "quality"
},
{
"id": "slem",
"cat": "describe",
"e": "",
"no": "slem",
"en": "naughty / mean",
"say": "SLEHM",
"hook": "Kids can be 'slem' when they misbehave.",
"sub": "quality",
"noChild": true
},
{
"id": "dyktig",
"cat": "describe",
"e": "",
"no": "dyktig",
"en": "skilled / good at",
"say": "DEWK-tee",
"hook": "What a teacher says about a clever pupil.",
"sub": "quality",
"noChild": true
},
{
"id": "vanskelig",
"cat": "describe",
"e": "",
"no": "vanskelig",
"en": "difficult",
"say": "VAHN-skeh-lee",
"hook": "Opposite of 'lett': 'Det er vanskelig' = It is difficult.",
"sub": "quality",
"noChild": true
},
{
"id": "enkel",
"cat": "describe",
"e": "",
"no": "enkel",
"en": "simple / easy",
"say": "EN-kel",
"hook": "Used like: 'en enkel oppgave' = a simple task.",
"sub": "quality",
"noChild": true
},
{
"id": "viktig",
"cat": "describe",
"e": "",
"no": "viktig",
"en": "important",
"say": "VIK-tee",
"hook": "From 'vekt' = weight: it has weight.",
"sub": "quality",
"noChild": true
},
{
"id": "riktig",
"cat": "describe",
"e": "",
"no": "riktig",
"en": "correct / right",
"say": "RIK-tee",
"hook": "From 'rett' = right.",
"sub": "quality",
"noChild": true
},
{
"id": "feil",
"cat": "describe",
"e": "",
"no": "feil",
"en": "wrong / mistake",
"say": "FAYL",
"hook": "Sounds like 'fail', and you fail when wrong.",
"sub": "quality",
"noChild": true
},
{
"id": "farlig",
"cat": "describe",
"e": "",
"no": "farlig",
"en": "dangerous",
"say": "FAHR-lee",
"hook": "From 'fare' = danger; like 'perilous'.",
"sub": "quality",
"noChild": true
},
{
"id": "sikker",
"cat": "describe",
"e": "",
"no": "sikker",
"en": "sure / safe",
"say": "SIK-er",
"hook": "Sounds like 'sicker', but means safe or sure.",
"sub": "quality",
"noChild": true
},
{
"id": "spesiell",
"cat": "describe",
"e": "",
"no": "spesiell",
"en": "special",
"say": "speh-see-EHL",
"hook": "Looks like English 'special'.",
"sub": "quality",
"noChild": true
},
{
"id": "vanlig",
"cat": "describe",
"e": "",
"no": "vanlig",
"en": "ordinary / usual",
"say": "VAHN-lee",
"hook": "From 'vane' = habit: what you are used to.",
"sub": "quality",
"noChild": true
},
{
"id": "rar",
"cat": "describe",
"e": "",
"no": "rar",
"en": "strange / odd",
"say": "RAHR",
"hook": "Friendlier than it sounds: 'rar' can also mean sweet.",
"sub": "quality",
"noChild": true
},
{
"id": "spennende",
"cat": "describe",
"e": "",
"no": "spennende",
"en": "exciting",
"say": "SPEN-eh-neh",
"hook": "From 'spenning' = excitement.",
"sub": "quality",
"noChild": true
},
{
"id": "interessant",
"cat": "describe",
"e": "",
"no": "interessant",
"en": "interesting",
"say": "in-teh-reh-SAHNT",
"hook": "Looks like English 'interesting'.",
"sub": "quality",
"noChild": true
},
{
"id": "nyttig",
"cat": "describe",
"e": "",
"no": "nyttig",
"en": "useful",
"say": "NEWT-ee",
"hook": "From 'nytte' = use.",
"sub": "quality",
"noChild": true
},
{
"id": "svak",
"cat": "describe",
"e": "",
"no": "svak",
"en": "weak",
"say": "SVAHK",
"hook": "Cousin of English 'weak'.",
"sub": "quality",
"noChild": true
},
{
"id": "sterk",
"cat": "describe",
"e": "",
"no": "sterk",
"en": "strong / spicy",
"say": "STAIRK",
"hook": "Sounds like 'stark'; strong or strongly spiced.",
"sub": "quality",
"noChild": true
},
{
"id": "lur",
"cat": "describe",
"e": "",
"no": "lur",
"en": "clever / sly",
"say": "LEWR",
"hook": "Sounds like 'lure': a clever trick.",
"sub": "quality",
"noChild": true
},
{
"id": "dum",
"cat": "describe",
"e": "",
"no": "dum",
"en": "stupid / silly",
"say": "DOOM",
"hook": "Cousin of English 'dumb'.",
"sub": "quality",
"noChild": true
},
{
"id": "ledig",
"cat": "describe",
"e": "",
"no": "ledig",
"en": "free / vacant",
"say": "LAY-dee",
"hook": "A free table or a free day is 'ledig'.",
"sub": "quality",
"noChild": true
},
{
"id": "kjølig",
"cat": "describe",
"e": "",
"no": "kjølig",
"en": "cool / chilly",
"say": "SHUH-lee",
"hook": "Cousin of English 'cool'.",
"sub": "touch",
"noChild": true
},
{
"id": "lunken",
"cat": "describe",
"e": "",
"no": "lunken",
"en": "lukewarm",
"say": "LOONK-en",
"hook": "Used like: 'lunkent vann' = lukewarm water.",
"sub": "touch",
"noChild": true
},
{
"id": "fuktig",
"cat": "describe",
"e": "",
"no": "fuktig",
"en": "damp",
"say": "FOOK-tee",
"hook": "From 'fukt' = moisture.",
"sub": "touch",
"noChild": true
},
{
"id": "klissete",
"cat": "describe",
"e": "",
"no": "klissete",
"en": "sticky",
"say": "KLIS-eh-teh",
"hook": "Sounds like what it describes.",
"sub": "touch",
"noChild": true
},
{
"id": "støvete",
"cat": "describe",
"e": "",
"no": "støvete",
"en": "dusty",
"say": "STUH-veh-teh",
"hook": "From 'støv' = dust.",
"sub": "touch",
"noChild": true
},
{
"id": "stikkende",
"cat": "describe",
"e": "",
"no": "stikkende",
"en": "prickly",
"say": "STIK-eh-neh",
"hook": "From 'stikke' = to prick or stick.",
"sub": "touch",
"noChild": true
},
{
"id": "bløt",
"cat": "describe",
"e": "",
"no": "bløt",
"en": "soft / soggy",
"say": "BLUHT",
"hook": "Used for soft or soggy things like wet bread.",
"sub": "touch",
"noChild": true
},
{
"id": "stiv",
"cat": "describe",
"e": "",
"no": "stiv",
"en": "stiff",
"say": "STEEV",
"hook": "Same as English 'stiff'.",
"sub": "touch",
"noChild": true
},
{
"id": "skjør",
"cat": "describe",
"e": "",
"no": "skjør",
"en": "fragile / brittle",
"say": "SHUHR",
"hook": "A skjør glass breaks easily; say 'shuhr'.",
"sub": "touch",
"noChild": true
},
{
"id": "seig",
"cat": "describe",
"e": "",
"no": "seig",
"en": "chewy / tough",
"say": "SAY",
"hook": "Chewy like toffee.",
"sub": "touch",
"noChild": true
},
{
"id": "sprø",
"cat": "describe",
"e": "",
"no": "sprø",
"en": "crispy / crunchy",
"say": "SPRUH",
"hook": "The word for crisp potato chips.",
"sub": "touch",
"noChild": true
},
{
"id": "mør",
"cat": "describe",
"e": "",
"no": "mør",
"en": "tender",
"say": "MUHR",
"hook": "Tender meat is 'mørt kjøtt'.",
"sub": "touch",
"noChild": true
},
{
"id": "fet",
"cat": "describe",
"e": "",
"no": "fet",
"en": "fatty / greasy",
"say": "FAYT",
"hook": "English 'fat' is a cousin.",
"sub": "touch",
"noChild": true
},
{
"id": "løs",
"cat": "describe",
"e": "",
"no": "løs",
"en": "loose",
"say": "LUHS",
"hook": "Cousin of English 'loose'.",
"sub": "touch",
"noChild": true
},
{
"id": "fast",
"cat": "describe",
"e": "",
"no": "fast",
"en": "firm / solid",
"say": "FAHST",
"hook": "Means firm, not speedy.",
"sub": "touch",
"noChild": true
},
{
"id": "iskald",
"cat": "describe",
"e": "",
"no": "iskald",
"en": "ice-cold",
"say": "EES-kahl",
"hook": "'Is' = ice, 'kald' = cold.",
"sub": "touch",
"noChild": true
},
{
"id": "tung",
"cat": "describe",
"e": "",
"no": "tung",
"en": "heavy",
"say": "TOONG",
"hook": "Opposite of 'lett': 'en tung sekk' = a heavy bag.",
"sub": "touch"
},
{
"id": "hul",
"cat": "describe",
"e": "",
"no": "hul",
"en": "hollow",
"say": "HOOL",
"hook": "Sounds like English 'hole'.",
"sub": "touch",
"noChild": true
},
{
"id": "krydret",
"cat": "describe",
"e": "",
"no": "krydret",
"en": "spicy",
"say": "KREW-dreh-t",
"hook": "From 'krydder' = spice.",
"sub": "taste",
"noChild": true
},
{
"id": "deilig",
"cat": "describe",
"e": "",
"no": "deilig",
"en": "delicious",
"say": "DAY-lee",
"hook": "Say it after good food: 'Det var deilig!'",
"sub": "taste",
"noChild": true
},
{
"id": "lekker",
"cat": "describe",
"e": "",
"no": "lekker",
"en": "tasty / nice",
"say": "LEK-er",
"hook": "'Lekker' also means attractive.",
"sub": "taste",
"noChild": true
},
{
"id": "fersk",
"cat": "describe",
"e": "",
"no": "fersk",
"en": "fresh",
"say": "FEHSHK",
"hook": "Same idea as English 'fresh'.",
"sub": "taste",
"noChild": true
},
{
"id": "råtten",
"cat": "describe",
"e": "",
"no": "råtten",
"en": "rotten",
"say": "RAW-ten",
"hook": "Looks like English 'rotten'; the å is 'aw'.",
"sub": "taste",
"noChild": true
},
{
"id": "stinkende",
"cat": "describe",
"e": "",
"no": "stinkende",
"en": "stinking",
"say": "STINK-eh-neh",
"hook": "Same as English 'stinking'.",
"sub": "taste",
"noChild": true
},
{
"id": "rå",
"cat": "describe",
"e": "",
"no": "rå",
"en": "raw",
"say": "RAW",
"hook": "Same as English 'raw'.",
"sub": "taste",
"noChild": true
},
{
"id": "kokt",
"cat": "describe",
"e": "",
"no": "kokt",
"en": "boiled",
"say": "KOOKT",
"hook": "From 'koke' = to cook or boil.",
"sub": "taste",
"noChild": true
},
{
"id": "stekt",
"cat": "describe",
"e": "",
"no": "stekt",
"en": "fried",
"say": "STEKT",
"hook": "From 'steke' = to fry.",
"sub": "taste",
"noChild": true
},
{
"id": "bakt",
"cat": "describe",
"e": "",
"no": "bakt",
"en": "baked",
"say": "BAHKT",
"hook": "Looks like English 'baked'.",
"sub": "taste",
"noChild": true
},
{
"id": "frossen",
"cat": "describe",
"e": "",
"no": "frossen",
"en": "frozen",
"say": "FROS-en",
"hook": "Looks like English 'frozen'.",
"sub": "taste"
},
{
"id": "saftig",
"cat": "describe",
"e": "",
"no": "saftig",
"en": "juicy",
"say": "SAHF-tee",
"hook": "From 'saft' = juice.",
"sub": "taste",
"noChild": true
},
{
"id": "ekkel",
"cat": "describe",
"e": "",
"no": "ekkel",
"en": "gross / nasty",
"say": "EK-el",
"hook": "What kids say to food they won't eat.",
"sub": "taste",
"noChild": true
},
{
"id": "eldre",
"cat": "describe",
"e": "",
"no": "eldre",
"en": "older",
"say": "EL-dreh",
"hook": "Cousin of English 'elder'.",
"sub": "time",
"noChild": true
},
{
"id": "moden",
"cat": "describe",
"e": "",
"no": "moden",
"en": "ripe / mature",
"say": "MOH-den",
"hook": "Like English 'mature'.",
"sub": "time",
"noChild": true
},
{
"id": "umoden",
"cat": "describe",
"e": "",
"no": "umoden",
"en": "unripe",
"say": "OO-moh-den",
"hook": "'U' = un.",
"sub": "time",
"noChild": true
},
{
"id": "rask",
"cat": "describe",
"e": "",
"no": "rask",
"en": "fast / quick",
"say": "RAHSK",
"hook": "Used like: 'en rask løper' = a fast runner. Also means healthy.",
"sub": "time",
"noChild": true
},
{
"id": "langsom",
"cat": "describe",
"e": "",
"no": "langsom",
"en": "slow",
"say": "LAHNG-som",
"hook": "'Lang' (long) + '-som': it takes a long time.",
"sub": "time",
"noChild": true
},
{
"id": "treg",
"cat": "describe",
"e": "",
"no": "treg",
"en": "slow / sluggish",
"say": "TRAY",
"hook": "Sounds like 'tray'; a sluggish, slow thing.",
"sub": "time",
"noChild": true
},
{
"id": "sen",
"cat": "describe",
"e": "",
"no": "sen",
"en": "late",
"say": "SEHN",
"hook": "Used for late arrival.",
"sub": "time",
"noChild": true
},
{
"id": "daglig",
"cat": "describe",
"e": "",
"no": "daglig",
"en": "daily",
"say": "DAHG-lee",
"hook": "From 'dag' = day.",
"sub": "time",
"noChild": true
},
{
"id": "ukentlig",
"cat": "describe",
"e": "",
"no": "ukentlig",
"en": "weekly",
"say": "OO-kent-lee",
"hook": "From 'uke' = week.",
"sub": "time",
"noChild": true
},
{
"id": "månedlig",
"cat": "describe",
"e": "",
"no": "månedlig",
"en": "monthly",
"say": "MAW-ned-lee",
"hook": "'Måned' = month.",
"sub": "time",
"noChild": true
},
{
"id": "årlig",
"cat": "describe",
"e": "",
"no": "årlig",
"en": "yearly",
"say": "AWR-lee",
"hook": "From 'år' = year.",
"sub": "time",
"noChild": true
},
{
"id": "gammeldags",
"cat": "describe",
"e": "",
"no": "gammeldags",
"en": "old-fashioned",
"say": "GAH-mel-dahks",
"hook": "'Gammel' + 'dags' = old-day.",
"sub": "time",
"noChild": true
},
{
"id": "moderne",
"cat": "describe",
"e": "",
"no": "moderne",
"en": "modern",
"say": "moh-DEHR-neh",
"hook": "Looks like English 'modern'.",
"sub": "time",
"noChild": true
},
{
"id": "evig",
"cat": "describe",
"e": "",
"no": "evig",
"en": "eternal / forever",
"say": "AY-vee",
"hook": "From 'evighet' = eternity.",
"sub": "time",
"noChild": true
},
{
"id": "ødelagt",
"cat": "describe",
"e": "",
"no": "ødelagt",
"en": "broken",
"say": "UH-deh-lahgt",
"hook": "'Ødelegge' means to destroy.",
"sub": "state"
},
{
"id": "knust",
"cat": "describe",
"e": "",
"no": "knust",
"en": "smashed",
"say": "KNOOST",
"hook": "Looks like 'knus' = crush.",
"sub": "state",
"noChild": true
},
{
"id": "brukket",
"cat": "describe",
"e": "",
"no": "brukket",
"en": "fractured",
"say": "BROOK-et",
"hook": "A broken bone is 'brukket'.",
"sub": "state",
"noChild": true
},
{
"id": "låst",
"cat": "describe",
"e": "",
"no": "låst",
"en": "locked",
"say": "LAWST",
"hook": "Sounds like 'lost', but it means locked.",
"sub": "state",
"noChild": true
},
{
"id": "ulåst",
"cat": "describe",
"e": "",
"no": "ulåst",
"en": "unlocked",
"say": "OO-lawst",
"hook": "'U' = un.",
"sub": "state",
"noChild": true
},
{
"id": "rotete",
"cat": "describe",
"e": "",
"no": "rotete",
"en": "messy",
"say": "ROH-teh-teh",
"hook": "From 'rot' = mess.",
"sub": "state"
},
{
"id": "ryddig",
"cat": "describe",
"e": "",
"no": "ryddig",
"en": "tidy",
"say": "REWD-ee",
"hook": "From 'rydde' = to tidy.",
"sub": "state",
"noChild": true
},
{
"id": "synlig",
"cat": "describe",
"e": "",
"no": "synlig",
"en": "visible",
"say": "SEWN-lee",
"hook": "From 'syn' = sight.",
"sub": "state",
"noChild": true
},
{
"id": "usynlig",
"cat": "describe",
"e": "",
"no": "usynlig",
"en": "invisible",
"say": "OO-sewn-lee",
"hook": "'U' = un: unseen.",
"sub": "state",
"noChild": true
},
{
"id": "jeg",
"cat": "small",
"e": "",
"no": "jeg",
"en": "I",
"say": "YAY",
"hook": "Sounds like 'yay'; it is 'I' and never capitalised mid-sentence.",
"sub": "pron",
"noChild": true
},
{
"id": "du",
"cat": "small",
"e": "",
"no": "du",
"en": "you (one person)",
"say": "DOO",
"hook": "Same as German 'du'; sounds like English 'do'.",
"sub": "pron",
"noChild": true
},
{
"id": "han",
"cat": "small",
"e": "",
"no": "han",
"en": "he",
"say": "HAHN",
"hook": "Sounds like 'Han' in Han Solo.",
"sub": "pron",
"noChild": true
},
{
"id": "hun",
"cat": "small",
"e": "",
"no": "hun",
"en": "she",
"say": "HOON",
"hook": "Rhymes with 'moon'; 'hun' is she.",
"sub": "pron",
"noChild": true
},
{
"id": "vi",
"cat": "small",
"e": "",
"no": "vi",
"en": "we",
"say": "VEE",
"hook": "Used like: 'Vi går' = We go.",
"sub": "pron",
"noChild": true
},
{
"id": "dere",
"cat": "small",
"e": "",
"no": "dere",
"en": "you (all) / plural you",
"say": "DEH-reh",
"hook": "Plural 'you': used for two or more people.",
"sub": "pron",
"noChild": true
},
{
"id": "de",
"cat": "small",
"e": "",
"no": "de",
"en": "they",
"say": "DEE",
"hook": "'They'; sounds like 'dee'.",
"sub": "pron",
"noChild": true
},
{
"id": "meg",
"cat": "small",
"e": "",
"no": "meg",
"en": "me",
"say": "MAY",
"hook": "Sounds like 'may'; 'Gi meg' means 'give me'.",
"sub": "pron",
"noChild": true
},
{
"id": "deg",
"cat": "small",
"e": "",
"no": "deg",
"en": "you (object) / to you",
"say": "DAY",
"hook": "Sounds like 'day'; 'Takk til deg' = thanks to you.",
"sub": "pron",
"noChild": true
},
{
"id": "ham",
"cat": "small",
"e": "",
"no": "ham",
"en": "him",
"say": "HAHM",
"hook": "Looks like 'ham' but means 'him'.",
"sub": "pron",
"noChild": true
},
{
"id": "henne",
"cat": "small",
"e": "",
"no": "henne",
"en": "her",
"say": "HEN-eh",
"hook": "Looks like 'hen' + e; means 'her'.",
"sub": "pron",
"noChild": true
},
{
"id": "oss",
"cat": "small",
"e": "",
"no": "oss",
"en": "us",
"say": "OS",
"hook": "Means 'us'; say it like 'oss' with a short o.",
"sub": "pron",
"noChild": true
},
{
"id": "dem",
"cat": "small",
"e": "",
"no": "dem",
"en": "them",
"say": "DEM",
"hook": "Looks like 'them' without the th.",
"sub": "pron",
"noChild": true
},
{
"id": "seg",
"cat": "small",
"e": "",
"no": "seg",
"en": "oneself / himself / herself",
"say": "SAY",
"hook": "Reflexive: 'han vasker seg' = he washes himself.",
"sub": "pron",
"noChild": true
},
{
"id": "man",
"cat": "small",
"e": "",
"no": "man",
"en": "one / you (in general)",
"say": "MAHN",
"hook": "Like English 'one' in 'one can': 'man kan'.",
"sub": "pron",
"noChild": true
},
{
"id": "alle",
"cat": "small",
"e": "",
"no": "alle",
"en": "everyone / all",
"say": "AH-leh",
"hook": "Looks like English 'all'; 'alle' = everyone.",
"sub": "pron",
"noChild": true
},
{
"id": "hverandre",
"cat": "small",
"e": "",
"no": "hverandre",
"en": "each other",
"say": "VEHR-ahn-dreh",
"hook": "Literally 'each other': 'hver' + 'andre'.",
"sub": "pron",
"noChild": true
},
{
"id": "min",
"cat": "small",
"e": "",
"no": "min",
"en": "my / mine",
"say": "MEEN",
"hook": "'My' for en-words: 'min bil'.",
"sub": "poss",
"noChild": true
},
{
"id": "din",
"cat": "small",
"e": "",
"no": "din",
"en": "your",
"say": "DEEN",
"hook": "'Your' for en-words: 'din bil'.",
"sub": "poss",
"noChild": true
},
{
"id": "hans",
"cat": "small",
"e": "",
"no": "hans",
"en": "his",
"say": "HAHNS",
"hook": "Looks like 'hands' without the d; means his.",
"sub": "poss",
"noChild": true
},
{
"id": "hennes",
"cat": "small",
"e": "",
"no": "hennes",
"en": "her / hers",
"say": "HEN-es",
"hook": "'Henne' + s = her / hers.",
"sub": "poss",
"noChild": true
},
{
"id": "deres",
"cat": "small",
"e": "",
"no": "deres",
"en": "their / your (plural)",
"say": "DEH-res",
"hook": "'De' + 'res' = their or your (plural).",
"sub": "poss",
"noChild": true
},
{
"id": "sin",
"cat": "small",
"e": "",
"no": "sin",
"en": "his own / her own",
"say": "SEEN",
"hook": "Reflexive 'own': 'han tar sin jakke' = he takes his own jacket.",
"sub": "poss",
"noChild": true
},
{
"id": "mitt",
"cat": "small",
"e": "",
"no": "mitt",
"en": "my (neuter)",
"say": "MIT",
"hook": "'My' for et-words: 'mitt hus'.",
"sub": "poss",
"noChild": true
},
{
"id": "ditt",
"cat": "small",
"e": "",
"no": "ditt",
"en": "your (neuter)",
"say": "DIT",
"hook": "'Your' for et-words: 'ditt hus'.",
"sub": "poss",
"noChild": true
},
{
"id": "mine",
"cat": "small",
"e": "",
"no": "mine",
"en": "my (plural)",
"say": "MEE-neh",
"hook": "'My' with plurals: 'mine sko'.",
"sub": "poss",
"noChild": true
},
{
"id": "i",
"cat": "small",
"e": "",
"no": "i",
"en": "in",
"say": "EE",
"hook": "Sounds like 'ee'; 'i Norge' = in Norway.",
"sub": "prep",
"noChild": true
},
{
"id": "til",
"cat": "small",
"e": "",
"no": "til",
"en": "to",
"say": "TIL",
"hook": "Sounds like 'till'; 'til Oslo' = to Oslo.",
"sub": "prep",
"noChild": true
},
{
"id": "fra",
"cat": "small",
"e": "",
"no": "fra",
"en": "from",
"say": "FRAH",
"hook": "'Fra Norge' = from Norway; sounds like 'fra'.",
"sub": "prep",
"noChild": true
},
{
"id": "med",
"cat": "small",
"e": "",
"no": "med",
"en": "with",
"say": "MEH",
"hook": "Sounds like 'meh'; cousin of English 'with'.",
"sub": "prep",
"noChild": true
},
{
"id": "uten",
"cat": "small",
"e": "",
"no": "uten",
"en": "without",
"say": "OO-ten",
"hook": "Used like: 'uten sukker' = without sugar.",
"sub": "prep",
"noChild": true
},
{
"id": "for",
"cat": "small",
"e": "",
"no": "for",
"en": "for",
"say": "FOR",
"hook": "Same as English 'for'; also means 'too' before an adjective.",
"sub": "prep",
"noChild": true
},
{
"id": "om",
"cat": "small",
"e": "",
"no": "om",
"en": "about / in (a time)",
"say": "OM",
"hook": "Means 'about' or 'in' a time: 'om en uke' = in a week.",
"sub": "prep",
"noChild": true
},
{
"id": "over",
"cat": "small",
"e": "",
"no": "over",
"en": "over / above",
"say": "OH-ver",
"hook": "Looks just like English 'over'.",
"sub": "prep",
"noChild": true
},
{
"id": "under",
"cat": "small",
"e": "",
"no": "under",
"en": "under",
"say": "OON-der",
"hook": "Looks just like English 'under'.",
"sub": "prep",
"noChild": true
},
{
"id": "ved",
"cat": "small",
"e": "",
"no": "ved",
"en": "at / by",
"say": "VEH",
"hook": "Often 'by' or 'at': 'ved bordet'; also means firewood.",
"sub": "prep",
"noChild": true
},
{
"id": "bak",
"cat": "small",
"e": "",
"no": "bak",
"en": "behind",
"say": "BAHK",
"hook": "Same as English 'back': 'bak huset' = behind the house.",
"sub": "prep",
"noChild": true
},
{
"id": "inni",
"cat": "small",
"e": "",
"no": "inni",
"en": "inside",
"say": "IN-ee",
"hook": "Means 'inside': 'inni boksen'.",
"sub": "prep",
"noChild": true
},
{
"id": "utenfor",
"cat": "small",
"e": "",
"no": "utenfor",
"en": "outside",
"say": "OO-ten-for",
"hook": "'Uten' + 'for' = outside of.",
"sub": "prep",
"noChild": true
},
{
"id": "gjennom",
"cat": "small",
"e": "",
"no": "gjennom",
"en": "through",
"say": "YEH-nom",
"hook": "'Through': 'gjennom skogen'.",
"sub": "prep",
"noChild": true
},
{
"id": "etter",
"cat": "small",
"e": "",
"no": "etter",
"en": "after",
"say": "ET-er",
"hook": "'After': 'etter skolen'.",
"sub": "prep",
"noChild": true
},
{
"id": "før",
"cat": "small",
"e": "",
"no": "før",
"en": "before",
"say": "FUHR",
"hook": "'Before': 'før middag'.",
"sub": "prep",
"noChild": true
},
{
"id": "hos",
"cat": "small",
"e": "",
"no": "hos",
"en": "at (someone's place)",
"say": "HOOS",
"hook": "'At someone's place': 'hos bestemor'.",
"sub": "prep",
"noChild": true
},
{
"id": "rundt",
"cat": "small",
"e": "",
"no": "rundt",
"en": "around",
"say": "ROONT",
"hook": "Sounds like 'round'; 'rundt bordet' = around the table.",
"sub": "prep",
"noChild": true
},
{
"id": "blant",
"cat": "small",
"e": "",
"no": "blant",
"en": "among",
"say": "BLAHNT",
"hook": "'Among': 'blant venner'.",
"sub": "prep",
"noChild": true
},
{
"id": "på",
"cat": "small",
"e": "",
"no": "på",
"en": "on / at",
"say": "PAW",
"hook": "'On' or 'at': 'på bordet'; sounds like 'paw'.",
"sub": "prep",
"noChild": true
},
{
"id": "av",
"cat": "small",
"e": "",
"no": "av",
"en": "of / off",
"say": "AHV",
"hook": "'Of' or 'off': 'av og på' = off and on.",
"sub": "prep",
"noChild": true
},
{
"id": "opp",
"cat": "small",
"e": "",
"no": "opp",
"en": "up",
"say": "OP",
"hook": "Looks like English 'up'.",
"sub": "prep",
"noChild": true
},
{
"id": "ned",
"cat": "small",
"e": "",
"no": "ned",
"en": "down",
"say": "NEH",
"hook": "Used like: 'gå ned' = go down.",
"sub": "prep",
"noChild": true
},
{
"id": "inn",
"cat": "small",
"e": "",
"no": "inn",
"en": "in (into)",
"say": "IN",
"hook": "'Into': 'gå inn' = go in.",
"sub": "prep",
"noChild": true
},
{
"id": "ut",
"cat": "small",
"e": "",
"no": "ut",
"en": "out",
"say": "OOT",
"hook": "Looks like English 'out'.",
"sub": "prep",
"noChild": true
},
{
"id": "bort",
"cat": "small",
"e": "",
"no": "bort",
"en": "away",
"say": "BORT",
"hook": "'Away': 'gå bort' = go away.",
"sub": "prep",
"noChild": true
},
{
"id": "hva",
"cat": "small",
"e": "",
"no": "hva",
"en": "what",
"say": "VAH",
"hook": "The h is silent: 'Hva er det?' = What is it?",
"sub": "q",
"noChild": true
},
{
"id": "hvem",
"cat": "small",
"e": "",
"no": "hvem",
"en": "who",
"say": "VEM",
"hook": "Silent h; 'Hvem er det?' = Who is it?",
"sub": "q",
"noChild": true
},
{
"id": "hvor",
"cat": "small",
"e": "",
"no": "hvor",
"en": "where",
"say": "VOOR",
"hook": "Silent h; 'Hvor er du?' = Where are you?",
"sub": "q",
"noChild": true
},
{
"id": "når",
"cat": "small",
"e": "",
"no": "når",
"en": "when",
"say": "NAWR",
"hook": "'Når kommer du?' = When are you coming?",
"sub": "q",
"noChild": true
},
{
"id": "hvorfor",
"cat": "small",
"e": "",
"no": "hvorfor",
"en": "why",
"say": "VOOR-for",
"hook": "'Hvor' + 'for' = where for; means why.",
"sub": "q",
"noChild": true
},
{
"id": "hvordan",
"cat": "small",
"e": "",
"no": "hvordan",
"en": "how",
"say": "VOOR-dahn",
"hook": "'Hvordan går det?' = How is it going?",
"sub": "q",
"noChild": true
},
{
"id": "hvilken",
"cat": "small",
"e": "",
"no": "hvilken",
"en": "which (one)",
"say": "VIL-ken",
"hook": "'Which' for en-words: 'hvilken bil?'",
"sub": "q",
"noChild": true
},
{
"id": "hvilket",
"cat": "small",
"e": "",
"no": "hvilket",
"en": "which (neuter)",
"say": "VIL-ket",
"hook": "'Which' for et-words: 'hvilket hus?'",
"sub": "q",
"noChild": true
},
{
"id": "hvilke",
"cat": "small",
"e": "",
"no": "hvilke",
"en": "which (plural)",
"say": "VIL-keh",
"hook": "'Which' for plurals: 'hvilke sko?'",
"sub": "q",
"noChild": true
},
{
"id": "hvor mye",
"cat": "small",
"e": "",
"no": "hvor mye",
"en": "how much",
"say": "voor MEW-eh",
"hook": "'How much': 'hvor mye koster det?'",
"sub": "q",
"noChild": true
},
{
"id": "hvor mange",
"cat": "small",
"e": "",
"no": "hvor mange",
"en": "how many",
"say": "voor MAHNG-eh",
"hook": "'How many': 'hvor mange barn?'",
"sub": "q",
"noChild": true
},
{
"id": "hvor gammel",
"cat": "small",
"e": "",
"no": "hvor gammel",
"en": "how old",
"say": "voor GAH-mel",
"hook": "'How old': 'Hvor gammel er du?'",
"sub": "q",
"noChild": true
},
{
"id": "hvor lenge",
"cat": "small",
"e": "",
"no": "hvor lenge",
"en": "how long",
"say": "voor LENG-eh",
"hook": "'How long' in time.",
"sub": "q",
"noChild": true
},
{
"id": "hvor ofte",
"cat": "small",
"e": "",
"no": "hvor ofte",
"en": "how often",
"say": "voor OF-teh",
"hook": "'How often'.",
"sub": "q",
"noChild": true
},
{
"id": "og",
"cat": "small",
"e": "",
"no": "og",
"en": "and",
"say": "AW",
"hook": "Sounds like 'aw'; 'og' is 'and'.",
"sub": "conj",
"noChild": true
},
{
"id": "men",
"cat": "small",
"e": "",
"no": "men",
"en": "but",
"say": "MEN",
"hook": "Looks like 'men' but means 'but'.",
"sub": "conj",
"noChild": true
},
{
"id": "eller",
"cat": "small",
"e": "",
"no": "eller",
"en": "or",
"say": "EL-er",
"hook": "'Or': 'te eller kaffe?'",
"sub": "conj",
"noChild": true
},
{
"id": "fordi",
"cat": "small",
"e": "",
"no": "fordi",
"en": "because",
"say": "for-DEE",
"hook": "'For' + 'di' = because.",
"sub": "conj",
"noChild": true
},
{
"id": "at",
"cat": "small",
"e": "",
"no": "at",
"en": "that",
"say": "AHT",
"hook": "'That' in 'I think that': 'jeg tror at'.",
"sub": "conj",
"noChild": true
},
{
"id": "da",
"cat": "small",
"e": "",
"no": "da",
"en": "then / when",
"say": "DAH",
"hook": "'Then' or 'when' in the past.",
"sub": "conj",
"noChild": true
},
{
"id": "mens",
"cat": "small",
"e": "",
"no": "mens",
"en": "while",
"say": "MENS",
"hook": "'While': 'mens vi spiser'.",
"sub": "conj",
"noChild": true
},
{
"id": "så",
"cat": "small",
"e": "",
"no": "så",
"en": "so / then",
"say": "SAW",
"hook": "'So' or 'then'; sounds like 'saw'.",
"sub": "conj",
"noChild": true
},
{
"id": "derfor",
"cat": "small",
"e": "",
"no": "derfor",
"en": "therefore",
"say": "DEHR-for",
"hook": "'Der' + 'for' = therefore.",
"sub": "conj",
"noChild": true
},
{
"id": "selv om",
"cat": "small",
"e": "",
"no": "selv om",
"en": "even though",
"say": "SELV om",
"hook": "'Even though'.",
"sub": "conj",
"noChild": true
},
{
"id": "både",
"cat": "small",
"e": "",
"no": "både",
"en": "both",
"say": "BAW-deh",
"hook": "'Både ... og' = both ... and.",
"sub": "conj",
"noChild": true
},
{
"id": "enten",
"cat": "small",
"e": "",
"no": "enten",
"en": "either",
"say": "EN-ten",
"hook": "'Enten ... eller' = either ... or.",
"sub": "conj",
"noChild": true
},
{
"id": "verken",
"cat": "small",
"e": "",
"no": "verken",
"en": "neither",
"say": "VEHR-ken",
"hook": "'Verken ... eller' = neither ... nor.",
"sub": "conj",
"noChild": true
},
{
"id": "ikke",
"cat": "small",
"e": "",
"no": "ikke",
"en": "not",
"say": "IK-eh",
"hook": "Goes after the verb: 'jeg vet ikke'.",
"sub": "adv",
"noChild": true
},
{
"id": "også",
"cat": "small",
"e": "",
"no": "også",
"en": "also",
"say": "OS-kaw",
"hook": "'Also' or 'too'.",
"sub": "adv",
"noChild": true
},
{
"id": "bare",
"cat": "small",
"e": "",
"no": "bare",
"en": "just / only",
"say": "BAH-reh",
"hook": "'Just' or 'only'; looks like 'bare'.",
"sub": "adv",
"noChild": true
},
{
"id": "veldig",
"cat": "small",
"e": "",
"no": "veldig",
"en": "very",
"say": "VEL-dee",
"hook": "'Very': 'veldig bra' = very good.",
"sub": "adv",
"noChild": true
},
{
"id": "ganske",
"cat": "small",
"e": "",
"no": "ganske",
"en": "quite",
"say": "GAHN-skeh",
"hook": "'Quite' or 'fairly'.",
"sub": "adv",
"noChild": true
},
{
"id": "nesten",
"cat": "small",
"e": "",
"no": "nesten",
"en": "almost",
"say": "NES-ten",
"hook": "'Almost': 'nesten ferdig'.",
"sub": "adv",
"noChild": true
},
{
"id": "hit",
"cat": "small",
"e": "",
"no": "hit",
"en": "here (to)",
"say": "HEET",
"hook": "'To here': 'kom hit' = come here.",
"sub": "adv",
"noChild": true
},
{
"id": "dit",
"cat": "small",
"e": "",
"no": "dit",
"en": "there (to)",
"say": "DEET",
"hook": "'To there': 'gå dit' = go there.",
"sub": "adv",
"noChild": true
},
{
"id": "først",
"cat": "small",
"e": "",
"no": "først",
"en": "first / at first",
"say": "FUHSHT",
"hook": "Looks like 'first'; same root.",
"sub": "adv",
"noChild": true
},
{
"id": "heller",
"cat": "small",
"e": "",
"no": "heller",
"en": "rather",
"say": "HEL-er",
"hook": "'Rather': 'jeg vil heller ha te'.",
"sub": "adv",
"noChild": true
},
{
"id": "faktisk",
"cat": "small",
"e": "",
"no": "faktisk",
"en": "actually",
"say": "FAHK-tisk",
"hook": "Looks like 'factual'; 'actually'.",
"sub": "adv",
"noChild": true
},
{
"id": "virkelig",
"cat": "small",
"e": "",
"no": "virkelig",
"en": "really",
"say": "VIR-keh-lee",
"hook": "'Really': 'virkelig bra!'",
"sub": "adv",
"noChild": true
},
{
"id": "omtrent",
"cat": "small",
"e": "",
"no": "omtrent",
"en": "approximately",
"say": "om-TRENT",
"hook": "'Approximately'.",
"sub": "adv",
"noChild": true
},
{
"id": "ennå",
"cat": "small",
"e": "",
"no": "ennå",
"en": "yet / still",
"say": "en-NAW",
"hook": "'Yet' or 'still': 'ikke ennå' = not yet.",
"sub": "adv",
"noChild": true
},
{
"id": "nettopp",
"cat": "small",
"e": "",
"no": "nettopp",
"en": "just now",
"say": "NET-op",
"hook": "'Just now': 'jeg kom nettopp'.",
"sub": "adv",
"noChild": true
},
{
"id": "kun",
"cat": "small",
"e": "",
"no": "kun",
"en": "only",
"say": "KOON",
"hook": "'Only': sounds like 'koon'.",
"sub": "adv",
"noChild": true
},
{
"id": "ei",
"cat": "small",
"e": "",
"no": "ei",
"en": "a / one (fem.)",
"say": "AY",
"hook": "'A' for feminine words: 'ei jente'.",
"sub": "det",
"noChild": true
},
{
"id": "et",
"cat": "small",
"e": "",
"no": "et",
"en": "a / one (neuter)",
"say": "ET",
"hook": "'A' for neuter words: 'et hus'.",
"sub": "det",
"noChild": true
},
{
"id": "den",
"cat": "small",
"e": "",
"no": "den",
"en": "the / that (masc./fem.)",
"say": "DEN",
"hook": "'It' or 'that' for en-words: 'den bilen'.",
"sub": "det",
"noChild": true
},
{
"id": "det",
"cat": "small",
"e": "",
"no": "det",
"en": "it / that / the (neuter)",
"say": "DEH",
"hook": "'It' or 'that'; the t is silent.",
"sub": "det",
"noChild": true
},
{
"id": "litt",
"cat": "small",
"e": "",
"no": "litt",
"en": "a little",
"say": "LIT",
"hook": "'A little': 'litt melk'.",
"sub": "det",
"noChild": true
},
{
"id": "mye",
"cat": "small",
"e": "",
"no": "mye",
"en": "much / a lot",
"say": "MEW-eh",
"hook": "'Much / a lot': 'mye tid'.",
"sub": "det",
"noChild": true
},
{
"id": "flere",
"cat": "small",
"e": "",
"no": "flere",
"en": "several / more",
"say": "FLEH-reh",
"hook": "'More' or 'several'.",
"sub": "det",
"noChild": true
},
{
"id": "hver",
"cat": "small",
"e": "",
"no": "hver",
"en": "each / every",
"say": "VEHR",
"hook": "'Each' or 'every': 'hver dag'.",
"sub": "det",
"noChild": true
},
{
"id": "samme",
"cat": "small",
"e": "",
"no": "samme",
"en": "same",
"say": "SAH-meh",
"hook": "Looks like 'same'; 'det samme' = the same.",
"sub": "det",
"noChild": true
},
{
"id": "hele",
"cat": "small",
"e": "",
"no": "hele",
"en": "whole / all of",
"say": "HEH-leh",
"hook": "'Whole': 'hele dagen'.",
"sub": "det",
"noChild": true
},
{
"id": "strikke",
"cat": "hobbies",
"e": "",
"no": "strikke",
"en": "to knit",
"say": "STRIK-eh",
"hook": "Norway is famous for knitted sweaters",
"sub": "handverk",
"noChild": true
},
{
"id": "hekle",
"cat": "hobbies",
"e": "",
"no": "hekle",
"en": "to crochet",
"say": "HEK-leh",
"hook": "Sounds like \"heckle\"; crochet uses a hook",
"sub": "handverk",
"noChild": true
},
{
"id": "sy",
"cat": "hobbies",
"e": "",
"no": "sy",
"en": "to sew",
"say": "SEW",
"hook": "Cousin of English 'sew'; say the y like 'ee' with rounded lips.",
"sub": "handverk",
"noChild": true
},
{
"id": "garn",
"cat": "hobbies",
"e": "",
"no": "garn",
"en": "yarn",
"say": "GAHRN",
"hook": "English cousin: yarn",
"sub": "handverk",
"wiki": "Yarn"
},
{
"id": "strikkepinne",
"cat": "hobbies",
"e": "",
"no": "strikkepinne",
"en": "knitting needle",
"say": "STRIK-eh-pin-eh",
"hook": "strikke (knit) + pinne (stick)",
"sub": "handverk",
"wiki": "Knitting needle"
},
{
"id": "symaskin",
"cat": "hobbies",
"e": "",
"no": "symaskin",
"en": "sewing machine",
"say": "SEW-mah-sheen",
"hook": "sy (sew) + maskin (machine)",
"sub": "handverk",
"wiki": "Sewing machine"
},
{
"id": "stoff",
"cat": "hobbies",
"e": "",
"no": "stoff",
"en": "fabric",
"say": "STOFF",
"hook": "Also means \"substance\", like English stuff",
"sub": "handverk",
"noChild": true,
"wiki": "Textile"
},
{
"id": "perle",
"cat": "hobbies",
"e": "",
"no": "perle",
"en": "bead",
"say": "PAIR-leh",
"hook": "Looks like \"pearl\"",
"sub": "handverk",
"wiki": "Bead"
},
{
"id": "brodere",
"cat": "hobbies",
"e": "",
"no": "brodere",
"en": "to embroider",
"say": "bro-DEH-reh",
"hook": "Sounds like \"broider\", old English for embroider",
"sub": "handverk",
"noChild": true
},
{
"id": "keramikk",
"cat": "hobbies",
"e": "",
"no": "keramikk",
"en": "ceramics",
"say": "keh-rah-MIKK",
"hook": "Like English ceramic",
"sub": "handverk",
"noChild": true,
"wiki": "Pottery"
},
{
"id": "snekre",
"cat": "hobbies",
"e": "",
"no": "snekre",
"en": "to do carpentry",
"say": "SNEH-kreh",
"hook": "Used like: 'Han snekrer et fuglehus' = He builds a birdhouse.",
"sub": "handverk",
"noChild": true
},
{
"id": "trearbeid",
"cat": "hobbies",
"e": "",
"no": "trearbeid",
"en": "woodworking",
"say": "TREH-ar-bayd",
"hook": "tre (wood) + arbeid (work)",
"sub": "handverk",
"noChild": true,
"wiki": "Woodworking"
},
{
"id": "fotografere",
"cat": "hobbies",
"e": "",
"no": "fotografere",
"en": "to photograph",
"say": "foh-toh-grah-FEH-reh",
"hook": "Like \"photograph\" with an -ere ending",
"sub": "handverk",
"noChild": true
},
{
"id": "modellbygging",
"cat": "hobbies",
"e": "",
"no": "modellbygging",
"en": "model building",
"say": "moh-DEL-bewg-ing",
"hook": "modell + bygging (building)",
"sub": "handverk",
"noChild": true,
"wiki": "Plastic model"
},
{
"id": "origami",
"cat": "hobbies",
"e": "",
"no": "origami",
"en": "origami",
"say": "oh-ree-GAH-mee",
"hook": "Japanese word used as is",
"sub": "handverk",
"noChild": true,
"wiki": "Origami"
},
{
"id": "kortstokk",
"cat": "hobbies",
"e": "",
"no": "kortstokk",
"en": "deck of cards",
"say": "KORT-stok",
"hook": "kort (card) + stokk (stick/pack)",
"sub": "spill",
"wiki": "Playing card"
},
{
"id": "sjakk",
"cat": "hobbies",
"e": "",
"no": "sjakk",
"en": "chess",
"say": "SHAKK",
"hook": "Sounds like \"shack\"",
"sub": "spill",
"wiki": "Chess"
},
{
"id": "spillkontroller",
"cat": "hobbies",
"e": "",
"no": "spillkontroller",
"en": "game controller",
"say": "SPILL-kon-troh-lair",
"hook": "spill + kontroller",
"sub": "spill",
"wiki": "Gamepad"
},
{
"id": "brikke",
"cat": "hobbies",
"e": "",
"no": "brikke",
"en": "game piece",
"say": "BRIK-keh",
"hook": "Chess pieces are brikker",
"sub": "spill",
"wiki": "Chess piece"
},
{
"id": "poeng",
"cat": "hobbies",
"e": "",
"no": "poeng",
"en": "point / score",
"say": "poh-ENG",
"hook": "Looks like French \"point\"",
"sub": "spill",
"noChild": true
},
{
"id": "fuske",
"cat": "hobbies",
"e": "",
"no": "fuske",
"en": "to cheat",
"say": "FOOS-keh",
"hook": "Sounds like \"fuss\"; cheaters cause a fuss",
"sub": "spill",
"noChild": true
},
{
"id": "sjakkmatt",
"cat": "hobbies",
"e": "",
"no": "sjakkmatt",
"en": "checkmate",
"say": "SHAHK-mat",
"hook": "Same word as English checkmate",
"sub": "spill",
"noChild": true
},
{
"id": "bingo",
"cat": "hobbies",
"e": "",
"no": "bingo",
"en": "bingo",
"say": "BING-goh",
"hook": "Same as English",
"sub": "spill",
"noChild": true,
"wiki": "Bingo"
},
{
"id": "kryssord",
"cat": "hobbies",
"e": "",
"no": "kryssord",
"en": "crossword",
"say": "KREWSS-or",
"hook": "kryss (cross) + ord (word)",
"sub": "spill",
"noChild": true,
"wiki": "Crossword"
},
{
"id": "sudoku",
"cat": "hobbies",
"e": "",
"no": "sudoku",
"en": "sudoku",
"say": "soo-DOH-koo",
"hook": "Number puzzle, same name worldwide",
"sub": "spill",
"noChild": true,
"wiki": "Sudoku"
},
{
"id": "domino",
"cat": "hobbies",
"e": "",
"no": "domino",
"en": "domino",
"say": "DOH-mee-noh",
"hook": "Same as English",
"sub": "spill",
"wiki": "Dominoes"
},
{
"id": "yatzy",
"cat": "hobbies",
"e": "",
"no": "yatzy",
"en": "yahtzee-style dice game",
"say": "YAHT-see",
"hook": "Yatzy is a classic family game in Norway",
"sub": "spill",
"noChild": true,
"wiki": "Yahtzee"
},
{
"id": "legoklosser",
"cat": "hobbies",
"e": "",
"no": "legoklosser",
"en": "LEGO bricks",
"say": "LEH-goh-kloss-er",
"hook": "klosser = blocks; LEGO is Danish, next door",
"sub": "spill",
"wiki": "Lego"
},
{
"id": "spillkveld",
"cat": "hobbies",
"e": "",
"no": "spillkveld",
"en": "game night",
"say": "SPILL-kvel",
"hook": "spill + kveld (evening)",
"sub": "spill",
"noChild": true
},
{
"id": "mobilspill",
"cat": "hobbies",
"e": "",
"no": "mobilspill",
"en": "mobile game",
"say": "moh-BEEL-spill",
"hook": "mobil (phone) + spill",
"sub": "spill",
"wiki": "Mobile game"
},
{
"id": "kortspill",
"cat": "hobbies",
"e": "",
"no": "kortspill",
"en": "card game",
"say": "KORT-spill",
"hook": "kort + spill",
"sub": "spill",
"wiki": "Card game"
},
{
"id": "sisten",
"cat": "hobbies",
"e": "",
"no": "sisten",
"en": "tag (the game)",
"say": "SEE-sten",
"hook": "Kids shout \"sisten!\" when playing tag",
"sub": "spill"
},
{
"id": "samle",
"cat": "hobbies",
"e": "",
"no": "samle",
"en": "to collect",
"say": "SAM-leh",
"hook": "Used like: 'Jeg samler på frimerker' = I collect stamps.",
"sub": "samling",
"noChild": true
},
{
"id": "samlekort",
"cat": "hobbies",
"e": "",
"no": "samlekort",
"en": "trading card",
"say": "SAM-leh-kort",
"hook": "samle + kort",
"sub": "samling",
"wiki": "Trading card"
},
{
"id": "antikvitet",
"cat": "hobbies",
"e": "",
"no": "antikvitet",
"en": "antique",
"say": "an-tee-kvee-TEHT",
"hook": "Looks like \"antiquity\"",
"sub": "samling",
"noChild": true,
"wiki": "Antique"
},
{
"id": "loppemarked",
"cat": "hobbies",
"e": "",
"no": "loppemarked",
"en": "flea market",
"say": "LOP-peh-mar-ked",
"hook": "loppe = flea, marked = market",
"sub": "samling",
"noChild": true,
"wiki": "Flea market"
},
{
"id": "skjell",
"cat": "hobbies",
"e": "",
"no": "skjell",
"en": "shell",
"say": "SHELL",
"hook": "Sounds like \"shell\"",
"sub": "samling",
"wiki": "Seashell"
},
{
"id": "plate",
"cat": "hobbies",
"e": "",
"no": "plate",
"en": "record",
"say": "PLAH-teh",
"hook": "Also means plate or sheet",
"sub": "samling",
"wiki": "Phonograph record"
},
{
"id": "tegneserie",
"cat": "hobbies",
"e": "",
"no": "tegneserie",
"en": "comic strip",
"say": "TIGH-neh-seh-ree-eh",
"hook": "tegne (draw) + serie",
"sub": "samling",
"wiki": "Comics"
},
{
"id": "roman",
"cat": "hobbies",
"e": "",
"no": "roman",
"en": "novel",
"say": "roh-MAHN",
"hook": "Like \"romance\" novel; the word for any novel",
"sub": "samling",
"noChild": true,
"wiki": "Novel"
},
{
"id": "dikt",
"cat": "hobbies",
"e": "",
"no": "dikt",
"en": "poem",
"say": "DIKT",
"hook": "Like \"dictate\"",
"sub": "samling",
"noChild": true,
"wiki": "Poetry"
},
{
"id": "bokmerke",
"cat": "hobbies",
"e": "",
"no": "bokmerke",
"en": "bookmark",
"say": "BOOK-mehr-keh",
"hook": "bok + merke (mark)",
"sub": "samling",
"wiki": "Bookmark"
},
{
"id": "kapittel",
"cat": "hobbies",
"e": "",
"no": "kapittel",
"en": "chapter",
"say": "kah-PIT-tel",
"hook": "Like English \"chapter\" with a k",
"sub": "samling",
"noChild": true
},
{
"id": "krim",
"cat": "hobbies",
"e": "",
"no": "krim",
"en": "crime fiction",
"say": "KRIM",
"hook": "Norwegians read crime novels at Easter (påskekrim)",
"sub": "samling",
"noChild": true
},
{
"id": "bokklubb",
"cat": "hobbies",
"e": "",
"no": "bokklubb",
"en": "book club",
"say": "BOOK-kloob",
"hook": "bok + klubb",
"sub": "samling",
"noChild": true
},
{
"id": "dyrke",
"cat": "hobbies",
"e": "",
"no": "dyrke",
"en": "to grow (plants)",
"say": "DEWR-keh",
"hook": "Used like: 'Jeg dyrker tomater' = I grow tomatoes.",
"sub": "hage",
"noChild": true
},
{
"id": "kompost",
"cat": "hobbies",
"e": "",
"no": "kompost",
"en": "compost",
"say": "kom-POST",
"hook": "Same as English",
"sub": "hage",
"noChild": true,
"wiki": "Compost"
},
{
"id": "ugress",
"cat": "hobbies",
"e": "",
"no": "ugress",
"en": "weeds",
"say": "OO-gress",
"hook": "u (un) + gress (grass)",
"sub": "hage",
"noChild": true,
"wiki": "Weed"
},
{
"id": "blomsterpotte",
"cat": "hobbies",
"e": "",
"no": "blomsterpotte",
"en": "flower pot",
"say": "BLOM-ster-pot-teh",
"hook": "blomster + potte (pot)",
"sub": "hage",
"wiki": "Flowerpot"
},
{
"id": "høste",
"cat": "hobbies",
"e": "",
"no": "høste",
"en": "to harvest",
"say": "HUHSS-teh",
"hook": "Related to \"harvest\" and \"høst\" (autumn)",
"sub": "hage",
"noChild": true
},
{
"id": "kolonihage",
"cat": "hobbies",
"e": "",
"no": "kolonihage",
"en": "allotment garden",
"say": "koh-loh-nee-HAH-geh",
"hook": "Small garden plots with tiny cabins are loved in Oslo",
"sub": "hage",
"noChild": true,
"wiki": "Allotment (gardening)"
},
{
"id": "høybed",
"cat": "hobbies",
"e": "",
"no": "høybed",
"en": "raised bed",
"say": "HUH-ee-bed",
"hook": "høy = high, bed = bed",
"sub": "hage",
"wiki": "Raised-bed gardening"
},
{
"id": "krydderurt",
"cat": "hobbies",
"e": "",
"no": "krydderurt",
"en": "herb",
"say": "KREWD-der-oort",
"hook": "krydder (spice) + urt (herb)",
"sub": "hage",
"wiki": "Herb"
},
{
"id": "bærbusk",
"cat": "hobbies",
"e": "",
"no": "bærbusk",
"en": "berry bush",
"say": "BAIR-boosk",
"hook": "bær (berry) + busk (bush)",
"sub": "hage",
"wiki": "Berry"
},
{
"id": "eplehage",
"cat": "hobbies",
"e": "",
"no": "eplehage",
"en": "orchard",
"say": "EH-pleh-hah-geh",
"hook": "eple (apple) + hage (garden)",
"sub": "hage",
"wiki": "Orchard"
},
{
"id": "gjødsel",
"cat": "hobbies",
"e": "",
"no": "gjødsel",
"en": "fertilizer",
"say": "YUHD-sel",
"hook": "Looks scary, but just means plant food",
"sub": "hage",
"noChild": true,
"wiki": "Fertilizer"
},
{
"id": "dyrke grønnsaker",
"cat": "hobbies",
"e": "",
"no": "dyrke grønnsaker",
"en": "to grow vegetables",
"say": "DEWR-keh GRUHN-sah-ker",
"hook": "Home-grown veg is popular in Norway",
"sub": "hage",
"noChild": true
},
{
"id": "vanne",
"cat": "hobbies",
"e": "",
"no": "vanne",
"en": "to water",
"say": "VAN-neh",
"hook": "Related to vann (water)",
"sub": "hage",
"noChild": true
},
{
"id": "elte",
"cat": "hobbies",
"e": "",
"no": "elte",
"en": "to knead",
"say": "EL-teh",
"hook": "Kneading dough with your hands",
"sub": "matlaging",
"noChild": true
},
{
"id": "heve",
"cat": "hobbies",
"e": "",
"no": "heve",
"en": "to rise (dough)",
"say": "HEH-veh",
"hook": "Related to \"heave\"",
"sub": "matlaging",
"noChild": true
},
{
"id": "piske",
"cat": "hobbies",
"e": "",
"no": "piske",
"en": "to whip",
"say": "PIS-keh",
"hook": "Used like: 'piske krem' = whip cream.",
"sub": "matlaging",
"noChild": true
},
{
"id": "skrelle",
"cat": "hobbies",
"e": "",
"no": "skrelle",
"en": "to peel",
"say": "SKREL-leh",
"hook": "Peel an apple or potato",
"sub": "matlaging",
"noChild": true
},
{
"id": "marinere",
"cat": "hobbies",
"e": "",
"no": "marinere",
"en": "to marinate",
"say": "mah-ree-NEH-reh",
"hook": "Like English marinate",
"sub": "matlaging",
"noChild": true
},
{
"id": "surdeig",
"cat": "hobbies",
"e": "",
"no": "surdeig",
"en": "sourdough",
"say": "SEWR-dayg",
"hook": "sur = sour, deig = dough",
"sub": "matlaging",
"wiki": "Sourdough"
},
{
"id": "hjemmelaget",
"cat": "hobbies",
"e": "",
"no": "hjemmelaget",
"en": "homemade",
"say": "YEM-meh-lah-get",
"hook": "hjem (home) + laget (made)",
"sub": "matlaging",
"noChild": true
},
{
"id": "smelte",
"cat": "hobbies",
"e": "",
"no": "smelte",
"en": "to melt",
"say": "SMEL-teh",
"hook": "Same as English melt, with an s",
"sub": "matlaging",
"noChild": true
},
{
"id": "bålkos",
"cat": "hobbies",
"e": "",
"no": "bålkos",
"en": "cosy time by a campfire",
"say": "BAWL-kohss",
"hook": "bål = bonfire, kos = cosy",
"sub": "matlaging",
"noChild": true
},
{
"id": "grillkveld",
"cat": "hobbies",
"e": "",
"no": "grillkveld",
"en": "barbecue evening",
"say": "GRIL-kvel",
"hook": "grill + kveld",
"sub": "matlaging",
"noChild": true
},
{
"id": "hobby",
"cat": "hobbies",
"e": "",
"no": "hobby",
"en": "hobby",
"say": "HOB-bew",
"hook": "Same as English, with a Norwegian \"y\"",
"sub": "uttrykk",
"noChild": true
},
{
"id": "fritid",
"cat": "hobbies",
"e": "",
"no": "fritid",
"en": "free time",
"say": "FREE-teed",
"hook": "fri (free) + tid (time)",
"sub": "uttrykk",
"noChild": true
},
{
"id": "tidsfordriv",
"cat": "hobbies",
"e": "",
"no": "tidsfordriv",
"en": "pastime",
"say": "TEETS-for-dreev",
"hook": "Time + drive away",
"sub": "uttrykk",
"noChild": true
},
{
"id": "hva gjør du på fritiden?",
"cat": "hobbies",
"e": "",
"no": "hva gjør du på fritiden?",
"en": "what do you do in your free time?",
"say": "VAH YUR doo paw FREE-tee-den",
"hook": "A great small-talk question",
"sub": "uttrykk",
"noChild": true
},
{
"id": "har du en hobby?",
"cat": "hobbies",
"e": "",
"no": "har du en hobby?",
"en": "do you have a hobby?",
"say": "HAR doo en HOB-bew",
"hook": "Hobby is the same word as in English",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg driver med ...",
"cat": "hobbies",
"e": "",
"no": "jeg driver med ...",
"en": "I do / practise ...",
"say": "YAY DREE-ver meh",
"hook": "Used for sports and hobbies",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg samler på ...",
"cat": "hobbies",
"e": "",
"no": "jeg samler på ...",
"en": "I collect ...",
"say": "YAY SAM-ler paw",
"hook": "samle = to collect",
"sub": "uttrykk",
"noChild": true
},
{
"id": "skal vi spille et spill?",
"cat": "hobbies",
"e": "",
"no": "skal vi spille et spill?",
"en": "shall we play a game?",
"say": "SKAHL vee SPIL-leh et SPILL",
"hook": "A kids' favourite question",
"sub": "uttrykk",
"noChild": true
},
{
"id": "det er min tur",
"cat": "hobbies",
"e": "",
"no": "det er min tur",
"en": "it's my turn",
"say": "deh ehr MEEN TOOR",
"hook": "tur also means trip",
"sub": "uttrykk",
"noChild": true
},
{
"id": "det er din tur",
"cat": "hobbies",
"e": "",
"no": "det er din tur",
"en": "it's your turn",
"say": "deh ehr DEEN TOOR",
"hook": "min = my, din = your",
"sub": "uttrykk",
"noChild": true
},
{
"id": "hvem vinner?",
"cat": "hobbies",
"e": "",
"no": "hvem vinner?",
"en": "who is winning?",
"say": "VEM VIN-ner",
"hook": "vinner sounds like \"winner\"",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg gir meg ikke",
"cat": "hobbies",
"e": "",
"no": "jeg gir meg ikke",
"en": "I won't give up",
"say": "YAY YEER may IK-keh",
"hook": "Literally 'I give myself not'",
"sub": "uttrykk",
"noChild": true
},
{
"id": "prøv igjen",
"cat": "hobbies",
"e": "",
"no": "prøv igjen",
"en": "try again",
"say": "PRUHV ee-YEN",
"hook": "prøv = try",
"sub": "uttrykk",
"noChild": true
},
{
"id": "det var gøy!",
"cat": "hobbies",
"e": "",
"no": "det var gøy!",
"en": "that was fun!",
"say": "deh VAHR GUH-ee",
"hook": "Kids say it after a good time.",
"sub": "uttrykk",
"noChild": true
},
{
"id": "det er kjedelig",
"cat": "hobbies",
"e": "",
"no": "det er kjedelig",
"en": "it's boring",
"say": "deh ehr SHEH-deh-lee",
"hook": "kj = sh sound",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg har lyst til å ...",
"cat": "hobbies",
"e": "",
"no": "jeg har lyst til å ...",
"en": "I feel like ...",
"say": "YAY HAR LEWST til aw",
"hook": "lyst = desire",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg er flink til å ...",
"cat": "hobbies",
"e": "",
"no": "jeg er flink til å ...",
"en": "I'm good at ...",
"say": "YAY ehr FLINK til aw",
"hook": "flink = skilled",
"sub": "uttrykk",
"noChild": true
},
{
"id": "la oss prøve",
"cat": "hobbies",
"e": "",
"no": "la oss prøve",
"en": "let's try",
"say": "LAH oss PRUH-veh",
"hook": "la oss = let us",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg liker å ...",
"cat": "hobbies",
"e": "",
"no": "jeg liker å ...",
"en": "I like to ...",
"say": "YAY LEE-ker aw",
"hook": "liker = like",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg øver meg",
"cat": "hobbies",
"e": "",
"no": "jeg øver meg",
"en": "I'm practising",
"say": "YAY UH-ver may",
"hook": "øve = to practise",
"sub": "uttrykk",
"noChild": true
},
{
"id": "prøve ut",
"cat": "hobbies",
"e": "",
"no": "prøve ut",
"en": "to try out",
"say": "PRUH-veh oot",
"hook": "prøve + ut (out)",
"sub": "uttrykk",
"noChild": true
},
{
"id": "bruke tid på",
"cat": "hobbies",
"e": "",
"no": "bruke tid på",
"en": "to spend time on",
"say": "BREW-keh teed paw",
"hook": "bruke = use",
"sub": "uttrykk",
"noChild": true
},
{
"id": "ha det gøy",
"cat": "hobbies",
"e": "",
"no": "ha det gøy",
"en": "have fun",
"say": "HAH deh GUH-ee",
"hook": "gøy = fun",
"sub": "uttrykk",
"noChild": true
},
{
"id": "det ble fint!",
"cat": "hobbies",
"e": "",
"no": "det ble fint!",
"en": "it turned out nice!",
"say": "deh BLEH FEENT",
"hook": "Say it when your craft works",
"sub": "uttrykk",
"noChild": true
},
{
"id": "sløyd",
"cat": "hobbies",
"e": "",
"no": "sløyd",
"en": "handicraft class",
"say": "SLOYD",
"hook": "School subject for making things by hand",
"sub": "handverk",
"noChild": true
},
{
"id": "strikkeoppskrift",
"cat": "hobbies",
"e": "",
"no": "strikkeoppskrift",
"en": "knitting pattern",
"say": "STRIK-keh-op-skrift",
"hook": "strikke + oppskrift",
"sub": "handverk",
"noChild": true
},
{
"id": "nøste",
"cat": "hobbies",
"e": "",
"no": "nøste",
"en": "ball of yarn",
"say": "NUHSS-teh",
"hook": "A ball of wool for knitting",
"sub": "handverk",
"wiki": "Yarn"
},
{
"id": "ullgarn",
"cat": "hobbies",
"e": "",
"no": "ullgarn",
"en": "wool yarn",
"say": "OOL-garn",
"hook": "ull = wool",
"sub": "handverk",
"wiki": "Wool"
},
{
"id": "gartnerbutikk",
"cat": "hobbies",
"e": "",
"no": "hagesenter",
"en": "garden centre",
"say": "HAH-geh-sen-ter",
"hook": "hage (garden) + senter (centre)",
"sub": "hage",
"noChild": true
},
{
"id": "hagemøbel",
"cat": "hobbies",
"e": "",
"no": "hagemøbel",
"en": "garden furniture",
"say": "HAH-geh-muh-bel",
"hook": "hage + møbel",
"sub": "hage",
"wiki": "Garden furniture"
},
{
"id": "bakebrett",
"cat": "hobbies",
"e": "",
"no": "bakebrett",
"en": "baking tray",
"say": "BAH-keh-bret",
"hook": "bake + brett (tray)",
"sub": "matlaging",
"wiki": "Baking sheet"
},
{
"id": "smultringer",
"cat": "hobbies",
"e": "",
"no": "smultringer",
"en": "doughnuts",
"say": "SMOOL-tring-er",
"hook": "Fried in smult (lard)",
"sub": "matlaging",
"wiki": "Doughnut"
},
{
"id": "boller",
"cat": "hobbies",
"e": "",
"no": "boller",
"en": "buns",
"say": "BOL-ler",
"hook": "'Kanelboller' = cinnamon buns, a Norwegian favorite.",
"sub": "matlaging",
"wiki": "Bun"
},
{
"id": "piano",
"cat": "music",
"e": "",
"no": "piano",
"en": "piano",
"say": "PYAH-noh",
"hook": "Same as English",
"sub": "instrument",
"wiki": "Piano"
},
{
"id": "fiolin",
"cat": "music",
"e": "",
"no": "fiolin",
"en": "violin",
"say": "fee-oh-LEEN",
"hook": "Sounds like \"violin\"",
"sub": "instrument",
"wiki": "Violin"
},
{
"id": "trommer",
"cat": "music",
"e": "",
"no": "trommer",
"en": "drums",
"say": "TROM-mer",
"hook": "Sounds like \"drummer\"",
"sub": "instrument",
"wiki": "Drum kit"
},
{
"id": "blokkfløyte",
"cat": "music",
"e": "",
"no": "blokkfløyte",
"en": "recorder",
"say": "BLOK-fluh-ee-teh",
"hook": "blokk + fløyte; kids learn this at school",
"sub": "instrument",
"wiki": "Recorder (musical instrument)"
},
{
"id": "trompet",
"cat": "music",
"e": "",
"no": "trompet",
"en": "trumpet",
"say": "trom-PET",
"hook": "Same as English trumpet",
"sub": "instrument",
"wiki": "Trumpet"
},
{
"id": "saksofon",
"cat": "music",
"e": "",
"no": "saksofon",
"en": "saxophone",
"say": "SAK-soh-fohn",
"hook": "Same as English",
"sub": "instrument",
"wiki": "Saxophone"
},
{
"id": "harmonika",
"cat": "music",
"e": "",
"no": "harmonika",
"en": "accordion",
"say": "har-MOH-nee-kah",
"hook": "Squeezebox, from \"harmonica\"",
"sub": "instrument",
"wiki": "Accordion"
},
{
"id": "munnspill",
"cat": "music",
"e": "",
"no": "munnspill",
"en": "harmonica",
"say": "MOON-spill",
"hook": "munn (mouth) + spill (play)",
"sub": "instrument",
"wiki": "Harmonica"
},
{
"id": "bass",
"cat": "music",
"e": "",
"no": "bass",
"en": "bass guitar",
"say": "BASS",
"hook": "Same as English bass",
"sub": "instrument",
"wiki": "Bass guitar"
},
{
"id": "cello",
"cat": "music",
"e": "",
"no": "cello",
"en": "cello",
"say": "SHEL-loh",
"hook": "Same word as English.",
"sub": "instrument",
"wiki": "Cello"
},
{
"id": "klarinett",
"cat": "music",
"e": "",
"no": "klarinett",
"en": "clarinet",
"say": "klah-ree-NET",
"hook": "Looks like clarinet",
"sub": "instrument",
"wiki": "Clarinet"
},
{
"id": "hardingfele",
"cat": "music",
"e": "",
"no": "hardingfele",
"en": "Hardanger fiddle",
"say": "HAR-ding-feh-leh",
"hook": "Norway's national instrument, from Hardanger",
"sub": "instrument",
"wiki": "Hardanger fiddle"
},
{
"id": "ukulele",
"cat": "music",
"e": "",
"no": "ukulele",
"en": "ukulele",
"say": "oo-koo-LEH-leh",
"hook": "Same name as English",
"sub": "instrument",
"wiki": "Ukulele"
},
{
"id": "elgitar",
"cat": "music",
"e": "",
"no": "elgitar",
"en": "electric guitar",
"say": "EL-gee-tahr",
"hook": "el = electric",
"sub": "instrument",
"wiki": "Electric guitar"
},
{
"id": "stemme",
"cat": "music",
"e": "",
"no": "stemme",
"en": "to tune / voice",
"say": "STEM-meh",
"hook": "Also means \"voice\" and \"to vote\"",
"sub": "instrument",
"noChild": true
},
{
"id": "melodi",
"cat": "music",
"e": "",
"no": "melodi",
"en": "melody",
"say": "meh-loh-DEE",
"hook": "Same as English melody",
"sub": "musikk",
"noChild": true
},
{
"id": "rytme",
"cat": "music",
"e": "",
"no": "rytme",
"en": "rhythm",
"say": "REWT-meh",
"hook": "Sounds like \"rhythm\"",
"sub": "musikk",
"noChild": true
},
{
"id": "takt",
"cat": "music",
"e": "",
"no": "takt",
"en": "beat / bar",
"say": "TAHKT",
"hook": "Also means tact",
"sub": "musikk",
"noChild": true
},
{
"id": "tone",
"cat": "music",
"e": "",
"no": "tone",
"en": "note / tone",
"say": "TOH-neh",
"hook": "Same as English tone",
"sub": "musikk",
"noChild": true
},
{
"id": "akkord",
"cat": "music",
"e": "",
"no": "akkord",
"en": "chord",
"say": "ah-KORD",
"hook": "Looks like \"accord\"",
"sub": "musikk",
"noChild": true
},
{
"id": "noter",
"cat": "music",
"e": "",
"no": "noter",
"en": "sheet music",
"say": "NOH-ter",
"hook": "Sounds like \"notes\"",
"sub": "musikk",
"wiki": "Sheet music"
},
{
"id": "låt",
"cat": "music",
"e": "",
"no": "låt",
"en": "song / tune",
"say": "LAWT",
"hook": "Used for pop songs",
"sub": "musikk",
"noChild": true
},
{
"id": "refreng",
"cat": "music",
"e": "",
"no": "refreng",
"en": "chorus",
"say": "reh-FRENG",
"hook": "Like French \"refrain\"",
"sub": "musikk",
"noChild": true
},
{
"id": "vers",
"cat": "music",
"e": "",
"no": "vers",
"en": "verse",
"say": "VAIRSH",
"hook": "Same as English verse",
"sub": "musikk",
"noChild": true
},
{
"id": "sangtekst",
"cat": "music",
"e": "",
"no": "sangtekst",
"en": "lyrics",
"say": "SANG-tekst",
"hook": "sang + tekst (text)",
"sub": "musikk",
"noChild": true
},
{
"id": "album",
"cat": "music",
"e": "",
"no": "album",
"en": "album",
"say": "AL-bum",
"hook": "Same as English",
"sub": "musikk",
"wiki": "Album"
},
{
"id": "konsert",
"cat": "music",
"e": "",
"no": "konsert",
"en": "concert",
"say": "kon-SAIRT",
"hook": "Same as English",
"sub": "musikk",
"noChild": true,
"wiki": "Concert"
},
{
"id": "band",
"cat": "music",
"e": "",
"no": "band",
"en": "band",
"say": "BAND",
"hook": "Same as English",
"sub": "musikk",
"noChild": true
},
{
"id": "orkester",
"cat": "music",
"e": "",
"no": "orkester",
"en": "orchestra",
"say": "or-KES-ter",
"hook": "Like orchestra",
"sub": "musikk",
"noChild": true,
"wiki": "Orchestra"
},
{
"id": "dirigent",
"cat": "music",
"e": "",
"no": "dirigent",
"en": "conductor",
"say": "dee-ree-GENT",
"hook": "Looks like \"director\"",
"sub": "musikk",
"noChild": true
},
{
"id": "scene",
"cat": "music",
"e": "",
"no": "scene",
"en": "stage",
"say": "SEH-neh",
"hook": "Like \"scene\"",
"sub": "musikk",
"noChild": true,
"wiki": "Stage (theatre)"
},
{
"id": "applaus",
"cat": "music",
"e": "",
"no": "applaus",
"en": "applause",
"say": "ap-LOWSS",
"hook": "Same as English",
"sub": "musikk",
"noChild": true
},
{
"id": "platespiller",
"cat": "music",
"e": "",
"no": "platespiller",
"en": "record player",
"say": "PLAH-teh-spil-ler",
"hook": "plate + spiller",
"sub": "musikk",
"wiki": "Phonograph"
},
{
"id": "komponist",
"cat": "music",
"e": "",
"no": "komponist",
"en": "composer",
"say": "kom-poh-NIST",
"hook": "Same as English",
"sub": "musikk",
"noChild": true
},
{
"id": "øvelse",
"cat": "music",
"e": "",
"no": "øvelse",
"en": "practice",
"say": "UH-vel-seh",
"hook": "øve = to practise",
"sub": "musikk",
"noChild": true
},
{
"id": "festival",
"cat": "music",
"e": "",
"no": "festival",
"en": "festival",
"say": "fes-tee-VAHL",
"hook": "Same as English",
"sub": "musikk",
"noChild": true
},
{
"id": "folkemusikk",
"cat": "music",
"e": "",
"no": "folkemusikk",
"en": "folk music",
"say": "FOL-keh-moo-seek",
"hook": "folk + musikk",
"sub": "musikk",
"noChild": true
},
{
"id": "joik",
"cat": "music",
"e": "",
"no": "joik",
"en": "joik (Sami song)",
"say": "YOYK",
"hook": "Traditional Sami singing from northern Norway",
"sub": "musikk",
"noChild": true
},
{
"id": "korps",
"cat": "music",
"e": "",
"no": "korps",
"en": "marching band",
"say": "KORPS",
"hook": "Every 17 May has marching bands",
"sub": "musikk",
"noChild": true
},
{
"id": "danser",
"cat": "music",
"e": "",
"no": "danser",
"en": "dancer",
"say": "DAN-ser",
"hook": "Same as English dancer",
"sub": "sang",
"noChild": true
},
{
"id": "ballett",
"cat": "music",
"e": "",
"no": "ballett",
"en": "ballet",
"say": "bah-LET",
"hook": "Same as English",
"sub": "sang",
"noChild": true,
"wiki": "Ballet"
},
{
"id": "folkedans",
"cat": "music",
"e": "",
"no": "folkedans",
"en": "folk dance",
"say": "FOL-keh-dans",
"hook": "folk + dans",
"sub": "sang",
"noChild": true
},
{
"id": "halling",
"cat": "music",
"e": "",
"no": "halling",
"en": "halling (folk dance)",
"say": "HAL-ling",
"hook": "Acrobatic Norwegian men's folk dance",
"sub": "sang",
"noChild": true
},
{
"id": "vals",
"cat": "music",
"e": "",
"no": "vals",
"en": "waltz",
"say": "VALS",
"hook": "Same as English waltz",
"sub": "sang",
"noChild": true
},
{
"id": "kor",
"cat": "music",
"e": "",
"no": "kor",
"en": "choir",
"say": "KOHR",
"hook": "Like \"chorus\"",
"sub": "sang",
"noChild": true
},
{
"id": "nynne",
"cat": "music",
"e": "",
"no": "nynne",
"en": "to hum",
"say": "NEWN-neh",
"hook": "Soft singing to a baby",
"sub": "sang",
"noChild": true
},
{
"id": "tralle",
"cat": "music",
"e": "",
"no": "tralle",
"en": "to sing along",
"say": "TRAL-leh",
"hook": "Like \"tra-la-la\"",
"sub": "sang",
"noChild": true
},
{
"id": "vuggevise",
"cat": "music",
"e": "",
"no": "vuggevise",
"en": "lullaby",
"say": "VOOG-geh-vee-seh",
"hook": "vugge = cradle, vise = song",
"sub": "sang",
"noChild": true
},
{
"id": "regle",
"cat": "music",
"e": "",
"no": "regle",
"en": "nursery rhyme",
"say": "RAY-gleh",
"hook": "Kids learn them young",
"sub": "sang",
"noChild": true
},
{
"id": "sangbok",
"cat": "music",
"e": "",
"no": "sangbok",
"en": "songbook",
"say": "SANG-book",
"hook": "sang + bok",
"sub": "sang",
"wiki": "Songbook"
},
{
"id": "akvarell",
"cat": "music",
"e": "",
"no": "akvarell",
"en": "watercolour",
"say": "ak-vah-REL",
"hook": "Same as English",
"sub": "kunst",
"wiki": "Watercolor painting"
},
{
"id": "oljemaling",
"cat": "music",
"e": "",
"no": "oljemaling",
"en": "oil paint",
"say": "OL-yeh-mah-ling",
"hook": "olje (oil) + maling (paint)",
"sub": "kunst",
"wiki": "Oil paint"
},
{
"id": "skisse",
"cat": "music",
"e": "",
"no": "skisse",
"en": "sketch",
"say": "SKIS-seh",
"hook": "Same as English sketch",
"sub": "kunst",
"noChild": true
},
{
"id": "skissebok",
"cat": "music",
"e": "",
"no": "skissebok",
"en": "sketchbook",
"say": "SKIS-seh-book",
"hook": "skisse + bok",
"sub": "kunst",
"wiki": "Sketchbook"
},
{
"id": "lerret",
"cat": "music",
"e": "",
"no": "lerret",
"en": "canvas",
"say": "LEH-ret",
"hook": "Also means cinema screen",
"sub": "kunst",
"wiki": "Canvas"
},
{
"id": "staffeli",
"cat": "music",
"e": "",
"no": "staffeli",
"en": "easel",
"say": "stah-feh-LEE",
"hook": "Painters stand at it",
"sub": "kunst",
"wiki": "Easel"
},
{
"id": "palett",
"cat": "music",
"e": "",
"no": "palett",
"en": "palette",
"say": "pah-LET",
"hook": "Same as English",
"sub": "kunst",
"wiki": "Palette (painting)"
},
{
"id": "kunst",
"cat": "music",
"e": "",
"no": "kunst",
"en": "art",
"say": "KOONST",
"hook": "Related to German Kunst",
"sub": "kunst",
"noChild": true
},
{
"id": "portrett",
"cat": "music",
"e": "",
"no": "portrett",
"en": "portrait",
"say": "por-TRET",
"hook": "Same as English",
"sub": "kunst",
"noChild": true
},
{
"id": "landskap",
"cat": "music",
"e": "",
"no": "landskap",
"en": "landscape",
"say": "LAND-skahp",
"hook": "land + skap",
"sub": "kunst",
"noChild": true,
"wiki": "Landscape"
},
{
"id": "skulptur",
"cat": "music",
"e": "",
"no": "skulptur",
"en": "sculpture",
"say": "skoolp-TEWR",
"hook": "Same as English",
"sub": "kunst",
"wiki": "Sculpture"
},
{
"id": "graffiti",
"cat": "music",
"e": "",
"no": "graffiti",
"en": "graffiti",
"say": "grah-FEE-tee",
"hook": "Same as English",
"sub": "kunst",
"noChild": true,
"wiki": "Graffiti"
},
{
"id": "mosaikk",
"cat": "music",
"e": "",
"no": "mosaikk",
"en": "mosaic",
"say": "moh-sah-IKK",
"hook": "Same as English",
"sub": "kunst",
"wiki": "Mosaic"
},
{
"id": "teater",
"cat": "music",
"e": "",
"no": "teater",
"en": "theatre",
"say": "teh-AH-ter",
"hook": "Same as English",
"sub": "teater",
"noChild": true,
"wiki": "Theatre"
},
{
"id": "skuespill",
"cat": "music",
"e": "",
"no": "skuespill",
"en": "play (drama)",
"say": "SKOO-eh-spill",
"hook": "skue + spill",
"sub": "teater",
"noChild": true
},
{
"id": "rolle",
"cat": "music",
"e": "",
"no": "rolle",
"en": "role",
"say": "ROL-leh",
"hook": "Same as English role",
"sub": "teater",
"noChild": true
},
{
"id": "kulisse",
"cat": "music",
"e": "",
"no": "kulisse",
"en": "backdrop",
"say": "koo-LIS-seh",
"hook": "Like \"coulisse\"",
"sub": "teater",
"noChild": true
},
{
"id": "kostyme",
"cat": "music",
"e": "",
"no": "kostyme",
"en": "costume",
"say": "kos-TEW-meh",
"hook": "Same as English",
"sub": "teater",
"wiki": "Costume"
},
{
"id": "forestilling",
"cat": "music",
"e": "",
"no": "forestilling",
"en": "performance",
"say": "FOH-reh-stil-ling",
"hook": "Show at a theatre",
"sub": "teater",
"noChild": true
},
{
"id": "regissør",
"cat": "music",
"e": "",
"no": "regissør",
"en": "director",
"say": "reh-shee-SUHR",
"hook": "Looks like \"regisseur\"",
"sub": "teater",
"noChild": true
},
{
"id": "manus",
"cat": "music",
"e": "",
"no": "manus",
"en": "script",
"say": "MAH-noos",
"hook": "Related to \"manuscript\"",
"sub": "teater",
"noChild": true
},
{
"id": "replikk",
"cat": "music",
"e": "",
"no": "replikk",
"en": "line (spoken)",
"say": "reh-PLIKK",
"hook": "Used like: 'Han glemte replikken' = He forgot his line.",
"sub": "teater",
"noChild": true
},
{
"id": "premiere",
"cat": "music",
"e": "",
"no": "premiere",
"en": "opening night",
"say": "preh-mee-AIR-eh",
"hook": "Same as English premiere",
"sub": "teater",
"noChild": true
},
{
"id": "popkorn",
"cat": "music",
"e": "",
"no": "popkorn",
"en": "popcorn",
"say": "POP-korn",
"hook": "Same as English",
"sub": "teater",
"wiki": "Popcorn"
},
{
"id": "undertekst",
"cat": "music",
"e": "",
"no": "undertekst",
"en": "subtitle",
"say": "OON-ner-tekst",
"hook": "under + tekst",
"sub": "teater",
"noChild": true
},
{
"id": "komedie",
"cat": "music",
"e": "",
"no": "komedie",
"en": "comedy",
"say": "koh-meh-DEE",
"hook": "Same as English",
"sub": "teater",
"noChild": true
},
{
"id": "skrekkfilm",
"cat": "music",
"e": "",
"no": "skrekkfilm",
"en": "horror film",
"say": "SKREK-film",
"hook": "skrekk = fright",
"sub": "teater",
"noChild": true
},
{
"id": "dokumentar",
"cat": "music",
"e": "",
"no": "dokumentar",
"en": "documentary",
"say": "doh-koo-men-TAHR",
"hook": "Same as English",
"sub": "teater",
"noChild": true
},
{
"id": "eventyrfilm",
"cat": "music",
"e": "",
"no": "eventyrfilm",
"en": "adventure film",
"say": "EH-ven-tewr-film",
"hook": "eventyr = adventure / fairy tale",
"sub": "teater",
"noChild": true
},
{
"id": "musikal",
"cat": "music",
"e": "",
"no": "musikal",
"en": "musical",
"say": "moo-see-KAHL",
"hook": "Same as English",
"sub": "teater",
"noChild": true
},
{
"id": "opera",
"cat": "music",
"e": "",
"no": "opera",
"en": "opera",
"say": "OH-peh-rah",
"hook": "Same as English",
"sub": "teater",
"noChild": true,
"wiki": "Opera"
},
{
"id": "dukketeater",
"cat": "music",
"e": "",
"no": "dukketeater",
"en": "puppet theatre",
"say": "DOOK-keh-teh-ah-ter",
"hook": "dukke + teater",
"sub": "teater",
"wiki": "Puppetry"
},
{
"id": "utstilling",
"cat": "music",
"e": "",
"no": "utstilling",
"en": "exhibition",
"say": "OOT-stil-ling",
"hook": "ut (out) + stilling",
"sub": "museum",
"noChild": true
},
{
"id": "kunstmuseum",
"cat": "music",
"e": "",
"no": "kunstmuseum",
"en": "art museum",
"say": "KOONST-moo-seh-um",
"hook": "kunst + museum",
"sub": "museum",
"noChild": true
},
{
"id": "kunstgalleri",
"cat": "music",
"e": "",
"no": "kunstgalleri",
"en": "art gallery",
"say": "KOONST-gal-leh-ree",
"hook": "kunst + galleri",
"sub": "museum",
"noChild": true
},
{
"id": "galleri",
"cat": "music",
"e": "",
"no": "galleri",
"en": "gallery",
"say": "gal-leh-REE",
"hook": "Same as English",
"sub": "museum",
"noChild": true
},
{
"id": "omvisning",
"cat": "music",
"e": "",
"no": "omvisning",
"en": "guided tour",
"say": "OM-vee-sning",
"hook": "om (around) + visning",
"sub": "museum",
"noChild": true
},
{
"id": "guide",
"cat": "music",
"e": "",
"no": "guide",
"en": "guide",
"say": "GIGHD",
"hook": "Same as English",
"sub": "museum",
"noChild": true
},
{
"id": "audioguide",
"cat": "music",
"e": "",
"no": "audioguide",
"en": "audio guide",
"say": "OW-dee-oh-gighd",
"hook": "Same as English",
"sub": "museum",
"noChild": true
},
{
"id": "statue",
"cat": "music",
"e": "",
"no": "statue",
"en": "statue",
"say": "STAH-too-eh",
"hook": "Same as English",
"sub": "museum",
"wiki": "Statue"
},
{
"id": "original",
"cat": "music",
"e": "",
"no": "original",
"en": "original",
"say": "oh-ree-gee-NAHL",
"hook": "Same as English",
"sub": "museum",
"noChild": true
},
{
"id": "vikingskip",
"cat": "music",
"e": "",
"no": "vikingskip",
"en": "Viking ship",
"say": "VEE-king-sheep",
"hook": "Oslo has well-kept Viking ships",
"sub": "museum",
"wiki": "Viking ship"
},
{
"id": "Vikingskipshuset",
"cat": "music",
"e": "",
"no": "Vikingskipshuset",
"en": "Viking Ship Museum",
"say": "VEE-kings-sheeps-hoo-seh",
"hook": "Museum in Oslo with real Viking ships",
"sub": "museum",
"noChild": true,
"wiki": "Viking Ship Museum"
},
{
"id": "Munchmuseet",
"cat": "music",
"e": "",
"no": "Munchmuseet",
"en": "Munch Museum",
"say": "MOONK-moo-seh-eh",
"hook": "Home of The Scream, in Oslo",
"sub": "museum",
"noChild": true,
"wiki": "Munch Museum"
},
{
"id": "Nasjonalmuseet",
"cat": "music",
"e": "",
"no": "Nasjonalmuseet",
"en": "National Museum",
"say": "nah-shoo-NAHL-moo-seh-eh",
"hook": "Norway's biggest art museum, in Oslo",
"sub": "museum",
"noChild": true,
"wiki": "National Museum of Art, Architecture and Design"
},
{
"id": "Frammuseet",
"cat": "music",
"e": "",
"no": "Frammuseet",
"en": "Fram Museum",
"say": "FRAHM-moo-seh-eh",
"hook": "Holds the polar ship Fram",
"sub": "museum",
"noChild": true,
"wiki": "Fram Museum"
},
{
"id": "oldtid",
"cat": "music",
"e": "",
"no": "oldtid",
"en": "ancient times",
"say": "OLD-teed",
"hook": "old + tid",
"sub": "museum",
"noChild": true
},
{
"id": "middelalder",
"cat": "music",
"e": "",
"no": "middelalder",
"en": "Middle Ages",
"say": "MID-del-al-der",
"hook": "middel + alder (age)",
"sub": "museum",
"noChild": true
},
{
"id": "arkeolog",
"cat": "music",
"e": "",
"no": "arkeolog",
"en": "archaeologist",
"say": "ar-keh-oh-LOHG",
"hook": "Same as English",
"sub": "museum",
"noChild": true
},
{
"id": "fossil",
"cat": "music",
"e": "",
"no": "fossil",
"en": "fossil",
"say": "fos-SEEL",
"hook": "Same as English",
"sub": "museum",
"wiki": "Fossil"
},
{
"id": "kulturarv",
"cat": "music",
"e": "",
"no": "kulturarv",
"en": "cultural heritage",
"say": "kool-TEWR-arv",
"hook": "kultur + arv (inheritance)",
"sub": "museum",
"noChild": true
},
{
"id": "gratis inngang",
"cat": "music",
"e": "",
"no": "gratis inngang",
"en": "free entry",
"say": "GRAH-tiss IN-gang",
"hook": "gratis = free",
"sub": "museum",
"noChild": true
},
{
"id": "åpningstid",
"cat": "music",
"e": "",
"no": "åpningstid",
"en": "opening hours",
"say": "AWP-nings-teed",
"hook": "åpning + tid",
"sub": "museum",
"noChild": true
},
{
"id": "rustning",
"cat": "music",
"e": "",
"no": "rustning",
"en": "armour",
"say": "ROOST-ning",
"hook": "Knights wore it",
"sub": "museum",
"wiki": "Plate armour"
},
{
"id": "har dere ledig bord?",
"cat": "restaurant",
"e": "",
"no": "har dere ledig bord?",
"en": "do you have a free table?",
"say": "hahr DEH-reh LAY-dee BOOR",
"hook": "Ledig = free, vacant",
"sub": "bestilling",
"noChild": true
},
{
"id": "et bord for to",
"cat": "restaurant",
"e": "",
"no": "et bord for to",
"en": "a table for two",
"say": "et BOOR for TOO",
"hook": "\"For to\" sounds just like \"for two\"",
"sub": "bestilling",
"noChild": true
},
{
"id": "et bord for fire",
"cat": "restaurant",
"e": "",
"no": "et bord for fire",
"en": "a table for four",
"say": "et BOOR for FEE-reh",
"hook": "Fire means four; the hot thing is \"ild\"",
"sub": "bestilling",
"noChild": true
},
{
"id": "jeg har bestilt bord",
"cat": "restaurant",
"e": "",
"no": "jeg har bestilt bord",
"en": "I have booked a table",
"say": "yay hahr beh-STILT BOOR",
"hook": "Bestilt is like \"ordered\": a booking",
"sub": "bestilling",
"noChild": true
},
{
"id": "kan jeg få menyen?",
"cat": "restaurant",
"e": "",
"no": "kan jeg få menyen?",
"en": "can I have the menu?",
"say": "kahn yay FOH meh-NEW-en",
"hook": "Meny is menu; -en means \"the\"",
"sub": "bestilling",
"noChild": true
},
{
"id": "hva anbefaler du?",
"cat": "restaurant",
"e": "",
"no": "hva anbefaler du?",
"en": "what do you recommend?",
"say": "vah AHN-beh-fah-ler doo",
"hook": "Anbefale = recommend",
"sub": "bestilling",
"noChild": true
},
{
"id": "jeg vil gjerne ha",
"cat": "restaurant",
"e": "",
"no": "jeg vil gjerne ha",
"en": "I would like to have",
"say": "yay vil YAIR-neh HAH",
"hook": "Gjerne means gladly: the polite way to order",
"sub": "bestilling",
"noChild": true
},
{
"id": "jeg tar",
"cat": "restaurant",
"e": "",
"no": "jeg tar",
"en": "I'll take",
"say": "yay TAHR",
"hook": "Short and common: \"Jeg tar kaffe\"",
"sub": "bestilling",
"noChild": true
},
{
"id": "kan vi få bestille?",
"cat": "restaurant",
"e": "",
"no": "kan vi få bestille?",
"en": "can we order?",
"say": "kahn vee FOH beh-STIL-eh",
"hook": "Bestille = to order or book",
"sub": "bestilling",
"noChild": true
},
{
"id": "vi er klare til å bestille",
"cat": "restaurant",
"e": "",
"no": "vi er klare til å bestille",
"en": "we are ready to order",
"say": "vee eh KLAH-reh til oh beh-STIL-eh",
"hook": "Say it when the waiter hovers",
"sub": "bestilling",
"noChild": true
},
{
"id": "er det glutenfritt?",
"cat": "restaurant",
"e": "",
"no": "er det glutenfritt?",
"en": "is it gluten-free?",
"say": "eh deh GLOO-ten-fritt",
"hook": "Fri = free, so glutenfritt = gluten-free",
"sub": "bestilling",
"noChild": true
},
{
"id": "jeg er allergisk mot nøtter",
"cat": "restaurant",
"e": "",
"no": "jeg er allergisk mot nøtter",
"en": "I am allergic to nuts",
"say": "yay eh ah-LAIR-gisk moot NUH-ter",
"hook": "Allergisk is almost English; nøtter = nuts",
"sub": "bestilling",
"noChild": true
},
{
"id": "jeg spiser ikke kjøtt",
"cat": "restaurant",
"e": "",
"no": "jeg spiser ikke kjøtt",
"en": "I don't eat meat",
"say": "yay SPEE-ser IK-eh SHUHT",
"hook": "Kjøtt starts with a soft \"sh\" sound",
"sub": "bestilling",
"noChild": true
},
{
"id": "jeg er vegetarianer",
"cat": "restaurant",
"e": "",
"no": "jeg er vegetarianer",
"en": "I am a vegetarian",
"say": "yay eh veh-geh-tah-ree-AH-ner",
"hook": "Easy cognate: vegetarian + -er",
"sub": "bestilling",
"noChild": true
},
{
"id": "uten løk",
"cat": "restaurant",
"e": "",
"no": "uten løk",
"en": "without onion",
"say": "OO-ten LUHK",
"hook": "Uten means without: handy for picky eaters",
"sub": "bestilling",
"noChild": true
},
{
"id": "med ekstra ost",
"cat": "restaurant",
"e": "",
"no": "med ekstra ost",
"en": "with extra cheese",
"say": "meh EK-strah OOST",
"hook": "Ekstra is the same as English; ost = cheese",
"sub": "bestilling",
"noChild": true
},
{
"id": "en barnemeny",
"cat": "restaurant",
"e": "",
"no": "en barnemeny",
"en": "a kids' menu",
"say": "en BAR-neh-meh-new",
"hook": "Barn = child, so a child menu",
"sub": "bestilling",
"noChild": true
},
{
"id": "vi trenger en barnestol",
"cat": "restaurant",
"e": "",
"no": "vi trenger en barnestol",
"en": "we need a highchair",
"say": "vee TRENG-er en BAR-neh-stool",
"hook": "Trenger = need",
"sub": "bestilling",
"noChild": true
},
{
"id": "kan jeg få litt mer vann?",
"cat": "restaurant",
"e": "",
"no": "kan jeg få litt mer vann?",
"en": "can I have some more water?",
"say": "kahn yay FOH lit MEHR van",
"hook": "Mer = more, vann = water, like \"wet\"",
"sub": "bestilling",
"noChild": true
},
{
"id": "dagens rett",
"cat": "restaurant",
"e": "",
"no": "dagens rett",
"en": "dish of the day",
"say": "DAH-gens RET",
"hook": "Dagens = of the day; rett = dish",
"sub": "bestilling",
"noChild": true
},
{
"id": "spise her",
"cat": "restaurant",
"e": "",
"no": "spise her",
"en": "eat here",
"say": "SPEE-seh HEHR",
"hook": "Staff may ask: \"Spise her eller ta med?\"",
"sub": "bestilling",
"noChild": true
},
{
"id": "forrett",
"cat": "restaurant",
"e": "",
"no": "forrett",
"en": "starter",
"say": "FOR-ret",
"hook": "For + rett: the dish before",
"sub": "meny",
"noChild": true
},
{
"id": "hovedrett",
"cat": "restaurant",
"e": "",
"no": "hovedrett",
"en": "main course",
"say": "HOH-ved-ret",
"hook": "Hoved = head/main: the main dish",
"sub": "meny",
"noChild": true
},
{
"id": "tilbehør",
"cat": "restaurant",
"e": "",
"no": "tilbehør",
"en": "side dish / accompaniment",
"say": "TIL-beh-hur",
"hook": "Til + behør: what comes along with it",
"sub": "meny",
"noChild": true
},
{
"id": "dagens suppe",
"cat": "restaurant",
"e": "",
"no": "dagens suppe",
"en": "soup of the day",
"say": "DAH-gens SOO-peh",
"hook": "Suppe is soup",
"sub": "meny",
"noChild": true
},
{
"id": "dagens fisk",
"cat": "restaurant",
"e": "",
"no": "dagens fisk",
"en": "fish of the day",
"say": "DAH-gens FISK",
"hook": "Fisk is just \"fish\"",
"sub": "meny",
"noChild": true
},
{
"id": "pommes frites",
"cat": "restaurant",
"e": "",
"no": "pommes frites",
"en": "french fries",
"say": "pom FRIT",
"hook": "Borrowed from French",
"sub": "meny",
"wiki": "French fries"
},
{
"id": "biff",
"cat": "restaurant",
"e": "",
"no": "biff",
"en": "steak / beef",
"say": "BIFF",
"hook": "From English \"beef\"",
"sub": "meny",
"wiki": "Steak"
},
{
"id": "svinekotelett",
"cat": "restaurant",
"e": "",
"no": "svinekotelett",
"en": "pork chop",
"say": "SVEE-neh-koh-teh-let",
"hook": "Svin = pig; kotelett = cutlet",
"sub": "meny",
"wiki": "Pork chop"
},
{
"id": "lammekotelett",
"cat": "restaurant",
"e": "",
"no": "lammekotelett",
"en": "lamb chop",
"say": "LAM-eh-koh-teh-let",
"hook": "Lam = lamb",
"sub": "meny"
},
{
"id": "kyllingfilet",
"cat": "restaurant",
"e": "",
"no": "kyllingfilet",
"en": "chicken fillet",
"say": "SHEW-ling-fee-LEH",
"hook": "Kylling = chicken",
"sub": "meny"
},
{
"id": "laksefilet",
"cat": "restaurant",
"e": "",
"no": "laksefilet",
"en": "salmon fillet",
"say": "LAK-seh-fee-LEH",
"hook": "Salmon is a famous Norwegian export",
"sub": "meny"
},
{
"id": "fiskesuppe",
"cat": "restaurant",
"e": "",
"no": "fiskesuppe",
"en": "fish soup",
"say": "FIS-keh-soo-peh",
"hook": "Fisk + suppe",
"sub": "meny",
"noChild": true
},
{
"id": "fiskekaker",
"cat": "restaurant",
"e": "",
"no": "fiskekaker",
"en": "fish cakes",
"say": "FIS-keh-kah-ker",
"hook": "Eaten in bread or with potatoes",
"sub": "meny"
},
{
"id": "rømmegrøt",
"cat": "restaurant",
"e": "",
"no": "rømmegrøt",
"en": "sour cream porridge",
"say": "RUM-eh-grut",
"hook": "Grøt is porridge; rømme is sour cream",
"sub": "meny"
},
{
"id": "grillet",
"cat": "restaurant",
"e": "",
"no": "grillet",
"en": "grilled",
"say": "GRIL-et",
"hook": "Easy cognate, just one l",
"sub": "meny",
"noChild": true
},
{
"id": "røkt",
"cat": "restaurant",
"e": "",
"no": "røkt",
"en": "smoked",
"say": "RUHKT",
"hook": "Røkt laks is smoked salmon",
"sub": "meny",
"noChild": true
},
{
"id": "dressing",
"cat": "restaurant",
"e": "",
"no": "dressing",
"en": "salad dressing",
"say": "DRES-ing",
"hook": "Same word as English",
"sub": "meny",
"noChild": true
},
{
"id": "krydder",
"cat": "restaurant",
"e": "",
"no": "krydder",
"en": "spice / seasoning",
"say": "KREW-der",
"hook": "Krydder with y like \"ew\"",
"sub": "meny",
"noChild": true
},
{
"id": "vinglass",
"cat": "restaurant",
"e": "",
"no": "vinglass",
"en": "wine glass",
"say": "VEEN-glahss",
"hook": "Vin = wine",
"sub": "bord",
"wiki": "Stemware"
},
{
"id": "karaffel",
"cat": "restaurant",
"e": "",
"no": "karaffel",
"en": "carafe",
"say": "kah-RAF-el",
"hook": "Cousin of \"carafe\"",
"sub": "bord",
"wiki": "Carafe"
},
{
"id": "saltbøsse",
"cat": "restaurant",
"e": "",
"no": "saltbøsse",
"en": "salt shaker",
"say": "SALT-buh-seh",
"hook": "Salt + bøsse (a small can or shaker)",
"sub": "bord",
"wiki": "Salt shaker"
},
{
"id": "pepperkvern",
"cat": "restaurant",
"e": "",
"no": "pepperkvern",
"en": "pepper mill",
"say": "PEP-er-kvairn",
"hook": "Kvern = a grinder",
"sub": "bord",
"wiki": "Pepper mill"
},
{
"id": "brødkurv",
"cat": "restaurant",
"e": "",
"no": "brødkurv",
"en": "bread basket",
"say": "BRUH-koorv",
"hook": "Brød + kurv: bread basket",
"sub": "bord"
},
{
"id": "bordduk",
"cat": "restaurant",
"e": "",
"no": "bordduk",
"en": "tablecloth",
"say": "BOOR-dook",
"hook": "Bord + duk: table cloth",
"sub": "bord",
"wiki": "Tablecloth"
},
{
"id": "sugerør",
"cat": "restaurant",
"e": "",
"no": "sugerør",
"en": "straw",
"say": "SOO-geh-ruhr",
"hook": "Suge = suck; rør = tube",
"sub": "bord",
"wiki": "Drinking straw"
},
{
"id": "spisepinner",
"cat": "restaurant",
"e": "",
"no": "spisepinner",
"en": "chopsticks",
"say": "SPEE-seh-pin-er",
"hook": "Spise + pinner: eating sticks",
"sub": "bord",
"wiki": "Chopsticks"
},
{
"id": "tannstikker",
"cat": "restaurant",
"e": "",
"no": "tannstikker",
"en": "toothpicks",
"say": "TAN-stik-er",
"hook": "Tann + stikker: tooth sticks",
"sub": "bord",
"wiki": "Toothpick"
},
{
"id": "flaskeåpner",
"cat": "restaurant",
"e": "",
"no": "flaskeåpner",
"en": "bottle opener",
"say": "FLAS-keh-awp-ner",
"hook": "Flaske + åpner",
"sub": "bord",
"wiki": "Bottle opener"
},
{
"id": "korketrekker",
"cat": "restaurant",
"e": "",
"no": "korketrekker",
"en": "corkscrew",
"say": "KOR-keh-trek-er",
"hook": "Kork + trekker: cork puller",
"sub": "bord",
"wiki": "Corkscrew"
},
{
"id": "kaffekanne",
"cat": "restaurant",
"e": "",
"no": "kaffekanne",
"en": "coffee pot",
"say": "KAF-eh-kan-eh",
"hook": "Kanne = pot or pitcher",
"sub": "bord"
},
{
"id": "tekanne",
"cat": "restaurant",
"e": "",
"no": "tekanne",
"en": "teapot",
"say": "TEH-kan-eh",
"hook": "Te + kanne",
"sub": "bord",
"wiki": "Teapot"
},
{
"id": "kakefat",
"cat": "restaurant",
"e": "",
"no": "kakefat",
"en": "cake plate",
"say": "KAH-keh-fat",
"hook": "Fat = serving dish",
"sub": "bord"
},
{
"id": "serveringsfat",
"cat": "restaurant",
"e": "",
"no": "serveringsfat",
"en": "serving dish",
"say": "sair-VEH-rings-fat",
"hook": "Servering = serving",
"sub": "bord",
"noChild": true
},
{
"id": "isbøtte",
"cat": "restaurant",
"e": "",
"no": "isbøtte",
"en": "ice bucket",
"say": "EES-buh-teh",
"hook": "Is + bøtte: ice bucket",
"sub": "bord"
},
{
"id": "bordnummer",
"cat": "restaurant",
"e": "",
"no": "bordnummer",
"en": "table number",
"say": "BOOR-noom-er",
"hook": "Bord + nummer",
"sub": "bord",
"noChild": true
},
{
"id": "skjærebrett",
"cat": "restaurant",
"e": "",
"no": "skjærebrett",
"en": "cutting board",
"say": "SHAIR-eh-bret",
"hook": "Skjære = cut; brett = board",
"sub": "bord",
"wiki": "Cutting board"
},
{
"id": "dessertskje",
"cat": "restaurant",
"e": "",
"no": "dessertskje",
"en": "dessert spoon",
"say": "deh-SAIR-sheh",
"hook": "Dessert + skje",
"sub": "bord"
},
{
"id": "regningen",
"cat": "restaurant",
"e": "",
"no": "regningen",
"en": "the bill",
"say": "RAY-ning-en",
"hook": "Like 'reckoning': time to settle up",
"sub": "betaling",
"noChild": true
},
{
"id": "kan vi få regningen?",
"cat": "restaurant",
"e": "",
"no": "kan vi få regningen?",
"en": "can we have the bill?",
"say": "kahn vee FOH RAY-ning-en",
"hook": "The key sentence for leaving a restaurant",
"sub": "betaling",
"noChild": true
},
{
"id": "kan jeg betale?",
"cat": "restaurant",
"e": "",
"no": "kan jeg betale?",
"en": "can I pay?",
"say": "kahn yay beh-TAH-leh",
"hook": "Betale = pay",
"sub": "betaling",
"noChild": true
},
{
"id": "tar dere kort?",
"cat": "restaurant",
"e": "",
"no": "tar dere kort?",
"en": "do you take cards?",
"say": "tahr DEH-reh KORT",
"hook": "Most places in Norway do",
"sub": "betaling",
"noChild": true
},
{
"id": "kontant",
"cat": "restaurant",
"e": "",
"no": "kontant",
"en": "in cash",
"say": "kon-TAHNT",
"hook": "Used like: 'betale kontant' = pay in cash.",
"sub": "betaling",
"noChild": true
},
{
"id": "kan jeg få kvittering?",
"cat": "restaurant",
"e": "",
"no": "kan jeg få kvittering?",
"en": "can I have a receipt?",
"say": "kahn yay FOH kvi-TEH-ring",
"hook": "Useful for expenses",
"sub": "betaling",
"noChild": true
},
{
"id": "drikkepenger",
"cat": "restaurant",
"e": "",
"no": "drikkepenger",
"en": "tip",
"say": "DRIK-eh-peng-er",
"hook": "Literally \"drink money\"",
"sub": "betaling",
"noChild": true
},
{
"id": "vi betaler hver for oss",
"cat": "restaurant",
"e": "",
"no": "vi betaler hver for oss",
"en": "we pay separately",
"say": "vee beh-TAH-ler VAIR for OS",
"hook": "Hver for oss = each for ourselves",
"sub": "betaling",
"noChild": true
},
{
"id": "kan vi dele regningen?",
"cat": "restaurant",
"e": "",
"no": "kan vi dele regningen?",
"en": "can we split the bill?",
"say": "kahn vee DEH-leh RAY-ning-en",
"hook": "Dele = share, like 'deal out'",
"sub": "betaling",
"noChild": true
},
{
"id": "separat regning",
"cat": "restaurant",
"e": "",
"no": "separat regning",
"en": "separate bill",
"say": "seh-pah-RAHT RAY-ning",
"hook": "Cognate: separate",
"sub": "betaling",
"noChild": true
},
{
"id": "mva",
"cat": "restaurant",
"e": "",
"no": "mva",
"en": "VAT",
"say": "em-veh-AH",
"hook": "Merverdiavgift, the Norwegian sales tax",
"sub": "betaling",
"noChild": true
},
{
"id": "behold resten",
"cat": "restaurant",
"e": "",
"no": "behold resten",
"en": "keep the change",
"say": "beh-HOL RES-ten",
"hook": "Behold = keep; resten = the rest",
"sub": "betaling",
"noChild": true
},
{
"id": "kortterminal",
"cat": "restaurant",
"e": "",
"no": "kortterminal",
"en": "card reader",
"say": "KORT-tair-mee-nahl",
"hook": "Kort + terminal",
"sub": "betaling",
"wiki": "Payment terminal"
},
{
"id": "pin-kode",
"cat": "restaurant",
"e": "",
"no": "pin-kode",
"en": "PIN code",
"say": "PIN-koh-deh",
"hook": "Same idea as English PIN",
"sub": "betaling",
"noChild": true
},
{
"id": "stemmer",
"cat": "restaurant",
"e": "",
"no": "stemmer",
"en": "that's right / keep it",
"say": "STEM-er",
"hook": "Said when rounding up a payment",
"sub": "betaling",
"noChild": true
},
{
"id": "var alt bra?",
"cat": "restaurant",
"e": "",
"no": "var alt bra?",
"en": "was everything good?",
"say": "vahr ALT BRAH",
"hook": "Waiters ask this near the end",
"sub": "betaling",
"noChild": true
},
{
"id": "maten var god",
"cat": "restaurant",
"e": "",
"no": "maten var god",
"en": "the food was good",
"say": "MAH-ten vahr GOO",
"hook": "Maten = the food",
"sub": "betaling",
"noChild": true
},
{
"id": "ha en fin kveld",
"cat": "restaurant",
"e": "",
"no": "ha en fin kveld",
"en": "have a nice evening",
"say": "hah en FEEN KVEL",
"hook": "Kveld = evening",
"sub": "betaling",
"noChild": true
},
{
"id": "det blir 280 kroner",
"cat": "restaurant",
"e": "",
"no": "det blir 280 kroner",
"en": "that will be 280 kroner",
"say": "deh BLEER TOO HOON-dreh oh OT-ee KROH-ner",
"hook": "Kroner is plural; one is 'krone'",
"sub": "betaling",
"noChild": true
},
{
"id": "summen",
"cat": "restaurant",
"e": "",
"no": "summen",
"en": "the total",
"say": "SOOM-en",
"hook": "Sum + en",
"sub": "betaling",
"noChild": true
},
{
"id": "på huset",
"cat": "restaurant",
"e": "",
"no": "på huset",
"en": "on the house",
"say": "paw HOO-set",
"hook": "Literally 'on the house'",
"sub": "betaling",
"noChild": true
},
{
"id": "en kaffe, takk",
"cat": "restaurant",
"e": "",
"no": "en kaffe, takk",
"en": "a coffee, please",
"say": "en KAF-eh TAK",
"hook": "Simple order",
"sub": "kafe",
"noChild": true
},
{
"id": "svart kaffe",
"cat": "restaurant",
"e": "",
"no": "svart kaffe",
"en": "black coffee",
"say": "SVART KAF-eh",
"hook": "Svart = black",
"sub": "kafe"
},
{
"id": "kaffe med melk",
"cat": "restaurant",
"e": "",
"no": "kaffe med melk",
"en": "coffee with milk",
"say": "KAF-eh meh MELK",
"hook": "Melk = milk",
"sub": "kafe",
"noChild": true
},
{
"id": "cappuccino",
"cat": "restaurant",
"e": "",
"no": "cappuccino",
"en": "cappuccino",
"say": "kap-oo-CHEE-no",
"hook": "Same word, same coffee",
"sub": "kafe",
"wiki": "Cappuccino"
},
{
"id": "espresso",
"cat": "restaurant",
"e": "",
"no": "espresso",
"en": "espresso",
"say": "es-PRES-oh",
"hook": "Same word",
"sub": "kafe",
"wiki": "Espresso"
},
{
"id": "latte",
"cat": "restaurant",
"e": "",
"no": "latte",
"en": "latte",
"say": "LAH-teh",
"hook": "Same coffee",
"sub": "kafe",
"wiki": "Caffè latte"
},
{
"id": "varm sjokolade",
"cat": "restaurant",
"e": "",
"no": "varm sjokolade",
"en": "hot chocolate",
"say": "VARM sho-ko-LAH-deh",
"hook": "Sj = sh sound",
"sub": "kafe",
"wiki": "Hot chocolate"
},
{
"id": "iste",
"cat": "restaurant",
"e": "",
"no": "iste",
"en": "iced tea",
"say": "EES-teh",
"hook": "Is + te",
"sub": "kafe",
"wiki": "Iced tea"
},
{
"id": "smoothie",
"cat": "restaurant",
"e": "",
"no": "smoothie",
"en": "smoothie",
"say": "SMOO-thee",
"hook": "Same word",
"sub": "kafe",
"wiki": "Smoothie"
},
{
"id": "eplejuice",
"cat": "restaurant",
"e": "",
"no": "eplejuice",
"en": "apple juice",
"say": "EP-leh-yoos",
"hook": "Eple + juice",
"sub": "kafe",
"wiki": "Apple juice"
},
{
"id": "appelsinjuice",
"cat": "restaurant",
"e": "",
"no": "appelsinjuice",
"en": "orange juice",
"say": "ah-pel-SEEN-yoos",
"hook": "Appelsin = orange",
"sub": "kafe",
"wiki": "Orange juice"
},
{
"id": "havremelk",
"cat": "restaurant",
"e": "",
"no": "havremelk",
"en": "oat milk",
"say": "HAH-vreh-melk",
"hook": "Havre = oats",
"sub": "kafe",
"wiki": "Oat milk"
},
{
"id": "soyamelk",
"cat": "restaurant",
"e": "",
"no": "soyamelk",
"en": "soy milk",
"say": "SOY-ah-melk",
"hook": "Soya + melk",
"sub": "kafe",
"wiki": "Soy milk"
},
{
"id": "melkeshake",
"cat": "restaurant",
"e": "",
"no": "melkeshake",
"en": "milkshake",
"say": "MEL-keh-shayk",
"hook": "Same as English",
"sub": "kafe",
"wiki": "Milkshake"
},
{
"id": "croissant",
"cat": "restaurant",
"e": "",
"no": "croissant",
"en": "croissant",
"say": "kwah-SONG",
"hook": "French style",
"sub": "kafe",
"wiki": "Croissant"
},
{
"id": "svele",
"cat": "restaurant",
"e": "",
"no": "svele",
"en": "thick pancake",
"say": "SVEH-leh",
"hook": "Often eaten with brown cheese",
"sub": "kafe"
},
{
"id": "sandwich",
"cat": "restaurant",
"e": "",
"no": "sandwich",
"en": "sandwich",
"say": "SAND-vich",
"hook": "Same word",
"sub": "kafe",
"wiki": "Sandwich"
},
{
"id": "ostesmørbrød",
"cat": "restaurant",
"e": "",
"no": "ostesmørbrød",
"en": "cheese sandwich",
"say": "OOS-teh-smuhr-bruh",
"hook": "Ost + smørbrød",
"sub": "kafe"
},
{
"id": "skinkesmørbrød",
"cat": "restaurant",
"e": "",
"no": "skinkesmørbrød",
"en": "ham sandwich",
"say": "SHING-keh-smuhr-bruh",
"hook": "Skinke = ham",
"sub": "kafe"
},
{
"id": "softis",
"cat": "restaurant",
"e": "",
"no": "softis",
"en": "soft ice cream",
"say": "SOFT-ees",
"hook": "Soft + is",
"sub": "kafe",
"wiki": "Soft serve"
},
{
"id": "kuleis",
"cat": "restaurant",
"e": "",
"no": "kuleis",
"en": "scoop of ice cream",
"say": "KOO-leh-ees",
"hook": "Kule = ball",
"sub": "kafe"
},
{
"id": "boligblokk",
"cat": "city",
"e": "",
"no": "boligblokk",
"en": "apartment block",
"say": "BOO-lig-blok",
"hook": "Bolig = dwelling; blokk = block",
"sub": "bygninger"
},
{
"id": "skyskraper",
"cat": "city",
"e": "",
"no": "skyskraper",
"en": "skyscraper",
"say": "SHEW-skrah-per",
"hook": "Sky + skraper: same as English",
"sub": "bygninger",
"wiki": "Skyscraper"
},
{
"id": "tårn",
"cat": "city",
"e": "",
"no": "tårn",
"en": "tower",
"say": "TAWRN",
"hook": "Used like: 'Det høye tårnet' = The tall tower.",
"sub": "bygninger",
"wiki": "Tower"
},
{
"id": "festning",
"cat": "city",
"e": "",
"no": "festning",
"en": "fortress",
"say": "FEST-ning",
"hook": "Akershus fortress is in Oslo",
"sub": "bygninger",
"wiki": "Fortress"
},
{
"id": "parkeringshus",
"cat": "city",
"e": "",
"no": "parkeringshus",
"en": "parking garage",
"say": "par-KEH-rings-hoos",
"hook": "Parkering = parking",
"sub": "bygninger",
"wiki": "Parking garage"
},
{
"id": "lagerbygning",
"cat": "city",
"e": "",
"no": "lagerbygning",
"en": "warehouse",
"say": "LAH-ger-bew-ning",
"hook": "Lager = store",
"sub": "bygninger",
"wiki": "Warehouse"
},
{
"id": "operahuset",
"cat": "city",
"e": "",
"no": "operahuset",
"en": "the opera house",
"say": "OH-peh-rah-hoo-set",
"hook": "Oslo's Opera House looks like an iceberg",
"sub": "bygninger",
"wiki": "Oslo Opera House"
},
{
"id": "kontorbygg",
"cat": "city",
"e": "",
"no": "kontorbygg",
"en": "office building",
"say": "kon-TOOR-bewg",
"hook": "Kontor + bygg",
"sub": "bygninger",
"wiki": "Office building"
},
{
"id": "katedral",
"cat": "city",
"e": "",
"no": "katedral",
"en": "cathedral",
"say": "kah-teh-DRAHL",
"hook": "Nidaros Cathedral is in Trondheim",
"sub": "bygninger",
"wiki": "Cathedral"
},
{
"id": "stavkirke",
"cat": "city",
"e": "",
"no": "stavkirke",
"en": "stave church",
"say": "STAHV-sheer-keh",
"hook": "Wooden medieval churches, a Norway icon",
"sub": "bygninger",
"wiki": "Stave church"
},
{
"id": "fyrtårn",
"cat": "city",
"e": "",
"no": "fyrtårn",
"en": "lighthouse",
"say": "FEWR-tawrn",
"hook": "Fyr = beacon + tårn = tower",
"sub": "bygninger",
"wiki": "Lighthouse"
},
{
"id": "silo",
"cat": "city",
"e": "",
"no": "silo",
"en": "silo",
"say": "SEE-loh",
"hook": "Same word",
"sub": "bygninger",
"wiki": "Silo"
},
{
"id": "bensinpumpe",
"cat": "city",
"e": "",
"no": "bensinpumpe",
"en": "petrol pump",
"say": "ben-SEEN-poom-peh",
"hook": "Bensin + pumpe",
"sub": "bygninger",
"wiki": "Fuel dispenser"
},
{
"id": "fotgjengerfelt",
"cat": "city",
"e": "",
"no": "fotgjengerfelt",
"en": "pedestrian crossing",
"say": "FOOT-yeng-er-felt",
"hook": "Fot + gjenger: foot walker",
"sub": "gate",
"wiki": "Pedestrian crossing"
},
{
"id": "lyskryss",
"cat": "city",
"e": "",
"no": "lyskryss",
"en": "signalled junction",
"say": "LEWS-krews",
"hook": "Lys + kryss: lights crossing",
"sub": "gate"
},
{
"id": "gatelykt",
"cat": "city",
"e": "",
"no": "gatelykt",
"en": "street lamp",
"say": "GAH-teh-lewkt",
"hook": "Gate + lykt",
"sub": "gate",
"wiki": "Street light"
},
{
"id": "fontene",
"cat": "city",
"e": "",
"no": "fontene",
"en": "fountain",
"say": "fon-TEH-neh",
"hook": "Cousin of \"fountain\"",
"sub": "gate",
"wiki": "Fountain"
},
{
"id": "veiskilt",
"cat": "city",
"e": "",
"no": "veiskilt",
"en": "road sign",
"say": "VAYS-shilt",
"hook": "Vei + skilt",
"sub": "gate",
"wiki": "Traffic sign"
},
{
"id": "parkometer",
"cat": "city",
"e": "",
"no": "parkometer",
"en": "parking meter",
"say": "PAR-koh-meh-ter",
"hook": "Park + meter",
"sub": "gate",
"wiki": "Parking meter"
},
{
"id": "sykkelsti",
"cat": "city",
"e": "",
"no": "sykkelsti",
"en": "bike path",
"say": "SEW-kel-stee",
"hook": "Sykkel + sti",
"sub": "gate",
"wiki": "Bike path"
},
{
"id": "sykkelstativ",
"cat": "city",
"e": "",
"no": "sykkelstativ",
"en": "bike rack",
"say": "SEW-kel-stah-teev",
"hook": "Stativ = stand",
"sub": "gate",
"wiki": "Bike rack"
},
{
"id": "gangvei",
"cat": "city",
"e": "",
"no": "gangvei",
"en": "footpath",
"say": "GANG-vay",
"hook": "Gang + vei",
"sub": "gate"
},
{
"id": "kumlokk",
"cat": "city",
"e": "",
"no": "kumlokk",
"en": "manhole cover",
"say": "KOOM-lok",
"hook": "Kum + lokk: lid",
"sub": "gate",
"wiki": "Manhole cover"
},
{
"id": "gatehjørne",
"cat": "city",
"e": "",
"no": "gatehjørne",
"en": "street corner",
"say": "GAH-teh-yuhr-neh",
"hook": "Gate + hjørne",
"sub": "gate",
"noChild": true
},
{
"id": "torget",
"cat": "city",
"e": "",
"no": "torget",
"en": "the square",
"say": "TOR-get",
"hook": "Torg is a market square",
"sub": "gate"
},
{
"id": "brannhydrant",
"cat": "city",
"e": "",
"no": "brannhydrant",
"en": "fire hydrant",
"say": "BRAN-hew-drant",
"hook": "Brann + hydrant",
"sub": "gate",
"wiki": "Fire hydrant"
},
{
"id": "trafikkskilt",
"cat": "city",
"e": "",
"no": "trafikkskilt",
"en": "traffic sign",
"say": "trah-FIK-shilt",
"hook": "Trafikk + skilt",
"sub": "gate",
"wiki": "Traffic sign"
},
{
"id": "fartsdump",
"cat": "city",
"e": "",
"no": "fartsdump",
"en": "speed bump",
"say": "FAHRTS-doomp",
"hook": "Fart = speed",
"sub": "gate",
"wiki": "Speed bump"
},
{
"id": "avkjørsel",
"cat": "city",
"e": "",
"no": "avkjørsel",
"en": "exit / slip road",
"say": "AHV-shuhr-sel",
"hook": "Av + kjørsel",
"sub": "gate",
"noChild": true
},
{
"id": "bom",
"cat": "city",
"e": "",
"no": "bom",
"en": "toll gate",
"say": "BOOM",
"hook": "Norway has many toll roads",
"sub": "gate",
"wiki": "Toll road"
},
{
"id": "sidegate",
"cat": "city",
"e": "",
"no": "sidegate",
"en": "side street",
"say": "SEE-deh-gah-teh",
"hook": "Side + gate",
"sub": "gate"
},
{
"id": "hageby",
"cat": "city",
"e": "",
"no": "hageby",
"en": "garden suburb",
"say": "HAH-geh-bew",
"hook": "Hage + by",
"sub": "gate",
"noChild": true
},
{
"id": "rødt lys",
"cat": "city",
"e": "",
"no": "rødt lys",
"en": "red light",
"say": "RUHT LEWS",
"hook": "Rødt = red",
"sub": "gate",
"noChild": true
},
{
"id": "grønt lys",
"cat": "city",
"e": "",
"no": "grønt lys",
"en": "green light",
"say": "GRUHNT LEWS",
"hook": "Grønt = green",
"sub": "gate",
"noChild": true
},
{
"id": "post",
"cat": "city",
"e": "",
"no": "post",
"en": "mail",
"say": "POST",
"hook": "Same as English",
"sub": "tjenester",
"noChild": true
},
{
"id": "kan jeg sende dette?",
"cat": "city",
"e": "",
"no": "kan jeg sende dette?",
"en": "can I send this?",
"say": "kahn yay SEN-eh DET-eh",
"hook": "Sende = send",
"sub": "tjenester",
"noChild": true
},
{
"id": "bankkonto",
"cat": "city",
"e": "",
"no": "bankkonto",
"en": "bank account",
"say": "BANK-kon-toh",
"hook": "Bank + konto",
"sub": "tjenester",
"noChild": true
},
{
"id": "veksle penger",
"cat": "city",
"e": "",
"no": "veksle penger",
"en": "change money",
"say": "VEK-sleh PENG-er",
"hook": "Veksle = exchange",
"sub": "tjenester",
"noChild": true
},
{
"id": "lånekort",
"cat": "city",
"e": "",
"no": "lånekort",
"en": "library card",
"say": "LAW-neh-kort",
"hook": "Låne = borrow",
"sub": "tjenester"
},
{
"id": "låne bøker",
"cat": "city",
"e": "",
"no": "låne bøker",
"en": "borrow books",
"say": "LAW-neh BUH-ker",
"hook": "Libraries are free",
"sub": "tjenester",
"noChild": true
},
{
"id": "levere tilbake",
"cat": "city",
"e": "",
"no": "levere tilbake",
"en": "return",
"say": "leh-VEH-reh til-BAH-keh",
"hook": "Tilbake = back",
"sub": "tjenester",
"noChild": true
},
{
"id": "renseri",
"cat": "city",
"e": "",
"no": "renseri",
"en": "dry cleaner",
"say": "ren-seh-REE",
"hook": "Rense = clean",
"sub": "tjenester",
"noChild": true
},
{
"id": "skomaker",
"cat": "city",
"e": "",
"no": "skomaker",
"en": "shoemaker",
"say": "SKOO-mah-ker",
"hook": "Sko + maker",
"sub": "tjenester",
"wiki": "Cobbler"
},
{
"id": "nøkkelsmed",
"cat": "city",
"e": "",
"no": "nøkkelsmed",
"en": "locksmith",
"say": "NUHK-el-smeh",
"hook": "Nøkkel + smed: key smith",
"sub": "tjenester",
"noChild": true
},
{
"id": "kommunen",
"cat": "city",
"e": "",
"no": "kommunen",
"en": "the municipality",
"say": "koh-MOO-nen",
"hook": "Kommune is local government",
"sub": "tjenester",
"noChild": true
},
{
"id": "informasjon",
"cat": "city",
"e": "",
"no": "informasjon",
"en": "information",
"say": "in-for-mah-SHOON",
"hook": "Cognate",
"sub": "tjenester",
"noChild": true
},
{
"id": "resirkulering",
"cat": "city",
"e": "",
"no": "resirkulering",
"en": "recycling",
"say": "reh-seer-kew-LEH-ring",
"hook": "Cousin of \"recycle\"",
"sub": "tjenester",
"noChild": true
},
{
"id": "gjenbruksstasjon",
"cat": "city",
"e": "",
"no": "gjenbruksstasjon",
"en": "recycling centre",
"say": "YEN-brooks-stah-shoon",
"hook": "Gjen + bruk: reuse",
"sub": "tjenester",
"noChild": true
},
{
"id": "panteautomat",
"cat": "city",
"e": "",
"no": "panteautomat",
"en": "bottle return machine",
"say": "PAN-teh-ow-toh-maht",
"hook": "Return bottles for pant money",
"sub": "tjenester",
"wiki": "Reverse vending machine"
},
{
"id": "offentlig toalett",
"cat": "city",
"e": "",
"no": "offentlig toalett",
"en": "public toilet",
"say": "OF-en-lig toh-ah-LET",
"hook": "Offentlig = public",
"sub": "tjenester",
"noChild": true
},
{
"id": "ta kølapp",
"cat": "city",
"e": "",
"no": "ta kølapp",
"en": "take a queue ticket",
"say": "TAH KUH-lap",
"hook": "Lapp = slip",
"sub": "tjenester",
"noChild": true
},
{
"id": "helligdag",
"cat": "city",
"e": "",
"no": "helligdag",
"en": "public holiday",
"say": "HEL-ee-dag",
"hook": "Hellig = holy",
"sub": "tjenester",
"noChild": true
},
{
"id": "politiet",
"cat": "city",
"e": "",
"no": "politiet",
"en": "the police",
"say": "poh-lee-TEE-et",
"hook": "Politi + et",
"sub": "tjenester",
"noChild": true
},
{
"id": "brannvesen",
"cat": "city",
"e": "",
"no": "brannvesen",
"en": "fire brigade",
"say": "BRAN-veh-sen",
"hook": "Brann + vesen",
"sub": "tjenester",
"noChild": true
},
{
"id": "hente pakke",
"cat": "city",
"e": "",
"no": "hente pakke",
"en": "collect a parcel",
"say": "HEN-teh PAK-eh",
"hook": "Hente = fetch",
"sub": "tjenester",
"noChild": true
},
{
"id": "hentepunkt",
"cat": "city",
"e": "",
"no": "hentepunkt",
"en": "pickup point",
"say": "HEN-teh-poonkt",
"hook": "Hente + punkt",
"sub": "tjenester",
"noChild": true
},
{
"id": "taxi",
"cat": "city",
"e": "",
"no": "taxi",
"en": "taxi",
"say": "TAK-see",
"hook": "Same word",
"sub": "transport",
"wiki": "Taxi"
},
{
"id": "dagskort",
"cat": "city",
"e": "",
"no": "dagskort",
"en": "day pass",
"say": "DAHGS-kort",
"hook": "Dag + kort",
"sub": "transport",
"noChild": true
},
{
"id": "kollektivtransport",
"cat": "city",
"e": "",
"no": "kollektivtransport",
"en": "public transport",
"say": "kol-ek-TEEV-trans-port",
"hook": "Kollektiv = collective",
"sub": "transport",
"noChild": true
},
{
"id": "bysykkel",
"cat": "city",
"e": "",
"no": "bysykkel",
"en": "city bike",
"say": "BEW-sew-kel",
"hook": "By + sykkel",
"sub": "transport",
"wiki": "Bicycle sharing"
},
{
"id": "elsparkesykkel",
"cat": "city",
"e": "",
"no": "elsparkesykkel",
"en": "e-scooter",
"say": "EL-spar-keh-sew-kel",
"hook": "El + sparkesykkel",
"sub": "transport",
"wiki": "Kick scooter"
},
{
"id": "neste stopp",
"cat": "city",
"e": "",
"no": "neste stopp",
"en": "next stop",
"say": "NES-teh STOP",
"hook": "Neste = next",
"sub": "transport",
"noChild": true
},
{
"id": "endestasjon",
"cat": "city",
"e": "",
"no": "endestasjon",
"en": "last stop",
"say": "EN-deh-stah-shoon",
"hook": "Ende + stasjon",
"sub": "transport",
"noChild": true
},
{
"id": "trykk på knappen",
"cat": "city",
"e": "",
"no": "trykk på knappen",
"en": "press the button",
"say": "TREWK paw KNAHP-en",
"hook": "Knapp = button",
"sub": "transport",
"noChild": true
},
{
"id": "ståplass",
"cat": "city",
"e": "",
"no": "ståplass",
"en": "standing room",
"say": "STAW-plahs",
"hook": "Stå + plass",
"sub": "transport",
"noChild": true
},
{
"id": "reisekort",
"cat": "city",
"e": "",
"no": "reisekort",
"en": "travel card",
"say": "RAY-seh-kort",
"hook": "Reise = travel",
"sub": "transport"
},
{
"id": "rushtid",
"cat": "city",
"e": "",
"no": "rushtid",
"en": "rush hour",
"say": "ROOSH-tee",
"hook": "Same as English",
"sub": "transport",
"noChild": true
},
{
"id": "sykkelfelt",
"cat": "city",
"e": "",
"no": "sykkelfelt",
"en": "bike lane",
"say": "SEW-kel-felt",
"hook": "Sykkel + felt",
"sub": "transport",
"wiki": "Bike lane"
},
{
"id": "trafikk",
"cat": "city",
"e": "",
"no": "trafikk",
"en": "traffic",
"say": "trah-FIK",
"hook": "Same as English",
"sub": "transport",
"noChild": true
},
{
"id": "kø på veien",
"cat": "city",
"e": "",
"no": "kø på veien",
"en": "traffic jam",
"say": "KUH paw VAY-en",
"hook": "Kø = queue",
"sub": "transport",
"noChild": true
},
{
"id": "ta bussen",
"cat": "city",
"e": "",
"no": "ta bussen",
"en": "take the bus",
"say": "TAH BOOS-en",
"hook": "Ta = take",
"sub": "transport",
"noChild": true
},
{
"id": "flybuss",
"cat": "city",
"e": "",
"no": "flybuss",
"en": "airport bus",
"say": "FLEW-boos",
"hook": "Fly + buss",
"sub": "transport"
},
{
"id": "flytoget",
"cat": "city",
"e": "",
"no": "flytoget",
"en": "airport train",
"say": "FLEW-toh-get",
"hook": "Oslo's fast airport train",
"sub": "transport",
"wiki": "Flytoget"
},
{
"id": "ekspressbuss",
"cat": "city",
"e": "",
"no": "ekspressbuss",
"en": "express bus",
"say": "eks-PRES-boos",
"hook": "Ekspress + buss",
"sub": "transport"
},
{
"id": "nattbuss",
"cat": "city",
"e": "",
"no": "nattbuss",
"en": "night bus",
"say": "NAT-boos",
"hook": "Natt = night",
"sub": "transport"
},
{
"id": "togbillett",
"cat": "city",
"e": "",
"no": "togbillett",
"en": "train ticket",
"say": "TOHG-bi-let",
"hook": "Tog + billett",
"sub": "transport",
"noChild": true
},
{
"id": "billettkontroll",
"cat": "city",
"e": "",
"no": "billettkontroll",
"en": "ticket check",
"say": "bi-LET-kon-trol",
"hook": "Kontroll = check",
"sub": "transport",
"noChild": true
},
{
"id": "ankommer",
"cat": "city",
"e": "",
"no": "ankommer",
"en": "arrives",
"say": "AN-kom-er",
"hook": "Ankomme = arrive",
"sub": "transport",
"noChild": true
},
{
"id": "bybane",
"cat": "city",
"e": "",
"no": "bybane",
"en": "light rail",
"say": "BEW-bah-neh",
"hook": "By + bane: Bergen has one",
"sub": "transport"
},
{
"id": "unnskyld, hvor er?",
"cat": "city",
"e": "",
"no": "unnskyld, hvor er?",
"en": "excuse me, where is...?",
"say": "OON-shewl VOOR eh",
"hook": "Hvor = where",
"sub": "uttrykk",
"noChild": true
},
{
"id": "hvordan kommer jeg til?",
"cat": "city",
"e": "",
"no": "hvordan kommer jeg til?",
"en": "how do I get to...?",
"say": "VOOR-dan KOM-er yay TIL",
"hook": "Kommer til = arrive at",
"sub": "uttrykk",
"noChild": true
},
{
"id": "det er i nærheten",
"cat": "city",
"e": "",
"no": "det er i nærheten",
"en": "it is nearby",
"say": "deh eh ee NAIR-heh-ten",
"hook": "Nær = near",
"sub": "uttrykk",
"noChild": true
},
{
"id": "gå rett frem",
"cat": "city",
"e": "",
"no": "gå rett frem",
"en": "go straight ahead",
"say": "GAW RET FREM",
"hook": "Rett = straight; frem = forward",
"sub": "uttrykk",
"noChild": true
},
{
"id": "ta til venstre",
"cat": "city",
"e": "",
"no": "ta til venstre",
"en": "turn left",
"say": "TAH til VEN-streh",
"hook": "Venstre = left",
"sub": "uttrykk",
"noChild": true
},
{
"id": "ta til høyre",
"cat": "city",
"e": "",
"no": "ta til høyre",
"en": "turn right",
"say": "TAH til HUH-ee-reh",
"hook": "Høyre = right",
"sub": "uttrykk",
"noChild": true
},
{
"id": "andre gate til venstre",
"cat": "city",
"e": "",
"no": "andre gate til venstre",
"en": "second street on the left",
"say": "AN-dreh GAH-teh til VEN-streh",
"hook": "Andre = second",
"sub": "uttrykk",
"noChild": true
},
{
"id": "over gaten",
"cat": "city",
"e": "",
"no": "over gaten",
"en": "across the street",
"say": "OH-ver GAH-ten",
"hook": "Over = over",
"sub": "uttrykk",
"noChild": true
},
{
"id": "på hjørnet",
"cat": "city",
"e": "",
"no": "på hjørnet",
"en": "on the corner",
"say": "paw YUHR-net",
"hook": "Hjørne = corner",
"sub": "uttrykk",
"noChild": true
},
{
"id": "overfor",
"cat": "city",
"e": "",
"no": "overfor",
"en": "opposite",
"say": "OH-ver-for",
"hook": "Over + for",
"sub": "uttrykk",
"noChild": true
},
{
"id": "midt i byen",
"cat": "city",
"e": "",
"no": "midt i byen",
"en": "in the middle of town",
"say": "MIT ee BEW-en",
"hook": "Midt = middle",
"sub": "uttrykk",
"noChild": true
},
{
"id": "når går neste buss?",
"cat": "city",
"e": "",
"no": "når går neste buss?",
"en": "when is the next bus?",
"say": "NAWR GAWR NES-teh BOOS",
"hook": "Når = when",
"sub": "uttrykk",
"noChild": true
},
{
"id": "går denne bussen til sentrum?",
"cat": "city",
"e": "",
"no": "går denne bussen til sentrum?",
"en": "does this bus go to the centre?",
"say": "gawr DEN-eh BOOS-en til SEN-troom",
"hook": "Denne = this",
"sub": "uttrykk",
"noChild": true
},
{
"id": "hva koster billetten?",
"cat": "city",
"e": "",
"no": "hva koster billetten?",
"en": "how much is the ticket?",
"say": "vah KOS-ter bi-LET-en",
"hook": "Koster = costs",
"sub": "uttrykk",
"noChild": true
},
{
"id": "en billett til, takk",
"cat": "city",
"e": "",
"no": "en billett til, takk",
"en": "one ticket to, please",
"say": "en bi-LET til TAK",
"hook": "Billett til = ticket to",
"sub": "uttrykk",
"noChild": true
},
{
"id": "hvilken plattform?",
"cat": "city",
"e": "",
"no": "hvilken plattform?",
"en": "which platform?",
"say": "VIL-ken PLAT-form",
"hook": "Plattform = platform",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg skal til",
"cat": "city",
"e": "",
"no": "jeg skal til",
"en": "I am going to",
"say": "yay SKAL til",
"hook": "Skal = shall",
"sub": "uttrykk",
"noChild": true
},
{
"id": "hvor kan jeg kjøpe billett?",
"cat": "city",
"e": "",
"no": "hvor kan jeg kjøpe billett?",
"en": "where can I buy a ticket?",
"say": "voor kahn yay SHUH-peh bi-LET",
"hook": "Kjøpe = buy",
"sub": "uttrykk",
"noChild": true
},
{
"id": "er dette riktig vei?",
"cat": "city",
"e": "",
"no": "er dette riktig vei?",
"en": "is this the right way?",
"say": "eh DET-eh RIK-tee VAY",
"hook": "Riktig = right (correct)",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg leter etter",
"cat": "city",
"e": "",
"no": "jeg leter etter",
"en": "I am looking for",
"say": "yay LEH-ter ET-er",
"hook": "Lete = search",
"sub": "uttrykk",
"noChild": true
},
{
"id": "er det trygt her?",
"cat": "city",
"e": "",
"no": "er det trygt her?",
"en": "is it safe here?",
"say": "eh deh TREWGT hehr",
"hook": "Trygt = safe",
"sub": "uttrykk",
"noChild": true
},
{
"id": "jeg bor i byen",
"cat": "city",
"e": "",
"no": "jeg bor i byen",
"en": "I live in the city",
"say": "yay BOOR ee BEW-en",
"hook": "Bor = live",
"sub": "uttrykk",
"noChild": true
},
{
"id": "nødnummer",
"cat": "emergency",
"e": "",
"no": "nødnummer",
"en": "emergency number",
"say": "NUHD-num-mer",
"hook": "Nød means distress: the number you need most",
"sub": "nummer",
"noChild": true
},
{
"id": "giftsentral",
"cat": "emergency",
"e": "",
"no": "giftsentral",
"en": "poison centre",
"say": "YIFT-sen-trahl",
"hook": "Gift means poison, never a present",
"sub": "nummer",
"noChild": true
},
{
"id": "redningsskøyte",
"cat": "emergency",
"e": "",
"no": "redningsskøyte",
"en": "rescue boat",
"say": "REHD-nings-shoy-teh",
"hook": "Orange rescue boats guard the Norwegian coast",
"sub": "nummer",
"noChild": true
},
{
"id": "luftambulanse",
"cat": "emergency",
"e": "",
"no": "luftambulanse",
"en": "air ambulance",
"say": "LUFT-am-boo-LAHN-seh",
"hook": "Norway uses air ambulances for far-off fjords and islands",
"sub": "nummer",
"noChild": true
},
{
"id": "nødtelefon",
"cat": "emergency",
"e": "",
"no": "nødtelefon",
"en": "emergency phone",
"say": "NUHD-teh-leh-fohn",
"hook": "Nød plus telefon",
"sub": "nummer",
"noChild": true
},
{
"id": "nødutgang",
"cat": "emergency",
"e": "",
"no": "nødutgang",
"en": "emergency exit",
"say": "NUHD-oot-gahng",
"hook": "Green exit signs say nødutgang",
"sub": "nummer"
},
{
"id": "brannalarm",
"cat": "emergency",
"e": "",
"no": "brannalarm",
"en": "fire alarm",
"say": "BRAHN-ah-larm",
"hook": "Brann plus alarm",
"sub": "nummer"
},
{
"id": "brannslokker",
"cat": "emergency",
"e": "",
"no": "brannslokker",
"en": "fire extinguisher",
"say": "BRAHN-slok-er",
"hook": "Slokke means to put out a fire",
"sub": "nummer",
"wiki": "Fire extinguisher"
},
{
"id": "Røde Kors",
"cat": "emergency",
"e": "",
"no": "Røde Kors",
"en": "Red Cross",
"say": "RUH-deh KOHSH",
"hook": "Røde is red, kors is cross",
"sub": "nummer",
"noChild": true
},
{
"id": "akutt",
"cat": "emergency",
"e": "",
"no": "akutt",
"en": "urgent",
"say": "ah-KOOT",
"hook": "English cousin: acute",
"sub": "nummer",
"noChild": true
},
{
"id": "nødsentral",
"cat": "emergency",
"e": "",
"no": "nødsentral",
"en": "emergency call centre",
"say": "NUHD-sen-trahl",
"hook": "Where your 112, 110 or 113 call lands",
"sub": "nummer",
"noChild": true
},
{
"id": "lege på vakt",
"cat": "emergency",
"e": "",
"no": "lege på vakt",
"en": "doctor on duty",
"say": "LAY-geh poh VAHKT",
"hook": "You will see this at the legevakt",
"sub": "nummer",
"noChild": true
},
{
"id": "redningshelikopter",
"cat": "emergency",
"e": "",
"no": "redningshelikopter",
"en": "rescue helicopter",
"say": "REHD-nings-heh-lee-kop-ter",
"hook": "Bright yellow helicopters are a common sight",
"sub": "nummer"
},
{
"id": "tilfluktsrom",
"cat": "emergency",
"e": "",
"no": "tilfluktsrom",
"en": "public shelter",
"say": "TIL-flookts-room",
"hook": "Norway has shelters built under towns",
"sub": "nummer",
"noChild": true
},
{
"id": "sivilforsvaret",
"cat": "emergency",
"e": "",
"no": "sivilforsvaret",
"en": "civil defence",
"say": "see-VEEL-for-svah-ret",
"hook": "Civil plus forsvar, which is defence",
"sub": "nummer",
"noChild": true
},
{
"id": "brannvakt",
"cat": "emergency",
"e": "",
"no": "brannvakt",
"en": "fire watch",
"say": "BRAHN-vahkt",
"hook": "Brann plus vakt",
"sub": "nummer",
"noChild": true
},
{
"id": "bilulykke",
"cat": "emergency",
"e": "",
"no": "bilulykke",
"en": "car accident",
"say": "BEEL-oo-lewk-keh",
"hook": "Bil plus ulykke",
"sub": "skade",
"noChild": true
},
{
"id": "trafikkulykke",
"cat": "emergency",
"e": "",
"no": "trafikkulykke",
"en": "traffic accident",
"say": "trah-FIK-oo-lewk-keh",
"hook": "Trafikk plus ulykke",
"sub": "skade",
"noChild": true
},
{
"id": "skadet",
"cat": "emergency",
"e": "",
"no": "skadet",
"en": "injured",
"say": "SKAH-det",
"hook": "Skade with -t",
"sub": "skade",
"noChild": true
},
{
"id": "nesebløde",
"cat": "emergency",
"e": "",
"no": "nesebløde",
"en": "nosebleed",
"say": "NEH-seh-bluh-deh",
"hook": "Nese is nose, bløde is bleed",
"sub": "skade"
},
{
"id": "forstuing",
"cat": "emergency",
"e": "",
"no": "forstuing",
"en": "sprain",
"say": "for-STOO-ing",
"hook": "Ankle sprains are common on ski trips",
"sub": "skade",
"noChild": true
},
{
"id": "forbrenning",
"cat": "emergency",
"e": "",
"no": "forbrenning",
"en": "burn",
"say": "for-BREN-ning",
"hook": "Brenne means to burn",
"sub": "skade",
"noChild": true
},
{
"id": "blåmerke",
"cat": "emergency",
"e": "",
"no": "blåmerke",
"en": "bruise",
"say": "BLAW-mehr-keh",
"hook": "Blå is blue, merke is mark",
"sub": "skade"
},
{
"id": "kutt",
"cat": "emergency",
"e": "",
"no": "kutt",
"en": "cut",
"say": "KOOT",
"hook": "Same as English cut",
"sub": "skade"
},
{
"id": "skrubbsår",
"cat": "emergency",
"e": "",
"no": "skrubbsår",
"en": "graze",
"say": "SKROOB-sawr",
"hook": "Skrubbe means scrub",
"sub": "skade"
},
{
"id": "hjernerystelse",
"cat": "emergency",
"e": "",
"no": "hjernerystelse",
"en": "concussion",
"say": "YAIR-neh-rew-stel-seh",
"hook": "Hjerne is brain, rystelse is shaking",
"sub": "skade",
"noChild": true
},
{
"id": "bevisstløs",
"cat": "emergency",
"e": "",
"no": "bevisstløs",
"en": "unconscious",
"say": "beh-VEEST-luhs",
"hook": "Bevisst is conscious, -løs is -less",
"sub": "skade",
"noChild": true
},
{
"id": "drukning",
"cat": "emergency",
"e": "",
"no": "drukning",
"en": "drowning",
"say": "DROOK-ning",
"hook": "Drukne means to drown",
"sub": "skade",
"noChild": true
},
{
"id": "forgiftning",
"cat": "emergency",
"e": "",
"no": "forgiftning",
"en": "poisoning",
"say": "for-YIFT-ning",
"hook": "From gift, meaning poison",
"sub": "skade",
"noChild": true
},
{
"id": "hjerteinfarkt",
"cat": "emergency",
"e": "",
"no": "hjerteinfarkt",
"en": "heart attack",
"say": "YAIR-teh-in-farkt",
"hook": "Hjerte plus infarkt",
"sub": "skade",
"noChild": true
},
{
"id": "hjertestans",
"cat": "emergency",
"e": "",
"no": "hjertestans",
"en": "cardiac arrest",
"say": "YAIR-teh-stahns",
"hook": "Stans means halt",
"sub": "skade",
"noChild": true
},
{
"id": "allergisk reaksjon",
"cat": "emergency",
"e": "",
"no": "allergisk reaksjon",
"en": "allergic reaction",
"say": "ah-LAIR-gisk reh-ak-SHOON",
"hook": "Almost the same as English",
"sub": "skade",
"noChild": true
},
{
"id": "frostskade",
"cat": "emergency",
"e": "",
"no": "frostskade",
"en": "frostbite",
"say": "FROST-skah-deh",
"hook": "Frost plus skade, a winter danger",
"sub": "skade",
"noChild": true
},
{
"id": "insektstikk",
"cat": "emergency",
"e": "",
"no": "insektstikk",
"en": "insect sting",
"say": "in-SEKTS-stik",
"hook": "Stikk is a prick or sting",
"sub": "skade"
},
{
"id": "bitt",
"cat": "emergency",
"e": "",
"no": "bitt",
"en": "bite",
"say": "BIT",
"hook": "Same as English bite",
"sub": "skade"
},
{
"id": "knekke",
"cat": "emergency",
"e": "",
"no": "knekke",
"en": "break (a bone)",
"say": "KNEK-keh",
"hook": "Like \"crack\" or \"snap\"",
"sub": "skade",
"noChild": true
},
{
"id": "vitne",
"cat": "emergency",
"e": "",
"no": "vitne",
"en": "witness",
"say": "VIT-neh",
"hook": "Cousin of English witness",
"sub": "skade",
"noChild": true
},
{
"id": "ulykkessted",
"cat": "emergency",
"e": "",
"no": "ulykkessted",
"en": "accident site",
"say": "OO-lewk-kes-sted",
"hook": "Ulykke plus sted, which is place",
"sub": "skade",
"noChild": true
},
{
"id": "refleks",
"cat": "emergency",
"e": "",
"no": "refleks",
"en": "reflector",
"say": "reh-FLEKS",
"hook": "Looks like English reflex",
"sub": "utstyr"
},
{
"id": "sikkerhetsbelte",
"cat": "emergency",
"e": "",
"no": "sikkerhetsbelte",
"en": "seat belt",
"say": "SEEK-er-hets-bel-teh",
"hook": "Sikkerhet is safety, belte is belt",
"sub": "utstyr",
"wiki": "Seat belt"
},
{
"id": "barnesete",
"cat": "emergency",
"e": "",
"no": "barnesete",
"en": "child seat",
"say": "BAR-neh-seh-teh",
"hook": "Barn is child, sete is seat",
"sub": "utstyr",
"wiki": "Child safety seat"
},
{
"id": "redningsvest",
"cat": "emergency",
"e": "",
"no": "redningsvest",
"en": "life jacket",
"say": "REHD-nings-vest",
"hook": "Redning is rescue",
"sub": "utstyr",
"wiki": "Personal flotation device"
},
{
"id": "flytevest",
"cat": "emergency",
"e": "",
"no": "flytevest",
"en": "flotation vest",
"say": "FLEW-teh-vest",
"hook": "Flyte means to float",
"sub": "utstyr"
},
{
"id": "førstehjelpsskrin",
"cat": "emergency",
"e": "",
"no": "førstehjelpsskrin",
"en": "first aid kit",
"say": "FUHSH-teh-yelps-skreen",
"hook": "Skrin is a small chest",
"sub": "utstyr",
"wiki": "First aid kit"
},
{
"id": "hodelykt",
"cat": "emergency",
"e": "",
"no": "hodelykt",
"en": "headlamp",
"say": "HOO-deh-lewkt",
"hook": "Hode is head",
"sub": "utstyr"
},
{
"id": "varseltrekant",
"cat": "emergency",
"e": "",
"no": "varseltrekant",
"en": "warning triangle",
"say": "VAR-sel-treh-kahnt",
"hook": "Trekant is triangle",
"sub": "utstyr"
},
{
"id": "røykvarsler",
"cat": "emergency",
"e": "",
"no": "røykvarsler",
"en": "smoke alarm",
"say": "RUH-eek-vahr-sler",
"hook": "Røyk is smoke",
"sub": "utstyr",
"wiki": "Smoke detector"
},
{
"id": "brannteppe",
"cat": "emergency",
"e": "",
"no": "brannteppe",
"en": "fire blanket",
"say": "BRAHN-tep-peh",
"hook": "Teppe is blanket",
"sub": "utstyr"
},
{
"id": "brodder",
"cat": "emergency",
"e": "",
"no": "brodder",
"en": "ice grips",
"say": "BROD-der",
"hook": "Spikes you strap on shoes in icy weather",
"sub": "utstyr"
},
{
"id": "refleksbrikke",
"cat": "emergency",
"e": "",
"no": "refleksbrikke",
"en": "reflector tag",
"say": "reh-FLEKS-brik-keh",
"hook": "Norwegian kids clip these on jackets in the dark",
"sub": "utstyr"
},
{
"id": "trappegrind",
"cat": "emergency",
"e": "",
"no": "trappegrind",
"en": "stair gate",
"say": "TRAP-peh-grin",
"hook": "Trapp is stairs, grind is gate",
"sub": "utstyr"
},
{
"id": "snøkjetting",
"cat": "emergency",
"e": "",
"no": "snøkjetting",
"en": "snow chains",
"say": "SNUH-shet-ting",
"hook": "Snø is snow, kjetting is chain",
"sub": "utstyr"
},
{
"id": "sele",
"cat": "emergency",
"e": "",
"no": "sele",
"en": "harness",
"say": "SEH-leh",
"hook": "Baby and climbing harnesses",
"sub": "utstyr"
},
{
"id": "barnesikring",
"cat": "emergency",
"e": "",
"no": "barnesikring",
"en": "child lock",
"say": "BAR-neh-sik-ring",
"hook": "Barn is child, sikring is securing",
"sub": "utstyr",
"noChild": true
},
{
"id": "varselskilt",
"cat": "emergency",
"e": "",
"no": "varselskilt",
"en": "warning sign",
"say": "VAR-sel-sheelt",
"hook": "Skilt is a sign",
"sub": "utstyr"
},
{
"id": "sikkerhetsutstyr",
"cat": "emergency",
"e": "",
"no": "sikkerhetsutstyr",
"en": "safety equipment",
"say": "SEEK-er-hets-oot-stewr",
"hook": "Utstyr is gear",
"sub": "utstyr",
"noChild": true
},
{
"id": "fallskjerm",
"cat": "emergency",
"e": "",
"no": "fallskjerm",
"en": "parachute",
"say": "FAHL-sherm",
"hook": "Fall is fall, skjerm is screen",
"sub": "utstyr"
},
{
"id": "sikkerhetsnett",
"cat": "emergency",
"e": "",
"no": "sikkerhetsnett",
"en": "safety net",
"say": "SEEK-er-hets-net",
"hook": "Net plus safety, also a figure of speech",
"sub": "utstyr",
"noChild": true
},
{
"id": "farevarsel",
"cat": "emergency",
"e": "",
"no": "farevarsel",
"en": "hazard warning",
"say": "FAH-reh-var-sel",
"hook": "Fare is danger, varsel is warning",
"sub": "vaer",
"noChild": true
},
{
"id": "stormvarsel",
"cat": "emergency",
"e": "",
"no": "stormvarsel",
"en": "storm warning",
"say": "STORM-var-sel",
"hook": "Storm plus varsel",
"sub": "vaer",
"noChild": true
},
{
"id": "gult nivå",
"cat": "emergency",
"e": "",
"no": "gult nivå",
"en": "yellow level",
"say": "YOOLT nee-VAW",
"hook": "Weather warnings come in yellow, orange and red",
"sub": "vaer",
"noChild": true
},
{
"id": "oransje nivå",
"cat": "emergency",
"e": "",
"no": "oransje nivå",
"en": "orange level",
"say": "oh-RAHN-sheh nee-VAW",
"hook": "The middle warning level",
"sub": "vaer",
"noChild": true
},
{
"id": "rødt nivå",
"cat": "emergency",
"e": "",
"no": "rødt nivå",
"en": "red level",
"say": "RUHT nee-VAW",
"hook": "The highest warning level",
"sub": "vaer",
"noChild": true
},
{
"id": "skred",
"cat": "emergency",
"e": "",
"no": "skred",
"en": "avalanche or landslide",
"say": "SKREH",
"hook": "Any slide of snow, earth or rock",
"sub": "vaer",
"noChild": true
},
{
"id": "snøskred",
"cat": "emergency",
"e": "",
"no": "snøskred",
"en": "avalanche",
"say": "SNUH-skreh",
"hook": "Snø is snow, skred is slide",
"sub": "vaer"
},
{
"id": "jordskred",
"cat": "emergency",
"e": "",
"no": "jordskred",
"en": "landslide",
"say": "YOOR-skreh",
"hook": "Jord is earth",
"sub": "vaer",
"noChild": true
},
{
"id": "steinsprang",
"cat": "emergency",
"e": "",
"no": "steinsprang",
"en": "rockfall",
"say": "STAYN-sprahng",
"hook": "Stein is stone, sprang is a leap",
"sub": "vaer",
"noChild": true
},
{
"id": "oversvømmelse",
"cat": "emergency",
"e": "",
"no": "oversvømmelse",
"en": "flooding",
"say": "oh-ver-SVUM-mel-seh",
"hook": "Over plus svømme, to swim",
"sub": "vaer",
"noChild": true
},
{
"id": "orkan",
"cat": "emergency",
"e": "",
"no": "orkan",
"en": "hurricane",
"say": "or-KAHN",
"hook": "Sounds like hurricane",
"sub": "vaer",
"noChild": true
},
{
"id": "ekstremvær",
"cat": "emergency",
"e": "",
"no": "ekstremvær",
"en": "extreme weather",
"say": "eks-TREM-vair",
"hook": "Ekstrem plus vær",
"sub": "vaer",
"noChild": true
},
{
"id": "vindkast",
"cat": "emergency",
"e": "",
"no": "vindkast",
"en": "gust",
"say": "VIN-kast",
"hook": "Vind is wind, kast is throw",
"sub": "vaer",
"noChild": true
},
{
"id": "svart is",
"cat": "emergency",
"e": "",
"no": "svart is",
"en": "black ice",
"say": "SVAHRT EES",
"hook": "Invisible ice on the road",
"sub": "vaer",
"noChild": true
},
{
"id": "uvær",
"cat": "emergency",
"e": "",
"no": "uvær",
"en": "bad weather",
"say": "OO-vair",
"hook": "U- means un-, plus vær",
"sub": "vaer",
"noChild": true
},
{
"id": "hetebølge",
"cat": "emergency",
"e": "",
"no": "hetebølge",
"en": "heatwave",
"say": "HEH-teh-buhl-geh",
"hook": "Hete is heat, bølge is wave",
"sub": "vaer",
"noChild": true
},
{
"id": "skogbrann",
"cat": "emergency",
"e": "",
"no": "skogbrann",
"en": "forest fire",
"say": "SKOOG-brahn",
"hook": "Skog is forest",
"sub": "vaer",
"noChild": true
},
{
"id": "brannfare",
"cat": "emergency",
"e": "",
"no": "brannfare",
"en": "fire danger",
"say": "BRAHN-fah-reh",
"hook": "Brann plus fare",
"sub": "vaer",
"noChild": true
},
{
"id": "flomfare",
"cat": "emergency",
"e": "",
"no": "flomfare",
"en": "flood risk",
"say": "FLOM-fah-reh",
"hook": "Flom plus fare",
"sub": "vaer",
"noChild": true
},
{
"id": "skredfare",
"cat": "emergency",
"e": "",
"no": "skredfare",
"en": "avalanche danger",
"say": "SKREHD-fah-reh",
"hook": "Skred plus fare",
"sub": "vaer",
"noChild": true
},
{
"id": "evakuere",
"cat": "emergency",
"e": "",
"no": "evakuere",
"en": "evacuate",
"say": "eh-vah-koo-EH-reh",
"hook": "Same as English evacuate",
"sub": "vaer",
"noChild": true
},
{
"id": "sirene",
"cat": "emergency",
"e": "",
"no": "sirene",
"en": "siren",
"say": "see-REH-neh",
"hook": "Test sirens sound on set days in Norway",
"sub": "vaer"
},
{
"id": "Brann!",
"cat": "emergency",
"e": "",
"no": "Brann!",
"en": "Fire!",
"say": "BRAHN",
"hook": "Same word as in brannbil",
"sub": "frase",
"noChild": true
},
{
"id": "Ring 112!",
"cat": "emergency",
"e": "",
"no": "Ring 112!",
"en": "Call 112!",
"say": "RING ET-et-TOO",
"hook": "112 is the police number in Norway",
"sub": "frase",
"noChild": true
},
{
"id": "Ring 110!",
"cat": "emergency",
"e": "",
"no": "Ring 110!",
"en": "Call 110!",
"say": "RING ET-et-NOOL",
"hook": "110 is the fire brigade number",
"sub": "frase",
"noChild": true
},
{
"id": "Ring politiet!",
"cat": "emergency",
"e": "",
"no": "Ring politiet!",
"en": "Call the police!",
"say": "RING poh-lee-TEE-eh",
"hook": "Politiet means \"the police\"",
"sub": "frase",
"noChild": true
},
{
"id": "Ring etter ambulanse!",
"cat": "emergency",
"e": "",
"no": "Ring etter ambulanse!",
"en": "Call for an ambulance!",
"say": "RING ET-ter am-boo-LAHN-seh",
"hook": "Etter means after or for",
"sub": "frase",
"noChild": true
},
{
"id": "Vi trenger en lege",
"cat": "emergency",
"e": "",
"no": "Vi trenger en lege",
"en": "We need a doctor",
"say": "VEE TREN-ger en LAY-geh",
"hook": "Lege is doctor",
"sub": "frase",
"noChild": true
},
{
"id": "Det har skjedd en ulykke",
"cat": "emergency",
"e": "",
"no": "Det har skjedd en ulykke",
"en": "There has been an accident",
"say": "deh har SHED en OO-lewk-keh",
"hook": "Skjedd is happened",
"sub": "frase",
"noChild": true
},
{
"id": "Det brenner!",
"cat": "emergency",
"e": "",
"no": "Det brenner!",
"en": "It is on fire!",
"say": "deh BREN-ner",
"hook": "Brenner is burns",
"sub": "frase",
"noChild": true
},
{
"id": "Han puster ikke",
"cat": "emergency",
"e": "",
"no": "Han puster ikke",
"en": "He is not breathing",
"say": "hahn POOS-ter IK-keh",
"hook": "Puste is breathe",
"sub": "frase",
"noChild": true
},
{
"id": "Hun er bevisstløs",
"cat": "emergency",
"e": "",
"no": "Hun er bevisstløs",
"en": "She is unconscious",
"say": "hoon er beh-VEEST-luhs",
"hook": "Bevisstløs is unconscious",
"sub": "frase",
"noChild": true
},
{
"id": "Jeg har mistet barnet mitt",
"cat": "emergency",
"e": "",
"no": "Jeg har mistet barnet mitt",
"en": "I have lost my child",
"say": "YAY har MIS-tet BAR-net mit",
"hook": "Miste is to lose",
"sub": "frase",
"noChild": true
},
{
"id": "Barnet mitt er borte",
"cat": "emergency",
"e": "",
"no": "Barnet mitt er borte",
"en": "My child is missing",
"say": "BAR-net mit er BOR-teh",
"hook": "Borte is gone or away",
"sub": "frase",
"noChild": true
},
{
"id": "Jeg finner ikke barnet mitt",
"cat": "emergency",
"e": "",
"no": "Jeg finner ikke barnet mitt",
"en": "I can not find my child",
"say": "YAY FIN-ner IK-keh BAR-net mit",
"hook": "Finne is find",
"sub": "frase",
"noChild": true
},
{
"id": "Jeg har mistet lommeboken",
"cat": "emergency",
"e": "",
"no": "Jeg har mistet lommeboken",
"en": "I have lost my wallet",
"say": "YAY har MIS-tet LOM-meh-boo-ken",
"hook": "Lommebok is pocket book, a wallet",
"sub": "frase",
"noChild": true
},
{
"id": "Jeg har mistet nøklene",
"cat": "emergency",
"e": "",
"no": "Jeg har mistet nøklene",
"en": "I have lost my keys",
"say": "YAY har MIS-tet NUHK-leh-neh",
"hook": "Nøkkel is key",
"sub": "frase",
"noChild": true
},
{
"id": "Jeg har mistet telefonen",
"cat": "emergency",
"e": "",
"no": "Jeg har mistet telefonen",
"en": "I have lost my phone",
"say": "YAY har MIS-tet teh-leh-FOH-nen",
"hook": "Telefon plus -en, \"the phone\"",
"sub": "frase",
"noChild": true
},
{
"id": "Jeg har blitt frastjålet",
"cat": "emergency",
"e": "",
"no": "Jeg har blitt ranet",
"en": "I have been robbed",
"say": "YAY har BLIT RAH-net",
"hook": "Ranet means robbed or mugged",
"sub": "frase",
"noChild": true
},
{
"id": "Ta det med ro",
"cat": "emergency",
"e": "",
"no": "Ta det med ro",
"en": "Stay calm",
"say": "TAH deh meh ROO",
"hook": "Literally \"take it with calm\"",
"sub": "frase",
"noChild": true
},
{
"id": "Ikke få panikk",
"cat": "emergency",
"e": "",
"no": "Ikke få panikk",
"en": "Do not panic",
"say": "IK-keh FOH pah-NIK",
"hook": "Panikk is panic",
"sub": "frase",
"noChild": true
},
{
"id": "Jeg er skadet",
"cat": "emergency",
"e": "",
"no": "Jeg er skadet",
"en": "I am hurt",
"say": "YAY er SKAH-det",
"hook": "Skadet is injured",
"sub": "frase",
"noChild": true
},
{
"id": "Hvor er nærmeste sykehus?",
"cat": "emergency",
"e": "",
"no": "Hvor er nærmeste sykehus?",
"en": "Where is the nearest hospital?",
"say": "VOOR er NAIR-mes-teh SEW-keh-hoos",
"hook": "Nærmeste is nearest",
"sub": "frase",
"noChild": true
},
{
"id": "Hvor er nærmeste legevakt?",
"cat": "emergency",
"e": "",
"no": "Hvor er nærmeste legevakt?",
"en": "Where is the nearest out-of-hours clinic?",
"say": "VOOR er NAIR-mes-teh LAY-geh-vahkt",
"hook": "Legevakt is the out-of-hours doctor",
"sub": "frase",
"noChild": true
},
{
"id": "fjernsyn",
"cat": "media",
"e": "",
"no": "fjernsyn",
"en": "television",
"say": "FYAIRN-sewn",
"hook": "Fjern is far, syn is sight: far-sight",
"sub": "tv",
"wiki": "Television"
},
{
"id": "kanal",
"cat": "media",
"e": "",
"no": "kanal",
"en": "channel",
"say": "kah-NAHL",
"hook": "Same as English channel",
"sub": "tv",
"noChild": true
},
{
"id": "barneprogram",
"cat": "media",
"e": "",
"no": "barneprogram",
"en": "children's programme",
"say": "BAR-neh-pro-grahm",
"hook": "Barn plus program",
"sub": "tv",
"noChild": true
},
{
"id": "reklame",
"cat": "media",
"e": "",
"no": "reklame",
"en": "advert",
"say": "reh-KLAH-meh",
"hook": "Used like: 'reklame på TV' = ads on TV.",
"sub": "tv",
"noChild": true
},
{
"id": "radiostasjon",
"cat": "media",
"e": "",
"no": "radiostasjon",
"en": "radio station",
"say": "RAH-dee-oh-sta-shoon",
"hook": "Radio plus stasjon",
"sub": "tv",
"noChild": true
},
{
"id": "sending",
"cat": "media",
"e": "",
"no": "sending",
"en": "broadcast",
"say": "SEN-ning",
"hook": "From sende, to send",
"sub": "tv",
"noChild": true
},
{
"id": "direktesending",
"cat": "media",
"e": "",
"no": "direktesending",
"en": "live broadcast",
"say": "dee-REK-teh-sen-ning",
"hook": "Direkte means live or direct",
"sub": "tv",
"noChild": true
},
{
"id": "programleder",
"cat": "media",
"e": "",
"no": "programleder",
"en": "presenter",
"say": "pro-GRAHM-leh-der",
"hook": "Leder is leader",
"sub": "tv",
"noChild": true
},
{
"id": "strømming",
"cat": "media",
"e": "",
"no": "strømming",
"en": "streaming",
"say": "STRUHM-ming",
"hook": "Strøm is stream or current",
"sub": "tv",
"noChild": true
},
{
"id": "strømmetjeneste",
"cat": "media",
"e": "",
"no": "strømmetjeneste",
"en": "streaming service",
"say": "STRUHM-meh-SHEH-nes-teh",
"hook": "Tjeneste is service",
"sub": "tv",
"noChild": true
},
{
"id": "slå på",
"cat": "media",
"e": "",
"no": "slå på",
"en": "turn on",
"say": "SLAW PAW",
"hook": "Slå is hit or switch",
"sub": "tv",
"noChild": true
},
{
"id": "slå av",
"cat": "media",
"e": "",
"no": "slå av",
"en": "turn off",
"say": "SLAW AHV",
"hook": "Av means off",
"sub": "tv",
"noChild": true
},
{
"id": "NRK",
"cat": "media",
"e": "",
"no": "NRK",
"en": "Norwegian public broadcaster",
"say": "EN-er-KOH",
"hook": "Norway's big public channel, loved for kids' shows",
"sub": "tv",
"noChild": true
},
{
"id": "NRK Super",
"cat": "media",
"e": "",
"no": "NRK Super",
"en": "NRK kids channel",
"say": "EN-er-KOH SOO-per",
"hook": "Norwegian children's TV and radio",
"sub": "tv",
"noChild": true
},
{
"id": "Dagsrevyen",
"cat": "media",
"e": "",
"no": "Dagsrevyen",
"en": "main evening news",
"say": "DAHGS-reh-vew-en",
"hook": "NRK's flagship news show",
"sub": "tv",
"noChild": true
},
{
"id": "Melodi Grand Prix",
"cat": "media",
"e": "",
"no": "Melodi Grand Prix",
"en": "Eurovision qualifier",
"say": "meh-loh-DEE grahn PREE",
"hook": "Norway picks its Eurovision song here",
"sub": "tv",
"noChild": true
},
{
"id": "sendetid",
"cat": "media",
"e": "",
"no": "sendetid",
"en": "air time",
"say": "SEN-deh-teed",
"hook": "Sende is send, tid is time",
"sub": "tv",
"noChild": true
},
{
"id": "repetisjon",
"cat": "media",
"e": "",
"no": "repetisjon",
"en": "rerun",
"say": "reh-peh-ti-SHOON",
"hook": "Like English repeat",
"sub": "tv",
"noChild": true
},
{
"id": "tekstet",
"cat": "media",
"e": "",
"no": "tekstet",
"en": "subtitled",
"say": "TEKS-tet",
"hook": "From tekst, text",
"sub": "tv",
"noChild": true
},
{
"id": "barne-tv",
"cat": "media",
"e": "",
"no": "barne-tv",
"en": "children's TV",
"say": "BAR-neh-TEH-veh",
"hook": "Barn plus TV",
"sub": "tv",
"noChild": true
},
{
"id": "artikkel",
"cat": "media",
"e": "",
"no": "artikkel",
"en": "article",
"say": "ar-TIK-el",
"hook": "Like English article",
"sub": "avis",
"noChild": true
},
{
"id": "overskrift",
"cat": "media",
"e": "",
"no": "overskrift",
"en": "headline",
"say": "OH-ver-skrift",
"hook": "Over plus skrift, writing",
"sub": "avis",
"noChild": true
},
{
"id": "forside",
"cat": "media",
"e": "",
"no": "forside",
"en": "front page",
"say": "FOR-see-deh",
"hook": "For is fore, side is page",
"sub": "avis",
"noChild": true
},
{
"id": "nyhet",
"cat": "media",
"e": "",
"no": "nyhet",
"en": "news item",
"say": "NEW-het",
"hook": "Ny is new",
"sub": "avis",
"noChild": true
},
{
"id": "nyheter",
"cat": "media",
"e": "",
"no": "nyheter",
"en": "news",
"say": "NEW-heh-ter",
"hook": "Plural of nyhet, used for \"the news\"",
"sub": "avis",
"noChild": true
},
{
"id": "redaktør",
"cat": "media",
"e": "",
"no": "redaktør",
"en": "editor",
"say": "reh-dak-TUHR",
"hook": "Sounds like English editor",
"sub": "avis",
"noChild": true
},
{
"id": "leserbrev",
"cat": "media",
"e": "",
"no": "leserbrev",
"en": "letter to the editor",
"say": "LEH-ser-brev",
"hook": "Leser is reader, brev is letter",
"sub": "avis",
"noChild": true
},
{
"id": "kronikk",
"cat": "media",
"e": "",
"no": "kronikk",
"en": "opinion piece",
"say": "kroo-NIK",
"hook": "A long feature in a newspaper",
"sub": "avis",
"noChild": true
},
{
"id": "magasin",
"cat": "media",
"e": "",
"no": "magasin",
"en": "magazine",
"say": "mah-gah-SEEN",
"hook": "Same as English magazine",
"sub": "avis",
"wiki": "Magazine"
},
{
"id": "ukeblad",
"cat": "media",
"e": "",
"no": "ukeblad",
"en": "weekly magazine",
"say": "OO-keh-blahd",
"hook": "Uke is week, blad is paper",
"sub": "avis"
},
{
"id": "annonse",
"cat": "media",
"e": "",
"no": "annonse",
"en": "advertisement",
"say": "ah-NONG-seh",
"hook": "Like French annonce",
"sub": "avis",
"noChild": true
},
{
"id": "abonnement",
"cat": "media",
"e": "",
"no": "abonnement",
"en": "subscription",
"say": "ah-bon-neh-MANG",
"hook": "Used like: 'et abonnement på avisen' = a subscription to the paper.",
"sub": "avis",
"noChild": true
},
{
"id": "avisbud",
"cat": "media",
"e": "",
"no": "avisbud",
"en": "paper deliverer",
"say": "ah-VEES-bood",
"hook": "Bud is messenger",
"sub": "avis",
"noChild": true
},
{
"id": "nettavis",
"cat": "media",
"e": "",
"no": "nettavis",
"en": "online paper",
"say": "NET-ah-vees",
"hook": "Nett is net",
"sub": "avis",
"noChild": true
},
{
"id": "VG",
"cat": "media",
"e": "",
"no": "VG",
"en": "big tabloid",
"say": "VEH-GEH",
"hook": "Verdens Gang, the Norwegian tabloid",
"sub": "avis",
"noChild": true
},
{
"id": "Aftenposten",
"cat": "media",
"e": "",
"no": "Aftenposten",
"en": "Oslo newspaper",
"say": "AF-ten-pos-ten",
"hook": "Means \"the evening post\"",
"sub": "avis",
"noChild": true
},
{
"id": "Dagbladet",
"cat": "media",
"e": "",
"no": "Dagbladet",
"en": "tabloid newspaper",
"say": "DAHG-blah-det",
"hook": "Means \"the daily paper\"",
"sub": "avis",
"noChild": true
},
{
"id": "pressemelding",
"cat": "media",
"e": "",
"no": "pressemelding",
"en": "press release",
"say": "PREH-seh-mel-ling",
"hook": "Melding is message",
"sub": "avis",
"noChild": true
},
{
"id": "nyhetsbyrå",
"cat": "media",
"e": "",
"no": "nyhetsbyrå",
"en": "news agency",
"say": "NEW-hets-bew-roh",
"hook": "Byrå is bureau",
"sub": "avis",
"noChild": true
},
{
"id": "NTB",
"cat": "media",
"e": "",
"no": "NTB",
"en": "Norwegian news agency",
"say": "EN-teh-BEH",
"hook": "Norsk Telegrambyrå",
"sub": "avis",
"noChild": true
},
{
"id": "faktasjekk",
"cat": "media",
"e": "",
"no": "faktasjekk",
"en": "fact check",
"say": "FAHK-tah-shek",
"hook": "Fakta plus sjekk",
"sub": "avis",
"noChild": true
},
{
"id": "falske nyheter",
"cat": "media",
"e": "",
"no": "falske nyheter",
"en": "fake news",
"say": "FAHL-skeh NEW-heh-ter",
"hook": "Falsk is false",
"sub": "avis",
"noChild": true
},
{
"id": "søkemotor",
"cat": "media",
"e": "",
"no": "søkemotor",
"en": "search engine",
"say": "SUH-keh-moh-tor",
"hook": "Søke is search, motor is engine",
"sub": "nett",
"noChild": true
},
{
"id": "laste ned",
"cat": "media",
"e": "",
"no": "laste ned",
"en": "download",
"say": "LAS-teh NEH",
"hook": "Last is load, ned is down",
"sub": "nett",
"noChild": true
},
{
"id": "laste opp",
"cat": "media",
"e": "",
"no": "laste opp",
"en": "upload",
"say": "LAS-teh OP",
"hook": "Opp is up",
"sub": "nett",
"noChild": true
},
{
"id": "trådløst nett",
"cat": "media",
"e": "",
"no": "trådløst nett",
"en": "wifi",
"say": "TRAW-luhst NET",
"hook": "Tråd is wire, -løs is -less",
"sub": "nett",
"noChild": true
},
{
"id": "følger",
"cat": "media",
"e": "",
"no": "følger",
"en": "follower",
"say": "FUHL-ger",
"hook": "Følge means follow",
"sub": "nett",
"noChild": true
},
{
"id": "profil",
"cat": "media",
"e": "",
"no": "profil",
"en": "profile",
"say": "pro-FEEL",
"hook": "Like English profile",
"sub": "nett",
"noChild": true
},
{
"id": "profilbilde",
"cat": "media",
"e": "",
"no": "profilbilde",
"en": "profile picture",
"say": "pro-FEEL-bil-deh",
"hook": "Bilde is picture",
"sub": "nett",
"noChild": true
},
{
"id": "kommentar",
"cat": "media",
"e": "",
"no": "kommentar",
"en": "comment",
"say": "ko-men-TAR",
"hook": "Like English comment",
"sub": "nett",
"noChild": true
},
{
"id": "nettmobbing",
"cat": "media",
"e": "",
"no": "nettmobbing",
"en": "cyberbullying",
"say": "NET-mob-bing",
"hook": "Mobbing is bullying",
"sub": "nett",
"noChild": true
},
{
"id": "skjermtid",
"cat": "media",
"e": "",
"no": "skjermtid",
"en": "screen time",
"say": "SHERM-teed",
"hook": "Skjerm plus tid",
"sub": "nett",
"noChild": true
},
{
"id": "aldersgrense",
"cat": "media",
"e": "",
"no": "aldersgrense",
"en": "age limit",
"say": "AHL-ders-gren-seh",
"hook": "Alder is age, grense is limit",
"sub": "nett",
"noChild": true
},
{
"id": "foreldrekontroll",
"cat": "media",
"e": "",
"no": "foreldrekontroll",
"en": "parental control",
"say": "for-EL-dreh-kon-trol",
"hook": "Foreldre is parents",
"sub": "nett",
"noChild": true
},
{
"id": "personvern",
"cat": "media",
"e": "",
"no": "personvern",
"en": "privacy",
"say": "per-SOON-vairn",
"hook": "Person plus vern, protection",
"sub": "nett",
"noChild": true
},
{
"id": "skrive ut",
"cat": "media",
"e": "",
"no": "skrive ut",
"en": "print",
"say": "SKREE-veh OOT",
"hook": "Literally \"write out\"",
"sub": "nett",
"noChild": true
},
{
"id": "bakgrunn",
"cat": "media",
"e": "",
"no": "bakgrunn",
"en": "background",
"say": "BAHK-groon",
"hook": "Bak is behind, grunn is ground",
"sub": "nett",
"noChild": true
},
{
"id": "værmelding",
"cat": "media",
"e": "",
"no": "værmelding",
"en": "weather forecast",
"say": "VAIR-mel-ling",
"hook": "Vær is weather, melding is message",
"sub": "tema",
"noChild": true
},
{
"id": "valg",
"cat": "media",
"e": "",
"no": "valg",
"en": "election",
"say": "VAHLG",
"hook": "Also means choice",
"sub": "tema",
"noChild": true
},
{
"id": "stortingsvalg",
"cat": "media",
"e": "",
"no": "stortingsvalg",
"en": "general election",
"say": "STOR-tings-vahlg",
"hook": "Storting is parliament",
"sub": "tema",
"noChild": true
},
{
"id": "kommunevalg",
"cat": "media",
"e": "",
"no": "kommunevalg",
"en": "local election",
"say": "ko-MOO-neh-vahlg",
"hook": "Kommune is municipality",
"sub": "tema",
"noChild": true
},
{
"id": "parti",
"cat": "media",
"e": "",
"no": "parti",
"en": "party",
"say": "par-TEE",
"hook": "Like English party in politics",
"sub": "tema",
"noChild": true
},
{
"id": "regjering",
"cat": "media",
"e": "",
"no": "regjering",
"en": "government",
"say": "reh-YEH-ring",
"hook": "Regjere means to rule",
"sub": "tema",
"noChild": true
},
{
"id": "storting",
"cat": "media",
"e": "",
"no": "storting",
"en": "parliament",
"say": "STOOR-ting",
"hook": "Stor is big, ting is assembly",
"sub": "tema",
"noChild": true
},
{
"id": "politikk",
"cat": "media",
"e": "",
"no": "politikk",
"en": "politics",
"say": "poh-li-TIK",
"hook": "Like English politics",
"sub": "tema",
"noChild": true
},
{
"id": "kronprins",
"cat": "media",
"e": "",
"no": "kronprins",
"en": "crown prince",
"say": "KROON-prins",
"hook": "Krone is crown",
"sub": "tema",
"noChild": true
},
{
"id": "kongehuset",
"cat": "media",
"e": "",
"no": "kongehuset",
"en": "royal family",
"say": "KONG-eh-hoo-set",
"hook": "Kongehus is royal house",
"sub": "tema",
"noChild": true
},
{
"id": "børs",
"cat": "media",
"e": "",
"no": "børs",
"en": "stock exchange",
"say": "BUHSH",
"hook": "Oslo Børs is the big exchange",
"sub": "tema",
"noChild": true
},
{
"id": "sport",
"cat": "media",
"e": "",
"no": "sport",
"en": "sport",
"say": "SPORT",
"hook": "Same as English",
"sub": "tema",
"noChild": true
},
{
"id": "skihopping",
"cat": "media",
"e": "",
"no": "skihopping",
"en": "ski jumping",
"say": "SHEE-hop-ping",
"hook": "Hopp is jump",
"sub": "tema",
"noChild": true
},
{
"id": "resultat",
"cat": "media",
"e": "",
"no": "resultat",
"en": "result",
"say": "reh-sool-TAHT",
"hook": "Sounds like English result",
"sub": "tema",
"noChild": true
},
{
"id": "seier",
"cat": "media",
"e": "",
"no": "seier",
"en": "victory",
"say": "SAY-er",
"hook": "Rhymes with \"say her\"",
"sub": "tema",
"noChild": true
},
{
"id": "tap",
"cat": "media",
"e": "",
"no": "tap",
"en": "loss",
"say": "TAHP",
"hook": "Also means defeat",
"sub": "tema",
"noChild": true
},
{
"id": "OL",
"cat": "media",
"e": "",
"no": "OL",
"en": "Olympics",
"say": "OH-EL",
"hook": "Olympiske leker",
"sub": "tema",
"noChild": true
},
{
"id": "VM",
"cat": "media",
"e": "",
"no": "VM",
"en": "World Cup or championship",
"say": "VEH-EM",
"hook": "Verdensmesterskap",
"sub": "tema",
"noChild": true
},
{
"id": "krig",
"cat": "media",
"e": "",
"no": "krig",
"en": "war",
"say": "KREEG",
"hook": "Same word as in German Krieg",
"sub": "tema",
"noChild": true
},
{
"id": "fred",
"cat": "media",
"e": "",
"no": "fred",
"en": "peace",
"say": "FREHD",
"hook": "Cousin of German Friede (peace).",
"sub": "tema",
"noChild": true
},
{
"id": "streik",
"cat": "media",
"e": "",
"no": "streik",
"en": "strike",
"say": "STRAYK",
"hook": "Like English strike",
"sub": "tema",
"noChild": true
},
{
"id": "demonstrasjon",
"cat": "media",
"e": "",
"no": "demonstrasjon",
"en": "demonstration",
"say": "deh-mon-strah-SHOON",
"hook": "Like English demonstration",
"sub": "tema",
"noChild": true
},
{
"id": "klimaendring",
"cat": "media",
"e": "",
"no": "klimaendring",
"en": "climate change",
"say": "KLEE-mah-en-dring",
"hook": "Klima is climate, endring is change",
"sub": "tema",
"noChild": true
},
{
"id": "legge på",
"cat": "media",
"e": "",
"no": "legge på",
"en": "hang up",
"say": "LEG-geh PAW",
"hook": "Literally 'lay on'",
"sub": "telefon",
"noChild": true
},
{
"id": "opptatt",
"cat": "media",
"e": "",
"no": "opptatt",
"en": "busy",
"say": "OP-taht",
"hook": "Also means occupied",
"sub": "telefon",
"noChild": true
},
{
"id": "tekstmelding",
"cat": "media",
"e": "",
"no": "tekstmelding",
"en": "text message",
"say": "TEKST-mel-ling",
"hook": "Tekst is text",
"sub": "telefon",
"noChild": true
},
{
"id": "sende melding",
"cat": "media",
"e": "",
"no": "sende melding",
"en": "send a message",
"say": "SEN-eh MEL-ling",
"hook": "Sende is to send",
"sub": "telefon",
"noChild": true
},
{
"id": "talepost",
"cat": "media",
"e": "",
"no": "talepost",
"en": "voicemail",
"say": "TAH-leh-post",
"hook": "Tale is speech",
"sub": "telefon",
"noChild": true
},
{
"id": "ringetone",
"cat": "media",
"e": "",
"no": "ringetone",
"en": "ringtone",
"say": "RING-eh-toh-neh",
"hook": "Ringe is ring, tone is tone",
"sub": "telefon",
"noChild": true
},
{
"id": "dekning",
"cat": "media",
"e": "",
"no": "dekning",
"en": "signal",
"say": "DEHK-ning",
"hook": "Literally \"coverage\"",
"sub": "telefon",
"noChild": true
},
{
"id": "ingen dekning",
"cat": "media",
"e": "",
"no": "ingen dekning",
"en": "no signal",
"say": "ING-en DEHK-ning",
"hook": "Common in the mountains",
"sub": "telefon",
"noChild": true
},
{
"id": "mobildata",
"cat": "media",
"e": "",
"no": "mobildata",
"en": "mobile data",
"say": "moh-BEEL-dah-tah",
"hook": "Mobil plus data",
"sub": "telefon",
"noChild": true
},
{
"id": "simkort",
"cat": "media",
"e": "",
"no": "simkort",
"en": "SIM card",
"say": "SIM-kort",
"hook": "Kort is card",
"sub": "telefon",
"wiki": "SIM card"
},
{
"id": "kontantkort",
"cat": "media",
"e": "",
"no": "kontantkort",
"en": "prepaid SIM",
"say": "kon-TAHNT-kort",
"hook": "Kontant is cash, kort is card",
"sub": "telefon",
"noChild": true
},
{
"id": "tapt anrop",
"cat": "media",
"e": "",
"no": "tapt anrop",
"en": "missed call",
"say": "TAHPT AHN-rop",
"hook": "Tapt is lost, anrop is call",
"sub": "telefon",
"noChild": true
},
{
"id": "anrop",
"cat": "media",
"e": "",
"no": "anrop",
"en": "call",
"say": "AHN-rop",
"hook": "Call you receive",
"sub": "telefon",
"noChild": true
},
{
"id": "gruppechat",
"cat": "media",
"e": "",
"no": "gruppechat",
"en": "group chat",
"say": "GROO-peh-chat",
"hook": "Gruppe plus chat",
"sub": "telefon",
"noChild": true
},
{
"id": "Kan du ringe meg?",
"cat": "media",
"e": "",
"no": "Kan du ringe meg?",
"en": "Can you call me?",
"say": "kahn doo RING-eh may",
"hook": "Ringe is call",
"sub": "telefon",
"noChild": true
},
{
"id": "Jeg ringer deg senere",
"cat": "media",
"e": "",
"no": "Jeg ringer deg senere",
"en": "I will call you later",
"say": "YAY RING-er day SEH-neh-reh",
"hook": "Senere is later",
"sub": "telefon",
"noChild": true
},
{
"id": "Hallo, hvem er det?",
"cat": "media",
"e": "",
"no": "Hallo, hvem er det?",
"en": "Hello, who is this?",
"say": "hah-LOH VEM er deh",
"hook": "Hvem is who",
"sub": "telefon",
"noChild": true
},
{
"id": "Kan jeg få snakke med ...?",
"cat": "media",
"e": "",
"no": "Kan jeg få snakke med ...?",
"en": "May I speak to ...?",
"say": "kahn yay FOH SNAH-keh meh",
"hook": "Snakke is talk",
"sub": "telefon",
"noChild": true
},
{
"id": "Linjen er dårlig",
"cat": "media",
"e": "",
"no": "Linjen er dårlig",
"en": "The line is bad",
"say": "LIN-yen er DAW-lee",
"hook": "Linje is line",
"sub": "telefon",
"noChild": true
},
{
"id": "Jeg hører deg ikke",
"cat": "media",
"e": "",
"no": "Jeg hører deg ikke",
"en": "I can not hear you",
"say": "YAY HUH-rer day IK-keh",
"hook": "Høre is hear",
"sub": "telefon",
"noChild": true
},
{
"id": "Kan du sende meg en melding?",
"cat": "media",
"e": "",
"no": "Kan du sende meg en melding?",
"en": "Can you text me?",
"say": "kahn doo SEN-eh may en MEL-ling",
"hook": "Sende is send",
"sub": "telefon",
"noChild": true
},
{
"id": "Send meg adressen",
"cat": "media",
"e": "",
"no": "Send meg adressen",
"en": "Send me the address",
"say": "SEND may ah-DREH-sen",
"hook": "Adresse is address",
"sub": "telefon",
"noChild": true
},
{
"id": "Telefonen min er tom",
"cat": "media",
"e": "",
"no": "Telefonen min er tom",
"en": "My phone is dead",
"say": "teh-leh-FOH-nen min er TOM",
"hook": "Tom is empty",
"sub": "telefon",
"noChild": true
},
{
"id": "bursdagsfest",
"cat": "holidays",
"e": "",
"no": "bursdagsfest",
"en": "birthday party",
"say": "BOORS-dags-fest",
"hook": "Bursdag + fest = birthday party",
"sub": "bursdag",
"noChild": true
},
{
"id": "bursdagsgave",
"cat": "holidays",
"e": "",
"no": "bursdagsgave",
"en": "birthday present",
"say": "BOORS-dags-gah-veh",
"hook": "Gave is related to English \"give\"",
"sub": "bursdag"
},
{
"id": "bursdagsbarn",
"cat": "holidays",
"e": "",
"no": "bursdagsbarn",
"en": "birthday child",
"say": "BOORS-dags-barn",
"hook": "Literally \"birthday child\", the star of the party",
"sub": "bursdag",
"noChild": true
},
{
"id": "bursdagssang",
"cat": "holidays",
"e": "",
"no": "bursdagssang",
"en": "birthday song",
"say": "BOORS-dags-sang",
"hook": "Kids sing \"Hurra for deg som fyller ditt år\"",
"sub": "bursdag",
"noChild": true
},
{
"id": "bursdagskort",
"cat": "holidays",
"e": "",
"no": "bursdagskort",
"en": "birthday card",
"say": "BOORS-dags-kort",
"hook": "Kort is \"card\", like English \"court\" sound",
"sub": "bursdag"
},
{
"id": "bursdagsmiddag",
"cat": "holidays",
"e": "",
"no": "bursdagsmiddag",
"en": "birthday dinner",
"say": "BOORS-dags-mid-dag",
"hook": "Middag = dinner, the main meal",
"sub": "bursdag",
"noChild": true
},
{
"id": "fødselsdag",
"cat": "holidays",
"e": "",
"no": "fødselsdag",
"en": "birthday (formal)",
"say": "FUHT-sels-dag",
"hook": "Fødsel = birth, dag = day",
"sub": "bursdag",
"noChild": true
},
{
"id": "kalas",
"cat": "holidays",
"e": "",
"no": "kalas",
"en": "kids' party",
"say": "kah-LAHS",
"hook": "Everyday word for a party with friends",
"sub": "bursdag",
"noChild": true
},
{
"id": "barnebursdag",
"cat": "holidays",
"e": "",
"no": "barnebursdag",
"en": "children's birthday",
"say": "BAR-neh-boors-dag",
"hook": "Barn = child, as in Scottish \"bairn\"",
"sub": "bursdag",
"noChild": true
},
{
"id": "fylle år",
"cat": "holidays",
"e": "",
"no": "fylle år",
"en": "to turn a year older",
"say": "FEW-leh OR",
"hook": "Literally \"fill years\"",
"sub": "bursdag",
"noChild": true
},
{
"id": "bli fem år",
"cat": "holidays",
"e": "",
"no": "bli fem år",
"en": "to turn five",
"say": "blee FEM AWR",
"hook": "Bli = become, år = year",
"sub": "bursdag",
"noChild": true
},
{
"id": "blåse ut lysene",
"cat": "holidays",
"e": "",
"no": "blåse ut lysene",
"en": "blow out the candles",
"say": "BLAW-seh oot LEW-seh-neh",
"hook": "Blåse = blow, like \"blast\"",
"sub": "bursdag",
"noChild": true
},
{
"id": "ønske seg noe",
"cat": "holidays",
"e": "",
"no": "ønske seg noe",
"en": "wish for something",
"say": "UHN-skeh say NOO-eh",
"hook": "Ønske is a cousin of English \"wish\"",
"sub": "bursdag",
"noChild": true
},
{
"id": "gavepapir",
"cat": "holidays",
"e": "",
"no": "gavepapir",
"en": "wrapping paper",
"say": "GAH-veh-pah-peer",
"hook": "Gave + papir, gift paper",
"sub": "bursdag",
"wiki": "Gift wrapping"
},
{
"id": "konfetti",
"cat": "holidays",
"e": "",
"no": "konfetti",
"en": "confetti",
"say": "kon-FET-ee",
"hook": "Same word as English",
"sub": "bursdag",
"wiki": "Confetti"
},
{
"id": "serpentin",
"cat": "holidays",
"e": "",
"no": "serpentin",
"en": "paper streamer",
"say": "sehr-pen-TEEN",
"hook": "Looks like \"serpent\": it winds and curls",
"sub": "bursdag",
"wiki": "Streamer"
},
{
"id": "festhatt",
"cat": "holidays",
"e": "",
"no": "festhatt",
"en": "party hat",
"say": "FEST-hat",
"hook": "Fest = party, hatt = hat",
"sub": "bursdag",
"wiki": "Party hat"
},
{
"id": "stoleleken",
"cat": "holidays",
"e": "",
"no": "stoleleken",
"en": "musical chairs",
"say": "STOO-leh-LEH-ken",
"hook": "Stol = chair, leken = the game",
"sub": "bursdag",
"noChild": true
},
{
"id": "brudepar",
"cat": "holidays",
"e": "",
"no": "brudepar",
"en": "bridal couple",
"say": "BREW-deh-par",
"hook": "Par = pair",
"sub": "bryllup",
"noChild": true
},
{
"id": "brudekjole",
"cat": "holidays",
"e": "",
"no": "brudekjole",
"en": "wedding dress",
"say": "BREW-deh-SHOO-leh",
"hook": "Kjole = dress",
"sub": "bryllup",
"noChild": true
},
{
"id": "brudebukett",
"cat": "holidays",
"e": "",
"no": "brudebukett",
"en": "bridal bouquet",
"say": "BREW-deh-boo-KET",
"hook": "Bukett = bouquet",
"sub": "bryllup",
"noChild": true
},
{
"id": "brudepike",
"cat": "holidays",
"e": "",
"no": "brudepike",
"en": "bridesmaid",
"say": "BREW-deh-pee-keh",
"hook": "Pike = girl, an older word",
"sub": "bryllup",
"noChild": true
},
{
"id": "forlover",
"cat": "holidays",
"e": "",
"no": "forlover",
"en": "best man / maid of honour",
"say": "for-LOH-ver",
"hook": "Each of the couple has one",
"sub": "bryllup",
"noChild": true
},
{
"id": "bryllupsgave",
"cat": "holidays",
"e": "",
"no": "bryllupsgave",
"en": "wedding gift",
"say": "BREW-lups-gah-veh",
"hook": "Bryllup + gave",
"sub": "bryllup",
"noChild": true
},
{
"id": "bryllupsfest",
"cat": "holidays",
"e": "",
"no": "bryllupsfest",
"en": "wedding party",
"say": "BREW-lups-fest",
"hook": "Bryllup + fest",
"sub": "bryllup",
"noChild": true
},
{
"id": "bryllupskake",
"cat": "holidays",
"e": "",
"no": "bryllupskake",
"en": "wedding cake",
"say": "BREW-lups-kah-keh",
"hook": "Bryllup + kake",
"sub": "bryllup",
"wiki": "Wedding cake"
},
{
"id": "vielse",
"cat": "holidays",
"e": "",
"no": "vielse",
"en": "wedding ceremony",
"say": "VEE-el-seh",
"hook": "The official ceremony itself",
"sub": "bryllup",
"noChild": true
},
{
"id": "forlovelse",
"cat": "holidays",
"e": "",
"no": "forlovelse",
"en": "engagement",
"say": "for-LOH-vel-seh",
"hook": "Noun form of forlovet",
"sub": "bryllup",
"noChild": true
},
{
"id": "forlovelsesring",
"cat": "holidays",
"e": "",
"no": "forlovelsesring",
"en": "engagement ring",
"say": "for-LOH-vel-sess-ring",
"hook": "Ring is just \"ring\"",
"sub": "bryllup"
},
{
"id": "kirkebryllup",
"cat": "holidays",
"e": "",
"no": "kirkebryllup",
"en": "church wedding",
"say": "SHEER-keh-brew-lup",
"hook": "Kirke = church",
"sub": "bryllup",
"noChild": true
},
{
"id": "dåp",
"cat": "holidays",
"e": "",
"no": "dåp",
"en": "baptism",
"say": "DAWP",
"hook": "Short word, å sounds like \"aw\"",
"sub": "bryllup",
"noChild": true
},
{
"id": "barnedåp",
"cat": "holidays",
"e": "",
"no": "barnedåp",
"en": "christening",
"say": "BAR-neh-dawp",
"hook": "Barn + dåp",
"sub": "bryllup",
"noChild": true
},
{
"id": "døpe",
"cat": "holidays",
"e": "",
"no": "døpe",
"en": "to baptise",
"say": "DUH-peh",
"hook": "Same root as \"dip\"",
"sub": "bryllup",
"noChild": true
},
{
"id": "dåpskjole",
"cat": "holidays",
"e": "",
"no": "dåpskjole",
"en": "christening gown",
"say": "DAWPS-shoo-leh",
"hook": "Dåp + kjole",
"sub": "bryllup",
"noChild": true
},
{
"id": "konfirmasjon",
"cat": "holidays",
"e": "",
"no": "konfirmasjon",
"en": "confirmation",
"say": "kon-feer-mah-SHOON",
"hook": "Big teen celebration in Norway",
"sub": "bryllup",
"noChild": true
},
{
"id": "konfirmant",
"cat": "holidays",
"e": "",
"no": "konfirmant",
"en": "confirmand",
"say": "kon-feer-MAHNT",
"hook": "The teen being confirmed",
"sub": "bryllup",
"noChild": true
},
{
"id": "påske",
"cat": "holidays",
"e": "",
"no": "påske",
"en": "Easter",
"say": "PAW-skeh",
"hook": "Å sounds like \"aw\"",
"sub": "paaske",
"noChild": true
},
{
"id": "påskeegg",
"cat": "holidays",
"e": "",
"no": "påskeegg",
"en": "Easter egg",
"say": "PAW-skeh-eg",
"hook": "Påske + egg",
"sub": "paaske",
"wiki": "Easter egg"
},
{
"id": "påskekylling",
"cat": "holidays",
"e": "",
"no": "påskekylling",
"en": "Easter chick",
"say": "PAW-skeh-SHEW-ling",
"hook": "Kylling = chick or chicken",
"sub": "paaske"
},
{
"id": "påskeharen",
"cat": "holidays",
"e": "",
"no": "påskeharen",
"en": "the Easter bunny",
"say": "PAW-skeh-hah-ren",
"hook": "Hare = hare",
"sub": "paaske"
},
{
"id": "påskeferie",
"cat": "holidays",
"e": "",
"no": "påskeferie",
"en": "Easter break",
"say": "PAW-skeh-FEH-ree-eh",
"hook": "Ferie = holiday",
"sub": "paaske",
"noChild": true
},
{
"id": "påskelilje",
"cat": "holidays",
"e": "",
"no": "påskelilje",
"en": "daffodil",
"say": "PAW-skeh-LIL-yeh",
"hook": "Yellow flower of Easter",
"sub": "paaske",
"wiki": "Daffodil"
},
{
"id": "påskepynt",
"cat": "holidays",
"e": "",
"no": "påskepynt",
"en": "Easter decorations",
"say": "PAW-skeh-pewnt",
"hook": "Feathers on birch twigs are typical",
"sub": "paaske",
"noChild": true
},
{
"id": "påskefjær",
"cat": "holidays",
"e": "",
"no": "påskefjær",
"en": "Easter feathers",
"say": "PAW-skeh-fyayr",
"hook": "Coloured feathers on twigs",
"sub": "paaske",
"noChild": true
},
{
"id": "påskeeggjakt",
"cat": "holidays",
"e": "",
"no": "påskeeggjakt",
"en": "Easter egg hunt",
"say": "PAW-skeh-eg-yakt",
"hook": "Jakt = hunt",
"sub": "paaske",
"noChild": true
},
{
"id": "påskelunsj",
"cat": "holidays",
"e": "",
"no": "påskelunsj",
"en": "Easter lunch",
"say": "PAW-skeh-LUNSH",
"hook": "Lunsj sounds like \"lunch\"",
"sub": "paaske",
"noChild": true
},
{
"id": "påskekrim",
"cat": "holidays",
"e": "",
"no": "påskekrim",
"en": "Easter crime fiction",
"say": "PAW-skeh-krim",
"hook": "Norwegians read crime novels at Easter",
"sub": "paaske",
"noChild": true
},
{
"id": "påskeaften",
"cat": "holidays",
"e": "",
"no": "påskeaften",
"en": "Easter Saturday evening",
"say": "PAW-skeh-AF-ten",
"hook": "Aften = evening",
"sub": "paaske",
"noChild": true
},
{
"id": "palmesøndag",
"cat": "holidays",
"e": "",
"no": "palmesøndag",
"en": "Palm Sunday",
"say": "PAHL-meh-SUHN-dag",
"hook": "Palme = palm",
"sub": "paaske",
"noChild": true
},
{
"id": "skjærtorsdag",
"cat": "holidays",
"e": "",
"no": "skjærtorsdag",
"en": "Maundy Thursday",
"say": "SHAYR-tosh-dag",
"hook": "The Thursday before Easter",
"sub": "paaske",
"noChild": true
},
{
"id": "langfredag",
"cat": "holidays",
"e": "",
"no": "langfredag",
"en": "Good Friday",
"say": "LAHNG-fray-dag",
"hook": "Literally \"long Friday\"",
"sub": "paaske",
"noChild": true
},
{
"id": "første påskedag",
"cat": "holidays",
"e": "",
"no": "første påskedag",
"en": "Easter Sunday",
"say": "FUHSH-teh PAW-skeh-dag",
"hook": "Første = first",
"sub": "paaske",
"noChild": true
},
{
"id": "andre påskedag",
"cat": "holidays",
"e": "",
"no": "andre påskedag",
"en": "Easter Monday",
"say": "AHN-dreh PAW-skeh-dag",
"hook": "Andre = second",
"sub": "paaske",
"noChild": true
},
{
"id": "glad påske",
"cat": "holidays",
"e": "",
"no": "glad påske",
"en": "happy Easter",
"say": "GLAH PAW-skeh",
"hook": "Glad = glad, happy",
"sub": "paaske",
"noChild": true
},
{
"id": "syttende mai",
"cat": "holidays",
"e": "",
"no": "syttende mai",
"en": "17th of May",
"say": "SEWT-eh-neh MY",
"hook": "Norway's constitution day",
"sub": "mai17",
"noChild": true
},
{
"id": "nasjonaldag",
"cat": "holidays",
"e": "",
"no": "nasjonaldag",
"en": "national day",
"say": "nah-sho-NAHL-dag",
"hook": "Nasjonal = national",
"sub": "mai17",
"noChild": true
},
{
"id": "flaggstang",
"cat": "holidays",
"e": "",
"no": "flaggstang",
"en": "flagpole",
"say": "FLAHG-stang",
"hook": "Flagg + stang, pole",
"sub": "mai17",
"wiki": "Flagpole"
},
{
"id": "barnetog",
"cat": "holidays",
"e": "",
"no": "barnetog",
"en": "children's parade",
"say": "BAR-neh-tog",
"hook": "Tog = train or parade",
"sub": "mai17",
"noChild": true
},
{
"id": "skolekorps",
"cat": "holidays",
"e": "",
"no": "skolekorps",
"en": "school band",
"say": "SKOO-leh-korps",
"hook": "Skole + korps",
"sub": "mai17",
"noChild": true
},
{
"id": "rød, hvit og blå",
"cat": "holidays",
"e": "",
"no": "rød, hvit og blå",
"en": "red, white and blue",
"say": "RUH, VEET oh BLAW",
"hook": "Norway's flag colours",
"sub": "mai17",
"noChild": true
},
{
"id": "hurra",
"cat": "holidays",
"e": "",
"no": "hurra",
"en": "hooray",
"say": "hoo-RAH",
"hook": "Shouted three times at the parade",
"sub": "mai17",
"noChild": true
},
{
"id": "hipp hipp hurra",
"cat": "holidays",
"e": "",
"no": "hipp hipp hurra",
"en": "hip hip hooray",
"say": "HIP HIP hoo-RAH",
"hook": "Same as the English cheer",
"sub": "mai17",
"noChild": true
},
{
"id": "nasjonalsang",
"cat": "holidays",
"e": "",
"no": "nasjonalsang",
"en": "national anthem",
"say": "nah-sho-NAHL-sang",
"hook": "\"Ja, vi elsker\" is the anthem",
"sub": "mai17",
"noChild": true
},
{
"id": "grunnlov",
"cat": "holidays",
"e": "",
"no": "grunnlov",
"en": "constitution",
"say": "GREWN-lov",
"hook": "Grunn = base, lov = law",
"sub": "mai17",
"noChild": true
},
{
"id": "Eidsvoll",
"cat": "holidays",
"e": "",
"no": "Eidsvoll",
"en": "Eidsvoll (where the constitution was written)",
"say": "AYDS-vol",
"hook": "Place of the 1814 constitution",
"sub": "mai17",
"noChild": true
},
{
"id": "pølse i lompe",
"cat": "holidays",
"e": "",
"no": "pølse i lompe",
"en": "hot dog in potato flatbread",
"say": "PUHL-seh ee LOM-peh",
"hook": "A 17 May classic",
"sub": "mai17"
},
{
"id": "17. mai-frokost",
"cat": "holidays",
"e": "",
"no": "17. mai-frokost",
"en": "17 May breakfast",
"say": "SEWT-eh-neh MY-fro-kost",
"hook": "Big shared breakfast with school classes",
"sub": "mai17",
"noChild": true
},
{
"id": "eggerøre",
"cat": "holidays",
"e": "",
"no": "eggerøre",
"en": "scrambled eggs",
"say": "EG-eh-ruh-reh",
"hook": "Common on the 17 May breakfast table",
"sub": "mai17",
"wiki": "Scrambled eggs"
},
{
"id": "konkurranse",
"cat": "holidays",
"e": "",
"no": "konkurranse",
"en": "competition",
"say": "kon-koo-RAHN-seh",
"hook": "Konkurranse looks like \"competition\"",
"sub": "mai17",
"noChild": true
},
{
"id": "tautrekking",
"cat": "holidays",
"e": "",
"no": "tautrekking",
"en": "tug of war",
"say": "TOW-trek-ing",
"hook": "Tau = rope, trekking = pulling",
"sub": "mai17",
"noChild": true
},
{
"id": "eggløp",
"cat": "holidays",
"e": "",
"no": "eggløp",
"en": "egg-and-spoon race",
"say": "EG-luhp",
"hook": "Egg + løp",
"sub": "mai17",
"noChild": true
},
{
"id": "sankthans",
"cat": "holidays",
"e": "",
"no": "sankthans",
"en": "Midsummer / St John's",
"say": "sahnt-HAHNS",
"hook": "Midsummer Eve is 23 June, with bonfires",
"sub": "nyttar",
"noChild": true
},
{
"id": "sankthansaften",
"cat": "holidays",
"e": "",
"no": "sankthansaften",
"en": "Midsummer's Eve",
"say": "sahnt-HAHNS-af-ten",
"hook": "Bonfires on the beach",
"sub": "nyttar",
"noChild": true
},
{
"id": "bålplass",
"cat": "holidays",
"e": "",
"no": "bålplass",
"en": "fire pit",
"say": "BAWL-plahs",
"hook": "Bål + plass",
"sub": "nyttar",
"noChild": true
},
{
"id": "sankthansbål",
"cat": "holidays",
"e": "",
"no": "sankthansbål",
"en": "midsummer bonfire",
"say": "sahnt-HAHNS-bawl",
"hook": "Often has a straw witch on top",
"sub": "nyttar",
"noChild": true
},
{
"id": "midtsommer",
"cat": "holidays",
"e": "",
"no": "midtsommer",
"en": "midsummer",
"say": "MIT-som-er",
"hook": "Midt = middle",
"sub": "nyttar",
"noChild": true
},
{
"id": "blomsterkrans",
"cat": "holidays",
"e": "",
"no": "blomsterkrans",
"en": "flower wreath",
"say": "BLOM-ster-krans",
"hook": "Kids make them for midsummer",
"sub": "nyttar"
},
{
"id": "grillfest",
"cat": "holidays",
"e": "",
"no": "grillfest",
"en": "barbecue party",
"say": "GRIL-fest",
"hook": "Grill + fest",
"sub": "nyttar",
"noChild": true
},
{
"id": "sommerfest",
"cat": "holidays",
"e": "",
"no": "sommerfest",
"en": "summer party",
"say": "SOM-er-fest",
"hook": "Sommer + fest",
"sub": "nyttar",
"noChild": true
},
{
"id": "sommeravslutning",
"cat": "holidays",
"e": "",
"no": "sommeravslutning",
"en": "end-of-year party",
"say": "SOM-er-ahv-sloot-ning",
"hook": "School finishes mid June",
"sub": "nyttar",
"noChild": true
},
{
"id": "nyttårsfeiring",
"cat": "holidays",
"e": "",
"no": "nyttårsfeiring",
"en": "New Year celebration",
"say": "NEWT-awrs-fay-ring",
"hook": "Feiring = celebrating",
"sub": "nyttar",
"noChild": true
},
{
"id": "klokka tolv",
"cat": "holidays",
"e": "",
"no": "klokka tolv",
"en": "twelve o'clock",
"say": "KLOK-ah TOL",
"hook": "Time of the New Year countdown",
"sub": "nyttar",
"noChild": true
},
{
"id": "årsskifte",
"cat": "holidays",
"e": "",
"no": "årsskifte",
"en": "turn of the year",
"say": "AWRS-shif-teh",
"hook": "År + skifte",
"sub": "nyttar",
"noChild": true
},
{
"id": "nyttårskonsert",
"cat": "holidays",
"e": "",
"no": "nyttårskonsert",
"en": "New Year concert",
"say": "NEWT-awrs-kon-sert",
"hook": "Often on TV",
"sub": "nyttar",
"noChild": true
},
{
"id": "feiring",
"cat": "holidays",
"e": "",
"no": "feiring",
"en": "celebration",
"say": "FAY-ring",
"hook": "From feire = celebrate",
"sub": "nyttar",
"noChild": true
},
{
"id": "hjertelig gratulerer",
"cat": "holidays",
"e": "",
"no": "hjertelig gratulerer",
"en": "heartfelt congratulations",
"say": "YAIR-teh-lee grah-too-LEH-rer",
"hook": "Hjerte = heart",
"sub": "ønsker",
"noChild": true
},
{
"id": "til lykke",
"cat": "holidays",
"e": "",
"no": "til lykke",
"en": "congratulations / good luck",
"say": "til LEW-keh",
"hook": "Lykke = luck or happiness",
"sub": "ønsker",
"noChild": true
},
{
"id": "godt nyttår",
"cat": "holidays",
"e": "",
"no": "godt nyttår",
"en": "happy New Year",
"say": "GOT NEWT-awr",
"hook": "Said at midnight",
"sub": "ønsker",
"noChild": true
},
{
"id": "god sommer",
"cat": "holidays",
"e": "",
"no": "god sommer",
"en": "have a good summer",
"say": "GOO SOM-er",
"hook": "Said at the end of school",
"sub": "ønsker",
"noChild": true
},
{
"id": "kos deg",
"cat": "holidays",
"e": "",
"no": "kos deg",
"en": "enjoy yourself",
"say": "KOOS dy",
"hook": "Kos = cosy comfort",
"sub": "ønsker",
"noChild": true
},
{
"id": "kos dere",
"cat": "holidays",
"e": "",
"no": "kos dere",
"en": "enjoy yourselves (plural)",
"say": "KOOS DEH-reh",
"hook": "Dere = you all",
"sub": "ønsker",
"noChild": true
},
{
"id": "god fest",
"cat": "holidays",
"e": "",
"no": "god fest",
"en": "have a good party",
"say": "GOO FEST",
"hook": "Said as guests arrive",
"sub": "ønsker",
"noChild": true
},
{
"id": "velbekomme",
"cat": "holidays",
"e": "",
"no": "velbekomme",
"en": "you're welcome (for the meal)",
"say": "VEL-beh-kom-eh",
"hook": "Answer to \"takk for maten\"",
"sub": "ønsker",
"noChild": true
},
{
"id": "takk for en fin dag",
"cat": "holidays",
"e": "",
"no": "takk for en fin dag",
"en": "thanks for a lovely day",
"say": "TAHK for en FEEN DAG",
"hook": "Nice way to end a visit",
"sub": "ønsker",
"noChild": true
},
{
"id": "gled deg",
"cat": "holidays",
"e": "",
"no": "gled deg",
"en": "look forward / enjoy",
"say": "GLEH day",
"hook": "Related to glad",
"sub": "ønsker",
"noChild": true
},
{
"id": "jeg gleder meg",
"cat": "holidays",
"e": "",
"no": "jeg gleder meg",
"en": "I'm looking forward to it",
"say": "YAY GLEH-der MAY",
"hook": "Gleder = looks forward",
"sub": "ønsker",
"noChild": true
},
{
"id": "en fin feiring",
"cat": "holidays",
"e": "",
"no": "en fin feiring",
"en": "a nice celebration",
"say": "EN FEEN FAY-ring",
"hook": "Common wish",
"sub": "ønsker",
"noChild": true
},
{
"id": "en stor klem",
"cat": "holidays",
"e": "",
"no": "en stor klem",
"en": "a big hug",
"say": "EN STOOR KLEM",
"hook": "Ends many cards",
"sub": "ønsker",
"noChild": true
},
{
"id": "glad i deg",
"cat": "holidays",
"e": "",
"no": "glad i deg",
"en": "love you (warm)",
"say": "GLAH ee DAY",
"hook": "Everyday way to say \"love you\"",
"sub": "ønsker",
"noChild": true
},
{
"id": "jeg synes at",
"cat": "talk",
"e": "",
"no": "jeg synes at",
"en": "I think that (opinion)",
"say": "YAY SEW-nes aht",
"hook": "Synes is for opinions, tror for guesses",
"sub": "mening",
"noChild": true
},
{
"id": "etter min mening",
"cat": "talk",
"e": "",
"no": "etter min mening",
"en": "in my opinion",
"say": "EH-ter MIN MEH-ning",
"hook": "Mening = opinion",
"sub": "mening",
"noChild": true
},
{
"id": "jeg tror at",
"cat": "talk",
"e": "",
"no": "jeg tror at",
"en": "I believe that",
"say": "YAY TROOR aht",
"hook": "Tror = believe or guess",
"sub": "mening",
"noChild": true
},
{
"id": "personlig synes jeg",
"cat": "talk",
"e": "",
"no": "personlig synes jeg",
"en": "personally I think",
"say": "per-SOON-lee SEW-nes yay",
"hook": "Personlig = personal",
"sub": "mening",
"noChild": true
},
{
"id": "jeg mener at",
"cat": "talk",
"e": "",
"no": "jeg mener at",
"en": "I mean that / I hold that",
"say": "YAY MEH-ner aht",
"hook": "Mener = means or holds",
"sub": "mening",
"noChild": true
},
{
"id": "slik jeg ser det",
"cat": "talk",
"e": "",
"no": "slik jeg ser det",
"en": "the way I see it",
"say": "SHLEEK yay SEHR deh",
"hook": "Se = see",
"sub": "mening",
"noChild": true
},
{
"id": "jeg ville sagt at",
"cat": "talk",
"e": "",
"no": "jeg ville sagt at",
"en": "I would say that",
"say": "YAY VIL-eh SAKT aht",
"hook": "A softer way to give a view",
"sub": "mening",
"noChild": true
},
{
"id": "hva synes du?",
"cat": "talk",
"e": "",
"no": "hva synes du?",
"en": "what do you think?",
"say": "VAH SEW-nes doo",
"hook": "Common question",
"sub": "mening",
"noChild": true
},
{
"id": "hva tenker du?",
"cat": "talk",
"e": "",
"no": "hva tenker du?",
"en": "what are you thinking?",
"say": "VAH TEN-ker doo",
"hook": "Tenke = think",
"sub": "mening",
"noChild": true
},
{
"id": "jeg har ingen sterk mening",
"cat": "talk",
"e": "",
"no": "jeg har ingen sterk mening",
"en": "I have no strong opinion",
"say": "YAY har ING-en STAIRK MEH-ning",
"hook": "Sterk = strong",
"sub": "mening",
"noChild": true
},
{
"id": "det kommer an på",
"cat": "talk",
"e": "",
"no": "det kommer an på",
"en": "it depends",
"say": "deh KOM-er an PAW",
"hook": "Literally \"it comes on\"",
"sub": "mening",
"noChild": true
},
{
"id": "det er bare min mening",
"cat": "talk",
"e": "",
"no": "det er bare min mening",
"en": "that's just my opinion",
"say": "deh ehr BAH-reh MIN MEH-ning",
"hook": "Bare = just",
"sub": "mening",
"noChild": true
},
{
"id": "jeg lurer på om",
"cat": "talk",
"e": "",
"no": "jeg lurer på om",
"en": "I wonder whether",
"say": "YAY LOO-rer paw OM",
"hook": "Lurer = wonders",
"sub": "mening",
"noChild": true
},
{
"id": "det virker som",
"cat": "talk",
"e": "",
"no": "det virker som",
"en": "it seems like",
"say": "deh VEER-ker som",
"hook": "Virker = works or seems",
"sub": "mening",
"noChild": true
},
{
"id": "det ser ut som",
"cat": "talk",
"e": "",
"no": "det ser ut som",
"en": "it looks like",
"say": "deh SEHR oot som",
"hook": "Ser ut = looks",
"sub": "mening",
"noChild": true
},
{
"id": "jeg antar at",
"cat": "talk",
"e": "",
"no": "jeg antar at",
"en": "I assume that",
"say": "YAY AN-tar aht",
"hook": "Antar = assume",
"sub": "mening",
"noChild": true
},
{
"id": "så vidt jeg vet",
"cat": "talk",
"e": "",
"no": "så vidt jeg vet",
"en": "as far as I know",
"say": "SAW VIT yay VET",
"hook": "Vet = know",
"sub": "mening",
"noChild": true
},
{
"id": "jeg er ganske sikker",
"cat": "talk",
"e": "",
"no": "jeg er ganske sikker",
"en": "I'm pretty sure",
"say": "YAY ehr GAHN-skeh SIK-er",
"hook": "Sikker = sure",
"sub": "mening",
"noChild": true
},
{
"id": "jeg er ikke sikker",
"cat": "talk",
"e": "",
"no": "jeg er ikke sikker",
"en": "I'm not sure",
"say": "YAY ehr IK-eh SIK-er",
"hook": "Ikke = not",
"sub": "mening",
"noChild": true
},
{
"id": "jeg vet ikke helt",
"cat": "talk",
"e": "",
"no": "jeg vet ikke helt",
"en": "I don't quite know",
"say": "YAY VET IK-eh HELT",
"hook": "Helt = fully",
"sub": "mening",
"noChild": true
},
{
"id": "jeg er enig",
"cat": "talk",
"e": "",
"no": "jeg er enig",
"en": "I agree",
"say": "YAY ehr EH-nee",
"hook": "Enig = agreed",
"sub": "enig",
"noChild": true
},
{
"id": "jeg er helt enig",
"cat": "talk",
"e": "",
"no": "jeg er helt enig",
"en": "I completely agree",
"say": "YAY ehr HELT EH-nee",
"hook": "Helt = completely",
"sub": "enig",
"noChild": true
},
{
"id": "jeg er ikke enig",
"cat": "talk",
"e": "",
"no": "jeg er ikke enig",
"en": "I disagree",
"say": "YAY ehr IK-eh EH-nee",
"hook": "Add \"ikke\"",
"sub": "enig",
"noChild": true
},
{
"id": "det er jeg uenig i",
"cat": "talk",
"e": "",
"no": "det er jeg uenig i",
"en": "I disagree with that",
"say": "deh ehr yay OO-eh-nee ee",
"hook": "Uenig = disagree",
"sub": "enig",
"noChild": true
},
{
"id": "du har rett",
"cat": "talk",
"e": "",
"no": "du har rett",
"en": "you're right",
"say": "DOO har RET",
"hook": "Rett = right or correct",
"sub": "enig",
"noChild": true
},
{
"id": "det har du rett i",
"cat": "talk",
"e": "",
"no": "det har du rett i",
"en": "you're right about that",
"say": "deh har doo RET ee",
"hook": "A friendly agreement",
"sub": "enig",
"noChild": true
},
{
"id": "der har du et poeng",
"cat": "talk",
"e": "",
"no": "der har du et poeng",
"en": "you have a point there",
"say": "DEHR har doo et po-ENG",
"hook": "Poeng = point",
"sub": "enig",
"noChild": true
},
{
"id": "samme her",
"cat": "talk",
"e": "",
"no": "samme her",
"en": "same here",
"say": "SAM-eh HEHR",
"hook": "Her = here",
"sub": "enig",
"noChild": true
},
{
"id": "ikke egentlig",
"cat": "talk",
"e": "",
"no": "ikke egentlig",
"en": "not really",
"say": "IK-eh eh-GENT-lee",
"hook": "Egentlig = really",
"sub": "enig",
"noChild": true
},
{
"id": "ikke akkurat",
"cat": "talk",
"e": "",
"no": "ikke akkurat",
"en": "not exactly",
"say": "IK-eh ah-koo-RAHT",
"hook": "Soft no",
"sub": "enig",
"noChild": true
},
{
"id": "kanskje det",
"cat": "talk",
"e": "",
"no": "kanskje det",
"en": "maybe so",
"say": "KAHN-sheh deh",
"hook": "Short non-committal reply",
"sub": "enig",
"noChild": true
},
{
"id": "la oss være enige om å være uenige",
"cat": "talk",
"e": "",
"no": "la oss være enige om å være uenige",
"en": "let's agree to disagree",
"say": "LAH oss VEH-reh EH-nee-eh om aw VEH-reh OO-eh-nee-eh",
"hook": "Polite end to a debate",
"sub": "enig",
"noChild": true
},
{
"id": "det går fint",
"cat": "talk",
"e": "",
"no": "det går fint",
"en": "that works fine",
"say": "deh GAWR FEENT",
"hook": "Går = goes",
"sub": "enig",
"noChild": true
},
{
"id": "det er greit for meg",
"cat": "talk",
"e": "",
"no": "det er greit for meg",
"en": "that's fine with me",
"say": "deh ehr GRAYT for MAY",
"hook": "Greit = OK",
"sub": "enig",
"noChild": true
},
{
"id": "gjerne det",
"cat": "talk",
"e": "",
"no": "gjerne det",
"en": "gladly",
"say": "YAIR-neh deh",
"hook": "Gjerne = gladly",
"sub": "enig",
"noChild": true
},
{
"id": "det er en god idé",
"cat": "talk",
"e": "",
"no": "det er en god idé",
"en": "that's a good idea",
"say": "deh ehr en GOO ee-DEH",
"hook": "God = good",
"sub": "enig",
"noChild": true
},
{
"id": "kan du hjelpe meg litt?",
"cat": "talk",
"e": "",
"no": "kan du hjelpe meg litt?",
"en": "can you help me a bit?",
"say": "KAHN doo YEL-peh may LIT",
"hook": "Litt = a little",
"sub": "hjelp",
"noChild": true
},
{
"id": "kan jeg spørre om noe?",
"cat": "talk",
"e": "",
"no": "kan jeg spørre om noe?",
"en": "can I ask something?",
"say": "KAHN yay SPUH-reh om NOO-eh",
"hook": "Spørre = ask",
"sub": "hjelp",
"noChild": true
},
{
"id": "kan du gjenta det?",
"cat": "talk",
"e": "",
"no": "kan du gjenta det?",
"en": "can you repeat that?",
"say": "KAHN doo YEN-tah deh",
"hook": "Gjenta = repeat",
"sub": "hjelp",
"noChild": true
},
{
"id": "kan du snakke saktere?",
"cat": "talk",
"e": "",
"no": "kan du snakke saktere?",
"en": "can you speak slower?",
"say": "KAHN doo SNAH-keh SAHK-teh-reh",
"hook": "Sakte = slow",
"sub": "hjelp",
"noChild": true
},
{
"id": "jeg skjønner ikke helt",
"cat": "talk",
"e": "",
"no": "jeg skjønner ikke helt",
"en": "I don't quite get it",
"say": "YAY SHUH-ner IK-eh HELT",
"hook": "Skjønne = get it",
"sub": "hjelp",
"noChild": true
},
{
"id": "hvordan sier man det på norsk?",
"cat": "talk",
"e": "",
"no": "hvordan sier man det på norsk?",
"en": "how do you say it in Norwegian?",
"say": "VOR-dan SEE-er man deh paw NORSHK",
"hook": "Sier = says",
"sub": "hjelp",
"noChild": true
},
{
"id": "hvordan staver man det?",
"cat": "talk",
"e": "",
"no": "hvordan staver man det?",
"en": "how do you spell it?",
"say": "VOR-dan STAH-ver man deh",
"hook": "Staver = spells",
"sub": "hjelp",
"noChild": true
},
{
"id": "kan du forklare?",
"cat": "talk",
"e": "",
"no": "kan du forklare?",
"en": "can you explain?",
"say": "KAHN doo for-KLAH-reh",
"hook": "Forklare = explain",
"sub": "hjelp",
"noChild": true
},
{
"id": "kan du si det på en annen måte?",
"cat": "talk",
"e": "",
"no": "kan du si det på en annen måte?",
"en": "can you say it another way?",
"say": "KAHN doo SEE deh paw en AH-nen MAW-teh",
"hook": "Måte = way",
"sub": "hjelp",
"noChild": true
},
{
"id": "hvor finner jeg?",
"cat": "talk",
"e": "",
"no": "hvor finner jeg?",
"en": "where do I find?",
"say": "VOOR FIN-er yay",
"hook": "Finner = finds",
"sub": "hjelp",
"noChild": true
},
{
"id": "kan jeg få låne?",
"cat": "talk",
"e": "",
"no": "kan jeg få låne?",
"en": "can I borrow?",
"say": "KAHN yay FAW LAW-neh",
"hook": "Låne = borrow",
"sub": "hjelp",
"noChild": true
},
{
"id": "trenger du hjelp?",
"cat": "talk",
"e": "",
"no": "trenger du hjelp?",
"en": "do you need help?",
"say": "TRENG-er doo YELP",
"hook": "Offer help",
"sub": "hjelp",
"noChild": true
},
{
"id": "skal jeg hjelpe deg?",
"cat": "talk",
"e": "",
"no": "skal jeg hjelpe deg?",
"en": "shall I help you?",
"say": "SKAHL yay YEL-peh day",
"hook": "Skal = shall",
"sub": "hjelp",
"noChild": true
},
{
"id": "men egentlig",
"cat": "talk",
"e": "",
"no": "men egentlig",
"en": "but actually",
"say": "MEN eh-GENT-lee",
"hook": "Egentlig = actually",
"sub": "bindeord",
"noChild": true
},
{
"id": "dessuten",
"cat": "talk",
"e": "",
"no": "dessuten",
"en": "besides",
"say": "DES-oo-ten",
"hook": "Adds one more point",
"sub": "bindeord",
"noChild": true
},
{
"id": "altså",
"cat": "talk",
"e": "",
"no": "altså",
"en": "so / that is",
"say": "AHLT-saw",
"hook": "Filler that clarifies",
"sub": "bindeord",
"noChild": true
},
{
"id": "likevel",
"cat": "talk",
"e": "",
"no": "likevel",
"en": "still / nevertheless",
"say": "LEE-keh-vel",
"hook": "Like + vel",
"sub": "bindeord",
"noChild": true
},
{
"id": "imidlertid",
"cat": "talk",
"e": "",
"no": "imidlertid",
"en": "however",
"say": "ee-MID-ler-teed",
"hook": "Formal \"however\"",
"sub": "bindeord",
"noChild": true
},
{
"id": "for eksempel",
"cat": "talk",
"e": "",
"no": "for eksempel",
"en": "for example",
"say": "for ek-SEM-pel",
"hook": "Same as English",
"sub": "bindeord",
"noChild": true
},
{
"id": "først og fremst",
"cat": "talk",
"e": "",
"no": "først og fremst",
"en": "first and foremost",
"say": "FUHSHT oh FREMST",
"hook": "Først = first",
"sub": "bindeord",
"noChild": true
},
{
"id": "til slutt",
"cat": "talk",
"e": "",
"no": "til slutt",
"en": "finally",
"say": "til SHLOOT",
"hook": "Slutt = end",
"sub": "bindeord",
"noChild": true
},
{
"id": "til å begynne med",
"cat": "talk",
"e": "",
"no": "til å begynne med",
"en": "to begin with",
"say": "til aw beh-YIN-eh meh",
"hook": "Begynne = begin",
"sub": "bindeord",
"noChild": true
},
{
"id": "på den ene siden",
"cat": "talk",
"e": "",
"no": "på den ene siden",
"en": "on the one hand",
"say": "paw den EH-neh SEE-den",
"hook": "Side = side",
"sub": "bindeord",
"noChild": true
},
{
"id": "på den andre siden",
"cat": "talk",
"e": "",
"no": "på den andre siden",
"en": "on the other hand",
"say": "paw den AHN-dreh SEE-den",
"hook": "Andre = other",
"sub": "bindeord",
"noChild": true
},
{
"id": "i tillegg",
"cat": "talk",
"e": "",
"no": "i tillegg",
"en": "in addition",
"say": "ee TIL-eg",
"hook": "Tillegg = addition",
"sub": "bindeord",
"noChild": true
},
{
"id": "i stedet",
"cat": "talk",
"e": "",
"no": "i stedet",
"en": "instead",
"say": "ee STEH-deh",
"hook": "Sted = place",
"sub": "bindeord",
"noChild": true
},
{
"id": "forresten",
"cat": "talk",
"e": "",
"no": "forresten",
"en": "by the way",
"say": "for-RES-ten",
"hook": "Handy for changing subject",
"sub": "bindeord",
"noChild": true
},
{
"id": "uansett",
"cat": "talk",
"e": "",
"no": "uansett",
"en": "anyway",
"say": "OO-ahn-set",
"hook": "Wraps up a point",
"sub": "bindeord",
"noChild": true
},
{
"id": "i hvert fall",
"cat": "talk",
"e": "",
"no": "i hvert fall",
"en": "at least / anyway",
"say": "ee VAIRT fal",
"hook": "Hvert = each",
"sub": "bindeord",
"noChild": true
},
{
"id": "tross alt",
"cat": "talk",
"e": "",
"no": "tross alt",
"en": "after all",
"say": "TROS AHLT",
"hook": "Tross = despite",
"sub": "bindeord",
"noChild": true
},
{
"id": "med andre ord",
"cat": "talk",
"e": "",
"no": "med andre ord",
"en": "in other words",
"say": "meh AHN-dreh OR",
"hook": "Ord = words",
"sub": "bindeord",
"noChild": true
},
{
"id": "kort sagt",
"cat": "talk",
"e": "",
"no": "kort sagt",
"en": "in short",
"say": "KORT SAKT",
"hook": "Sagt = said",
"sub": "bindeord",
"noChild": true
},
{
"id": "hvis det passer",
"cat": "talk",
"e": "",
"no": "hvis det passer",
"en": "if it suits",
"say": "VIS deh PAH-ser",
"hook": "Passer = fits",
"sub": "hoflig",
"noChild": true
},
{
"id": "hvis det er greit",
"cat": "talk",
"e": "",
"no": "hvis det er greit",
"en": "if that's okay",
"say": "VIS deh ehr GRAYT",
"hook": "Greit = fine",
"sub": "hoflig",
"noChild": true
},
{
"id": "ikke tenk på det",
"cat": "talk",
"e": "",
"no": "ikke tenk på det",
"en": "don't worry about it",
"say": "IK-eh TENK paw deh",
"hook": "Tenk = think",
"sub": "hoflig",
"noChild": true
},
{
"id": "det er ikke så farlig",
"cat": "talk",
"e": "",
"no": "det er ikke så farlig",
"en": "it's not a big deal",
"say": "deh ehr IK-eh saw FAR-lee",
"hook": "Farlig = dangerous",
"sub": "hoflig",
"noChild": true
},
{
"id": "jeg lurte på om",
"cat": "talk",
"e": "",
"no": "jeg lurte på om",
"en": "I was wondering if",
"say": "YAY LOOR-teh paw OM",
"hook": "Polite request opener",
"sub": "hoflig",
"noChild": true
},
{
"id": "ville det vært greit om",
"cat": "talk",
"e": "",
"no": "ville det vært greit om",
"en": "would it be okay if",
"say": "VIL-eh deh VAIRT GRAYT om",
"hook": "Very polite",
"sub": "hoflig",
"noChild": true
},
{
"id": "er det mulig å",
"cat": "talk",
"e": "",
"no": "er det mulig å",
"en": "is it possible to",
"say": "EHR deh MEW-lee aw",
"hook": "Mulig = possible",
"sub": "hoflig",
"noChild": true
},
{
"id": "jeg setter pris på det",
"cat": "talk",
"e": "",
"no": "jeg setter pris på det",
"en": "I appreciate it",
"say": "YAY SET-er PREES paw deh",
"hook": "Pris = price or value",
"sub": "hoflig",
"noChild": true
},
{
"id": "så snilt av deg",
"cat": "talk",
"e": "",
"no": "så snilt av deg",
"en": "how kind of you",
"say": "SAW SNEELT ahv DAY",
"hook": "Snill = kind",
"sub": "hoflig",
"noChild": true
},
{
"id": "unnskyld at jeg forstyrrer",
"cat": "talk",
"e": "",
"no": "unnskyld at jeg forstyrrer",
"en": "sorry to disturb",
"say": "OON-shewl aht yay for-STEWR-er",
"hook": "Forstyrre = disturb",
"sub": "hoflig",
"noChild": true
},
{
"id": "etter deg",
"cat": "talk",
"e": "",
"no": "etter deg",
"en": "after you",
"say": "EH-ter DY",
"hook": "Polite at doors",
"sub": "hoflig",
"noChild": true
},
{
"id": "nokså",
"cat": "talk",
"e": "",
"no": "nokså",
"en": "fairly",
"say": "NOK-saw",
"hook": "Softens an opinion",
"sub": "hoflig",
"noChild": true
},
{
"id": "hva har du gjort i dag?",
"cat": "talk",
"e": "",
"no": "hva har du gjort i dag?",
"en": "what have you done today?",
"say": "VAH har doo YORT ee DAG",
"hook": "Gjort = done",
"sub": "prat",
"noChild": true
},
{
"id": "hva driver du med?",
"cat": "talk",
"e": "",
"no": "hva driver du med?",
"en": "what are you up to?",
"say": "VAH DREE-ver doo MEH",
"hook": "Driver = do or run",
"sub": "prat",
"noChild": true
},
{
"id": "hvor lenge har du bodd her?",
"cat": "talk",
"e": "",
"no": "hvor lenge har du bodd her?",
"en": "how long have you lived here?",
"say": "VOOR LENG-eh har doo BOD hehr",
"hook": "Bodd = lived",
"sub": "prat",
"noChild": true
},
{
"id": "har du barn?",
"cat": "talk",
"e": "",
"no": "har du barn?",
"en": "do you have kids?",
"say": "HAR doo BARN",
"hook": "Barn = children",
"sub": "prat",
"noChild": true
},
{
"id": "har du planer?",
"cat": "talk",
"e": "",
"no": "har du planer?",
"en": "do you have plans?",
"say": "HAR doo PLAH-ner",
"hook": "Planer = plans",
"sub": "prat",
"noChild": true
},
{
"id": "hva gjør du i helgen?",
"cat": "talk",
"e": "",
"no": "hva gjør du i helgen?",
"en": "what are you doing this weekend?",
"say": "VAH YUHR doo ee HEL-gen",
"hook": "Helgen = the weekend",
"sub": "prat",
"noChild": true
},
{
"id": "hva liker du å gjøre?",
"cat": "talk",
"e": "",
"no": "hva liker du å gjøre?",
"en": "what do you like to do?",
"say": "VAH LEE-ker doo aw YUH-reh",
"hook": "Gjøre = do",
"sub": "prat",
"noChild": true
},
{
"id": "det høres hyggelig ut",
"cat": "talk",
"e": "",
"no": "det høres hyggelig ut",
"en": "that sounds nice",
"say": "deh HUH-res HEW-geh-lee oot",
"hook": "Hyggelig = nice",
"sub": "prat",
"noChild": true
},
{
"id": "å ja?",
"cat": "talk",
"e": "",
"no": "å ja?",
"en": "oh yes?",
"say": "AW YAH",
"hook": "Shows you're listening",
"sub": "prat",
"noChild": true
},
{
"id": "virkelig?",
"cat": "talk",
"e": "",
"no": "virkelig?",
"en": "really?",
"say": "VEER-keh-lee",
"hook": "Virkelig = truly",
"sub": "prat",
"noChild": true
},
{
"id": "er det sant?",
"cat": "talk",
"e": "",
"no": "er det sant?",
"en": "is that true?",
"say": "EHR deh SAHNT",
"hook": "Sant = true",
"sub": "prat",
"noChild": true
},
{
"id": "fortell mer",
"cat": "talk",
"e": "",
"no": "fortell mer",
"en": "tell me more",
"say": "for-TEL MEHR",
"hook": "Fortelle = tell",
"sub": "prat",
"noChild": true
},
{
"id": "og hva så?",
"cat": "talk",
"e": "",
"no": "og hva så?",
"en": "and then what?",
"say": "OH vah SAW",
"hook": "Keeps the story going",
"sub": "prat",
"noChild": true
},
{
"id": "hva med deg?",
"cat": "talk",
"e": "",
"no": "hva med deg?",
"en": "what about you?",
"say": "VAH meh DAY",
"hook": "Return the question",
"sub": "prat",
"noChild": true
},
{
"id": "for en tilfeldighet",
"cat": "talk",
"e": "",
"no": "for en tilfeldighet",
"en": "what a coincidence",
"say": "for en til-FEL-dig-het",
"hook": "Tilfeldighet = coincidence",
"sub": "prat",
"noChild": true
},
{
"id": "så fint",
"cat": "talk",
"e": "",
"no": "så fint",
"en": "how nice",
"say": "SAW FEENT",
"hook": "Fint = fine or nice",
"sub": "prat",
"noChild": true
},
{
"id": "så gøy",
"cat": "talk",
"e": "",
"no": "så gøy",
"en": "how fun",
"say": "SAW GOY",
"hook": "Gøy = fun",
"sub": "prat",
"noChild": true
},
{
"id": "jeg også",
"cat": "talk",
"e": "",
"no": "jeg også",
"en": "me too",
"say": "YAY OS-saw",
"hook": "Også = also",
"sub": "prat",
"noChild": true
},
{
"id": "ikke jeg heller",
"cat": "talk",
"e": "",
"no": "ikke jeg heller",
"en": "me neither",
"say": "IK-eh YAY HEL-er",
"hook": "Heller = either",
"sub": "prat",
"noChild": true
},
{
"id": "snakkes",
"cat": "talk",
"e": "",
"no": "snakkes",
"en": "talk later",
"say": "SNAH-kes",
"hook": "Short for \"we'll talk\"",
"sub": "prat",
"noChild": true
},
{
"id": "blande",
"cat": "cooking",
"e": "",
"no": "blande",
"en": "mix",
"say": "BLAHN-eh",
"hook": "English cousin: blend.",
"sub": "kverb",
"noChild": true
},
{
"id": "helle",
"cat": "cooking",
"e": "",
"no": "helle",
"en": "pour",
"say": "HEL-eh",
"hook": "Used like: \"Helle melk i glasset\" = Pour milk in the glass.",
"sub": "kverb"
},
{
"id": "krydre",
"cat": "cooking",
"e": "",
"no": "krydre",
"en": "season / spice",
"say": "KREW-dreh",
"hook": "From krydder, spice: add spice.",
"sub": "kverb",
"noChild": true
},
{
"id": "grille",
"cat": "cooking",
"e": "",
"no": "grille",
"en": "grill",
"say": "GRIL-eh",
"hook": "Same as English. Norwegians grill all summer long.",
"sub": "kverb"
},
{
"id": "småkoke",
"cat": "cooking",
"e": "",
"no": "småkoke",
"en": "simmer",
"say": "SMAW-koo-keh",
"hook": "\"små\" means small, so a small boil.",
"sub": "kverb",
"noChild": true
},
{
"id": "drysse",
"cat": "cooking",
"e": "",
"no": "drysse",
"en": "sprinkle",
"say": "DREW-seh",
"hook": "Used like: \"Drys sukker over\" = Sprinkle sugar on top.",
"sub": "kverb",
"noChild": true
},
{
"id": "tine",
"cat": "cooking",
"e": "",
"no": "tine",
"en": "thaw",
"say": "TEE-neh",
"hook": "Not the dairy brand Tine: this one means thaw.",
"sub": "kverb",
"noChild": true
},
{
"id": "tilsette",
"cat": "cooking",
"e": "",
"no": "tilsette",
"en": "add",
"say": "TIL-set-eh",
"hook": "\"til\" = to, \"sette\" = set: set it to the pot.",
"sub": "kverb",
"noChild": true
},
{
"id": "skylle",
"cat": "cooking",
"e": "",
"no": "skylle",
"en": "rinse",
"say": "SHEWL-eh",
"hook": "Used like: \"Skyll grønnsakene\" = Rinse the vegetables.",
"sub": "kverb"
},
{
"id": "sile",
"cat": "cooking",
"e": "",
"no": "sile",
"en": "strain",
"say": "SEE-leh",
"hook": "From sil, a strainer.",
"sub": "kverb",
"noChild": true
},
{
"id": "smøre",
"cat": "cooking",
"e": "",
"no": "smøre",
"en": "spread / butter",
"say": "SMUH-reh",
"hook": "From smør, butter: to smear butter on bread.",
"sub": "kverb"
},
{
"id": "brune",
"cat": "cooking",
"e": "",
"no": "brune",
"en": "brown",
"say": "BREW-neh",
"hook": "Cousin of English \"brown\": brune løken = brown the onion",
"sub": "kverb",
"noChild": true
},
{
"id": "dampe",
"cat": "cooking",
"e": "",
"no": "dampe",
"en": "steam",
"say": "DAHM-peh",
"hook": "From damp, steam: think English \"damp\".",
"sub": "kverb",
"noChild": true
},
{
"id": "presse",
"cat": "cooking",
"e": "",
"no": "presse",
"en": "squeeze / press",
"say": "PRES-eh",
"hook": "Same as English \"press\": press the juice from a lemon.",
"sub": "kverb"
},
{
"id": "stappe",
"cat": "cooking",
"e": "",
"no": "stappe",
"en": "mash",
"say": "STAHP-eh",
"hook": "Like English \"stamp\": stamp the potatoes flat.",
"sub": "kverb",
"noChild": true
},
{
"id": "pensle",
"cat": "cooking",
"e": "",
"no": "pensle",
"en": "brush",
"say": "PENS-leh",
"hook": "From pensel, a brush.",
"sub": "kverb",
"noChild": true
},
{
"id": "dryppe",
"cat": "cooking",
"e": "",
"no": "dryppe",
"en": "drip",
"say": "DREWP-eh",
"hook": "English cousin: drip.",
"sub": "kverb"
},
{
"id": "stekespade",
"cat": "cooking",
"e": "",
"no": "stekespade",
"en": "spatula",
"say": "STEH-keh-spah-deh",
"hook": "\"steke\" + \"spade\": a spade for frying.",
"sub": "kutstyr",
"wiki": "Spatula"
},
{
"id": "ostehøvel",
"cat": "cooking",
"e": "",
"no": "ostehøvel",
"en": "cheese slicer",
"say": "OO-steh-huh-vel",
"hook": "A Norwegian invention from 1925, now used worldwide.",
"sub": "kutstyr",
"wiki": "Cheese slicer"
},
{
"id": "potetskreller",
"cat": "cooking",
"e": "",
"no": "potetskreller",
"en": "potato peeler",
"say": "poh-TEET-skrel-er",
"hook": "\"potet\" + \"skreller\": potato peeler.",
"sub": "kutstyr",
"wiki": "Peeler"
},
{
"id": "dørslag",
"cat": "cooking",
"e": "",
"no": "dørslag",
"en": "colander",
"say": "DUHR-slahg",
"hook": "For draining pasta and potatoes.",
"sub": "kutstyr",
"wiki": "Colander"
},
{
"id": "kasserolle",
"cat": "cooking",
"e": "",
"no": "kasserolle",
"en": "saucepan",
"say": "kah-seh-ROL-eh",
"hook": "Sounds like English \"casserole\".",
"sub": "kutstyr",
"wiki": "Saucepan"
},
{
"id": "hermetikkåpner",
"cat": "cooking",
"e": "",
"no": "hermetikkåpner",
"en": "can opener",
"say": "hair-meh-TEEK-awp-ner",
"hook": "\"hermetikk\" = canned food, \"åpner\" = opener.",
"sub": "kutstyr",
"noChild": true,
"wiki": "Can opener"
},
{
"id": "måleskje",
"cat": "cooking",
"e": "",
"no": "måleskje",
"en": "measuring spoon",
"say": "MAW-leh-sheh",
"hook": "\"måle\" = measure, \"skje\" = spoon.",
"sub": "kutstyr",
"wiki": "Measuring spoon"
},
{
"id": "målebeger",
"cat": "cooking",
"e": "",
"no": "målebeger",
"en": "measuring cup",
"say": "MAW-leh-beh-ger",
"hook": "\"måle\" = measure, \"beger\" = cup.",
"sub": "kutstyr",
"wiki": "Measuring cup"
},
{
"id": "stekeplate",
"cat": "cooking",
"e": "",
"no": "stekeplate",
"en": "baking tray",
"say": "STEH-keh-plah-teh",
"hook": "A plate for frying or baking.",
"sub": "kutstyr"
},
{
"id": "grytekluter",
"cat": "cooking",
"e": "",
"no": "grytekluter",
"en": "pot holders",
"say": "GREW-teh-kloo-ter",
"hook": "\"gryte\" = pot, \"kluter\" = cloths.",
"sub": "kutstyr"
},
{
"id": "stavmikser",
"cat": "cooking",
"e": "",
"no": "stavmikser",
"en": "stick blender",
"say": "STAHV-mik-ser",
"hook": "\"stav\" = stick, plus English \"mixer\".",
"sub": "kutstyr",
"wiki": "Immersion blender"
},
{
"id": "vaffeljern",
"cat": "cooking",
"e": "",
"no": "vaffeljern",
"en": "waffle iron",
"say": "VAH-fel-yairn",
"hook": "Norwegian waffles are heart shaped and eaten with jam.",
"sub": "kutstyr",
"wiki": "Waffle iron"
},
{
"id": "trakt",
"cat": "cooking",
"e": "",
"no": "trakt",
"en": "funnel",
"say": "TRAHKT",
"hook": "Used like: \"Bruk en trakt\" = Use a funnel.",
"sub": "kutstyr",
"wiki": "Funnel"
},
{
"id": "morter",
"cat": "cooking",
"e": "",
"no": "morter",
"en": "mortar",
"say": "MOR-ter",
"hook": "Same as English \"mortar\".",
"sub": "kutstyr",
"wiki": "Mortar and pestle"
},
{
"id": "eggeklokke",
"cat": "cooking",
"e": "",
"no": "eggeklokke",
"en": "egg timer",
"say": "EG-geh-klok-eh",
"hook": "\"egg\" + \"klokke\" = clock.",
"sub": "kutstyr"
},
{
"id": "ingrediens",
"cat": "cooking",
"e": "",
"no": "ingrediens",
"en": "ingredient",
"say": "in-greh-dee-ENS",
"hook": "Almost English: ingredient.",
"sub": "oppskr",
"noChild": true
},
{
"id": "dessert",
"cat": "cooking",
"e": "",
"no": "dessert",
"en": "dessert",
"say": "deh-SAIR",
"hook": "Same as English \"dessert\".",
"sub": "oppskr",
"noChild": true
},
{
"id": "saus",
"cat": "cooking",
"e": "",
"no": "saus",
"en": "sauce",
"say": "SOWS",
"hook": "Same as English \"sauce\". Brunsaus is brown gravy.",
"sub": "oppskr"
},
{
"id": "fyll",
"cat": "cooking",
"e": "",
"no": "fyll",
"en": "filling",
"say": "FEWL",
"hook": "English cousin: fill.",
"sub": "oppskr",
"noChild": true
},
{
"id": "en klype",
"cat": "cooking",
"e": "",
"no": "en klype",
"en": "a pinch",
"say": "en KLEW-peh",
"hook": "Think \"clip\": pinch it between two fingers.",
"sub": "oppskr",
"noChild": true
},
{
"id": "en dæsj",
"cat": "cooking",
"e": "",
"no": "en dæsj",
"en": "a dash",
"say": "en DESH",
"hook": "Same as English \"dash\": a quick splash.",
"sub": "oppskr",
"noChild": true
},
{
"id": "forvarme",
"cat": "cooking",
"e": "",
"no": "forvarme",
"en": "preheat",
"say": "FOR-vahr-meh",
"hook": "\"for\" = before, \"varme\" = heat.",
"sub": "oppskr",
"noChild": true
},
{
"id": "steketid",
"cat": "cooking",
"e": "",
"no": "steketid",
"en": "cooking time",
"say": "STEH-keh-teed",
"hook": "\"steke\" = fry/roast, \"tid\" = time.",
"sub": "oppskr",
"noChild": true
},
{
"id": "tilberede",
"cat": "cooking",
"e": "",
"no": "tilberede",
"en": "prepare (food)",
"say": "TIL-beh-ree-deh",
"hook": "Cousin of English \"ready\": get it ready.",
"sub": "oppskr",
"noChild": true
},
{
"id": "la hvile",
"cat": "cooking",
"e": "",
"no": "la hvile",
"en": "let rest",
"say": "lah VEE-leh",
"hook": "hv sounds like v. Dough and meat need rest.",
"sub": "oppskr",
"noChild": true
},
{
"id": "gyllen",
"cat": "cooking",
"e": "",
"no": "gyllen",
"en": "golden",
"say": "YEWL-en",
"hook": "From gull, gold. Bake until golden.",
"sub": "oppskr",
"noChild": true
},
{
"id": "etter smak",
"cat": "cooking",
"e": "",
"no": "etter smak",
"en": "to taste",
"say": "ET-er SMAHK",
"hook": "\"etter\" = after, \"smak\" = taste.",
"sub": "oppskr",
"noChild": true
},
{
"id": "rester",
"cat": "cooking",
"e": "",
"no": "rester",
"en": "leftovers",
"say": "RES-ter",
"hook": "Same as English \"rest\": what remains.",
"sub": "oppskr",
"noChild": true
},
{
"id": "meny",
"cat": "cooking",
"e": "",
"no": "meny",
"en": "menu",
"say": "meh-NEW",
"hook": "Same as English \"menu\".",
"sub": "oppskr",
"noChild": true
},
{
"id": "servere",
"cat": "cooking",
"e": "",
"no": "servere",
"en": "serve",
"say": "sair-VEH-reh",
"hook": "Almost English: serve.",
"sub": "oppskr",
"noChild": true
},
{
"id": "grunnoppskrift",
"cat": "cooking",
"e": "",
"no": "grunnoppskrift",
"en": "basic recipe",
"say": "GRUN-op-skrift",
"hook": "\"grunn\" = base, \"oppskrift\" = recipe.",
"sub": "oppskr",
"noChild": true
},
{
"id": "varme opp",
"cat": "cooking",
"e": "",
"no": "varme opp",
"en": "heat up",
"say": "VAHR-meh OP",
"hook": "\"varme\" = warm, \"opp\" = up.",
"sub": "oppskr",
"noChild": true
},
{
"id": "kremet",
"cat": "cooking",
"e": "",
"no": "kremet",
"en": "creamy",
"say": "KREH-met",
"hook": "From krem, cream.",
"sub": "smak",
"noChild": true
},
{
"id": "bitter",
"cat": "cooking",
"e": "",
"no": "bitter",
"en": "bitter",
"say": "BIT-er",
"hook": "Same as English \"bitter\".",
"sub": "smak",
"noChild": true
},
{
"id": "mager",
"cat": "cooking",
"e": "",
"no": "mager",
"en": "lean",
"say": "MAH-ger",
"hook": "Also means skinny. Lean meat is mager.",
"sub": "smak",
"noChild": true
},
{
"id": "gjennomstekt",
"cat": "cooking",
"e": "",
"no": "gjennomstekt",
"en": "well done",
"say": "YEN-om-stekt",
"hook": "\"gjennom\" = through, \"stekt\" = fried.",
"sub": "smak",
"noChild": true
},
{
"id": "smakfull",
"cat": "cooking",
"e": "",
"no": "smakfull",
"en": "tasty / flavourful",
"say": "SMAHK-ful",
"hook": "\"smak\" = taste, \"full\" = full.",
"sub": "smak",
"noChild": true
},
{
"id": "smaksløs",
"cat": "cooking",
"e": "",
"no": "smaksløs",
"en": "tasteless",
"say": "SMAHKS-luhs",
"hook": "\"løs\" = less. Like English \"-less\".",
"sub": "smak",
"noChild": true
},
{
"id": "vond",
"cat": "cooking",
"e": "",
"no": "vond",
"en": "bad (taste) / nasty",
"say": "VOON",
"hook": "Also means painful.",
"sub": "smak",
"noChild": true
},
{
"id": "bedervet",
"cat": "cooking",
"e": "",
"no": "bedervet",
"en": "spoiled",
"say": "beh-DAIR-vet",
"hook": "Food gone bad.",
"sub": "smak",
"noChild": true
},
{
"id": "lun",
"cat": "cooking",
"e": "",
"no": "lun",
"en": "lukewarm",
"say": "LOON",
"hook": "Used like: \"Lun suppe\" = pleasantly warm soup.",
"sub": "smak",
"noChild": true
},
{
"id": "syrlig",
"cat": "cooking",
"e": "",
"no": "syrlig",
"en": "tart / sourish",
"say": "SEWR-lee",
"hook": "From sur, sour.",
"sub": "smak",
"noChild": true
},
{
"id": "Hva skal vi ha til middag?",
"cat": "cooking",
"e": "",
"no": "Hva skal vi ha til middag?",
"en": "What's for dinner?",
"say": "vah skahl vee hah til MID-ah",
"hook": "Literally: what shall we have for dinner?",
"sub": "fras",
"noChild": true
},
{
"id": "Maten er klar!",
"cat": "cooking",
"e": "",
"no": "Maten er klar!",
"en": "Dinner is ready!",
"say": "MAH-ten air KLAHR",
"hook": "\"mat\" = food, \"klar\" = clear/ready.",
"sub": "fras",
"noChild": true
},
{
"id": "Det lukter godt",
"cat": "cooking",
"e": "",
"no": "Det lukter godt",
"en": "It smells good",
"say": "deh LEWK-ter GOT",
"hook": "\"lukte\" = smell, \"godt\" = good.",
"sub": "fras",
"noChild": true
},
{
"id": "Det smaker deilig",
"cat": "cooking",
"e": "",
"no": "Det smaker deilig",
"en": "It tastes delicious",
"say": "deh SMAH-ker DAY-lee",
"hook": "\"deilig\" is lovely and tasty.",
"sub": "fras",
"noChild": true
},
{
"id": "Kan jeg få oppskriften?",
"cat": "cooking",
"e": "",
"no": "Kan jeg få oppskriften?",
"en": "Can I have the recipe?",
"say": "kahn yay faw OP-skrif-ten",
"hook": "A compliment to any cook.",
"sub": "fras",
"noChild": true
},
{
"id": "Vil du smake?",
"cat": "cooking",
"e": "",
"no": "Vil du smake?",
"en": "Do you want to taste?",
"say": "vil dew SMAH-keh",
"hook": "\"smake\" = taste.",
"sub": "fras",
"noChild": true
},
{
"id": "Pass på, det er varmt!",
"cat": "cooking",
"e": "",
"no": "Pass på, det er varmt!",
"en": "Careful, it's hot!",
"say": "pahs paw deh air VAHRMT",
"hook": "\"pass på\" = watch out.",
"sub": "fras",
"noChild": true
},
{
"id": "Det brenner seg",
"cat": "cooking",
"e": "",
"no": "Det brenner seg",
"en": "It's burning",
"say": "deh BREN-er say",
"hook": "Literally: it burns itself.",
"sub": "fras",
"noChild": true
},
{
"id": "Rør godt",
"cat": "cooking",
"e": "",
"no": "Rør godt",
"en": "Stir well",
"say": "RUHR GOT",
"hook": "\"rør\" = stir, \"godt\" = well.",
"sub": "fras",
"noChild": true
},
{
"id": "Skru ned varmen",
"cat": "cooking",
"e": "",
"no": "Skru ned varmen",
"en": "Turn the heat down",
"say": "skrew ned VAHR-men",
"hook": "\"skru\" = screw/turn, \"ned\" = down.",
"sub": "fras",
"noChild": true
},
{
"id": "Slå på ovnen",
"cat": "cooking",
"e": "",
"no": "Slå på ovnen",
"en": "Turn on the oven",
"say": "shlaw paw OV-nen",
"hook": "\"slå på\" = switch on.",
"sub": "fras",
"noChild": true
},
{
"id": "Er det ferdig?",
"cat": "cooking",
"e": "",
"no": "Er det ferdig?",
"en": "Is it done?",
"say": "air deh FAIR-dee",
"hook": "\"ferdig\" = finished.",
"sub": "fras",
"noChild": true
},
{
"id": "Den trenger mer salt",
"cat": "cooking",
"e": "",
"no": "Den trenger mer salt",
"en": "It needs more salt",
"say": "den TRENG-er mer SAHLT",
"hook": "\"trenger\" = needs.",
"sub": "fras",
"noChild": true
},
{
"id": "Det er for salt",
"cat": "cooking",
"e": "",
"no": "Det er for salt",
"en": "It is too salty",
"say": "deh air for SAHLT",
"hook": "\"for\" = too (much).",
"sub": "fras",
"noChild": true
},
{
"id": "Jeg lager middag",
"cat": "cooking",
"e": "",
"no": "Jeg lager middag",
"en": "I'm making dinner",
"say": "yay LAH-ger MID-ah",
"hook": "\"lage\" = make.",
"sub": "fras",
"noChild": true
},
{
"id": "Kan jeg hjelpe til?",
"cat": "cooking",
"e": "",
"no": "Kan jeg hjelpe til?",
"en": "Can I help?",
"say": "kahn yay YEL-peh til",
"hook": "Handy when you are a guest.",
"sub": "fras",
"noChild": true
},
{
"id": "Hvor lenge skal det stå i ovnen?",
"cat": "cooking",
"e": "",
"no": "Hvor lenge skal det stå i ovnen?",
"en": "How long in the oven?",
"say": "voor LENG-eh skahl deh staw ee OV-nen",
"hook": "Literally: how long shall it stand in the oven.",
"sub": "fras",
"noChild": true
},
{
"id": "Det koker over!",
"cat": "cooking",
"e": "",
"no": "Det koker over!",
"en": "It's boiling over!",
"say": "deh KOO-ker OH-ver",
"hook": "\"over\" works just like English.",
"sub": "fras",
"noChild": true
},
{
"id": "Ta det ut av ovnen",
"cat": "cooking",
"e": "",
"no": "Ta det ut av ovnen",
"en": "Take it out of the oven",
"say": "tah deh oot ahv OV-nen",
"hook": "\"ut av\" = out of.",
"sub": "fras",
"noChild": true
},
{
"id": "slank",
"cat": "looks",
"e": "",
"no": "slank",
"en": "slim",
"say": "SLAHNK",
"hook": "Used like: \"Hun er slank\" = She is slim.",
"sub": "kropp",
"noChild": true
},
{
"id": "kraftig",
"cat": "looks",
"e": "",
"no": "kraftig",
"en": "sturdy / stocky",
"say": "KRAHF-tee",
"hook": "From kraft, power.",
"sub": "kropp",
"noChild": true
},
{
"id": "atletisk",
"cat": "looks",
"e": "",
"no": "atletisk",
"en": "athletic",
"say": "aht-LEH-tisk",
"hook": "Almost English: athletic.",
"sub": "kropp",
"noChild": true
},
{
"id": "muskuløs",
"cat": "looks",
"e": "",
"no": "muskuløs",
"en": "muscular",
"say": "moos-koo-LUHS",
"hook": "From muskel, muscle.",
"sub": "kropp",
"noChild": true
},
{
"id": "rank",
"cat": "looks",
"e": "",
"no": "rank",
"en": "upright / slender",
"say": "RAHNK",
"hook": "Standing tall and straight.",
"sub": "kropp",
"noChild": true
},
{
"id": "veltrent",
"cat": "looks",
"e": "",
"no": "veltrent",
"en": "fit / in shape",
"say": "VEL-trent",
"hook": "\"vel\" = well, \"trent\" = trained.",
"sub": "kropp",
"noChild": true
},
{
"id": "høyde",
"cat": "looks",
"e": "",
"no": "høyde",
"en": "height",
"say": "HUH-ee-deh",
"hook": "From høy, tall.",
"sub": "kropp",
"noChild": true
},
{
"id": "kroppsbygning",
"cat": "looks",
"e": "",
"no": "kroppsbygning",
"en": "body build",
"say": "KROPS-bewg-ning",
"hook": "\"kropp\" = body, \"bygning\" = build.",
"sub": "kropp",
"noChild": true
},
{
"id": "kort av vekst",
"cat": "looks",
"e": "",
"no": "kort av vekst",
"en": "short in height",
"say": "KORT ahv VEKST",
"hook": "Literally: short of growth.",
"sub": "kropp",
"noChild": true
},
{
"id": "pen figur",
"cat": "looks",
"e": "",
"no": "pen figur",
"en": "nice figure",
"say": "PEHN fi-GEWR",
"hook": "\"pen\" = pretty, \"figur\" = figure.",
"sub": "kropp",
"noChild": true
},
{
"id": "myk og rund",
"cat": "looks",
"e": "",
"no": "myk og rund",
"en": "soft and round",
"say": "MEWK oh ROON",
"hook": "\"myk\" = soft, \"rund\" = round.",
"sub": "kropp",
"noChild": true
},
{
"id": "liten av vekst",
"cat": "looks",
"e": "",
"no": "liten av vekst",
"en": "small in build",
"say": "LEE-ten ahv VEKST",
"hook": "Literally: small of growth.",
"sub": "kropp",
"noChild": true
},
{
"id": "blond",
"cat": "looks",
"e": "",
"no": "blond",
"en": "blond",
"say": "BLOND",
"hook": "Same as English \"blond\".",
"sub": "hodet",
"noChild": true
},
{
"id": "rødhåret",
"cat": "looks",
"e": "",
"no": "rødhåret",
"en": "red-haired",
"say": "RUH-haw-ret",
"hook": "\"rød\" = red, \"hår\" = hair.",
"sub": "hodet",
"noChild": true
},
{
"id": "brunt hår",
"cat": "looks",
"e": "",
"no": "brunt hår",
"en": "brown hair",
"say": "BREWNT HAWR",
"hook": "\"brun\" = brown.",
"sub": "hodet",
"noChild": true
},
{
"id": "mørkt hår",
"cat": "looks",
"e": "",
"no": "mørkt hår",
"en": "dark hair",
"say": "MUHRKT HAWR",
"hook": "\"mørk\" = dark.",
"sub": "hodet",
"noChild": true
},
{
"id": "lyst hår",
"cat": "looks",
"e": "",
"no": "lyst hår",
"en": "light hair",
"say": "LEWST HAWR",
"hook": "\"lys\" = light.",
"sub": "hodet",
"noChild": true
},
{
"id": "langt hår",
"cat": "looks",
"e": "",
"no": "langt hår",
"en": "long hair",
"say": "LAHNGT HAWR",
"hook": "\"lang\" = long.",
"sub": "hodet",
"noChild": true
},
{
"id": "kort hår",
"cat": "looks",
"e": "",
"no": "kort hår",
"en": "short hair",
"say": "KORT HAWR",
"hook": "\"kort\" = short.",
"sub": "hodet",
"noChild": true
},
{
"id": "krøllete",
"cat": "looks",
"e": "",
"no": "krøllete",
"en": "curly",
"say": "KRUHL-eh-teh",
"hook": "From krøll, curl.",
"sub": "hodet",
"noChild": true
},
{
"id": "hestehale",
"cat": "looks",
"e": "",
"no": "hestehale",
"en": "ponytail",
"say": "HES-teh-hah-leh",
"hook": "Literally: horse tail.",
"sub": "hodet"
},
{
"id": "flette",
"cat": "looks",
"e": "",
"no": "flette",
"en": "braid",
"say": "FLET-eh",
"hook": "Used like: \"Flette håret\" = Braid the hair.",
"sub": "hodet"
},
{
"id": "skallet",
"cat": "looks",
"e": "",
"no": "skallet",
"en": "bald",
"say": "SKAL-et",
"hook": "Used like: \"Han er skallet\" = He is bald.",
"sub": "hodet",
"noChild": true
},
{
"id": "lugg",
"cat": "looks",
"e": "",
"no": "lugg",
"en": "fringe / bangs",
"say": "LUG",
"hook": "Hair that hangs on the forehead.",
"sub": "hodet",
"noChild": true
},
{
"id": "grått hår",
"cat": "looks",
"e": "",
"no": "grått hår",
"en": "grey hair",
"say": "GROTT HAWR",
"hook": "\"grå\" = grey.",
"sub": "hodet",
"noChild": true
},
{
"id": "fregner",
"cat": "looks",
"e": "",
"no": "fregner",
"en": "freckles",
"say": "FREG-ner",
"hook": "Small brown spots on the skin.",
"sub": "hodet",
"noChild": true
},
{
"id": "rynke",
"cat": "looks",
"e": "",
"no": "rynke",
"en": "wrinkle",
"say": "REWN-keh",
"hook": "English cousin: wrinkle.",
"sub": "hodet",
"noChild": true
},
{
"id": "blå øyne",
"cat": "looks",
"e": "",
"no": "blå øyne",
"en": "blue eyes",
"say": "BLAW UH-ee-neh",
"hook": "\"blå\" = blue, \"øyne\" = eyes.",
"sub": "hodet",
"noChild": true
},
{
"id": "brune øyne",
"cat": "looks",
"e": "",
"no": "brune øyne",
"en": "brown eyes",
"say": "BREW-neh UH-ee-neh",
"hook": "\"brun\" = brown.",
"sub": "hodet",
"noChild": true
},
{
"id": "grønne øyne",
"cat": "looks",
"e": "",
"no": "grønne øyne",
"en": "green eyes",
"say": "GRUH-neh UH-ee-neh",
"hook": "\"grønn\" = green.",
"sub": "hodet",
"noChild": true
},
{
"id": "stil",
"cat": "looks",
"e": "",
"no": "stil",
"en": "style",
"say": "STEEL",
"hook": "Same as English \"style\".",
"sub": "stil",
"noChild": true
},
{
"id": "klassisk",
"cat": "looks",
"e": "",
"no": "klassisk",
"en": "classic",
"say": "KLAS-isk",
"hook": "Almost English: classic.",
"sub": "stil",
"noChild": true
},
{
"id": "elegant",
"cat": "looks",
"e": "",
"no": "elegant",
"en": "elegant",
"say": "eh-leh-GAHNT",
"hook": "Same as English \"elegant\".",
"sub": "stil",
"noChild": true
},
{
"id": "sporty",
"cat": "looks",
"e": "",
"no": "sporty",
"en": "sporty",
"say": "SPOR-tee",
"hook": "Used just like in English.",
"sub": "stil",
"noChild": true
},
{
"id": "øreringer",
"cat": "looks",
"e": "",
"no": "øreringer",
"en": "earrings",
"say": "UH-reh-ring-er",
"hook": "\"øre\" = ear, \"ring\" = ring.",
"sub": "stil",
"wiki": "Earring"
},
{
"id": "mønstret",
"cat": "looks",
"e": "",
"no": "mønstret",
"en": "patterned",
"say": "MUHN-stret",
"hook": "From mønster, pattern.",
"sub": "stil",
"noChild": true
},
{
"id": "slitt",
"cat": "looks",
"e": "",
"no": "slitt",
"en": "worn out",
"say": "SLIT",
"hook": "Said like \"slit\": worn thin.",
"sub": "stil",
"noChild": true
},
{
"id": "trendy",
"cat": "looks",
"e": "",
"no": "trendy",
"en": "trendy",
"say": "TREN-dee",
"hook": "Used just like in English.",
"sub": "stil",
"noChild": true
},
{
"id": "pent kledd",
"cat": "looks",
"e": "",
"no": "pent kledd",
"en": "nicely dressed",
"say": "PEHNT KLED",
"hook": "\"pent\" = nicely, \"kledd\" = dressed.",
"sub": "stil",
"noChild": true
},
{
"id": "uniform",
"cat": "looks",
"e": "",
"no": "uniform",
"en": "uniform",
"say": "oo-nee-FORM",
"hook": "Same as English \"uniform\".",
"sub": "stil"
},
{
"id": "ung",
"cat": "looks",
"e": "",
"no": "ung",
"en": "young",
"say": "OONG",
"hook": "English cousin: young.",
"sub": "alder",
"noChild": true
},
{
"id": "middelaldrende",
"cat": "looks",
"e": "",
"no": "middelaldrende",
"en": "middle-aged",
"say": "MID-el-ahl-dreh-neh",
"hook": "\"middel\" = middle, \"alder\" = age.",
"sub": "alder",
"noChild": true
},
{
"id": "alder",
"cat": "looks",
"e": "",
"no": "alder",
"en": "age",
"say": "AHL-der",
"hook": "English \"elder\" is a cousin: how old you are.",
"sub": "alder",
"noChild": true
},
{
"id": "årgang",
"cat": "looks",
"e": "",
"no": "årgang",
"en": "year group",
"say": "AWR-gahng",
"hook": "The class of 2010 is a årgang.",
"sub": "alder",
"noChild": true
},
{
"id": "tiåring",
"cat": "looks",
"e": "",
"no": "tiåring",
"en": "ten-year-old",
"say": "TEE-aw-ring",
"hook": "\"ti\" = ten, \"åring\" = year-ing.",
"sub": "alder",
"noChild": true
},
{
"id": "femåring",
"cat": "looks",
"e": "",
"no": "femåring",
"en": "five-year-old",
"say": "FEM-aw-ring",
"hook": "\"fem\" = five.",
"sub": "alder",
"noChild": true
},
{
"id": "tjueårene",
"cat": "looks",
"e": "",
"no": "tjueårene",
"en": "the twenties",
"say": "SHEW-eh-aw-reh-neh",
"hook": "\"tjue\" = twenty.",
"sub": "alder",
"noChild": true
},
{
"id": "førtiårene",
"cat": "looks",
"e": "",
"no": "førtiårene",
"en": "the forties",
"say": "FUHR-tee-aw-reh-neh",
"hook": "\"førti\" = forty.",
"sub": "alder",
"noChild": true
},
{
"id": "årsgammel",
"cat": "looks",
"e": "",
"no": "årsgammel",
"en": "a year old",
"say": "AWRS-gam-el",
"hook": "\"års\" = year's, \"gammel\" = old.",
"sub": "alder",
"noChild": true
},
{
"id": "yngre",
"cat": "looks",
"e": "",
"no": "yngre",
"en": "younger",
"say": "YEWNG-reh",
"hook": "English cousin: younger.",
"sub": "alder",
"noChild": true
},
{
"id": "senior",
"cat": "looks",
"e": "",
"no": "senior",
"en": "senior",
"say": "SEH-nyoor",
"hook": "Same as English \"senior\".",
"sub": "alder",
"noChild": true
},
{
"id": "jevnaldrende",
"cat": "looks",
"e": "",
"no": "jevnaldrende",
"en": "same age",
"say": "YEV-nahl-dreh-neh",
"hook": "\"jevn\" = even, \"alder\" = age.",
"sub": "alder",
"noChild": true
},
{
"id": "voksenlivet",
"cat": "looks",
"e": "",
"no": "voksenlivet",
"en": "adulthood",
"say": "VOK-sen-lee-veh",
"hook": "\"voksen\" = adult, \"liv\" = life.",
"sub": "alder",
"noChild": true
},
{
"id": "barndom",
"cat": "looks",
"e": "",
"no": "barndom",
"en": "childhood",
"say": "BAHRN-dom",
"hook": "\"barn\" + \"dom\".",
"sub": "alder",
"noChild": true
},
{
"id": "lat",
"cat": "looks",
"e": "",
"no": "lat",
"en": "lazy",
"say": "LAHT",
"hook": "Used like: \"Han er lat\" = He is lazy.",
"sub": "person",
"noChild": true
},
{
"id": "flittig",
"cat": "looks",
"e": "",
"no": "flittig",
"en": "hardworking",
"say": "FLIT-ee",
"hook": "Hard-working people are always on the go.",
"sub": "person",
"noChild": true
},
{
"id": "streng",
"cat": "looks",
"e": "",
"no": "streng",
"en": "strict",
"say": "STRENG",
"hook": "English cousin: strong.",
"sub": "person",
"noChild": true
},
{
"id": "klok",
"cat": "looks",
"e": "",
"no": "klok",
"en": "wise",
"say": "KLOOK",
"hook": "Used like: \"Hun er klok\" = She is wise.",
"sub": "person",
"noChild": true
},
{
"id": "sta",
"cat": "looks",
"e": "",
"no": "sta",
"en": "stubborn",
"say": "STAH",
"hook": "Used like: \"Han er sta\" = He is stubborn.",
"sub": "person",
"noChild": true
},
{
"id": "grådig",
"cat": "looks",
"e": "",
"no": "grådig",
"en": "greedy",
"say": "GRAW-dee",
"hook": "English cousin: greedy.",
"sub": "person",
"noChild": true
},
{
"id": "livlig",
"cat": "looks",
"e": "",
"no": "livlig",
"en": "lively",
"say": "LEEV-lee",
"hook": "From liv, life.",
"sub": "person",
"noChild": true
},
{
"id": "blid",
"cat": "looks",
"e": "",
"no": "blid",
"en": "cheerful",
"say": "BLEED",
"hook": "Sounds like \"bleed\" but means happy.",
"sub": "person",
"noChild": true
},
{
"id": "kreativ",
"cat": "looks",
"e": "",
"no": "kreativ",
"en": "creative",
"say": "kreh-ah-TEEV",
"hook": "Almost English: creative.",
"sub": "person",
"noChild": true
},
{
"id": "omsorgsfull",
"cat": "looks",
"e": "",
"no": "omsorgsfull",
"en": "caring",
"say": "OM-sorgs-ful",
"hook": "\"omsorg\" = care.",
"sub": "person",
"noChild": true
},
{
"id": "stille",
"cat": "looks",
"e": "",
"no": "stille",
"en": "quiet",
"say": "STIL-eh",
"hook": "Sounds like \"still\".",
"sub": "person",
"noChild": true
},
{
"id": "frekk",
"cat": "looks",
"e": "",
"no": "frekk",
"en": "cheeky / rude",
"say": "FREK",
"hook": "Used like: \"Han er frekk\" = He is cheeky.",
"sub": "person",
"noChild": true
},
{
"id": "lunefull",
"cat": "looks",
"e": "",
"no": "lunefull",
"en": "moody",
"say": "LEW-neh-ful",
"hook": "From lune, mood.",
"sub": "person",
"noChild": true
},
{
"id": "Hvordan ser han ut?",
"cat": "looks",
"e": "",
"no": "Hvordan ser han ut?",
"en": "What does he look like?",
"say": "VOR-dahn sair han OOT",
"hook": "\"se ut\" = look, appear.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hvordan ser hun ut?",
"cat": "looks",
"e": "",
"no": "Hvordan ser hun ut?",
"en": "What does she look like?",
"say": "VOR-dahn sair hun OOT",
"hook": "\"hun\" = she.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hun er høy og slank",
"cat": "looks",
"e": "",
"no": "Hun er høy og slank",
"en": "She is tall and slim",
"say": "hun air HUH-ee oh SLAHNK",
"hook": "Reusing \"høy\" and \"slank\".",
"sub": "beskr",
"noChild": true
},
{
"id": "Han har blondt hår",
"cat": "looks",
"e": "",
"no": "Han har blondt hår",
"en": "He has blond hair",
"say": "han hahr BLONT hawr",
"hook": "\"har\" = has, \"hår\" = hair.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hun har blå øyne",
"cat": "looks",
"e": "",
"no": "Hun har blå øyne",
"en": "She has blue eyes",
"say": "hun hahr blaw UH-ee-neh",
"hook": "\"blå\" = blue.",
"sub": "beskr",
"noChild": true
},
{
"id": "Han ligner på faren sin",
"cat": "looks",
"e": "",
"no": "Han ligner på faren sin",
"en": "He looks like his father",
"say": "han LEE-ner paw FAH-ren seen",
"hook": "\"ligne\" = resemble.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hun ligner på moren sin",
"cat": "looks",
"e": "",
"no": "Hun ligner på moren sin",
"en": "She looks like her mother",
"say": "hun LEE-ner paw MOO-ren seen",
"hook": "\"mor\" = mother.",
"sub": "beskr",
"noChild": true
},
{
"id": "Han bruker briller",
"cat": "looks",
"e": "",
"no": "Han bruker briller",
"en": "He wears glasses",
"say": "han BREW-ker BRIL-er",
"hook": "\"bruke\" = use/wear.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hun har langt, mørkt hår",
"cat": "looks",
"e": "",
"no": "Hun har langt, mørkt hår",
"en": "She has long, dark hair",
"say": "hun hahr LAHNGT muhrkt hawr",
"hook": "Reusing \"langt\" and \"mørkt\".",
"sub": "beskr",
"noChild": true
},
{
"id": "Han er i førtiårene",
"cat": "looks",
"e": "",
"no": "Han er i førtiårene",
"en": "He is in his forties",
"say": "han air ee FUHR-tee-aw-reh-neh",
"hook": "\"førti\" = forty.",
"sub": "beskr",
"noChild": true
},
{
"id": "Han er ganske kort",
"cat": "looks",
"e": "",
"no": "Han er ganske kort",
"en": "He is fairly short",
"say": "han air GAHN-skeh KORT",
"hook": "\"ganske\" = quite.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hun virker snill",
"cat": "looks",
"e": "",
"no": "Hun virker snill",
"en": "She seems kind",
"say": "hun VIR-ker SNIL",
"hook": "\"virke\" = seem.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hva slags person er han?",
"cat": "looks",
"e": "",
"no": "Hva slags person er han?",
"en": "What kind of person is he?",
"say": "vah SLAHGS pair-SOON air han",
"hook": "\"slags\" = kind of.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hun er veldig hyggelig",
"cat": "looks",
"e": "",
"no": "Hun er veldig hyggelig",
"en": "She is very nice",
"say": "hun air VEL-dee HEW-geh-lee",
"hook": "\"veldig\" = very.",
"sub": "beskr",
"noChild": true
},
{
"id": "Jeg kjenner henne ikke igjen",
"cat": "looks",
"e": "",
"no": "Jeg kjenner henne ikke igjen",
"en": "I don't recognise her",
"say": "yay SHEN-er HEN-eh IK-eh ee-YEN",
"hook": "\"kjenne igjen\" = recognise.",
"sub": "beskr",
"noChild": true
},
{
"id": "Hun ser yngre ut",
"cat": "looks",
"e": "",
"no": "Hun ser yngre ut",
"en": "She looks younger",
"say": "hun sair YEWNG-reh oot",
"hook": "\"yngre\" = younger.",
"sub": "beskr",
"noChild": true
},
{
"id": "Han er midt i trettiårene",
"cat": "looks",
"e": "",
"no": "Han er midt i trettiårene",
"en": "He is in his mid-thirties",
"say": "han air MIT ee TRET-ee-aw-reh-neh",
"hook": "\"midt i\" = in the middle of.",
"sub": "beskr",
"noChild": true
},
{
"id": "potetstamper",
"cat": "cooking",
"e": "",
"no": "potetstamper",
"en": "potato masher",
"say": "poh-TEET-stahm-per",
"hook": "\"stampe\" = pound: for mashed potato.",
"sub": "kutstyr",
"wiki": "Potato masher"
},
{
"id": "pizzakutter",
"cat": "cooking",
"e": "",
"no": "pizzakutter",
"en": "pizza cutter",
"say": "PIT-sah-kut-er",
"hook": "Norwegians love pizza on Friday nights.",
"sub": "kutstyr"
},
{
"id": "stilig",
"cat": "looks",
"e": "",
"no": "stilig",
"en": "stylish",
"say": "STEE-lee",
"hook": "From stil, style.",
"sub": "stil",
"noChild": true
},
{
"id": "tøff",
"cat": "looks",
"e": "",
"no": "tøff",
"en": "cool / tough",
"say": "TUHF",
"hook": "Used for cool clothes and brave people.",
"sub": "stil",
"noChild": true
},
{
"id": "formell",
"cat": "looks",
"e": "",
"no": "formell",
"en": "formal",
"say": "for-MEL",
"hook": "Almost English: formal.",
"sub": "stil",
"noChild": true
},
{
"id": "uformell",
"cat": "looks",
"e": "",
"no": "uformell",
"en": "informal",
"say": "OO-for-mel",
"hook": "\"u\" = un-, so un-formal.",
"sub": "stil",
"noChild": true
},
{
"id": "sminke",
"cat": "looks",
"e": "",
"no": "sminke",
"en": "make-up",
"say": "SMIN-keh",
"hook": "Sounds like \"smink\": face paint.",
"sub": "stil",
"noChild": true
},
{
"id": "sosial",
"cat": "looks",
"e": "",
"no": "sosial",
"en": "sociable",
"say": "soo-see-AHL",
"hook": "Almost English: social.",
"sub": "person",
"noChild": true
},
{
"id": "fortsette",
"cat": "verbs",
"e": "",
"no": "fortsette",
"en": "continue",
"say": "FORT-set-eh",
"hook": "Fort + sette = keep setting forward",
"sub": "core",
"noChild": true
},
{
"id": "prate",
"cat": "verbs",
"e": "",
"no": "prate",
"en": "chat",
"say": "PRAH-teh",
"hook": "Cousin of English \"prattle\"",
"sub": "talk",
"noChild": true
},
{
"id": "frykte",
"cat": "verbs",
"e": "",
"no": "frykte",
"en": "fear",
"say": "FREWK-teh",
"hook": "Frykt = fear",
"sub": "mind",
"noChild": true
},
{
"id": "snurre",
"cat": "verbs",
"e": "",
"no": "snurre",
"en": "spin",
"say": "SNOOR-eh",
"hook": "Round and round",
"sub": "move"
},
{
"id": "kle på seg",
"cat": "verbs",
"e": "",
"no": "kle på seg",
"en": "get dressed",
"say": "KLEH paw say",
"hook": "Klær = clothes",
"sub": "daily"
},
{
"id": "fungere",
"cat": "verbs",
"e": "",
"no": "fungere",
"en": "work / function",
"say": "foong-GEH-reh",
"hook": "Looks like English \"function\"",
"sub": "core",
"noChild": true
},
{
"id": "forklare",
"cat": "verbs",
"e": "",
"no": "forklare",
"en": "explain",
"say": "for-KLAH-reh",
"hook": "Klar = clear, so make clear",
"sub": "talk",
"noChild": true
},
{
"id": "planlegge",
"cat": "verbs",
"e": "",
"no": "planlegge",
"en": "plan",
"say": "PLAHN-leg-eh",
"hook": "plan + legge = lay a plan",
"sub": "mind",
"noChild": true
},
{
"id": "svinge",
"cat": "verbs",
"e": "",
"no": "svinge",
"en": "turn / swing",
"say": "SVING-eh",
"hook": "Cousin of English \"swing\"",
"sub": "move"
},
{
"id": "kjemme",
"cat": "verbs",
"e": "",
"no": "kjemme",
"en": "comb",
"say": "SHEM-eh",
"hook": "Kam = comb",
"sub": "daily"
},
{
"id": "hende",
"cat": "verbs",
"e": "",
"no": "hende",
"en": "happen",
"say": "HEN-eh",
"hook": "Used like: \"Hva hendte?\" = What happened?",
"sub": "core",
"noChild": true
},
{
"id": "foreslå",
"cat": "verbs",
"e": "",
"no": "foreslå",
"en": "suggest",
"say": "FOR-eh-slaw",
"hook": "fore (before) + slå (strike)",
"sub": "talk",
"noChild": true
},
{
"id": "tvile",
"cat": "verbs",
"e": "",
"no": "tvile",
"en": "doubt",
"say": "TVEE-leh",
"hook": "Cousin of \"two\": two minds",
"sub": "mind",
"noChild": true
},
{
"id": "snike",
"cat": "verbs",
"e": "",
"no": "snike",
"en": "sneak",
"say": "SNEE-keh",
"hook": "Cousin of English \"sneak\"",
"sub": "move"
},
{
"id": "låse",
"cat": "verbs",
"e": "",
"no": "låse",
"en": "lock",
"say": "LAW-seh",
"hook": "Lås = lock",
"sub": "daily"
},
{
"id": "bety",
"cat": "verbs",
"e": "",
"no": "bety",
"en": "mean",
"say": "beh-TEW",
"hook": "Hva betyr det? = what does it mean?",
"sub": "core",
"noChild": true
},
{
"id": "anbefale",
"cat": "verbs",
"e": "",
"no": "anbefale",
"en": "recommend",
"say": "AN-beh-fah-leh",
"hook": "Used like: \"Jeg anbefaler denne\" = I recommend this one.",
"sub": "talk",
"noChild": true
},
{
"id": "mene",
"cat": "verbs",
"e": "",
"no": "mene",
"en": "mean / think",
"say": "MEH-neh",
"hook": "Hva mener du? = what do you think?",
"sub": "mind",
"noChild": true
},
{
"id": "synke",
"cat": "verbs",
"e": "",
"no": "synke",
"en": "sink",
"say": "SEWN-keh",
"hook": "Cousin of English \"sink\"",
"sub": "move"
},
{
"id": "tømme",
"cat": "verbs",
"e": "",
"no": "tømme",
"en": "empty",
"say": "TUHM-eh",
"hook": "Tom = empty",
"sub": "daily"
},
{
"id": "beholde",
"cat": "verbs",
"e": "",
"no": "beholde",
"en": "keep",
"say": "beh-HOL-eh",
"hook": "Cousin of English \"behold\"",
"sub": "core",
"noChild": true
},
{
"id": "takke",
"cat": "verbs",
"e": "",
"no": "takke",
"en": "thank",
"say": "TAK-eh",
"hook": "Takk = thanks",
"sub": "talk",
"noChild": true
},
{
"id": "synes",
"cat": "verbs",
"e": "",
"no": "synes",
"en": "think / find",
"say": "SEW-nes",
"hook": "Jeg synes det er fint = I think it is nice",
"sub": "mind",
"noChild": true
},
{
"id": "flyte",
"cat": "verbs",
"e": "",
"no": "flyte",
"en": "float",
"say": "FLEW-teh",
"hook": "Cousin of English \"float\"",
"sub": "move"
},
{
"id": "fylle",
"cat": "verbs",
"e": "",
"no": "fylle",
"en": "fill",
"say": "FEWL-eh",
"hook": "Cousin of English \"fill\"",
"sub": "daily"
},
{
"id": "mangle",
"cat": "verbs",
"e": "",
"no": "mangle",
"en": "lack / be missing",
"say": "MANG-leh",
"hook": "Det mangler melk = we are out of milk",
"sub": "core",
"noChild": true
},
{
"id": "unnskylde",
"cat": "verbs",
"e": "",
"no": "unnskylde",
"en": "excuse / apologise",
"say": "OON-shewl-eh",
"hook": "Unnskyld = sorry",
"sub": "talk",
"noChild": true
},
{
"id": "forvente",
"cat": "verbs",
"e": "",
"no": "forvente",
"en": "expect",
"say": "for-VEN-teh",
"hook": "English cousin: expect",
"sub": "mind",
"noChild": true
},
{
"id": "bøye",
"cat": "verbs",
"e": "",
"no": "bøye",
"en": "bend",
"say": "BUH-yeh",
"hook": "Bøy knærne! = bend your knees",
"sub": "move"
},
{
"id": "lime",
"cat": "verbs",
"e": "",
"no": "lime",
"en": "glue",
"say": "LEE-meh",
"hook": "Lim = glue",
"sub": "daily"
},
{
"id": "koste",
"cat": "verbs",
"e": "",
"no": "koste",
"en": "cost",
"say": "KOS-teh",
"hook": "English cousin: cost",
"sub": "core",
"noChild": true
},
{
"id": "beklage",
"cat": "verbs",
"e": "",
"no": "beklage",
"en": "regret / be sorry",
"say": "beh-KLAH-geh",
"hook": "Jeg beklager = I am sorry",
"sub": "talk",
"noChild": true
},
{
"id": "gjette",
"cat": "verbs",
"e": "",
"no": "gjette",
"en": "guess",
"say": "YET-eh",
"hook": "Gjett! = guess!",
"sub": "mind",
"noChild": true
},
{
"id": "strekke",
"cat": "verbs",
"e": "",
"no": "strekke",
"en": "stretch",
"say": "STREK-eh",
"hook": "Cousin of English \"stretch\"",
"sub": "move"
},
{
"id": "inneholde",
"cat": "verbs",
"e": "",
"no": "inneholde",
"en": "contain",
"say": "IN-eh-hol-eh",
"hook": "inne (in) + holde (hold)",
"sub": "core",
"noChild": true
},
{
"id": "hilse",
"cat": "verbs",
"e": "",
"no": "hilse",
"en": "greet",
"say": "HIL-seh",
"hook": "Hils fra meg = say hi from me",
"sub": "talk",
"noChild": true
},
{
"id": "overraske",
"cat": "verbs",
"e": "",
"no": "overraske",
"en": "surprise",
"say": "OH-ver-ras-keh",
"hook": "Overrasket = surprised",
"sub": "mind",
"noChild": true
},
{
"id": "spasere",
"cat": "verbs",
"e": "",
"no": "spasere",
"en": "stroll",
"say": "spah-SEH-reh",
"hook": "Spasertur = a stroll",
"sub": "move",
"noChild": true
},
{
"id": "selv takk",
"cat": "daily",
"e": "",
"no": "selv takk",
"en": "thanks, you too",
"say": "SELV tak",
"hook": "Reply to thanks: \"Takk for hjelpen.\" \"Selv takk.\"",
"sub": "polite",
"noChild": true
},
{
"id": "hvordan har du det",
"cat": "daily",
"e": "",
"no": "hvordan har du det",
"en": "how are you",
"say": "VOR-dan hahr doo DEH",
"hook": "Literally \"how have you it\"",
"sub": "talk",
"noChild": true
},
{
"id": "morgenrutine",
"cat": "daily",
"e": "",
"no": "morgenrutine",
"en": "morning routine",
"say": "MOR-en-rew-TEE-neh",
"hook": "English cousin: routine",
"sub": "routine"
},
{
"id": "stå stille",
"cat": "daily",
"e": "",
"no": "stå stille",
"en": "stand still",
"say": "STAW STIL-eh",
"hook": "Stille = quiet/still",
"sub": "cmds"
},
{
"id": "oi",
"cat": "daily",
"e": "",
"no": "oi",
"en": "oops / wow",
"say": "OY",
"hook": "Same as English \"oy\"",
"sub": "react",
"noChild": true
},
{
"id": "hver uke",
"cat": "daily",
"e": "",
"no": "hver uke",
"en": "every week",
"say": "VAIR EW-keh",
"hook": "Uke = week",
"sub": "time",
"noChild": true
},
{
"id": "hva gjør du",
"cat": "daily",
"e": "",
"no": "hva gjør du",
"en": "what do you do",
"say": "vah YUHR doo",
"hook": "Can mean job or activity",
"sub": "talk",
"noChild": true
},
{
"id": "leggetid",
"cat": "daily",
"e": "",
"no": "leggetid",
"en": "bedtime",
"say": "LEG-eh-teed",
"hook": "Legge = lay down, tid = time",
"sub": "routine"
},
{
"id": "hør etter",
"cat": "daily",
"e": "",
"no": "hør etter",
"en": "listen",
"say": "HUHR ET-er",
"hook": "Literally \"hear after\"",
"sub": "cmds"
},
{
"id": "au",
"cat": "daily",
"e": "",
"no": "au",
"en": "ouch",
"say": "OW",
"hook": "Same as English \"ow\"",
"sub": "react",
"noChild": true
},
{
"id": "etterpå",
"cat": "daily",
"e": "",
"no": "etterpå",
"en": "afterwards",
"say": "ET-er-paw",
"hook": "Etter = after",
"sub": "time",
"noChild": true
},
{
"id": "hvor kommer du fra",
"cat": "daily",
"e": "",
"no": "hvor kommer du fra",
"en": "where are you from",
"say": "voor KOM-er doo frah",
"hook": "Fra = from",
"sub": "talk",
"noChild": true
},
{
"id": "middagstid",
"cat": "daily",
"e": "",
"no": "middagstid",
"en": "dinner time",
"say": "MID-dags-teed",
"hook": "Middag = dinner",
"sub": "routine"
},
{
"id": "pass på",
"cat": "daily",
"e": "",
"no": "pass på",
"en": "watch out",
"say": "PAS paw",
"hook": "Literally \"mind on\"",
"sub": "cmds"
},
{
"id": "uff",
"cat": "daily",
"e": "",
"no": "uff",
"en": "ugh / oh dear",
"say": "OOF",
"hook": "Very Norwegian sigh",
"sub": "react",
"noChild": true
},
{
"id": "tidligere",
"cat": "daily",
"e": "",
"no": "tidligere",
"en": "earlier",
"say": "TEED-lee-geh-reh",
"hook": "Tidlig = early",
"sub": "time",
"noChild": true
},
{
"id": "lenge siden sist",
"cat": "daily",
"e": "",
"no": "lenge siden sist",
"en": "long time no see",
"say": "LENG-eh SEE-den SIST",
"hook": "Literally \"long since last\"",
"sub": "greet",
"noChild": true
},
{
"id": "fint vær",
"cat": "daily",
"e": "",
"no": "fint vær",
"en": "nice weather",
"say": "FEENT VAIR",
"hook": "Vær = weather, a top small talk topic",
"sub": "talk",
"noChild": true
},
{
"id": "tannpuss",
"cat": "daily",
"e": "",
"no": "tannpuss",
"en": "tooth brushing",
"say": "TAN-poos",
"hook": "Tann = tooth, puss = polish",
"sub": "routine"
},
{
"id": "vær forsiktig",
"cat": "daily",
"e": "",
"no": "vær forsiktig",
"en": "be careful",
"say": "VAIR for-SIK-tee",
"hook": "Forsiktig = careful",
"sub": "cmds"
},
{
"id": "huff",
"cat": "daily",
"e": "",
"no": "huff",
"en": "yikes",
"say": "HOOF",
"hook": "Said when something is sad or unpleasant.",
"sub": "react",
"noChild": true
},
{
"id": "nylig",
"cat": "daily",
"e": "",
"no": "nylig",
"en": "recently",
"say": "NEW-lee",
"hook": "Ny = new",
"sub": "time",
"noChild": true
},
{
"id": "kaldt i dag",
"cat": "daily",
"e": "",
"no": "kaldt i dag",
"en": "cold today",
"say": "KALT ee DAH",
"hook": "Kald = cold",
"sub": "talk",
"noChild": true
},
{
"id": "skolevei",
"cat": "daily",
"e": "",
"no": "skolevei",
"en": "way to school",
"say": "SKOO-leh-vay",
"hook": "Skole + vei",
"sub": "routine"
},
{
"id": "ikke rør",
"cat": "daily",
"e": "",
"no": "ikke rør",
"en": "don't touch",
"say": "IK-eh RUHR",
"hook": "Rør = touch",
"sub": "cmds"
},
{
"id": "å nei",
"cat": "daily",
"e": "",
"no": "å nei",
"en": "oh no",
"say": "AW NAY",
"hook": "Nei = no",
"sub": "react",
"noChild": true
},
{
"id": "straks",
"cat": "daily",
"e": "",
"no": "straks",
"en": "in a moment",
"say": "STRAKS",
"hook": "Used like: \"Jeg kommer straks\" = I am coming in a moment.",
"sub": "time",
"noChild": true
},
{
"id": "adjø",
"cat": "daily",
"e": "",
"no": "adjø",
"en": "farewell",
"say": "ah-YUH",
"hook": "From French \"adieu\"",
"sub": "greet",
"noChild": true
},
{
"id": "med glede",
"cat": "daily",
"e": "",
"no": "med glede",
"en": "with pleasure",
"say": "meh GLEH-deh",
"hook": "Glede = joy",
"sub": "polite",
"noChild": true
},
{
"id": "hva jobber du med",
"cat": "daily",
"e": "",
"no": "hva jobber du med",
"en": "what is your job",
"say": "vah YOB-er doo meh",
"hook": "Common question",
"sub": "talk",
"noChild": true
},
{
"id": "lekser",
"cat": "daily",
"e": "",
"no": "lekser",
"en": "homework",
"say": "LEK-ser",
"hook": "Same word as \"lessons\"",
"sub": "routine",
"noChild": true
},
{
"id": "la være",
"cat": "daily",
"e": "",
"no": "la være",
"en": "leave it",
"say": "LAH VAIR-eh",
"hook": "Literally \"let be\"",
"sub": "cmds"
},
{
"id": "velkommen hjem",
"cat": "phrases",
"e": "",
"no": "velkommen hjem",
"en": "welcome home",
"say": "VEL-kom-en YEM",
"hook": "Hjem = home",
"sub": "greet",
"noChild": true
},
{
"id": "jeg heter",
"cat": "phrases",
"e": "",
"no": "jeg heter",
"en": "my name is",
"say": "YAY HEH-ter",
"hook": "Literally \"I am called\"",
"sub": "intro",
"noChild": true
},
{
"id": "snakker du engelsk",
"cat": "phrases",
"e": "",
"no": "snakker du engelsk",
"en": "do you speak English",
"say": "SNAK-er doo ENG-elsk",
"hook": "Snakke = talk",
"sub": "lang",
"noChild": true
},
{
"id": "hvor er toalettet",
"cat": "phrases",
"e": "",
"no": "hvor er toalettet",
"en": "where is the toilet",
"say": "voor air too-ah-LET-eh",
"hook": "Toalett = toilet",
"sub": "needs",
"noChild": true
},
{
"id": "det er dumt",
"cat": "phrases",
"e": "",
"no": "det er dumt",
"en": "that is silly",
"say": "deh air DOOMT",
"hook": "Dum = dumb",
"sub": "feel",
"noChild": true
},
{
"id": "ikke løp",
"cat": "phrases",
"e": "",
"no": "ikke løp",
"en": "don't run",
"say": "IK-eh LUHP",
"hook": "Løpe = run",
"sub": "kids"
},
{
"id": "det var hyggelig",
"cat": "phrases",
"e": "",
"no": "det var hyggelig",
"en": "that was nice",
"say": "deh VAR HEWG-eh-lee",
"hook": "Said after a visit",
"sub": "greet",
"noChild": true
},
{
"id": "gratulerer med dagen",
"cat": "phrases",
"e": "",
"no": "gratulerer med dagen",
"en": "happy birthday",
"say": "grah-too-LEH-rer meh DAH-gen",
"hook": "Literally \"congrats with the day\"",
"sub": "wishes",
"noChild": true
},
{
"id": "jeg er fra",
"cat": "phrases",
"e": "",
"no": "jeg er fra",
"en": "I am from",
"say": "yay air FRAH",
"hook": "Fra = from",
"sub": "intro",
"noChild": true
},
{
"id": "kan du gjenta",
"cat": "phrases",
"e": "",
"no": "kan du gjenta",
"en": "can you repeat",
"say": "kan doo YEN-tah",
"hook": "Gjenta = repeat",
"sub": "lang",
"noChild": true
},
{
"id": "kan du hjelpe meg",
"cat": "phrases",
"e": "",
"no": "kan du hjelpe meg",
"en": "can you help me",
"say": "kan doo YEL-peh may",
"hook": "Hjelpe = help",
"sub": "needs",
"noChild": true
},
{
"id": "jeg er glad",
"cat": "phrases",
"e": "",
"no": "jeg er glad",
"en": "I am happy",
"say": "yay air GLAH",
"hook": "Glad = happy",
"sub": "feel",
"noChild": true
},
{
"id": "vær snill",
"cat": "phrases",
"e": "",
"no": "vær snill",
"en": "be kind / please",
"say": "VAIR SNIL",
"hook": "Snill = kind",
"sub": "kids"
},
{
"id": "beklager forsinkelsen",
"cat": "phrases",
"e": "",
"no": "beklager forsinkelsen",
"en": "sorry for the delay",
"say": "beh-KLAH-ger for-SIN-kel-sen",
"hook": "Common in transport",
"sub": "greet",
"noChild": true
},
{
"id": "jeg bor i",
"cat": "phrases",
"e": "",
"no": "jeg bor i",
"en": "I live in",
"say": "yay boor EE",
"hook": "Bo = live",
"sub": "intro",
"noChild": true
},
{
"id": "snakk langsommere",
"cat": "phrases",
"e": "",
"no": "snakk langsommere",
"en": "speak more slowly",
"say": "SNAK LANG-som-eh-reh",
"hook": "Langsom = slow",
"sub": "lang",
"noChild": true
},
{
"id": "hvor mye koster det",
"cat": "phrases",
"e": "",
"no": "hvor mye koster det",
"en": "how much does it cost",
"say": "voor MEW-eh KOS-ter deh",
"hook": "Koste = cost",
"sub": "needs",
"noChild": true
},
{
"id": "jeg er lei meg",
"cat": "phrases",
"e": "",
"no": "jeg er lei meg",
"en": "I am sad / sorry",
"say": "YAY air LAY may",
"hook": "Lei = sad",
"sub": "feel",
"noChild": true
},
{
"id": "flott",
"cat": "phrases",
"e": "",
"no": "flott",
"en": "great",
"say": "FLOT",
"hook": "Said with a big smile",
"sub": "kids"
},
{
"id": "ha en fin helg",
"cat": "phrases",
"e": "",
"no": "ha en fin helg",
"en": "have a nice weekend",
"say": "HAH en FEEN HELG",
"hook": "Said on Fridays",
"sub": "greet",
"noChild": true
},
{
"id": "god påske",
"cat": "phrases",
"e": "",
"no": "god påske",
"en": "happy Easter",
"say": "goo PAW-skeh",
"hook": "Påske = Easter",
"sub": "wishes",
"noChild": true
},
{
"id": "dette er mannen min",
"cat": "phrases",
"e": "",
"no": "dette er mannen min",
"en": "this is my husband",
"say": "DET-eh air MAN-en min",
"hook": "Mann = man/husband",
"sub": "intro",
"noChild": true
},
{
"id": "hva betyr det",
"cat": "phrases",
"e": "",
"no": "hva betyr det",
"en": "what does it mean",
"say": "vah beh-TEWR deh",
"hook": "Bety = mean",
"sub": "lang",
"noChild": true
},
{
"id": "jeg er sliten",
"cat": "phrases",
"e": "",
"no": "jeg er sliten",
"en": "I am tired",
"say": "yay air SLEE-ten",
"hook": "Sliten = worn out",
"sub": "needs",
"noChild": true
},
{
"id": "jeg er redd",
"cat": "phrases",
"e": "",
"no": "jeg er redd",
"en": "I am scared",
"say": "yay air RED",
"hook": "Redd = afraid",
"sub": "feel",
"noChild": true
},
{
"id": "nå er det leggetid",
"cat": "phrases",
"e": "",
"no": "nå er det leggetid",
"en": "now it is bedtime",
"say": "naw air deh LEG-eh-teed",
"hook": "Bedtime line",
"sub": "kids"
},
{
"id": "mange takk",
"cat": "phrases",
"e": "",
"no": "mange takk",
"en": "many thanks",
"say": "MANG-eh TAK",
"hook": "Mange = many",
"sub": "greet",
"noChild": true
},
{
"id": "dette er kona mi",
"cat": "phrases",
"e": "",
"no": "dette er kona mi",
"en": "this is my wife",
"say": "DET-eh air KOO-nah mee",
"hook": "Kone = wife",
"sub": "intro",
"noChild": true
},
{
"id": "jeg forstår litt",
"cat": "phrases",
"e": "",
"no": "jeg forstår litt",
"en": "I understand a little",
"say": "yay for-STAWR LIT",
"hook": "Litt = little",
"sub": "lang",
"noChild": true
},
{
"id": "jeg har mistet",
"cat": "phrases",
"e": "",
"no": "jeg har mistet",
"en": "I have lost",
"say": "yay hahr MIS-tet",
"hook": "Miste = lose",
"sub": "needs",
"noChild": true
},
{
"id": "jeg er trøtt",
"cat": "phrases",
"e": "",
"no": "jeg er trøtt",
"en": "I am sleepy",
"say": "yay air TRUHT",
"hook": "Trøtt = drowsy",
"sub": "feel",
"noChild": true
},
{
"id": "pusse tenna",
"cat": "phrases",
"e": "",
"no": "pusse tenna",
"en": "brush your teeth",
"say": "POOS-eh TEN-nah",
"hook": "Tann = tooth",
"sub": "kids"
},
{
"id": "takk skal du ha",
"cat": "phrases",
"e": "",
"no": "takk skal du ha",
"en": "thank you",
"say": "tak skal doo HAH",
"hook": "Literally \"thanks shall you have\"",
"sub": "greet",
"noChild": true
},
{
"id": "dette er sønnen min",
"cat": "phrases",
"e": "",
"no": "dette er sønnen min",
"en": "this is my son",
"say": "DET-eh air SUHN-en min",
"hook": "Sønn = son",
"sub": "intro",
"noChild": true
},
{
"id": "kan du skrive det ned",
"cat": "phrases",
"e": "",
"no": "kan du skrive det ned",
"en": "can you write it down",
"say": "kan doo SKREE-veh deh NEH",
"hook": "Skrive = write",
"sub": "lang",
"noChild": true
},
{
"id": "hvor er apoteket",
"cat": "phrases",
"e": "",
"no": "hvor er apoteket",
"en": "where is the pharmacy",
"say": "voor air ah-poo-TEH-keh",
"hook": "Apotek = pharmacy",
"sub": "needs",
"noChild": true
},
{
"id": "kålrot",
"cat": "food",
"e": "",
"no": "kålrot",
"en": "swede",
"say": "KAWL-root",
"hook": "Kål = cabbage, rot = root",
"sub": "gront",
"noChild": true,
"wiki": "Rutabaga"
},
{
"id": "tyttebær",
"cat": "food",
"e": "",
"no": "tyttebær",
"en": "lingonberry",
"say": "TEWT-eh-bair",
"hook": "Served with meatballs",
"sub": "frukt",
"noChild": true,
"wiki": "Lingonberry"
},
{
"id": "kvarg",
"cat": "food",
"e": "",
"no": "kvarg",
"en": "quark",
"say": "KVARG",
"hook": "Thick fresh cheese",
"sub": "meieri",
"noChild": true,
"wiki": "Quark (dairy product)"
},
{
"id": "makaroni",
"cat": "food",
"e": "",
"no": "makaroni",
"en": "macaroni",
"say": "mah-kah-ROH-nee",
"hook": "Same as English",
"sub": "brod",
"wiki": "Macaroni"
},
{
"id": "øl",
"cat": "food",
"e": "",
"no": "øl",
"en": "beer",
"say": "UHL",
"hook": "Cousin of English \"ale\"",
"sub": "drikke",
"noChild": true,
"wiki": "Beer"
},
{
"id": "storfekjøtt",
"cat": "food",
"e": "",
"no": "storfekjøtt",
"en": "beef",
"say": "STOOR-feh-shuht",
"hook": "Storfe = cattle",
"sub": "kjott",
"noChild": true,
"wiki": "Beef"
},
{
"id": "rødbete",
"cat": "food",
"e": "",
"no": "rødbete",
"en": "beetroot",
"say": "RUH-beh-teh",
"hook": "Rød = red",
"sub": "gront",
"noChild": true,
"wiki": "Beetroot"
},
{
"id": "solbær",
"cat": "food",
"e": "",
"no": "solbær",
"en": "blackcurrant",
"say": "SOOL-bair",
"hook": "Sol + bær = sun berry",
"sub": "frukt",
"noChild": true,
"wiki": "Blackcurrant"
},
{
"id": "skyr",
"cat": "food",
"e": "",
"no": "skyr",
"en": "skyr",
"say": "SHEWR",
"hook": "Icelandic thick yoghurt",
"sub": "meieri",
"noChild": true,
"wiki": "Skyr"
},
{
"id": "baguette",
"cat": "food",
"e": "",
"no": "baguette",
"en": "baguette",
"say": "bah-GET",
"hook": "French long loaf",
"sub": "brod",
"wiki": "Baguette"
},
{
"id": "lasagne",
"cat": "food",
"e": "",
"no": "lasagne",
"en": "lasagne",
"say": "lah-SAHN-yeh",
"hook": "Same as English",
"sub": "retter",
"wiki": "Lasagne"
},
{
"id": "elgkjøtt",
"cat": "food",
"e": "",
"no": "elgkjøtt",
"en": "moose meat",
"say": "ELG-shuht",
"hook": "Elg = moose",
"sub": "kjott",
"noChild": true
},
{
"id": "squash",
"cat": "food",
"e": "",
"no": "squash",
"en": "zucchini",
"say": "SKVASH",
"hook": "Same as English",
"sub": "gront",
"noChild": true,
"wiki": "Zucchini"
},
{
"id": "rips",
"cat": "food",
"e": "",
"no": "rips",
"en": "redcurrant",
"say": "RIPS",
"hook": "Red berry on a bush",
"sub": "frukt",
"noChild": true,
"wiki": "Redcurrant"
},
{
"id": "hvitost",
"cat": "food",
"e": "",
"no": "hvitost",
"en": "white cheese",
"say": "VEET-oost",
"hook": "Hvit = white",
"sub": "meieri",
"noChild": true
},
{
"id": "tunfisk",
"cat": "food",
"e": "",
"no": "tunfisk",
"en": "tuna",
"say": "TOON-fisk",
"hook": "Tun + fisk",
"sub": "kjott",
"noChild": true,
"wiki": "Tuna"
},
{
"id": "aubergine",
"cat": "food",
"e": "",
"no": "aubergine",
"en": "eggplant",
"say": "oh-ber-SHEEN",
"hook": "French name",
"sub": "gront",
"noChild": true,
"wiki": "Eggplant"
},
{
"id": "stikkelsbær",
"cat": "food",
"e": "",
"no": "stikkelsbær",
"en": "gooseberry",
"say": "STIK-els-bair",
"hook": "Prickly bush",
"sub": "frukt",
"noChild": true,
"wiki": "Gooseberry"
},
{
"id": "parmesan",
"cat": "food",
"e": "",
"no": "parmesan",
"en": "parmesan",
"say": "par-meh-SAHN",
"hook": "Same as English",
"sub": "meieri",
"noChild": true,
"wiki": "Parmigiano-Reggiano"
},
{
"id": "brødskive",
"cat": "food",
"e": "",
"no": "brødskive",
"en": "slice of bread",
"say": "BRUH-shee-veh",
"hook": "Brød + skive",
"sub": "brod"
},
{
"id": "purre",
"cat": "food",
"e": "",
"no": "purre",
"en": "leek",
"say": "POOR-eh",
"hook": "Used like: \"Purre i suppen\" = Leek in the soup.",
"sub": "gront",
"noChild": true,
"wiki": "Leek"
},
{
"id": "nektarin",
"cat": "food",
"e": "",
"no": "nektarin",
"en": "nectarine",
"say": "nek-tah-REEN",
"hook": "English cousin: nectarine",
"sub": "frukt",
"noChild": true,
"wiki": "Nectarine"
},
{
"id": "mozzarella",
"cat": "food",
"e": "",
"no": "mozzarella",
"en": "mozzarella",
"say": "mot-sah-REL-ah",
"hook": "Pizza cheese",
"sub": "meieri",
"noChild": true,
"wiki": "Mozzarella"
},
{
"id": "grøt",
"cat": "food",
"e": "",
"no": "grøt",
"en": "porridge",
"say": "GRUHT",
"hook": "Cousin of English \"groats\"",
"sub": "brod",
"wiki": "Porridge"
},
{
"id": "kjøttboller",
"cat": "food",
"e": "",
"no": "kjøttboller",
"en": "meatballs",
"say": "SHUHT-bol-er",
"hook": "Kjøtt + boller",
"sub": "kjott",
"wiki": "Meatball"
},
{
"id": "reddik",
"cat": "food",
"e": "",
"no": "reddik",
"en": "radish",
"say": "RED-ik",
"hook": "English cousin: radish",
"sub": "gront",
"noChild": true,
"wiki": "Radish"
},
{
"id": "aprikos",
"cat": "food",
"e": "",
"no": "aprikos",
"en": "apricot",
"say": "ah-pree-KOOS",
"hook": "English cousin: apricot",
"sub": "frukt",
"noChild": true,
"wiki": "Apricot"
},
{
"id": "fetaost",
"cat": "food",
"e": "",
"no": "fetaost",
"en": "feta cheese",
"say": "FEH-tah-oost",
"hook": "Greek cheese",
"sub": "meieri",
"noChild": true,
"wiki": "Feta"
},
{
"id": "tortilla",
"cat": "food",
"e": "",
"no": "tortilla",
"en": "tortilla",
"say": "tor-TEE-yah",
"hook": "Used for tacos",
"sub": "brod",
"wiki": "Tortilla"
},
{
"id": "bod",
"cat": "home",
"e": "",
"no": "bod",
"en": "storage room",
"say": "BOOD",
"hook": "Cousin of English \"booth\"",
"sub": "rom",
"noChild": true
},
{
"id": "salongbord",
"cat": "home",
"e": "",
"no": "salongbord",
"en": "coffee table",
"say": "sah-LONG-boor",
"hook": "Salong + bord",
"sub": "mobler",
"wiki": "Coffee table"
},
{
"id": "kjele",
"cat": "home",
"e": "",
"no": "kjele",
"en": "pot",
"say": "SHEH-leh",
"hook": "Cousin of English \"kettle\"",
"sub": "kjokken",
"wiki": "Saucepan"
},
{
"id": "hårbørste",
"cat": "home",
"e": "",
"no": "hårbørste",
"en": "hairbrush",
"say": "HAWR-buhrs-teh",
"hook": "Hår + børste",
"sub": "bad",
"wiki": "Hairbrush"
},
{
"id": "skorstein",
"cat": "home",
"e": "",
"no": "skorstein",
"en": "chimney",
"say": "SKOR-stayn",
"hook": "Stein = stone",
"sub": "hus",
"wiki": "Chimney"
},
{
"id": "hekk",
"cat": "home",
"e": "",
"no": "hekk",
"en": "hedge",
"say": "HEK",
"hook": "Cousin of English \"hedge\"",
"sub": "hage",
"wiki": "Hedge"
},
{
"id": "klut",
"cat": "home",
"e": "",
"no": "klut",
"en": "cloth",
"say": "KLOOT",
"hook": "Cousin of English \"clout\"",
"sub": "hjelp",
"wiki": "Cloth"
},
{
"id": "arbeidsrom",
"cat": "home",
"e": "",
"no": "arbeidsrom",
"en": "study",
"say": "AR-bides-room",
"hook": "Arbeid = work",
"sub": "rom",
"noChild": true
},
{
"id": "køyeseng",
"cat": "home",
"e": "",
"no": "køyeseng",
"en": "bunk bed",
"say": "KUH-yeh-seng",
"hook": "Køye = bunk",
"sub": "mobler",
"wiki": "Bunk bed"
},
{
"id": "bestikk",
"cat": "home",
"e": "",
"no": "bestikk",
"en": "cutlery",
"say": "beh-STIK",
"hook": "Knife, fork, spoon",
"sub": "kjokken",
"wiki": "Cutlery"
},
{
"id": "balsam",
"cat": "home",
"e": "",
"no": "balsam",
"en": "conditioner",
"say": "bal-SAHM",
"hook": "Related to English \"balm\"",
"sub": "bad",
"noChild": true,
"wiki": "Hair conditioner"
},
{
"id": "rekkverk",
"cat": "home",
"e": "",
"no": "rekkverk",
"en": "railing",
"say": "REK-verk",
"hook": "Rekke + verk",
"sub": "hus",
"wiki": "Handrail"
},
{
"id": "vaskemiddel",
"cat": "home",
"e": "",
"no": "vaskemiddel",
"en": "detergent",
"say": "VAS-keh-mid-el",
"hook": "Vaske + middel",
"sub": "hjelp",
"noChild": true,
"wiki": "Detergent"
},
{
"id": "vaskerom",
"cat": "home",
"e": "",
"no": "vaskerom",
"en": "laundry room",
"say": "VAS-keh-room",
"hook": "Vaske = wash",
"sub": "rom",
"noChild": true,
"wiki": "Laundry room"
},
{
"id": "pledd",
"cat": "home",
"e": "",
"no": "pledd",
"en": "throw blanket",
"say": "PLED",
"hook": "Borrowed from English \"plaid\"",
"sub": "mobler",
"wiki": "Plaid"
},
{
"id": "deodorant",
"cat": "home",
"e": "",
"no": "deodorant",
"en": "deodorant",
"say": "deh-oh-doh-RANT",
"hook": "Same as English",
"sub": "bad",
"noChild": true,
"wiki": "Deodorant"
},
{
"id": "kamin",
"cat": "home",
"e": "",
"no": "kamin",
"en": "fireplace",
"say": "kah-MEEN",
"hook": "Same as English",
"sub": "hus",
"wiki": "Fireplace"
},
{
"id": "vanningskanne",
"cat": "home",
"e": "",
"no": "vanningskanne",
"en": "watering can",
"say": "VAN-ings-kan-eh",
"hook": "Vanne + kanne",
"sub": "hage",
"wiki": "Watering can"
},
{
"id": "søppelsekk",
"cat": "home",
"e": "",
"no": "søppelsekk",
"en": "rubbish bag",
"say": "SUHP-el-sek",
"hook": "Søppel + sekk",
"sub": "hjelp",
"wiki": "Bin bag"
},
{
"id": "veranda",
"cat": "home",
"e": "",
"no": "veranda",
"en": "porch",
"say": "veh-RAN-dah",
"hook": "Same as English",
"sub": "rom",
"wiki": "Veranda"
},
{
"id": "persienne",
"cat": "home",
"e": "",
"no": "persienne",
"en": "blind",
"say": "per-see-EN-eh",
"hook": "Window blind",
"sub": "mobler",
"wiki": "Window blind"
},
{
"id": "fryser",
"cat": "home",
"e": "",
"no": "fryser",
"en": "freezer",
"say": "FREW-ser",
"hook": "Cousin of English \"freezer\"",
"sub": "kjokken",
"wiki": "Freezer"
},
{
"id": "barberhøvel",
"cat": "home",
"e": "",
"no": "barberhøvel",
"en": "razor",
"say": "bar-BAIR-huh-vel",
"hook": "Barbere + høvel",
"sub": "bad",
"noChild": true,
"wiki": "Razor"
},
{
"id": "sikringsskap",
"cat": "home",
"e": "",
"no": "sikringsskap",
"en": "fuse box",
"say": "SIK-rings-skahp",
"hook": "Sikring = fuse",
"sub": "hus",
"noChild": true,
"wiki": "Fuse box"
},
{
"id": "vedskjul",
"cat": "home",
"e": "",
"no": "vedskjul",
"en": "woodshed",
"say": "VEH-shewl",
"hook": "Ved = firewood",
"sub": "hage",
"noChild": true,
"wiki": "Woodshed"
},
{
"id": "trappeoppgang",
"cat": "home",
"e": "",
"no": "trappeoppgang",
"en": "stairwell",
"say": "TRAP-eh-op-gang",
"hook": "Trapp = stairs",
"sub": "rom",
"noChild": true
},
{
"id": "garderobe",
"cat": "home",
"e": "",
"no": "garderobe",
"en": "wardrobe",
"say": "gar-deh-ROH-beh",
"hook": "English cousin: wardrobe",
"sub": "mobler",
"wiki": "Wardrobe"
},
{
"id": "badekåpe",
"cat": "home",
"e": "",
"no": "badekåpe",
"en": "bathrobe",
"say": "BAH-deh-kaw-peh",
"hook": "Bad + kåpe",
"sub": "bad",
"wiki": "Bathrobe"
},
{
"id": "takrenne",
"cat": "home",
"e": "",
"no": "takrenne",
"en": "gutter",
"say": "TAHK-ren-eh",
"hook": "Tak + renne",
"sub": "hus",
"noChild": true,
"wiki": "Rain gutter"
},
{
"id": "uthus",
"cat": "home",
"e": "",
"no": "uthus",
"en": "outbuilding",
"say": "OOT-hoos",
"hook": "Ut + hus",
"sub": "hage",
"noChild": true
},
{
"id": "tøyhenger",
"cat": "home",
"e": "",
"no": "tøyhenger",
"en": "coat hanger",
"say": "TUH-ee-heng-er",
"hook": "Tøy + henge",
"sub": "hjelp",
"wiki": "Clothes hanger"
},
{
"id": "lekerom",
"cat": "home",
"e": "",
"no": "lekerom",
"en": "playroom",
"say": "LEH-keh-room",
"hook": "Leke = play",
"sub": "rom",
"wiki": "Playroom"
},
{
"id": "putevar",
"cat": "home",
"e": "",
"no": "putevar",
"en": "pillowcase",
"say": "POO-teh-var",
"hook": "Pute + var",
"sub": "mobler",
"wiki": "Pillowcase"
},
{
"id": "badematte",
"cat": "home",
"e": "",
"no": "badematte",
"en": "bath mat",
"say": "BAH-deh-mat-eh",
"hook": "Bad + matte",
"sub": "bad",
"wiki": "Bath mat"
},
{
"id": "tapet",
"cat": "home",
"e": "",
"no": "tapet",
"en": "wallpaper",
"say": "tah-PEHT",
"hook": "Related to English \"tapestry\"",
"sub": "hus",
"wiki": "Wallpaper"
},
{
"id": "føll",
"cat": "animals",
"e": "",
"no": "føll",
"en": "foal",
"say": "FUHL",
"hook": "Cousin of English \"foal\"",
"sub": "farm",
"wiki": "Foal"
},
{
"id": "piggsvin",
"cat": "animals",
"e": "",
"no": "piggsvin",
"en": "hedgehog",
"say": "PIG-sveen",
"hook": "Pigg + svin = spike pig",
"sub": "wild",
"wiki": "Hedgehog"
},
{
"id": "rokke",
"cat": "animals",
"e": "",
"no": "rokke",
"en": "ray",
"say": "ROK-eh",
"hook": "Flat fish",
"sub": "sea",
"wiki": "Batoidea"
},
{
"id": "trost",
"cat": "animals",
"e": "",
"no": "trost",
"en": "thrush",
"say": "TROST",
"hook": "Cousin of English \"thrush\"",
"sub": "birds",
"wiki": "Thrush (bird)"
},
{
"id": "tusenbein",
"cat": "animals",
"e": "",
"no": "tusenbein",
"en": "centipede",
"say": "TOO-sen-bayn",
"hook": "Thousand legs",
"sub": "bugs",
"wiki": "Centipede"
},
{
"id": "sjimpanse",
"cat": "animals",
"e": "",
"no": "sjimpanse",
"en": "chimpanzee",
"say": "shim-PAN-seh",
"hook": "English cousin",
"sub": "zoo",
"wiki": "Chimpanzee"
},
{
"id": "valp",
"cat": "animals",
"e": "",
"no": "valp",
"en": "puppy",
"say": "VALP",
"hook": "Cousin of English \"whelp\"",
"sub": "farm",
"wiki": "Puppy"
},
{
"id": "mår",
"cat": "animals",
"e": "",
"no": "mår",
"en": "pine marten",
"say": "MAWR",
"hook": "Forest weasel",
"sub": "wild",
"wiki": "Pine marten"
},
{
"id": "nise",
"cat": "animals",
"e": "",
"no": "nise",
"en": "porpoise",
"say": "NEE-seh",
"hook": "Small whale",
"sub": "sea",
"wiki": "Harbour porpoise"
},
{
"id": "meis",
"cat": "animals",
"e": "",
"no": "meis",
"en": "tit",
"say": "MAYSS",
"hook": "Small garden bird",
"sub": "birds",
"wiki": "Tit (bird)"
},
{
"id": "meitemark",
"cat": "animals",
"e": "",
"no": "meitemark",
"en": "earthworm",
"say": "MAY-teh-mark",
"hook": "Garden worm",
"sub": "bugs",
"wiki": "Earthworm"
},
{
"id": "orangutang",
"cat": "animals",
"e": "",
"no": "orangutang",
"en": "orangutan",
"say": "oh-rang-oo-TANG",
"hook": "Same as English",
"sub": "zoo",
"wiki": "Orangutan"
},
{
"id": "undulat",
"cat": "animals",
"e": "",
"no": "undulat",
"en": "budgie",
"say": "oon-doo-LAHT",
"hook": "Common pet bird",
"sub": "farm",
"wiki": "Budgerigar"
},
{
"id": "ilder",
"cat": "animals",
"e": "",
"no": "ilder",
"en": "polecat",
"say": "IL-der",
"hook": "Ferret relative",
"sub": "wild",
"wiki": "European polecat"
},
{
"id": "kongekrabbe",
"cat": "animals",
"e": "",
"no": "kongekrabbe",
"en": "king crab",
"say": "KONG-eh-krab-eh",
"hook": "King of crabs",
"sub": "sea",
"wiki": "Red king crab"
},
{
"id": "rødstrupe",
"cat": "animals",
"e": "",
"no": "rødstrupe",
"en": "robin",
"say": "RUH-stroo-peh",
"hook": "Rød + strupe = red throat",
"sub": "birds",
"wiki": "European robin"
},
{
"id": "øyenstikker",
"cat": "animals",
"e": "",
"no": "øyenstikker",
"en": "dragonfly",
"say": "UH-yen-stik-er",
"hook": "Eye-stinger",
"sub": "bugs",
"wiki": "Dragonfly"
},
{
"id": "koala",
"cat": "animals",
"e": "",
"no": "koala",
"en": "koala",
"say": "koh-AH-lah",
"hook": "Same as English",
"sub": "zoo",
"wiki": "Koala"
},
{
"id": "gullfisk",
"cat": "animals",
"e": "",
"no": "gullfisk",
"en": "goldfish",
"say": "GOOL-fisk",
"hook": "Gull + fisk",
"sub": "farm",
"wiki": "Goldfish"
},
{
"id": "moskusokse",
"cat": "animals",
"e": "",
"no": "moskusokse",
"en": "musk ox",
"say": "MOOS-koos-ok-seh",
"hook": "Arctic mammal",
"sub": "wild",
"wiki": "Muskox"
},
{
"id": "tare",
"cat": "animals",
"e": "",
"no": "tare",
"en": "kelp",
"say": "TAH-reh",
"hook": "Tareskog = kelp forest.",
"sub": "sea",
"wiki": "Kelp"
},
{
"id": "svale",
"cat": "animals",
"e": "",
"no": "svale",
"en": "swallow",
"say": "SVAH-leh",
"hook": "Cousin of English \"swallow\"",
"sub": "birds",
"wiki": "Swallow"
},
{
"id": "lus",
"cat": "animals",
"e": "",
"no": "lus",
"en": "louse",
"say": "LOOS",
"hook": "Cousin of English \"louse\"",
"sub": "bugs",
"wiki": "Louse"
},
{
"id": "lemur",
"cat": "animals",
"e": "",
"no": "lemur",
"en": "lemur",
"say": "LEH-moor",
"hook": "Same as English",
"sub": "zoo",
"wiki": "Lemur"
},
{
"id": "purke",
"cat": "animals",
"e": "",
"no": "purke",
"en": "sow",
"say": "POOR-keh",
"hook": "Female pig",
"sub": "farm",
"wiki": "Domestic pig"
},
{
"id": "fjellrev",
"cat": "animals",
"e": "",
"no": "fjellrev",
"en": "Arctic fox",
"say": "FYEL-rayv",
"hook": "Fjell + rev",
"sub": "wild",
"wiki": "Arctic fox"
},
{
"id": "korall",
"cat": "animals",
"e": "",
"no": "korall",
"en": "coral",
"say": "koh-RAL",
"hook": "English cousin: coral",
"sub": "sea",
"wiki": "Coral"
},
{
"id": "trane",
"cat": "animals",
"e": "",
"no": "trane",
"en": "crane",
"say": "TRAH-neh",
"hook": "Cousin of English \"crane\"",
"sub": "birds",
"wiki": "Common crane"
},
{
"id": "loppe",
"cat": "animals",
"e": "",
"no": "loppe",
"en": "flea",
"say": "LOP-eh",
"hook": "Jumping pest",
"sub": "bugs",
"wiki": "Flea"
},
{
"id": "jaguar",
"cat": "animals",
"e": "",
"no": "jaguar",
"en": "jaguar",
"say": "YAG-oo-ar",
"hook": "Same as English",
"sub": "zoo",
"wiki": "Jaguar"
},
{
"id": "kje",
"cat": "animals",
"e": "",
"no": "kje",
"en": "kid goat",
"say": "SHEH",
"hook": "Baby goat",
"sub": "farm",
"wiki": "Goat"
},
{
"id": "lemen",
"cat": "animals",
"e": "",
"no": "lemen",
"en": "lemming",
"say": "LEH-men",
"hook": "Mountain rodent",
"sub": "wild",
"wiki": "Norway lemming"
},
{
"id": "flyndre",
"cat": "animals",
"e": "",
"no": "flyndre",
"en": "flounder",
"say": "FLEWN-dreh",
"hook": "Flat fish",
"sub": "sea",
"wiki": "Flounder"
},
{
"id": "gjøk",
"cat": "animals",
"e": "",
"no": "gjøk",
"en": "cuckoo",
"say": "YUHK",
"hook": "Sounds like its call",
"sub": "birds",
"wiki": "Common cuckoo"
},
{
"id": "møll",
"cat": "animals",
"e": "",
"no": "møll",
"en": "moth",
"say": "MUHL",
"hook": "Night flier",
"sub": "bugs",
"wiki": "Moth"
},
{
"id": "hyene",
"cat": "animals",
"e": "",
"no": "hyene",
"en": "hyena",
"say": "hew-EH-neh",
"hook": "English cousin: hyena",
"sub": "zoo",
"wiki": "Hyena"
},
{
"id": "lama",
"cat": "animals",
"e": "",
"no": "lama",
"en": "llama",
"say": "LAH-mah",
"hook": "Same as English",
"sub": "farm",
"wiki": "Llama"
},
{
"id": "hermelin",
"cat": "animals",
"e": "",
"no": "hermelin",
"en": "stoat",
"say": "hair-meh-LEEN",
"hook": "Ermine",
"sub": "wild",
"wiki": "Stoat"
},
{
"id": "uer",
"cat": "animals",
"e": "",
"no": "uer",
"en": "redfish",
"say": "OO-er",
"hook": "Red sea fish",
"sub": "sea",
"wiki": "Redfish"
},
{
"id": "hauk",
"cat": "animals",
"e": "",
"no": "hauk",
"en": "hawk",
"say": "HOWK",
"hook": "Cousin of English \"hawk\"",
"sub": "birds",
"wiki": "Hawk"
},
{
"id": "øyenbryn",
"cat": "body",
"e": "",
"no": "øyenbryn",
"en": "eyebrow",
"say": "UH-yen-brewn",
"hook": "Øye + bryn",
"sub": "head"
},
{
"id": "korsrygg",
"cat": "body",
"e": "",
"no": "korsrygg",
"en": "lower back",
"say": "KORS-rewg",
"hook": "Kors + rygg",
"sub": "torso"
},
{
"id": "knoke",
"cat": "body",
"e": "",
"no": "knoke",
"en": "knuckle",
"say": "KNOO-keh",
"hook": "Cousin of English \"knuckle\"",
"sub": "arms"
},
{
"id": "fotsåle",
"cat": "body",
"e": "",
"no": "fotsåle",
"en": "sole",
"say": "FOOT-saw-leh",
"hook": "Fot + såle",
"sub": "legs"
},
{
"id": "luftrør",
"cat": "body",
"e": "",
"no": "luftrør",
"en": "windpipe",
"say": "LOOFT-ruhr",
"hook": "Luft + rør = air tube",
"sub": "inside"
},
{
"id": "lukte",
"cat": "body",
"e": "",
"no": "lukte",
"en": "smell (verb)",
"say": "LEWK-teh",
"hook": "Use your nose",
"sub": "senses"
},
{
"id": "bekken",
"cat": "body",
"e": "",
"no": "bekken",
"en": "pelvis",
"say": "BEK-en",
"hook": "Bowl-shaped bone",
"sub": "torso",
"noChild": true
},
{
"id": "biceps",
"cat": "body",
"e": "",
"no": "biceps",
"en": "biceps",
"say": "BEE-seps",
"hook": "Same as English",
"sub": "arms"
},
{
"id": "vrist",
"cat": "body",
"e": "",
"no": "vrist",
"en": "instep",
"say": "VRIST",
"hook": "Top of the foot",
"sub": "legs",
"noChild": true
},
{
"id": "tykktarm",
"cat": "body",
"e": "",
"no": "tykktarm",
"en": "large intestine",
"say": "TEWK-tarm",
"hook": "Tykk = thick",
"sub": "inside",
"noChild": true
},
{
"id": "puste",
"cat": "body",
"e": "",
"no": "puste",
"en": "breathe",
"say": "POOS-teh",
"hook": "Used like: \"Pust inn, pust ut\" = Breathe in, breathe out.",
"sub": "senses"
},
{
"id": "øreflipp",
"cat": "body",
"e": "",
"no": "øreflipp",
"en": "earlobe",
"say": "UH-reh-flip",
"hook": "Øre + flipp",
"sub": "head"
},
{
"id": "kragebein",
"cat": "body",
"e": "",
"no": "kragebein",
"en": "collarbone",
"say": "KRAH-geh-bayn",
"hook": "Krage = collar",
"sub": "torso"
},
{
"id": "håndtrykk",
"cat": "body",
"e": "",
"no": "håndtrykk",
"en": "handshake",
"say": "HON-trewk",
"hook": "Hånd + trykk",
"sub": "arms"
},
{
"id": "leggmuskel",
"cat": "body",
"e": "",
"no": "leggmuskel",
"en": "calf muscle",
"say": "LEG-moos-kel",
"hook": "Legg + muskel",
"sub": "legs"
},
{
"id": "tynntarm",
"cat": "body",
"e": "",
"no": "tynntarm",
"en": "small intestine",
"say": "TEWN-tarm",
"hook": "Tynn = thin",
"sub": "inside",
"noChild": true
},
{
"id": "svelge",
"cat": "body",
"e": "",
"no": "svelge",
"en": "swallow",
"say": "SVEL-geh",
"hook": "Cousin of English \"swallow\"",
"sub": "senses"
},
{
"id": "hodebunn",
"cat": "body",
"e": "",
"no": "hodebunn",
"en": "scalp",
"say": "HOO-deh-boon",
"hook": "Hode + bunn",
"sub": "head"
},
{
"id": "mageknapp",
"cat": "body",
"e": "",
"no": "mageknapp",
"en": "belly button",
"say": "MAH-geh-knap",
"hook": "Mage + knapp",
"sub": "torso"
},
{
"id": "vante",
"cat": "body",
"e": "",
"no": "vante",
"en": "mitten",
"say": "VAN-teh",
"hook": "Wool for hands",
"sub": "arms"
},
{
"id": "fotavtrykk",
"cat": "body",
"e": "",
"no": "fotavtrykk",
"en": "footprint",
"say": "FOOT-av-trewk",
"hook": "Fot + avtrykk",
"sub": "legs"
},
{
"id": "brusk",
"cat": "body",
"e": "",
"no": "brusk",
"en": "cartilage",
"say": "BROOSK",
"hook": "Soft bone",
"sub": "inside",
"noChild": true
},
{
"id": "gjespe",
"cat": "body",
"e": "",
"no": "gjespe",
"en": "yawn",
"say": "YES-peh",
"hook": "Used like: \"Jeg må gjespe\" = I have to yawn.",
"sub": "senses"
},
{
"id": "magemuskler",
"cat": "body",
"e": "",
"no": "magemuskler",
"en": "abs",
"say": "MAH-geh-moosk-ler",
"hook": "Mage + muskler",
"sub": "torso"
},
{
"id": "hanske",
"cat": "body",
"e": "",
"no": "hanske",
"en": "glove",
"say": "HAN-skeh",
"hook": "Hanske has fingers; a vante is a mitten.",
"sub": "arms"
},
{
"id": "høyre fot",
"cat": "body",
"e": "",
"no": "høyre fot",
"en": "right foot",
"say": "HUH-ee-reh FOOT",
"hook": "Høyre = right",
"sub": "legs"
},
{
"id": "sene",
"cat": "body",
"e": "",
"no": "sene",
"en": "tendon",
"say": "SEH-neh",
"hook": "Joins muscle to bone",
"sub": "inside",
"noChild": true
},
{
"id": "rape",
"cat": "body",
"e": "",
"no": "rape",
"en": "burp",
"say": "RAH-peh",
"hook": "Said to babies",
"sub": "senses"
},
{
"id": "rundt livet",
"cat": "body",
"e": "",
"no": "rundt livet",
"en": "around the waist",
"say": "ROONT LEE-veh",
"hook": "Livet = the waist",
"sub": "torso"
},
{
"id": "tommel opp",
"cat": "body",
"e": "",
"no": "tommel opp",
"en": "thumbs up",
"say": "TOM-el OP",
"hook": "Good job sign",
"sub": "arms"
},
{
"id": "venstre fot",
"cat": "body",
"e": "",
"no": "venstre fot",
"en": "left foot",
"say": "VEN-streh FOOT",
"hook": "Venstre = left",
"sub": "legs"
},
{
"id": "fett",
"cat": "body",
"e": "",
"no": "fett",
"en": "fat",
"say": "FET",
"hook": "Cousin of English \"fat\"",
"sub": "inside"
},
{
"id": "prompe",
"cat": "body",
"e": "",
"no": "prompe",
"en": "toot / pass gas",
"say": "PROM-peh",
"hook": "A funny kids' word.",
"sub": "senses"
},
{
"id": "hårfarge",
"cat": "body",
"e": "",
"no": "hårfarge",
"en": "hair colour",
"say": "HAWR-far-geh",
"hook": "Hår + farge",
"sub": "head"
},
{
"id": "ryggsøyle",
"cat": "body",
"e": "",
"no": "ryggsøyle",
"en": "backbone",
"say": "REWG-suh-leh",
"hook": "Rygg + søyle",
"sub": "torso"
},
{
"id": "gripe",
"cat": "body",
"e": "",
"no": "gripe",
"en": "grab",
"say": "GREE-peh",
"hook": "Cousin of English \"grip\"",
"sub": "arms"
},
{
"id": "høyre ben",
"cat": "body",
"e": "",
"no": "høyre ben",
"en": "right leg",
"say": "HUH-ee-reh BAYN",
"hook": "Høyre = right",
"sub": "legs"
},
{
"id": "sørgmodig",
"cat": "feelings",
"e": "",
"no": "sørgmodig",
"en": "sorrowful",
"say": "SUHRG-moh-dee",
"hook": "Sørg (sorrow) + mod (mood)",
"sub": "trist",
"noChild": true
},
{
"id": "mutt",
"cat": "feelings",
"e": "",
"no": "mutt",
"en": "glum / sulky",
"say": "MOOT",
"hook": "Used like: \"Han er mutt\" = He is glum.",
"sub": "sint",
"noChild": true
},
{
"id": "livredd",
"cat": "feelings",
"e": "",
"no": "livredd",
"en": "terrified",
"say": "LEEV-red",
"hook": "Liv (life) + redd: afraid for your life",
"sub": "redd",
"noChild": true
},
{
"id": "lykkelig",
"cat": "feelings",
"e": "",
"no": "lykkelig",
"en": "happy (deeply)",
"say": "LEWK-eh-lee",
"hook": "From lykke, luck and happiness",
"sub": "glad",
"noChild": true
},
{
"id": "bedrøvet",
"cat": "feelings",
"e": "",
"no": "bedrøvet",
"en": "distressed",
"say": "beh-DRUH-vet",
"hook": "Used like: \"Hun ble bedrøvet\" = She became distressed.",
"sub": "trist",
"noChild": true
},
{
"id": "mareritt",
"cat": "feelings",
"e": "",
"no": "mareritt",
"en": "nightmare",
"say": "MAH-reh-rit",
"hook": "Mare (night spirit, as in \"nightmare\") + ritt (ride)",
"sub": "redd",
"noChild": true
},
{
"id": "døsig",
"cat": "feelings",
"e": "",
"no": "døsig",
"en": "drowsy",
"say": "DUH-see",
"hook": "Related to English \"doze\"",
"sub": "kropp",
"noChild": true
},
{
"id": "tilfreds",
"cat": "feelings",
"e": "",
"no": "tilfreds",
"en": "content",
"say": "til-FREDS",
"hook": "Til + freds: at peace",
"sub": "glad",
"noChild": true
},
{
"id": "fortvilet",
"cat": "feelings",
"e": "",
"no": "fortvilet",
"en": "desperate",
"say": "for-TVEE-let",
"hook": "From tvil, doubt",
"sub": "trist",
"noChild": true
},
{
"id": "krangle",
"cat": "feelings",
"e": "",
"no": "krangle",
"en": "to quarrel",
"say": "KRAHNG-leh",
"hook": "Sounds like words in a tangle",
"sub": "sint",
"noChild": true
},
{
"id": "skummel",
"cat": "feelings",
"e": "",
"no": "skummel",
"en": "scary",
"say": "SKOO-mel",
"hook": "Spooky: a skummel film",
"sub": "redd",
"noChild": true
},
{
"id": "svett",
"cat": "feelings",
"e": "",
"no": "svett",
"en": "sweaty",
"say": "SVET",
"hook": "Related to English \"sweat\"",
"sub": "kropp",
"noChild": true
},
{
"id": "tøysete",
"cat": "feelings",
"e": "",
"no": "tøysete",
"en": "silly",
"say": "TUH-ee-seh-teh",
"hook": "From tøys, nonsense: a silly mood",
"sub": "glad",
"noChild": true
},
{
"id": "motløs",
"cat": "feelings",
"e": "",
"no": "motløs",
"en": "discouraged",
"say": "MOOT-luhs",
"hook": "Mot (courage) + løs (without)",
"sub": "trist",
"noChild": true
},
{
"id": "skjelle ut",
"cat": "feelings",
"e": "",
"no": "skjelle ut",
"en": "to scold",
"say": "SHEL-eh OOT",
"hook": "Used like: \"Mor skjelte meg ut\" = Mom scolded me.",
"sub": "sint",
"noChild": true
},
{
"id": "fare",
"cat": "feelings",
"e": "",
"no": "fare",
"en": "danger",
"say": "FAH-reh",
"hook": "Used like: \"Det er fare!\" = There is danger!",
"sub": "redd",
"noChild": true
},
{
"id": "sjenerøs",
"cat": "feelings",
"e": "",
"no": "sjenerøs",
"en": "generous",
"say": "sheh-neh-RUHS",
"hook": "Just like \"generous\"",
"sub": "sinn",
"noChild": true
},
{
"id": "trass",
"cat": "feelings",
"e": "",
"no": "trass",
"en": "defiance",
"say": "TRAHSS",
"hook": "The famous toddler \"trass\" phase",
"sub": "sint",
"noChild": true
},
{
"id": "lamslått",
"cat": "feelings",
"e": "",
"no": "lamslått",
"en": "stunned",
"say": "LAHM-slot",
"hook": "Lam (lame) + slått (struck)",
"sub": "redd",
"noChild": true
},
{
"id": "tankefull",
"cat": "feelings",
"e": "",
"no": "tankefull",
"en": "thoughtful",
"say": "TAHNG-keh-fool",
"hook": "Tanke (thought) + full",
"sub": "sinn",
"noChild": true
},
{
"id": "stakkars",
"cat": "feelings",
"e": "",
"no": "stakkars",
"en": "poor thing",
"say": "STAHK-ahrs",
"hook": "What you say to a child who got hurt",
"sub": "trist",
"noChild": true
},
{
"id": "trassig",
"cat": "feelings",
"e": "",
"no": "trassig",
"en": "defiant",
"say": "TRAHS-ee",
"hook": "Adjective of trass",
"sub": "sint",
"noChild": true
},
{
"id": "stresse",
"cat": "feelings",
"e": "",
"no": "stresse",
"en": "to stress",
"say": "STRES-eh",
"hook": "Same as English",
"sub": "redd",
"noChild": true
},
{
"id": "tungsindig",
"cat": "feelings",
"e": "",
"no": "tungsindig",
"en": "gloomy",
"say": "TOONG-sin-dee",
"hook": "Tung (heavy) + sinn (mind)",
"sub": "trist",
"noChild": true
},
{
"id": "furten",
"cat": "feelings",
"e": "",
"no": "furten",
"en": "sulking",
"say": "FOOR-ten",
"hook": "Used like: \"Han er furten\" = He is sulking.",
"sub": "sint",
"noChild": true
},
{
"id": "sjokk",
"cat": "feelings",
"e": "",
"no": "sjokk",
"en": "shock",
"say": "SHOK",
"hook": "Same as English",
"sub": "redd",
"noChild": true
},
{
"id": "skjelve",
"cat": "feelings",
"e": "",
"no": "skjelve",
"en": "to shiver",
"say": "SHEL-veh",
"hook": "Used like: \"Han skjelver av kulde\" = He shivers from cold.",
"sub": "kropp",
"noChild": true
},
{
"id": "plage",
"cat": "feelings",
"e": "",
"no": "plage",
"en": "to tease / bother",
"say": "PLAH-geh",
"hook": "Related to English \"plague\"",
"sub": "sint",
"noChild": true
},
{
"id": "rett frem",
"cat": "travel",
"e": "",
"no": "rett frem",
"en": "straight ahead",
"say": "RET FREM",
"hook": "Rett = straight, frem = forward",
"sub": "dir",
"noChild": true
},
{
"id": "forsinkelse",
"cat": "travel",
"e": "",
"no": "forsinkelse",
"en": "delay",
"say": "for-SIN-kel-seh",
"hook": "From forsinke, to delay",
"sub": "transit",
"noChild": true
},
{
"id": "tollkontroll",
"cat": "travel",
"e": "",
"no": "tollkontroll",
"en": "customs check",
"say": "TOL-kon-trol",
"hook": "Toll (customs) + kontroll",
"sub": "air",
"noChild": true
},
{
"id": "camping",
"cat": "travel",
"e": "",
"no": "camping",
"en": "camping",
"say": "KAM-ping",
"hook": "Same as English",
"sub": "stay",
"noChild": true
},
{
"id": "Jeg har gått meg vill",
"cat": "travel",
"e": "",
"no": "Jeg har gått meg vill",
"en": "I am lost",
"say": "yay har GOT may VIL",
"hook": "Literally \"walked myself lost\"",
"sub": "phr",
"noChild": true
},
{
"id": "til venstre",
"cat": "travel",
"e": "",
"no": "til venstre",
"en": "to the left",
"say": "til VEN-streh",
"hook": "Venstre = left",
"sub": "dir",
"noChild": true
},
{
"id": "innstilt",
"cat": "travel",
"e": "",
"no": "innstilt",
"en": "cancelled",
"say": "IN-stilt",
"hook": "Said of cancelled flights",
"sub": "air",
"noChild": true
},
{
"id": "Hvor mye koster billetten?",
"cat": "travel",
"e": "",
"no": "Hvor mye koster billetten?",
"en": "How much is the ticket?",
"say": "voor MEW-eh KOS-ter bil-ET-en",
"hook": "Koster = costs",
"sub": "phr",
"noChild": true
},
{
"id": "til høyre",
"cat": "travel",
"e": "",
"no": "til høyre",
"en": "to the right",
"say": "til HUH-ee-reh",
"hook": "Høyre = right",
"sub": "dir",
"noChild": true
},
{
"id": "stoppe",
"cat": "travel",
"e": "",
"no": "stoppe",
"en": "to stop",
"say": "STOP-eh",
"hook": "Same as English",
"sub": "road",
"noChild": true
},
{
"id": "sitteplass",
"cat": "travel",
"e": "",
"no": "sitteplass",
"en": "seat",
"say": "SIT-eh-plahs",
"hook": "Sitte (sit) + plass (place)",
"sub": "transit",
"noChild": true
},
{
"id": "setebelte",
"cat": "travel",
"e": "",
"no": "setebelte",
"en": "seatbelt",
"say": "SEH-teh-bel-teh",
"hook": "Sete (seat) + belte (belt)",
"sub": "air",
"wiki": "Seat belt"
},
{
"id": "utflukt",
"cat": "travel",
"e": "",
"no": "utflukt",
"en": "excursion",
"say": "OOT-flookt",
"hook": "Ut (out) + flukt (flight)",
"sub": "stay",
"noChild": true
},
{
"id": "Går denne bussen til …?",
"cat": "travel",
"e": "",
"no": "Går denne bussen til …?",
"en": "Does this bus go to …?",
"say": "GOHR DEN-eh BOOS-en til",
"hook": "Går = goes",
"sub": "phr",
"noChild": true
},
{
"id": "motsatt",
"cat": "travel",
"e": "",
"no": "motsatt",
"en": "opposite",
"say": "MOOT-saht",
"hook": "Mot (against) + satt (set)",
"sub": "dir",
"noChild": true
},
{
"id": "vikeplikt",
"cat": "travel",
"e": "",
"no": "vikeplikt",
"en": "give way",
"say": "VEE-keh-plikt",
"hook": "Vike (yield) + plikt (duty)",
"sub": "road",
"noChild": true
},
{
"id": "konduktør",
"cat": "travel",
"e": "",
"no": "konduktør",
"en": "conductor",
"say": "kon-dook-TUHR",
"hook": "Same as \"conductor\"",
"sub": "transit",
"noChild": true
},
{
"id": "flyvertinne",
"cat": "travel",
"e": "",
"no": "flyvertinne",
"en": "flight attendant",
"say": "FLEW-ver-tin-neh",
"hook": "The traditional word for a female attendant",
"sub": "air",
"noChild": true
},
{
"id": "suvenir",
"cat": "travel",
"e": "",
"no": "suvenir",
"en": "souvenir",
"say": "soo-veh-NEER",
"hook": "Same as English",
"sub": "stay",
"noChild": true
},
{
"id": "Jeg har en reservasjon",
"cat": "travel",
"e": "",
"no": "Jeg har en reservasjon",
"en": "I have a reservation",
"say": "yay har en reh-ser-vah-SHOON",
"hook": "Same as English",
"sub": "phr",
"noChild": true
},
{
"id": "over veien",
"cat": "travel",
"e": "",
"no": "over veien",
"en": "across the road",
"say": "OH-ver VAY-en",
"hook": "Over + veien: across the way",
"sub": "dir",
"noChild": true
},
{
"id": "bremse",
"cat": "travel",
"e": "",
"no": "bremse",
"en": "brake",
"say": "BREM-seh",
"hook": "Used like: \"Trå på bremsen\" = Step on the brake.",
"sub": "road",
"noChild": true
},
{
"id": "nattog",
"cat": "travel",
"e": "",
"no": "nattog",
"en": "night train",
"say": "NAHT-tog",
"hook": "Natt (night) + tog (train)",
"sub": "transit",
"noChild": true
},
{
"id": "flytur",
"cat": "travel",
"e": "",
"no": "flytur",
"en": "flight",
"say": "FLEW-toor",
"hook": "Fly + tur (trip)",
"sub": "air",
"noChild": true
},
{
"id": "utsjekking",
"cat": "travel",
"e": "",
"no": "utsjekking",
"en": "check-out",
"say": "OOT-shek-ing",
"hook": "Ut (out) + sjekke (check)",
"sub": "stay",
"noChild": true
},
{
"id": "Kan du ta et bilde av oss?",
"cat": "travel",
"e": "",
"no": "Kan du ta et bilde av oss?",
"en": "Can you take a photo of us?",
"say": "kahn doo TAH et BIL-deh ahv OS",
"hook": "Bilde = picture",
"sub": "phr",
"noChild": true
},
{
"id": "gasspedal",
"cat": "travel",
"e": "",
"no": "gasspedal",
"en": "accelerator",
"say": "GAHS-peh-dahl",
"hook": "Gass (gas) + pedal",
"sub": "road",
"noChild": true
},
{
"id": "utland",
"cat": "travel",
"e": "",
"no": "utland",
"en": "abroad",
"say": "OOT-lahn",
"hook": "Ut (out) + land",
"sub": "air",
"noChild": true
},
{
"id": "avbestille",
"cat": "travel",
"e": "",
"no": "avbestille",
"en": "to cancel",
"say": "AHV-beh-stil-eh",
"hook": "Av (off) + bestille (book)",
"sub": "stay",
"noChild": true
},
{
"id": "Hvilken plattform?",
"cat": "travel",
"e": "",
"no": "Hvilket spor?",
"en": "Which platform?",
"say": "VIL-ket SPOOR",
"hook": "Spor = track; trains use track numbers",
"sub": "phr",
"noChild": true
},
{
"id": "fotgjenger",
"cat": "travel",
"e": "",
"no": "fotgjenger",
"en": "pedestrian",
"say": "FOOT-yeng-er",
"hook": "Fot (foot) + gjenger (goer)",
"sub": "dir",
"noChild": true
},
{
"id": "utleiebil",
"cat": "travel",
"e": "",
"no": "utleiebil",
"en": "rental car",
"say": "OOT-lay-eh-beel",
"hook": "Utleie (rental) + bil (car)",
"sub": "road",
"noChild": true
},
{
"id": "rullebane",
"cat": "travel",
"e": "",
"no": "rullebane",
"en": "runway",
"say": "ROOL-eh-bah-neh",
"hook": "Rulle (roll) + bane (track)",
"sub": "air",
"wiki": "Runway"
},
{
"id": "kampanje",
"cat": "shopping",
"e": "",
"no": "kampanje",
"en": "promotion / campaign",
"say": "kahm-PAHN-yeh",
"hook": "Same as English \"campaign\"",
"sub": "price",
"noChild": true
},
{
"id": "fiskehandel",
"cat": "shopping",
"e": "",
"no": "fiskehandel",
"en": "fishmonger",
"say": "FIS-keh-han-del",
"hook": "Fisk (fish) + handel (trade)",
"sub": "shop",
"noChild": true
},
{
"id": "returnere",
"cat": "shopping",
"e": "",
"no": "returnere",
"en": "to return",
"say": "reh-toor-NEH-reh",
"hook": "Same as English \"return\"",
"sub": "buy",
"noChild": true
},
{
"id": "Har dere den i en annen størrelse?",
"cat": "shopping",
"e": "",
"no": "Har dere den i en annen størrelse?",
"en": "Do you have it in another size?",
"say": "har DEH-reh den ee en AHN-en STUH-rel-seh",
"hook": "Annen = other",
"sub": "phr",
"noChild": true
},
{
"id": "kontaktløs",
"cat": "shopping",
"e": "",
"no": "kontaktløs",
"en": "contactless",
"say": "kon-TAHKT-luhs",
"hook": "Kontakt (contact) + løs (-less)",
"sub": "money",
"noChild": true
},
{
"id": "totalpris",
"cat": "shopping",
"e": "",
"no": "totalpris",
"en": "total price",
"say": "toh-TAHL-prees",
"hook": "Total + pris",
"sub": "price",
"noChild": true
},
{
"id": "brukt",
"cat": "shopping",
"e": "",
"no": "brukt",
"en": "second-hand",
"say": "BROOKT",
"hook": "Brukt = used",
"sub": "buy",
"noChild": true
},
{
"id": "Har du vekslepenger?",
"cat": "shopping",
"e": "",
"no": "Har du vekslepenger?",
"en": "Do you have change?",
"say": "har doo VEK-sleh-peng-er",
"hook": "Vekslepenger = change",
"sub": "phr",
"noChild": true
},
{
"id": "pinkode",
"cat": "shopping",
"e": "",
"no": "pinkode",
"en": "PIN code",
"say": "PIN-koo-deh",
"hook": "Pin + kode (code)",
"sub": "money",
"noChild": true
},
{
"id": "dyrere",
"cat": "shopping",
"e": "",
"no": "dyrere",
"en": "more expensive",
"say": "DEW-reh-reh",
"hook": "Dyr + comparative -ere",
"sub": "price",
"noChild": true
},
{
"id": "vinmonopol",
"cat": "shopping",
"e": "",
"no": "vinmonopol",
"en": "wine monopoly",
"say": "VEEN-moh-noh-pool",
"hook": "Where Norwegians buy wine and spirits",
"sub": "shop",
"noChild": true
},
{
"id": "levere",
"cat": "shopping",
"e": "",
"no": "levere",
"en": "to deliver",
"say": "leh-VEH-reh",
"hook": "Related to English \"deliver\"",
"sub": "buy",
"noChild": true
},
{
"id": "Hvor er kassen?",
"cat": "shopping",
"e": "",
"no": "Hvor er kassen?",
"en": "Where is the checkout?",
"say": "voor ayr KAH-sen",
"hook": "Kasse = checkout",
"sub": "phr",
"noChild": true
},
{
"id": "gebyr",
"cat": "shopping",
"e": "",
"no": "gebyr",
"en": "fee",
"say": "geh-BEWR",
"hook": "A fee added to a bill",
"sub": "money",
"noChild": true
},
{
"id": "prisforskjell",
"cat": "shopping",
"e": "",
"no": "prisforskjell",
"en": "price difference",
"say": "PREES-for-shel",
"hook": "Pris + forskjell (difference)",
"sub": "price",
"noChild": true
},
{
"id": "jernvarehandel",
"cat": "shopping",
"e": "",
"no": "jernvarehandel",
"en": "hardware store",
"say": "YAYRN-vah-reh-han-del",
"hook": "Jern (iron) + vare + handel",
"sub": "shop",
"noChild": true
},
{
"id": "innpakning",
"cat": "shopping",
"e": "",
"no": "innpakning",
"en": "wrapping",
"say": "IN-pahk-ning",
"hook": "Inn + pakke (pack)",
"sub": "buy",
"noChild": true
},
{
"id": "Når stenger butikken?",
"cat": "shopping",
"e": "",
"no": "Når stenger butikken?",
"en": "When does the shop close?",
"say": "NAWR STENG-er boo-TIK-en",
"hook": "Stenge = close",
"sub": "phr",
"noChild": true
},
{
"id": "kredittkort",
"cat": "shopping",
"e": "",
"no": "kredittkort",
"en": "credit card",
"say": "kreh-DIT-kort",
"hook": "Kreditt + kort (card)",
"sub": "money",
"wiki": "Credit card"
},
{
"id": "rabattkode",
"cat": "shopping",
"e": "",
"no": "rabattkode",
"en": "discount code",
"say": "rah-BAHT-koo-deh",
"hook": "Rabatt + kode",
"sub": "price",
"noChild": true
},
{
"id": "sportsbutikk",
"cat": "shopping",
"e": "",
"no": "sportsbutikk",
"en": "sports shop",
"say": "SPORTS-boo-tik",
"hook": "Sport + butikk",
"sub": "shop",
"noChild": true
},
{
"id": "Kan jeg få rabatt?",
"cat": "shopping",
"e": "",
"no": "Kan jeg få rabatt?",
"en": "Can I get a discount?",
"say": "kahn yay FAW rah-BAHT",
"hook": "Rabatt = discount",
"sub": "phr",
"noChild": true
},
{
"id": "prislapp",
"cat": "shopping",
"e": "",
"no": "prislapp",
"en": "price tag",
"say": "PREES-lahp",
"hook": "Pris + lapp (tag)",
"sub": "price",
"wiki": "Price tag"
},
{
"id": "gullsmed",
"cat": "shopping",
"e": "",
"no": "gullsmed",
"en": "goldsmith",
"say": "GOOL-smeh",
"hook": "Gull (gold) + smed (smith)",
"sub": "shop",
"noChild": true
},
{
"id": "emballasje",
"cat": "shopping",
"e": "",
"no": "emballasje",
"en": "packaging",
"say": "ahm-bah-LAH-sheh",
"hook": "From French emballage",
"sub": "buy",
"noChild": true
},
{
"id": "Jeg vil gjerne returnere denne",
"cat": "shopping",
"e": "",
"no": "Jeg vil gjerne returnere denne",
"en": "I would like to return this",
"say": "yay vil YAYR-neh reh-toor-NEH-reh DEN-eh",
"hook": "Returnere = return",
"sub": "phr",
"noChild": true
},
{
"id": "saldo",
"cat": "shopping",
"e": "",
"no": "saldo",
"en": "balance",
"say": "SAHL-doh",
"hook": "From Italian saldo",
"sub": "money",
"noChild": true
},
{
"id": "ekstrapris",
"cat": "shopping",
"e": "",
"no": "ekstrapris",
"en": "special price",
"say": "EKS-trah-prees",
"hook": "Ekstra + pris",
"sub": "price",
"noChild": true
},
{
"id": "ostebutikk",
"cat": "shopping",
"e": "",
"no": "ostebutikk",
"en": "cheese shop",
"say": "OOS-teh-boo-tik",
"hook": "Ost (cheese) + butikk",
"sub": "shop",
"noChild": true
},
{
"id": "bestilling",
"cat": "shopping",
"e": "",
"no": "bestilling",
"en": "order",
"say": "beh-STIL-ing",
"hook": "From bestille, to order",
"sub": "buy",
"noChild": true
},
{
"id": "Har dere dette i blått?",
"cat": "shopping",
"e": "",
"no": "Har dere dette i blått?",
"en": "Do you have this in blue?",
"say": "har DEH-reh DET-eh ee BLOTT",
"hook": "Blå = blue",
"sub": "phr",
"noChild": true
},
{
"id": "inkludert",
"cat": "shopping",
"e": "",
"no": "inkludert",
"en": "included",
"say": "in-kloo-DAYRT",
"hook": "Related to English \"included\"",
"sub": "price",
"noChild": true
},
{
"id": "Hvor mye blir det?",
"cat": "shopping",
"e": "",
"no": "Hvor mye blir det?",
"en": "How much does it come to?",
"say": "voor MEW-eh bleer deh",
"hook": "Bli = become",
"sub": "phr",
"noChild": true
},
{
"id": "eksklusiv",
"cat": "shopping",
"e": "",
"no": "eksklusiv",
"en": "excluding",
"say": "eks-kloo-SEEV",
"hook": "Related to English \"exclusive\"",
"sub": "price",
"noChild": true
},
{
"id": "sår hals",
"cat": "health",
"e": "",
"no": "sår hals",
"en": "sore throat",
"say": "SAWR HAHLS",
"hook": "Sår = sore",
"sub": "sick",
"noChild": true
},
{
"id": "krykker",
"cat": "health",
"e": "",
"no": "krykker",
"en": "crutches",
"say": "KREWK-er",
"hook": "Related to English \"crutch\"",
"sub": "meds",
"wiki": "Crutch"
},
{
"id": "henvisning",
"cat": "health",
"e": "",
"no": "henvisning",
"en": "referral",
"say": "HEN-vees-ning",
"hook": "From henvise, to refer",
"sub": "care",
"noChild": true
},
{
"id": "trene",
"cat": "health",
"e": "",
"no": "trene",
"en": "to exercise",
"say": "TREH-neh",
"hook": "Related to English \"train\"",
"sub": "healthy",
"noChild": true
},
{
"id": "Jeg føler meg dårlig",
"cat": "health",
"e": "",
"no": "Jeg føler meg dårlig",
"en": "I feel bad",
"say": "yay FUH-ler may DAWR-lee",
"hook": "Føle = feel",
"sub": "phr",
"noChild": true
},
{
"id": "kvalme",
"cat": "health",
"e": "",
"no": "kvalme",
"en": "nausea",
"say": "KVAHL-meh",
"hook": "The noun of kvalm",
"sub": "sick",
"noChild": true
},
{
"id": "kontaktlinser",
"cat": "health",
"e": "",
"no": "kontaktlinser",
"en": "contact lenses",
"say": "kon-TAHKT-lin-ser",
"hook": "Kontakt + linser (lenses)",
"sub": "meds",
"wiki": "Contact lens"
},
{
"id": "spesialist",
"cat": "health",
"e": "",
"no": "spesialist",
"en": "specialist",
"say": "speh-see-ah-LIST",
"hook": "Same as English",
"sub": "care",
"noChild": true
},
{
"id": "usunn",
"cat": "health",
"e": "",
"no": "usunn",
"en": "unhealthy",
"say": "OO-soon",
"hook": "U (un) + sunn",
"sub": "healthy",
"noChild": true
},
{
"id": "astma",
"cat": "health",
"e": "",
"no": "astma",
"en": "asthma",
"say": "AHST-mah",
"hook": "Same as English",
"sub": "sick",
"noChild": true
},
{
"id": "gips",
"cat": "health",
"e": "",
"no": "gips",
"en": "cast",
"say": "YIPS",
"hook": "Gips = plaster cast",
"sub": "meds",
"wiki": "Orthopedic cast"
},
{
"id": "behandling",
"cat": "health",
"e": "",
"no": "behandling",
"en": "treatment",
"say": "beh-HAND-ling",
"hook": "From behandle, to treat",
"sub": "care",
"noChild": true
},
{
"id": "vitamin",
"cat": "health",
"e": "",
"no": "vitamin",
"en": "vitamin",
"say": "vee-tah-MEEN",
"hook": "Same as English",
"sub": "healthy",
"noChild": true
},
{
"id": "Jeg er allergisk mot …",
"cat": "health",
"e": "",
"no": "Jeg er allergisk mot …",
"en": "I am allergic to …",
"say": "yay ayr ah-LER-geesk moot",
"hook": "Mot = against",
"sub": "phr",
"noChild": true
},
{
"id": "kløe",
"cat": "health",
"e": "",
"no": "kløe",
"en": "itch",
"say": "KLUH-eh",
"hook": "Used like: \"Det klør\" = It itches.",
"sub": "sick",
"noChild": true
},
{
"id": "nesedråper",
"cat": "health",
"e": "",
"no": "nesedråper",
"en": "nose drops",
"say": "NEH-seh-droh-per",
"hook": "Nese (nose) + dråper (drops)",
"sub": "meds",
"noChild": true
},
{
"id": "grønnsaker",
"cat": "health",
"e": "",
"no": "grønnsaker",
"en": "vegetables",
"say": "GRUHN-sah-ker",
"hook": "Grønn (green) + saker (things)",
"sub": "healthy",
"noChild": true
},
{
"id": "Barnet har feber",
"cat": "health",
"e": "",
"no": "Barnet har feber",
"en": "The child has a fever",
"say": "BAR-neh har FEH-ber",
"hook": "Barn = child",
"sub": "phr",
"noChild": true
},
{
"id": "hevelse",
"cat": "health",
"e": "",
"no": "hevelse",
"en": "swelling",
"say": "HEH-vel-seh",
"hook": "From heve, to rise",
"sub": "sick",
"noChild": true
},
{
"id": "reseptfri",
"cat": "health",
"e": "",
"no": "reseptfri",
"en": "over the counter",
"say": "reh-SEPT-free",
"hook": "Resept + fri (free)",
"sub": "meds",
"noChild": true
},
{
"id": "skadestue",
"cat": "health",
"e": "",
"no": "skadestue",
"en": "emergency room",
"say": "SKAH-deh-stoo-eh",
"hook": "Skade (injury) + stue (room)",
"sub": "care",
"noChild": true
},
{
"id": "Hvor gjør det vondt?",
"cat": "health",
"e": "",
"no": "Hvor gjør det vondt?",
"en": "Where does it hurt?",
"say": "voor YUHR deh VONT",
"hook": "Gjøre = do",
"sub": "phr",
"noChild": true
},
{
"id": "vitamintilskudd",
"cat": "health",
"e": "",
"no": "vitamintilskudd",
"en": "vitamin supplement",
"say": "vee-tah-MEEN-til-skood",
"hook": "Vitamin + tilskudd (supplement)",
"sub": "meds",
"noChild": true
},
{
"id": "øyelege",
"cat": "health",
"e": "",
"no": "øyelege",
"en": "eye doctor",
"say": "UH-yeh-leh-geh",
"hook": "Øye (eye) + lege",
"sub": "care",
"noChild": true
},
{
"id": "Jeg har tatt medisin",
"cat": "health",
"e": "",
"no": "Jeg har tatt medisin",
"en": "I have taken medicine",
"say": "yay har TAHT meh-dee-SEEN",
"hook": "Ta = take",
"sub": "phr",
"noChild": true
},
{
"id": "tran",
"cat": "health",
"e": "",
"no": "tran",
"en": "cod liver oil",
"say": "TRAHN",
"hook": "A Norwegian childhood classic",
"sub": "meds",
"noChild": true
},
{
"id": "vaksinering",
"cat": "health",
"e": "",
"no": "vaksinering",
"en": "vaccination",
"say": "vahk-see-NEH-ring",
"hook": "From vaksine",
"sub": "care",
"noChild": true
},
{
"id": "hygiene",
"cat": "health",
"e": "",
"no": "hygiene",
"en": "hygiene",
"say": "hew-gee-EH-neh",
"hook": "Same as English",
"sub": "healthy",
"noChild": true
},
{
"id": "Det går bedre",
"cat": "health",
"e": "",
"no": "Det går bedre",
"en": "It is getting better",
"say": "deh GOHR BED-reh",
"hook": "Bedre = better",
"sub": "phr",
"noChild": true
},
{
"id": "sykdom",
"cat": "health",
"e": "",
"no": "sykdom",
"en": "illness",
"say": "SEWK-dom",
"hook": "Syk (sick) + dom",
"sub": "sick",
"noChild": true
},
{
"id": "smertestillende tablett",
"cat": "health",
"e": "",
"no": "smertestillende tablett",
"en": "painkiller tablet",
"say": "SMAYR-teh-stil-eh-neh tah-BLET",
"hook": "Smertestillende + tablett",
"sub": "meds",
"noChild": true
},
{
"id": "ventetid",
"cat": "health",
"e": "",
"no": "ventetid",
"en": "waiting time",
"say": "VEN-teh-teed",
"hook": "Vente (wait) + tid (time)",
"sub": "care",
"noChild": true
},
{
"id": "avslapning",
"cat": "health",
"e": "",
"no": "avslapning",
"en": "relaxation",
"say": "AHV-slahp-ning",
"hook": "From avslappet, relaxed",
"sub": "healthy",
"noChild": true
},
{
"id": "Gjør det vondt?",
"cat": "health",
"e": "",
"no": "Gjør det vondt?",
"en": "Does it hurt?",
"say": "YUHR deh VONT",
"hook": "Gjøre = do",
"sub": "phr",
"noChild": true
},
{
"id": "tusjer",
"cat": "school",
"e": "",
"no": "tusjer",
"en": "markers",
"say": "TOO-sher",
"hook": "Plural of tusj",
"sub": "supplies",
"wiki": "Marker pen"
},
{
"id": "matte",
"cat": "school",
"e": "",
"no": "matte",
"en": "maths",
"say": "MAH-teh",
"hook": "Short for matematikk",
"sub": "class",
"noChild": true
},
{
"id": "team",
"cat": "school",
"e": "",
"no": "team",
"en": "team",
"say": "TEEM",
"hook": "Same as English",
"sub": "work",
"noChild": true
},
{
"id": "Jeg skal på skolen",
"cat": "school",
"e": "",
"no": "Jeg skal på skolen",
"en": "I am going to school",
"say": "yay SKAHL paw SKOO-len",
"hook": "Skal = will, am going to",
"sub": "phr",
"noChild": true
},
{
"id": "notatblokk",
"cat": "school",
"e": "",
"no": "notatblokk",
"en": "notepad",
"say": "noh-TAHT-blok",
"hook": "Notat (note) + blokk (pad)",
"sub": "supplies",
"wiki": "Notepad"
},
{
"id": "kunst og håndverk",
"cat": "school",
"e": "",
"no": "kunst og håndverk",
"en": "arts and crafts",
"say": "KOONST oh HON-vayrk",
"hook": "Kunst (art) + håndverk (craft)",
"sub": "class",
"noChild": true
},
{
"id": "veileder",
"cat": "school",
"e": "",
"no": "veileder",
"en": "advisor",
"say": "VAY-leh-der",
"hook": "Vei (way) + leder (leader)",
"sub": "career",
"noChild": true
},
{
"id": "Har du gjort leksene?",
"cat": "school",
"e": "",
"no": "Har du gjort leksene?",
"en": "Have you done your homework?",
"say": "har doo YORT LEK-seh-neh",
"hook": "Lekse = homework",
"sub": "phr",
"noChild": true
},
{
"id": "tegnepapir",
"cat": "school",
"e": "",
"no": "tegnepapir",
"en": "drawing paper",
"say": "TAY-neh-pah-peer",
"hook": "Tegne (draw) + papir",
"sub": "supplies",
"noChild": true
},
{
"id": "gym",
"cat": "school",
"e": "",
"no": "gym",
"en": "PE",
"say": "YEWM",
"hook": "Short for gymnastikk",
"sub": "class",
"noChild": true
},
{
"id": "pugge",
"cat": "school",
"e": "",
"no": "pugge",
"en": "to cram",
"say": "POO-geh",
"hook": "What you do before a test",
"sub": "learn",
"noChild": true
},
{
"id": "tekniker",
"cat": "school",
"e": "",
"no": "tekniker",
"en": "technician",
"say": "TEK-nee-ker",
"hook": "From teknikk, technique",
"sub": "career",
"noChild": true
},
{
"id": "Jeg har møte",
"cat": "school",
"e": "",
"no": "Jeg har møte",
"en": "I have a meeting",
"say": "yay har MUH-teh",
"hook": "Møte = meeting",
"sub": "phr",
"noChild": true
},
{
"id": "gymtøy",
"cat": "school",
"e": "",
"no": "gymtøy",
"en": "PE clothes",
"say": "YEWM-toy",
"hook": "Gym + tøy (clothes)",
"sub": "supplies",
"noChild": true
},
{
"id": "lesing",
"cat": "school",
"e": "",
"no": "lesing",
"en": "reading",
"say": "LEH-sing",
"hook": "From lese, to read",
"sub": "class",
"noChild": true
},
{
"id": "vurdering",
"cat": "school",
"e": "",
"no": "vurdering",
"en": "assessment",
"say": "VOOR-deh-ring",
"hook": "From verdi, value",
"sub": "learn",
"noChild": true
},
{
"id": "Jeg har fri i dag",
"cat": "school",
"e": "",
"no": "Jeg har fri i dag",
"en": "I am off today",
"say": "yay har FREE ee DAH",
"hook": "Fri = free, off",
"sub": "phr",
"noChild": true
},
{
"id": "drikkeflaske",
"cat": "school",
"e": "",
"no": "drikkeflaske",
"en": "water bottle",
"say": "DRIK-eh-flahs-keh",
"hook": "Drikke (drink) + flaske (bottle)",
"sub": "supplies",
"wiki": "Water bottle"
},
{
"id": "skriving",
"cat": "school",
"e": "",
"no": "skriving",
"en": "writing",
"say": "SKREE-ving",
"hook": "From skrive, to write",
"sub": "class",
"noChild": true
},
{
"id": "leksehjelp",
"cat": "school",
"e": "",
"no": "leksehjelp",
"en": "homework help",
"say": "LEK-seh-yelp",
"hook": "Lekse + hjelp (help)",
"sub": "learn",
"noChild": true
},
{
"id": "lagerarbeider",
"cat": "school",
"e": "",
"no": "lagerarbeider",
"en": "warehouse worker",
"say": "LAH-ger-ar-bay-der",
"hook": "Lager + arbeider",
"sub": "career",
"noChild": true
},
{
"id": "Jeg tar ferie",
"cat": "school",
"e": "",
"no": "Jeg tar ferie",
"en": "I am taking a holiday",
"say": "yay tar FEH-ree-eh",
"hook": "Ferie = holiday",
"sub": "phr",
"noChild": true
},
{
"id": "lesebok",
"cat": "school",
"e": "",
"no": "lesebok",
"en": "reader",
"say": "LEH-seh-book",
"hook": "Lese (read) + bok (book)",
"sub": "supplies",
"noChild": true
},
{
"id": "SFO",
"cat": "school",
"e": "",
"no": "SFO",
"en": "after-school club",
"say": "ES-ef-OH",
"hook": "Short for skolefritidsordning",
"sub": "class",
"noChild": true
},
{
"id": "innlevering",
"cat": "school",
"e": "",
"no": "innlevering",
"en": "handing in",
"say": "IN-leh-veh-ring",
"hook": "Inn + levere (deliver)",
"sub": "learn",
"noChild": true
},
{
"id": "sikkerhetsvakt",
"cat": "school",
"e": "",
"no": "sikkerhetsvakt",
"en": "security guard",
"say": "SIK-er-hets-vahkt",
"hook": "Sikkerhet + vakt (guard)",
"sub": "career",
"noChild": true
},
{
"id": "Skolen begynner klokken åtte",
"cat": "school",
"e": "",
"no": "Skolen begynner klokken åtte",
"en": "School starts at eight",
"say": "SKOO-len beh-YEN-er KLOK-en OT-eh",
"hook": "Begynne = begin",
"sub": "phr",
"noChild": true
},
{
"id": "tegneblokk",
"cat": "school",
"e": "",
"no": "tegneblokk",
"en": "sketchbook",
"say": "TAY-neh-blok",
"hook": "Tegne (draw) + blokk (pad)",
"sub": "supplies",
"noChild": true
},
{
"id": "vitnemål",
"cat": "school",
"e": "",
"no": "vitnemål",
"en": "diploma",
"say": "VIT-neh-mawl",
"hook": "Related to \"witness\"",
"sub": "class",
"noChild": true
},
{
"id": "forelesning",
"cat": "school",
"e": "",
"no": "forelesning",
"en": "lecture",
"say": "FOR-eh-les-ning",
"hook": "Fore (before) + lese (read)",
"sub": "learn",
"noChild": true
},
{
"id": "konsulent",
"cat": "school",
"e": "",
"no": "konsulent",
"en": "consultant",
"say": "kon-soo-LENT",
"hook": "Same as English",
"sub": "career",
"noChild": true
},
{
"id": "Jeg studerer …",
"cat": "school",
"e": "",
"no": "Jeg studerer …",
"en": "I study …",
"say": "yay stoo-DEH-rer",
"hook": "Studere = study",
"sub": "phr",
"noChild": true
},
{
"id": "hullemaskin",
"cat": "school",
"e": "",
"no": "hullemaskin",
"en": "hole punch",
"say": "HOOL-eh-mah-sheen",
"hook": "Hull (hole) + maskin",
"sub": "supplies",
"noChild": true
},
{
"id": "whiteboard",
"cat": "school",
"e": "",
"no": "whiteboard",
"en": "whiteboard",
"say": "WITE-bord",
"hook": "Same as English",
"sub": "class",
"wiki": "Whiteboard"
},
{
"id": "fusk",
"cat": "school",
"e": "",
"no": "fusk",
"en": "cheating",
"say": "FOOSK",
"hook": "Fusk = cheat",
"sub": "learn",
"noChild": true
},
{
"id": "analytiker",
"cat": "school",
"e": "",
"no": "analytiker",
"en": "analyst",
"say": "ah-nah-LEW-tee-ker",
"hook": "From analyse",
"sub": "career",
"noChild": true
},
{
"id": "brøk",
"cat": "numbers",
"e": "",
"no": "brøk",
"en": "fraction",
"say": "BRUHK",
"hook": "Related to English \"break\"",
"sub": "tall",
"noChild": true
},
{
"id": "ukedag",
"cat": "numbers",
"e": "",
"no": "ukedag",
"en": "day of the week",
"say": "EW-keh-dahg",
"hook": "Uke (week) + dag (day)",
"sub": "uke",
"noChild": true
},
{
"id": "kvart over",
"cat": "numbers",
"e": "",
"no": "kvart over",
"en": "quarter past",
"say": "KVART OH-ver",
"hook": "Kvart + over (past)",
"sub": "klokke",
"noChild": true
},
{
"id": "prosent",
"cat": "numbers",
"e": "",
"no": "prosent",
"en": "percent",
"say": "proh-SENT",
"hook": "Same as English",
"sub": "tall",
"noChild": true
},
{
"id": "hverdag",
"cat": "numbers",
"e": "",
"no": "hverdag",
"en": "weekday",
"say": "VAYR-dahg",
"hook": "Hver + dag: an ordinary day",
"sub": "uke",
"noChild": true
},
{
"id": "sommerferie",
"cat": "numbers",
"e": "",
"no": "sommerferie",
"en": "summer holiday",
"say": "SOM-er-feh-ree-eh",
"hook": "Sommer + ferie",
"sub": "mnd",
"noChild": true
},
{
"id": "kvart på",
"cat": "numbers",
"e": "",
"no": "kvart på",
"en": "quarter to",
"say": "KVART paw",
"hook": "Kvart + på (to)",
"sub": "klokke",
"noChild": true
},
{
"id": "pluss",
"cat": "numbers",
"e": "",
"no": "pluss",
"en": "plus",
"say": "PLOOS",
"hook": "Same as English",
"sub": "tall",
"noChild": true
},
{
"id": "mest",
"cat": "numbers",
"e": "",
"no": "mest",
"en": "most",
"say": "MEST",
"hook": "Related to English \"most\"",
"sub": "rekke",
"noChild": true
},
{
"id": "i overmorgen",
"cat": "numbers",
"e": "",
"no": "i overmorgen",
"en": "day after tomorrow",
"say": "ee OH-ver-mor-en",
"hook": "Over (beyond) + morgen",
"sub": "uke",
"noChild": true
},
{
"id": "ti over",
"cat": "numbers",
"e": "",
"no": "ti over",
"en": "ten past",
"say": "TEE OH-ver",
"hook": "Ti (ten) + over (past)",
"sub": "klokke",
"noChild": true
},
{
"id": "minus",
"cat": "numbers",
"e": "",
"no": "minus",
"en": "minus",
"say": "MEE-noos",
"hook": "Same as English",
"sub": "tall",
"noChild": true
},
{
"id": "minst",
"cat": "numbers",
"e": "",
"no": "minst",
"en": "least",
"say": "MINST",
"hook": "Minst = least; mest = most",
"sub": "rekke",
"noChild": true
},
{
"id": "i forgårs",
"cat": "numbers",
"e": "",
"no": "i forgårs",
"en": "day before yesterday",
"say": "ee FOR-gohrs",
"hook": "For + går",
"sub": "uke",
"noChild": true
},
{
"id": "fem på",
"cat": "numbers",
"e": "",
"no": "fem på",
"en": "five to",
"say": "FEM paw",
"hook": "Fem (five) + på (to)",
"sub": "klokke",
"noChild": true
},
{
"id": "ganger",
"cat": "numbers",
"e": "",
"no": "ganger",
"en": "times",
"say": "GAHNG-er",
"hook": "Gang = time, occasion",
"sub": "tall",
"noChild": true
},
{
"id": "for mye",
"cat": "numbers",
"e": "",
"no": "for mye",
"en": "too much",
"say": "for MEW-eh",
"hook": "For = too, mye = much",
"sub": "rekke",
"noChild": true
},
{
"id": "i helgen",
"cat": "numbers",
"e": "",
"no": "i helgen",
"en": "this weekend",
"say": "ee HEL-gen",
"hook": "I + helgen (the weekend)",
"sub": "uke",
"noChild": true
},
{
"id": "sent",
"cat": "numbers",
"e": "",
"no": "sent",
"en": "late",
"say": "SENT",
"hook": "Used like: \"Det er sent\" = It is late.",
"sub": "klokke",
"noChild": true
},
{
"id": "fremtid",
"cat": "numbers",
"e": "",
"no": "fremtid",
"en": "future",
"say": "FREM-teed",
"hook": "Frem (forward) + tid (time)",
"sub": "tid",
"noChild": true
},
{
"id": "delt på",
"cat": "numbers",
"e": "",
"no": "delt på",
"en": "divided by",
"say": "DELT paw",
"hook": "Dele = divide",
"sub": "tall",
"noChild": true
},
{
"id": "for lite",
"cat": "numbers",
"e": "",
"no": "for lite",
"en": "too little",
"say": "for LEE-teh",
"hook": "For = too, lite = little",
"sub": "rekke",
"noChild": true
},
{
"id": "forrige uke",
"cat": "numbers",
"e": "",
"no": "forrige uke",
"en": "last week",
"say": "FOR-ee-geh EW-keh",
"hook": "Forrige = previous",
"sub": "uke",
"noChild": true
},
{
"id": "høstferie",
"cat": "numbers",
"e": "",
"no": "høstferie",
"en": "autumn break",
"say": "HUHST-feh-ree-eh",
"hook": "Høst + ferie",
"sub": "mnd",
"noChild": true
},
{
"id": "presis",
"cat": "numbers",
"e": "",
"no": "presis",
"en": "exactly",
"say": "preh-SEES",
"hook": "Related to English \"precise\"",
"sub": "klokke",
"noChild": true
},
{
"id": "fortid",
"cat": "numbers",
"e": "",
"no": "fortid",
"en": "past",
"say": "FOR-teed",
"hook": "For + tid",
"sub": "tid",
"noChild": true
},
{
"id": "lik",
"cat": "numbers",
"e": "",
"no": "lik",
"en": "equals",
"say": "LEEK",
"hook": "Related to English \"like\"",
"sub": "tall",
"noChild": true
},
{
"id": "neste uke",
"cat": "numbers",
"e": "",
"no": "neste uke",
"en": "next week",
"say": "NES-teh EW-keh",
"hook": "Neste = next",
"sub": "uke",
"noChild": true
},
{
"id": "i vår",
"cat": "numbers",
"e": "",
"no": "i vår",
"en": "this spring",
"say": "ee VAWR",
"hook": "I + vår",
"sub": "mnd",
"noChild": true
}
];
GROW5K.forEach(w => WORDS.push(w));
window.GROW_CHAPTERS = {"first": ["describe", "small", "talk"], "home": ["cooking", "looks"], "out": ["restaurant", "city", "emergency", "media"], "free": ["hobbies", "music", "holidays"]};

// ---------- ONE CARD PER MEANING (2026-12-10) ----------
// Spelling variants and near-twins showed as two cards with the same English. Keep the common one.
(function () {
  const DROP = new Set(["nistepakke", "vanningskanne", "øyebryn", "rett frem", "utleiebil", "storfekjøtt", "skorstein", "baguett", "hvalp", "ørelapp", "dette er min sønn", "dette er min kone", "flyreise", "kreditkort", "skadestue"]);
  // Different words that only looked the same in English (Norwegian only: other languages translated the old English)
  const EN_NO = { kjele: "kettle, saucepan", kamin: "wood stove", mageknapp: "belly button (kids' word)", avgift: "duty, tax", salg: "selling, sales", utsalg: "sale (discounts)", trening: "training, workout", mosjon: "exercise, keeping fit", spett: "digging bar", saft: "fruit cordial", piggsvin: "porcupine", garderobe: "cloakroom, coat closet", "pass på": "look after, keep an eye on", sål: "sole (of a shoe)", fotsåle: "sole (of the foot)", sete: "seat (in a car, bike…)", sitteplass: "a seat, a place to sit", "vondt i halsen": "my throat hurts", notatblokk: "notepad", skriveblokk: "writing pad" };
  const NO_ONLY = new Set(["avgift", "kjele", "kamin", "mageknapp", "spett", "saft", "piggsvin", "garderobe", "pass på", "sål", "sitteplass", "vondt i halsen", "skriveblokk", "salg", "mosjon"]);
  for (let i = WORDS.length - 1; i >= 0; i--) {
    const w = WORDS[i];
    if (DROP.has(w.no) || (LANG !== "no" && NO_ONLY.has(w.no))) { WORDS.splice(i, 1); continue; }
    if (LANG === "no" && EN_NO[w.no]) w.en = EN_NO[w.no];
  }
})();

// ---------- EVERYDAY SENTENCES (v97): short real sentences in beginner-course order, for Build a sentence ----------
CATS.splice(CATS.findIndex(c => c.id === "phrases") + 1, 0, { id: "sentences", e: "🗨️", no: "Hverdagssetninger", en: "Everyday sentences", desc: "Short, real sentences you will say every day, from hello to because.", noChild: true });
SUBS.sentences = [{"id": "hello", "no": "Hei og hvem", "en": "Hello & who I am"}, {"id": "meals", "no": "Familie og mat", "en": "Family & meals"}, {"id": "day", "no": "Dagen og været", "en": "My day & the weather"}, {"id": "out", "no": "Ute og i butikken", "en": "Out & shopping"}, {"id": "fun", "no": "Følelser og lek", "en": "Feelings & play"}, {"id": "long", "no": "Lengre setninger", "en": "Longer sentences"}];
WORDS.push(...[{"id": "s:Jeg heter Anna.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Jeg heter Anna.", "en": "My name is Anna.", "hook": "\"heter\" means \"is called\"; Norwegians say \"I am called Anna\".", "noChild": true}, {"id": "s:Hva heter du?", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Hva heter du?", "en": "What's your name?", "hook": "In a question the verb comes before \"du\": heter du.", "noChild": true}, {"id": "s:Hei, hyggelig å møte deg.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Hei, hyggelig å møte deg.", "en": "Hi, nice to meet you.", "hook": "\"å\" before a verb works like English \"to\": å møte = to meet.", "noChild": true}, {"id": "s:Jeg bor i Norge.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Jeg bor i Norge.", "en": "I live in Norway.", "hook": "\"bor\" is the same for I, you, he and she. No changes.", "noChild": true}, {"id": "s:Hvordan har du det?", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Hvordan har du det?", "en": "How are you?", "hook": "Word for word it is \"How have you it?\"", "noChild": true}, {"id": "s:Jeg har det bra.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Jeg har det bra.", "en": "I'm doing well.", "hook": "\"har det bra\" = have it good. Same words as in \"ha det bra\".", "noChild": true}, {"id": "s:Takk, jeg har det fint.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Takk, jeg har det fint.", "en": "Thanks, I'm doing fine.", "hook": "\"fint\" = fine or nice; \"takk\" = thanks.", "noChild": true}, {"id": "s:Ja, det stemmer.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Ja, det stemmer.", "en": "Yes, that's right.", "hook": "\"ja\" sounds like English \"yah\"; \"stemmer\" = is correct.", "noChild": true}, {"id": "s:Nei, det er ikke sant.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Nei, det er ikke sant.", "en": "No, that's not true.", "hook": "\"ikke\" (not) goes right after the verb.", "noChild": true}, {"id": "s:Jeg forstår ikke.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Jeg forstår ikke.", "en": "I don't understand.", "hook": "\"forstår\" = understand. \"ikke\" comes after the verb again.", "noChild": true}, {"id": "s:Kan du si det igjen?", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Kan du si det igjen?", "en": "Can you say it again?", "hook": "\"igjen\" = again; \"gj\" sounds like an English \"y\".", "noChild": true}, {"id": "s:Jeg snakker litt norsk.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Jeg snakker litt norsk.", "en": "I speak a little Norwegian.", "hook": "\"litt\" = a little. Language names have no capital: norsk.", "noChild": true}, {"id": "s:Kan du hjelpe meg?", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Kan du hjelpe meg?", "en": "Can you help me?", "hook": "\"hjelpe\" = help; \"hj\" sounds like \"y\", so YEL-peh.", "noChild": true}, {"id": "s:Takk for hjelpen.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Takk for hjelpen.", "en": "Thanks for the help.", "hook": "\"hjelp\" = help; \"hj\" sounds like \"y\"; -en = \"the\".", "noChild": true}, {"id": "s:Det var så lite.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Det var så lite.", "en": "You're welcome.", "hook": "Said after \"takk\"; literally \"it was so little\".", "noChild": true}, {"id": "s:Unnskyld, jeg tok feil.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Unnskyld, jeg tok feil.", "en": "Sorry, I made a mistake.", "hook": "\"unnskyld\" means both \"sorry\" and \"excuse me\".", "noChild": true}, {"id": "s:Ha en fin dag!", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Ha en fin dag!", "en": "Have a nice day!", "hook": "\"ha\" = have; \"fin\" = nice; \"dag\" = day.", "noChild": true}, {"id": "s:Ha det bra!", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Ha det bra!", "en": "Goodbye! Take care!", "hook": "Literally \"have it good\". Very common way to say bye.", "noChild": true}, {"id": "s:Vi ses i morgen!", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Vi ses i morgen!", "en": "See you tomorrow!", "hook": "\"ses\" = see each other; the -s ending means \"each other\".", "noChild": true}, {"id": "s:Jeg er åtte år gammel.", "cat": "sentences", "sub": "hello", "e": "🗨️", "no": "Jeg er åtte år gammel.", "en": "I am eight years old.", "hook": "Norwegians say \"I am eight years old\"; \"gammel\" = old.", "noChild": true}, {"id": "s:Dette er mamma.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Dette er mamma.", "en": "This is Mom.", "hook": "\"dette\" = this; \"mamma\" has a short a and double m.", "noChild": true}, {"id": "s:Pappa er hjemme.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Pappa er hjemme.", "en": "Dad is home.", "hook": "\"hjemme\" = at home. \"hjem\" = going home.", "noChild": true}, {"id": "s:Jeg har en bror.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Jeg har en bror.", "en": "I have a brother.", "hook": "\"bror\" = brother; \"en\" is \"a\" for most family words.", "noChild": true}, {"id": "s:Hun har en søster.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Hun har en søster.", "en": "She has a sister.", "hook": "\"ø\" sounds like the \"u\" in English \"fur\".", "noChild": true}, {"id": "s:Bestemor bor i et hus.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Bestemor bor i et hus.", "en": "Grandma lives in a house.", "hook": "\"bestemor\" = best + mother. \"et hus\" = a house.", "noChild": true}, {"id": "s:Vi har en katt.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Vi har en katt.", "en": "We have a cat.", "hook": "\"katt\" has double t, so the a is short.", "noChild": true}, {"id": "s:Hunden sover i stua.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Hunden sover i stua.", "en": "The dog sleeps in the living room.", "hook": "The ending -en means \"the\": hund becomes hunden.", "noChild": true}, {"id": "s:Det er mat på bordet.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Det er mat på bordet.", "en": "There is food on the table.", "hook": "\"bordet\" = the table; the d is silent.", "noChild": true}, {"id": "s:Jeg er sulten.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Jeg er sulten.", "en": "I am hungry.", "hook": "Norwegian says \"I am hungry\" with \"er\" (is), like English.", "noChild": true}, {"id": "s:Jeg er tørst.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Jeg er tørst.", "en": "I am thirsty.", "hook": "\"tørst\" has the \"ø\" sound, like \"u\" in \"fur\".", "noChild": true}, {"id": "s:Kan jeg få vann?", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Kan jeg få vann?", "en": "Can I have some water?", "hook": "\"få\" = get. \"Kan jeg få\" is the polite way to ask.", "noChild": true}, {"id": "s:Vil du ha melk?", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Vil du ha melk?", "en": "Do you want milk?", "hook": "\"vil ... ha\" = want to have.", "noChild": true}, {"id": "s:Jeg vil ha brød.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Jeg vil ha brød.", "en": "I want bread.", "hook": "\"brød\" ends in a silent d.", "noChild": true}, {"id": "s:Maten er god.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Maten er god.", "en": "The food is good.", "hook": "\"god\" has a silent d and sounds like \"goo\".", "noChild": true}, {"id": "s:Takk for maten!", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Takk for maten!", "en": "Thanks for the meal!", "hook": "Norwegians say this at the end of a meal.", "noChild": true}, {"id": "s:Vil du ha mer?", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Vil du ha mer?", "en": "Do you want more?", "hook": "\"mer\" = more. Same \"vil du ha\" pattern.", "noChild": true}, {"id": "s:Jeg drikker te.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Jeg drikker te.", "en": "I drink tea.", "hook": "Present tense: \"drikker\" covers both \"drink\" and \"am drinking\".", "noChild": true}, {"id": "s:Barna spiser frokost.", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Barna spiser frokost.", "en": "The children eat breakfast.", "hook": "\"barn\" = child; \"barna\" = the children.", "noChild": true}, {"id": "s:Middagen er klar!", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Middagen er klar!", "en": "Dinner is ready!", "hook": "\"middag\" = dinner; \"klar\" = ready; -en = the.", "noChild": true}, {"id": "s:Kan du gi meg saltet?", "cat": "sentences", "sub": "meals", "e": "🗨️", "no": "Kan du gi meg saltet?", "en": "Can you pass me the salt?", "hook": "\"gi\" = give; \"meg\" = me. Literally \"give me the salt\".", "noChild": true}, {"id": "s:Jeg står opp klokka sju.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Jeg står opp klokka sju.", "en": "I get up at seven.", "hook": "\"står opp\" = stand up; \"sju\" starts with a \"sh\" sound.", "noChild": true}, {"id": "s:Klokka er åtte.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Klokka er åtte.", "en": "It is eight o'clock.", "hook": "\"klokka\" = the clock; it is how you give the time.", "noChild": true}, {"id": "s:Hva er klokka?", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Hva er klokka?", "en": "What time is it?", "hook": "Literally \"What is the clock?\"", "noChild": true}, {"id": "s:Jeg pusser tennene.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Jeg pusser tennene.", "en": "I brush my teeth.", "hook": "\"pusser\" really means \"polishes\". \"tennene\" = the teeth.", "noChild": true}, {"id": "s:Vi går på skolen.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Vi går på skolen.", "en": "We go to school.", "hook": "\"går\" = go or walk; \"på\" literally means \"on\".", "noChild": true}, {"id": "s:Barna leker ute.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Barna leker ute.", "en": "The children are playing outside.", "hook": "\"ute\" = outside, where you already are.", "noChild": true}, {"id": "s:Jeg tar bussen hjem.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Jeg tar bussen hjem.", "en": "I take the bus home.", "hook": "\"hjem\" = (going) home; \"hjemme\" = at home.", "noChild": true}, {"id": "s:Pappa lager middag.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Pappa lager middag.", "en": "Dad is making dinner.", "hook": "\"lager\" = makes; \"lage mat\" = to cook.", "noChild": true}, {"id": "s:Vi leser en bok før leggetid.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Vi leser en bok før leggetid.", "en": "We read a book before bedtime.", "hook": "\"før\" = before; \"leggetid\" = laying-time, bedtime.", "noChild": true}, {"id": "s:Jeg går og legger meg nå.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Jeg går og legger meg nå.", "en": "I am going to bed now.", "hook": "\"legger meg\" = lay myself down; \"nå\" = now.", "noChild": true}, {"id": "s:God natt, sov godt!", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "God natt, sov godt!", "en": "Good night, sleep well!", "hook": "\"natt\" = night; \"sov\" = sleep; \"godt\" = well.", "noChild": true}, {"id": "s:Det regner i dag.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Det regner i dag.", "en": "It is raining today.", "hook": "\"i dag\" = today, literally \"in day\".", "noChild": true}, {"id": "s:Solen skinner i dag.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Solen skinner i dag.", "en": "The sun is shining today.", "hook": "\"sk\" before i sounds like \"sh\": skinner = SHIN-ner.", "noChild": true}, {"id": "s:Det snør ute.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Det snør ute.", "en": "It is snowing outside.", "hook": "\"snø\" = snow; the verb is \"snør\".", "noChild": true}, {"id": "s:Det er kaldt i dag.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Det er kaldt i dag.", "en": "It is cold today.", "hook": "\"kaldt\" = cold; the l is short and the d is silent.", "noChild": true}, {"id": "s:Er det varmt ute?", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Er det varmt ute?", "en": "Is it warm outside?", "hook": "Questions put the verb first: \"Er det\".", "noChild": true}, {"id": "s:Det blåser mye i dag.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Det blåser mye i dag.", "en": "It is very windy today.", "hook": "\"blåser\" = blows; \"mye\" = a lot.", "noChild": true}, {"id": "s:I dag er det mandag.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "I dag er det mandag.", "en": "Today is Monday.", "hook": "Days of the week start with a small letter: mandag.", "noChild": true}, {"id": "s:Jeg har fri i morgen.", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Jeg har fri i morgen.", "en": "I am off tomorrow.", "hook": "\"fri\" = free; \"i morgen\" = tomorrow.", "noChild": true}, {"id": "s:Hva skal du gjøre i morgen?", "cat": "sentences", "sub": "day", "e": "🗨️", "no": "Hva skal du gjøre i morgen?", "en": "What are you doing tomorrow?", "hook": "\"skal\" = will or going to; \"gjøre\" = do, with \"gj\" like \"y\".", "noChild": true}, {"id": "s:Hvor er butikken?", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Hvor er butikken?", "en": "Where is the shop?", "hook": "\"hvor\" = where; \"hv\" sounds like \"v\".", "noChild": true}, {"id": "s:Butikken ligger der borte.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Butikken ligger der borte.", "en": "The shop is over there.", "hook": "\"ligger\" = lies; it is used for where places are.", "noChild": true}, {"id": "s:Hvor bor du?", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Hvor bor du?", "en": "Where do you live?", "hook": "Same verb \"bor\" as before; question word first, then the verb.", "noChild": true}, {"id": "s:Jeg skal til byen.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Jeg skal til byen.", "en": "I am going to town.", "hook": "\"til\" = to; \"by\" = town or city; -en = the.", "noChild": true}, {"id": "s:Gå rett fram.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Gå rett fram.", "en": "Go straight ahead.", "hook": "\"rett\" = straight; \"fram\" = forward.", "noChild": true}, {"id": "s:Ta til venstre ved lyskrysset.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Ta til venstre ved lyskrysset.", "en": "Turn left at the traffic lights.", "hook": "\"lyskryss\" = light + crossing: the traffic-light junction.", "noChild": true}, {"id": "s:Er det langt herfra?", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Er det langt herfra?", "en": "Is it far from here?", "hook": "\"herfra\" = her (here) + fra (from).", "noChild": true}, {"id": "s:Hvor mye koster det?", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Hvor mye koster det?", "en": "How much does it cost?", "hook": "\"mye\" = much; \"koster\" = costs.", "noChild": true}, {"id": "s:Det koster tjue kroner.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Det koster tjue kroner.", "en": "It costs twenty kroner.", "hook": "\"krone\" is one, \"kroner\" is many; \"tjue\" = twenty.", "noChild": true}, {"id": "s:Jeg skal kjøpe brød.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Jeg skal kjøpe brød.", "en": "I am going to buy bread.", "hook": "\"kjøpe\" = buy; \"kj\" is a soft \"ch\" sound.", "noChild": true}, {"id": "s:Har dere epler?", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Har dere epler?", "en": "Do you have apples?", "hook": "\"dere\" = you (more than one person, or a shop's staff).", "noChild": true}, {"id": "s:Jeg tar denne, takk.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Jeg tar denne, takk.", "en": "I'll take this one, thanks.", "hook": "\"tar\" = take; \"denne\" = this one.", "noChild": true}, {"id": "s:Kan jeg betale med kort?", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Kan jeg betale med kort?", "en": "Can I pay by card?", "hook": "\"betale\" = pay; \"med\" = with.", "noChild": true}, {"id": "s:Her er pengene dine.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Her er pengene dine.", "en": "Here is your money.", "hook": "\"penger\" (money) is always plural in Norwegian.", "noChild": true}, {"id": "s:Vi tar bussen til sentrum.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Vi tar bussen til sentrum.", "en": "We take the bus to the city centre.", "hook": "\"sentrum\" = city centre; \"tar\" = take.", "noChild": true}, {"id": "s:Toget går om ti minutter.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Toget går om ti minutter.", "en": "The train leaves in ten minutes.", "hook": "\"går\" = goes, also for leaving; \"om\" = in (time).", "noChild": true}, {"id": "s:Hvor er toalettet?", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Hvor er toalettet?", "en": "Where is the toilet?", "hook": "\"toalettet\" = the toilet; -et = the.", "noChild": true}, {"id": "s:Barnehagen er ved siden av huset.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Barnehagen er ved siden av huset.", "en": "The kindergarten is next to the house.", "hook": "\"barnehage\" = children + garden.", "noChild": true}, {"id": "s:Jeg sykler til skolen.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Jeg sykler til skolen.", "en": "I cycle to school.", "hook": "\"sykler\" comes from \"sykkel\" = bicycle.", "noChild": true}, {"id": "s:Vi går til parken.", "cat": "sentences", "sub": "out", "e": "🗨️", "no": "Vi går til parken.", "en": "We walk to the park.", "hook": "\"gå\" means both go and walk.", "noChild": true}, {"id": "s:Jeg er glad i deg.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg er glad i deg.", "en": "I love you.", "hook": "Literally \"I am glad in you\"; used for family and friends.", "noChild": true}, {"id": "s:Jeg er veldig glad.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg er veldig glad.", "en": "I am very happy.", "hook": "\"veldig\" = very; \"glad\" = happy.", "noChild": true}, {"id": "s:Jeg er trist i dag.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg er trist i dag.", "en": "I am sad today.", "hook": "\"trist\" = sad, like \"triste\" in French and Spanish.", "noChild": true}, {"id": "s:Er du sint?", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Er du sint?", "en": "Are you angry?", "hook": "\"sint\" = angry; the question starts with \"er\".", "noChild": true}, {"id": "s:Jeg er litt redd.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg er litt redd.", "en": "I am a little scared.", "hook": "\"redd\" = scared; \"litt\" = a little.", "noChild": true}, {"id": "s:Jeg er så trøtt.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg er så trøtt.", "en": "I am so tired.", "hook": "\"så\" = so; \"trøtt\" has the \"ø\" sound.", "noChild": true}, {"id": "s:Jeg liker å tegne.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg liker å tegne.", "en": "I like to draw.", "hook": "\"liker å\" = like to; \"å\" works like English \"to\".", "noChild": true}, {"id": "s:Liker du epler?", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Liker du epler?", "en": "Do you like apples?", "hook": "Question: verb first, then \"du\".", "noChild": true}, {"id": "s:Vil du leke?", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Vil du leke?", "en": "Do you want to play?", "hook": "\"leke\" = play; a toy is also a \"leke\".", "noChild": true}, {"id": "s:Ja, la oss leke!", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Ja, la oss leke!", "en": "Yes, let's play!", "hook": "\"la oss\" = let us.", "noChild": true}, {"id": "s:Jeg vil bygge et tårn.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg vil bygge et tårn.", "en": "I want to build a tower.", "hook": "\"vil\" = want; \"bygge\" = build; \"et tårn\" = a tower.", "noChild": true}, {"id": "s:Skal vi spille et spill?", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Skal vi spille et spill?", "en": "Shall we play a game?", "hook": "\"spille\" = play games or music; \"leke\" = play like kids do.", "noChild": true}, {"id": "s:Kan du kaste ballen til meg?", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Kan du kaste ballen til meg?", "en": "Can you throw the ball to me?", "hook": "\"kaste\" = throw; \"ballen\" = ball + the.", "noChild": true}, {"id": "s:Jeg elsker å synge.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg elsker å synge.", "en": "I love to sing.", "hook": "\"elsker\" = love; \"synge\" = sing.", "noChild": true}, {"id": "s:Se på meg!", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Se på meg!", "en": "Look at me!", "hook": "\"se på\" = look at; literally \"see on\".", "noChild": true}, {"id": "s:Vi kan tegne sammen.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Vi kan tegne sammen.", "en": "We can draw together.", "hook": "\"sammen\" = together; \"kan\" = can.", "noChild": true}, {"id": "s:Det var gøy!", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Det var gøy!", "en": "That was fun!", "hook": "\"gøy\" = fun; the \"ø\" blends to an \"oy\" sound.", "noChild": true}, {"id": "s:Skal vi lese en bok sammen?", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Skal vi lese en bok sammen?", "en": "Shall we read a book together?", "hook": "\"lese\" = read; \"skal vi\" = shall we.", "noChild": true}, {"id": "s:Du er veldig flink!", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Du er veldig flink!", "en": "You are very good!", "hook": "\"flink\" = skilled or well done; a common praise for kids.", "noChild": true}, {"id": "s:Jeg savner bestemor.", "cat": "sentences", "sub": "fun", "e": "🗨️", "no": "Jeg savner bestemor.", "en": "I miss Grandma.", "hook": "\"savner\" = miss, as in missing a person.", "noChild": true}, {"id": "s:Jeg er glad fordi det er sol.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg er glad fordi det er sol.", "en": "I am happy because it is sunny.", "hook": "\"fordi\" = because; \"sol\" = sun.", "noChild": true}, {"id": "s:Jeg vil gå ut, men det regner.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg vil gå ut, men det regner.", "en": "I want to go out, but it is raining.", "hook": "\"men\" = but; a comma goes before it.", "noChild": true}, {"id": "s:Vi spiser og vi snakker sammen.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Vi spiser og vi snakker sammen.", "en": "We eat and we talk together.", "hook": "\"og\" = and; it sounds like \"oh\".", "noChild": true}, {"id": "s:Jeg er trøtt fordi jeg sto opp tidlig.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg er trøtt fordi jeg sto opp tidlig.", "en": "I am tired because I got up early.", "hook": "\"sto\" = past tense of \"stå\"; \"tidlig\" = early.", "noChild": true}, {"id": "s:Mamma lager mat, og pappa dekker bordet.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Mamma lager mat, og pappa dekker bordet.", "en": "Mom makes food, and Dad sets the table.", "hook": "\"dekke bordet\" = cover the table, meaning set it.", "noChild": true}, {"id": "s:Jeg vil ha is, men det er kaldt.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg vil ha is, men det er kaldt.", "en": "I want ice cream, but it is cold.", "hook": "\"is\" = both ice and ice cream.", "noChild": true}, {"id": "s:Vi tar bussen fordi det regner.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Vi tar bussen fordi det regner.", "en": "We take the bus because it is raining.", "hook": "After \"fordi\" the sentence keeps normal order: det regner.", "noChild": true}, {"id": "s:Leo tegner, og Mia leker ute.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Leo tegner, og Mia leker ute.", "en": "Leo draws, and Mia plays outside.", "hook": "\"tegner\" = draws; present tense adds -er.", "noChild": true}, {"id": "s:Jeg kan ikke komme fordi jeg er syk.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg kan ikke komme fordi jeg er syk.", "en": "I can't come because I am sick.", "hook": "\"syk\" = sick; the \"y\" sounds like \"ee\" with rounded lips.", "noChild": true}, {"id": "s:Hunden er snill, men katten er redd.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Hunden er snill, men katten er redd.", "en": "The dog is kind, but the cat is scared.", "hook": "\"snill\" = kind or nice; \"men\" = but.", "noChild": true}, {"id": "s:Vi går hjem når det blir mørkt.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Vi går hjem når det blir mørkt.", "en": "We go home when it gets dark.", "hook": "\"når\" = when; \"blir\" = becomes or gets.", "noChild": true}, {"id": "s:Hvis det regner, blir vi hjemme.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Hvis det regner, blir vi hjemme.", "en": "If it rains, we stay home.", "hook": "\"hvis\" = if; after the comma the verb comes first: blir vi.", "noChild": true}, {"id": "s:Jeg ringer bestemor fordi jeg savner henne.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg ringer bestemor fordi jeg savner henne.", "en": "I call Grandma because I miss her.", "hook": "\"henne\" = her; \"ringer\" = rings or calls.", "noChild": true}, {"id": "s:Kan vi spise nå, eller må vi vente?", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Kan vi spise nå, eller må vi vente?", "en": "Can we eat now, or must we wait?", "hook": "\"eller\" = or; \"må\" = must.", "noChild": true}, {"id": "s:Jeg har lekser, men jeg vil leke.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg har lekser, men jeg vil leke.", "en": "I have homework, but I want to play.", "hook": "\"lekser\" = homework; it is almost always plural.", "noChild": true}, {"id": "s:Ta på jakken, for det er kaldt.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Ta på jakken, for det er kaldt.", "en": "Put on your jacket, because it is cold.", "hook": "\"for\" can mean \"because\"; \"ta på\" = put on.", "noChild": true}, {"id": "s:Jeg tror at det blir fint i morgen.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg tror at det blir fint i morgen.", "en": "I think it will be nice tomorrow.", "hook": "\"tror\" = believe or think; \"at\" = that.", "noChild": true}, {"id": "s:Vi bakte kaker, og de smakte godt.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Vi bakte kaker, og de smakte godt.", "en": "We baked cakes, and they tasted good.", "hook": "The ending -te makes the past tense: bakte, smakte.", "noChild": true}, {"id": "s:Ola er sulten, så han spiser et eple.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Ola er sulten, så han spiser et eple.", "en": "Ola is hungry, so he eats an apple.", "hook": "\"så\" = so; \"et eple\" = an apple.", "noChild": true}, {"id": "s:Jeg liker høsten fordi bladene blir gule.", "cat": "sentences", "sub": "long", "e": "🗨️", "no": "Jeg liker høsten fordi bladene blir gule.", "en": "I like autumn because the leaves turn yellow.", "hook": "\"høsten\" = autumn; \"bladene\" = the leaves.", "noChild": true}]);

// ---------- HOLIDAYS: no religious days; each holiday gets its own folder (2026-12-11) ----------
(function () {
  const REL_SUB = new Set(["paaske"]);
  const REL = new Set(["kirkebryllup", "dåp", "barnedåp", "døpe", "dåpskjole", "konfirmasjon", "konfirmant"]);
  for (let i = WORDS.length - 1; i >= 0; i--) { const w = WORDS[i]; if (w.cat === "holidays" && (REL_SUB.has(w.sub) || REL.has(w.no))) WORDS.splice(i, 1); }
  const MID = /^(sankthans|sankthansaften|bålplass|sankthansbål|midtsommer|blomsterkrans|grillfest|sommerfest|sommeravslutning)$/;
  WORDS.forEach(w => { if (w.cat === "holidays" && w.sub === "nyttar") w.sub = MID.test(w.no) ? "sankthans" : "nyttaar"; });
  SUBS.holidays = [
    { id: "nyttaar", no: "Nyttår", en: "New Year", e: "🎆" },
    { id: "mai17", no: "17. mai", en: "17th of May (National Day)", e: "🇳🇴" },
    { id: "sankthans", no: "Sankthans", en: "Midsummer", e: "🔥" },
    { id: "bursdag", no: "Bursdag og fest", en: "Birthdays and parties", e: "🎂" },
    { id: "bryllup", no: "Bryllup og store dager", en: "Weddings and big days", e: "💍" },
    { id: "ønsker", no: "Ønsker og festord", en: "Wishes and party words", e: "🥳" }];
  // clear pictures so little ones can enjoy the holidays too
  const KID = { "nyttårsfeiring": "🎆", "klokka tolv": "🕛", "syttende mai": "🇳🇴", "skolekorps": "🥁", "hurra": "🙌",
    "nasjonalsang": "🎶", "pølse i lompe": "🌭", "eggerøre": "🍳", "tautrekking": "🪢", "eggløp": "🥄", "barnetog": "🚩",
    "sankthansbål": "🔥", "blomsterkrans": "💐", "grillfest": "🍖", "bursdagsfest": "🎉", "bursdagsgave": "🎁",
    "bursdagskort": "💌", "blåse ut lysene": "🕯️", "konfetti": "🎊", "festhatt": "🥳", "bursdagsbarn": "👑",
    "bryllupskake": "🎂", "forlovelsesring": "💍", "brudebukett": "💐", "brudekjole": "👰", "en stor klem": "🤗" };
  WORDS.forEach(w => { if (w.cat === "holidays" && KID[w.no]) { w.e = KID[w.no]; w.clearEmoji = true; w.noChild = false; } });
  for (let i = WORDS.length - 1; i >= 0; i--) if (/^god påske!?$/.test(WORDS[i].no)) WORDS.splice(i, 1);
  const c = CATS.find(c => c.id === "holidays"); if (c) { c.no = "Høytider og fester"; c.en = "Holidays"; c.desc = "17th of May, Midsummer, New Year, birthdays and weddings."; }
})();
