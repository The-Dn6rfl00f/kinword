# Brief: translate a word chunk for Wordstave ({LANGUAGE})

Wordstave teaches a language to **English-speaking parents and their young children**, with a picture for most words. You are making the **{LANGUAGE} ({COUNTRY})** version of one chunk of the master word list. Quality matters: it is a paid app used with real children.

**Input:** `words_en.tsv` rows (columns `id, set, subsection, english, adult, norway_only`). Translate the **english** meaning. The picture for each id stays the same, so your word must mean exactly the same thing.

**Output:** one JSON object keyed by `id`: `"id": ["word", "say", "hook"]`

1. **word**: the most common, natural, everyday standard {LANGUAGE} word or phrase, correctly spelled with all accents or in the native script. {GRAMMAR_RULES}
2. **say**: an English-speaker sound guide in the app's style: syllables split by hyphens, the stressed syllable in CAPITALS (`buh-NAH-nuh`), plain English sounds. One guide for the whole word or phrase. Be consistent across the whole chunk. {SOUND_NOTES}
3. **hook**: one short memory hook in English (max 90 characters): a sound-alike, a cognate, a grammar tip, or a true culture fact about {COUNTRY}. Never mention Norway. No politics, no living celebrities. Must be true: no invented etymologies.

**Skip rule:** if `norway_only` is `yes`, or the concept is specific to another country with no natural everyday {LANGUAGE} equivalent, output `null`. Never invent words. Universal things (Christmas tree, gift, star) are not skipped.

**Adult rows** (`adult` = yes) are for parents only; translate them faithfully but keep hooks clean.

**Self-check before writing:** every id present; JSON parses; no hook over 90 characters; no hook mentions Norway. Four learner phrases name the language being learned, not Norwegian: "I speak a little Norwegian", "I am learning Norwegian", "what is it called in Norwegian?", "how do you say it in Norwegian?" (French: "je parle un peu français"). Words that are about Norway itself (Norway, a Norwegian man, NRK) stay about Norway.
