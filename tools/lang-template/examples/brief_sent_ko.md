# Brief: everyday sentences in Korean

Read `nl_sent.json` and `es_sent.json` in this folder. Each has 120 short everyday sentences keyed by id (the key starts with `s:` and holds the Norwegian original; `no` is the Norwegian too). Translate the meaning of **every** one of those 120 ids into natural, everyday Korean as a parent would say it at home (standard Seoul Korean in Hangul, polite 해요 style).

Adapt to South Korea: "I live in Norway" becomes South Korea; prices in won; Norwegian school or food words become the local everyday equivalent. Keep sentences short and real.

Write `ko_sent.json` with exactly this shape:
{"set": ["<Korean name for 'Everyday sentences'>", "Short, real sentences you will say every day, from hello to because."], "words": {"<same id>": {"no": "<same no>", "t": "<Korean sentence>", "say": "<pronunciation guide: hyphenated syllables, stressed syllable in CAPITALS, simple English sounds>", "hook": "<one true short grammar or usage note in English, max 90 chars>"}}}

Every sentence must be grammatically perfect; accuracy matters more than speed. Then reply with only: count written, and up to 5 sentences you were unsure about.
