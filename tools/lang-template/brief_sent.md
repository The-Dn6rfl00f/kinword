# Brief: the 120 everyday sentences in {LANGUAGE}

Read `sentences_en.json`: 120 short sentences, each with a stable `id`, the English meaning and a `group` (hello → meals → day → out → fun → long, in the order beginner courses teach them).

Write one JSON file: `{"set": ["<set name in {LANGUAGE}>", "Short, real sentences you will say every day, from hello to because."], "words": { "<id>": {"t": "...", "say": "...", "hook": "..."} } }` with **all 120 ids**.

- **t**: natural everyday {LANGUAGE} as a parent says it at home, correct punctuation. {REGISTER_RULE}
- **Adapt to {COUNTRY}:** "I live in Norway" → {COUNTRY}; kroner → the local currency with a natural price; kindergarten, living room, town, homework → the everyday local word. Keep names Anna, Leo, Mia; swap Ola for a common local name.
- **say**: the app's sound guide style (hyphens, stressed syllable in CAPITALS).
- **hook**: one true grammar or usage note, max 90 characters, never about Norway.
- {SCRIPT_RULE} (for languages written without spaces, add `"tiles"`: the sentence split into 2–6 learner-sized chunks with `|`, which must rebuild `t` exactly.)

Self-check: 120 ids, JSON parses, every tiles string rebuilds its sentence.
