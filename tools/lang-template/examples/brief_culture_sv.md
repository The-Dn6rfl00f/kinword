# Brief: the Swedish culture pack for a language-learning app

The app teaches a language to **English-speaking parents and their young children**. The Norwegian version has culture sets that are uniquely Norwegian: Norse gods, Vikings, mythical creatures (troll, huldra), Norwegian Christmas, and an adults-only "bad words" set. You are building the **Swedish** (Sweden) equivalent so every language feels rooted in its own culture. Read `meta.json` in the same folder for the app's existing set ids, names and subsections.

Write one JSON file (path given in your task) with this exact shape:

```json
{
  "app": {"title": "...", "tagline_en": "...", "greet": {"morning": ["...", "Good morning"], "day": ["...", "Good afternoon"], "evening": ["...", "Good evening"]},
          "goodjob": ["...", "Good job"], "right": "...", "notquite": "...", "passed": "...", "practice": ["...", "Practice"],
          "levels": [["🌱", "...", "Seed"], ["🌿", "...", "Sprout"], ["🌳", "...", "Tree"], ["...", "...", "..."]],
          "chapters": {"Første steg": ["...", "First steps"], "Hjemme": ["...", "At home"], "Ute i verden": ["...", "Out and about"], "Naturen": ["...", "Nature"], "Sagaen": ["...", "..."], "Bare voksne": ["...", "Adults only"]},
          "ornament": "...", "footer_motto": ["...", "English meaning"]},
  "sets": {"<every set id from meta.json except gods, vikings, creatures, bad>": ["Swedish name", "one-line English description in the app's friendly style"]},
  "subs": {"<set id>": {"<sub id>": "Swedish name"}},
  "culture": [
    {"id": "c1", "e": "emoji", "name": ["Swedish name", "English name"], "desc": "one line", "child": true,
     "subs": [["s1", "Swedish sub name", "English sub name"]],
     "words": [["s1", "Swedish word with article", "english meaning", "say guide", "hook (max 90 chars)", "wikipedia title for a clear photo of an OBJECT/PLACE/ANIMAL, or empty"]]}
  ],
  "christmas": [["Swedish word with article", "english", "say guide", "hook", "wikipedia title or empty"]],
  "bad": [["mild|medium|strong", "Swedish word or phrase", "english meaning", "say guide", "how and when it's used (max 90 chars)"]]
}
```

What to put in:
- **app.title**: the app's name for this language in the style of "Norsk Hjem" (Norwegian Home), e.g. a natural "Swedish at home" phrase. **levels**: 4 growth levels from seed to the country's iconic tree (Norway uses Frø, Spire, Tre, Yggdrasil). **chapters**: translate the six fjord-map chapter names; "Sagaen" becomes the culture chapter (e.g. "Legends & history"). **ornament**: one word naming the traditional decorative motif (e.g. fleur-de-lis, azulejo).
- **culture**: exactly 3 sets that replace gods, vikings and creatures: (1) **legends & folklore creatures** of Sweden, (2) **history & heritage** (castles, kings/queens as titles not real people, famous landmarks, traditional objects), (3) **festivals & traditions** (food, music, dances, holidays besides Christmas). 40 to 60 real, well-known entries each, grouped into 3 to 5 subsections. Only real, commonly known things. `child: false` for set (1) only if it is scary.
- **christmas**: 25 to 40 Christmas words specific to Sweden customs (e.g. local foods, figures, traditions) that are NOT generic (tree, gift, star are already covered).
- **bad**: an adults-only set: 25 mild/medium/strong swear words and 10 common angry phrases actually used in Sweden. **No slurs** (nothing about race, religion, sexuality, disability, nationality), nothing sexual-violent. Mark strength honestly.
- Pronunciation guides use the app's style: hyphenated syllables, stressed syllable in CAPITALS, simple English sounds.
- Photos: the wikipedia title must be an article whose lead image is a clear photo of the thing (object, food, building, landscape, animal). **Never a person, painting of people, or crowd.** If unsure, leave it empty.

Accuracy matters more than volume. Then reply with only: counts per culture set, christmas count, bad count.


Sweden notes: folklore (tomte, Näcken, skogsrået, troll, vittra, Dalahäst as a craft); heritage (Viking rune stones, Vasa ship, red cottages with Falu red, Gotland, Stockholm archipelago, Sami culture handled respectfully as heritage, not costume); traditions (fika, midsommar with maypole and herring, Lucia on 13 December, kräftskiva, semla, kanelbulle, allemansrätten). Christmas: julbord, julskinka, risgrynsgröt, pepparkakor, Kalle Anka at 15:00, halmbock, Lucia. Swedish words must be Swedish, not Norwegian. Never a real person.
