# Brief: the Korean culture pack for a language-learning app

The app teaches a language to **English-speaking parents and their young children**. The Norwegian version has culture sets that are uniquely Norwegian: Norse gods, Vikings, mythical creatures (troll, huldra), Norwegian Christmas, and an adults-only "bad words" set. You are building the **Korean** (South Korea) equivalent so every language feels rooted in its own culture. Read `meta.json` in the same folder for the app's existing set ids, names and subsections.

Write one JSON file (path given in your task) with this exact shape:

```json
{
  "app": {"title": "...", "tagline_en": "...", "greet": {"morning": ["...", "Good morning"], "day": ["...", "Good afternoon"], "evening": ["...", "Good evening"]},
          "goodjob": ["...", "Good job"], "right": "...", "notquite": "...", "passed": "...", "practice": ["...", "Practice"],
          "levels": [["🌱", "...", "Seed"], ["🌿", "...", "Sprout"], ["🌳", "...", "Tree"], ["...", "...", "..."]],
          "chapters": {"Første steg": ["...", "First steps"], "Hjemme": ["...", "At home"], "Ute i verden": ["...", "Out and about"], "Naturen": ["...", "Nature"], "Sagaen": ["...", "..."], "Bare voksne": ["...", "Adults only"]},
          "ornament": "...", "footer_motto": ["...", "English meaning"]},
  "sets": {"<every set id from meta.json except gods, vikings, creatures, bad>": ["Korean name", "one-line English description in the app's friendly style"]},
  "subs": {"<set id>": {"<sub id>": "Korean name"}},
  "culture": [
    {"id": "c1", "e": "emoji", "name": ["Korean name", "English name"], "desc": "one line", "child": true,
     "subs": [["s1", "Korean sub name", "English sub name"]],
     "words": [["s1", "Korean word with article", "english meaning", "say guide", "hook (max 90 chars)", "wikipedia title for a clear photo of an OBJECT/PLACE/ANIMAL, or empty"]]}
  ],
  "christmas": [["Korean word with article", "english", "say guide", "hook", "wikipedia title or empty"]],
  "bad": [["mild|medium|strong", "Korean word or phrase", "english meaning", "say guide", "how and when it's used (max 90 chars)"]]
}
```

What to put in:
- **app.title**: the app's name for this language in the style of "Norsk Hjem" (Norwegian Home), e.g. a natural "Korean at home" phrase. **levels**: 4 growth levels from seed to the country's iconic tree (Norway uses Frø, Spire, Tre, Yggdrasil). **chapters**: translate the six fjord-map chapter names; "Sagaen" becomes the culture chapter (e.g. "Legends & history"). **ornament**: one word naming the traditional decorative motif (e.g. dancheong, the painted temple patterns).
- **culture**: exactly 3 sets that replace gods, vikings and creatures: (1) **legends & folklore creatures** of South Korea, (2) **history & heritage** (castles, kings/queens as titles not real people, famous landmarks, traditional objects), (3) **festivals & traditions** (food, music, dances, holidays besides Christmas). 40 to 60 real, well-known entries each, grouped into 3 to 5 subsections. Only real, commonly known things. `child: false` for set (1) only if it is scary.
- **christmas**: 25 to 40 Christmas words specific to South Korea customs (e.g. local foods, figures, traditions) that are NOT generic (tree, gift, star are already covered).
- **bad**: an adults-only set: 25 mild/medium/strong swear words and 10 common angry phrases actually used in South Korea. **No slurs** (nothing about race, religion, sexuality, disability, nationality), nothing sexual-violent. Mark strength honestly.
- Pronunciation guides use the app's style: hyphenated syllables, stressed syllable in CAPITALS, simple English sounds.
- Photos: the wikipedia title must be an article whose lead image is a clear photo of the thing (object, food, building, landscape, animal). **Never a person, painting of people, or crowd.** If unsure, leave it empty.

Accuracy matters more than volume. Then reply with only: counts per culture set, christmas count, bad count.


Korea notes: folklore (dokkaebi goblins, gumiho as a scary one, haetae, the tiger and the magpie, the sun and moon siblings, the woodcutter and the fairy); heritage (hanok houses, palaces like Gyeongbokgung as places, hanbok, hangul created for everyone, celadon pottery, Jeju, Seoraksan); traditions (Seollal New Year with sebae and tteokguk, Chuseok with songpyeon, kimchi-making kimjang, yut-nori, jegichagi, taekwondo as a sport, bibimbap, ondol floor heating). Christmas in Korea is a smaller, couples-and-cake holiday; use Christmas + Seollal winter words. **No politics, no North Korea, no military, no celebrities or K-pop idols by name.** Never a real person.
