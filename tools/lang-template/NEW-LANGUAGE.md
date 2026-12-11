# Adding a language to Wordstave

This folder is the language template. A new language is translated from **English** (`words_en.tsv`, `sentences_en.json`), not from Norwegian. Norwegian stays the original app; every other language stands on its own.

## Rules for every language
- Each language reflects **its own culture**, only what that country is proud of. No stereotypes, no politics, no armies or leaders, no living celebrities.
- **No real people in pictures.** Pictures must be toddler-clear.
- Not for now: Hebrew, Arabic, or languages of Muslim-majority countries.
- Never copy personal details into the app.

## Steps (QA runs at every step, not only at the end)
1. **Fill the briefs.** Copy `brief_words.md`, `brief_sent.md`, `brief_culture.md` and replace the `{…}` slots (see `examples/` for Swedish and Korean, one Latin and one non-Latin script).
   - QA: re-read each filled brief for leftovers from another language (letters, example words, contradicting rules). Found and fixed in the Swedish and Korean briefs, 2026-12-11.
2. **Translate:** 6 word chunks (≈770 words each), 1 culture pack, 1 sentence set. Cheaper lil dudes are fine; their work is always checked.
   - QA: every id present, JSON parses, hooks ≤ 90 characters, no hook mentions Norway.
3. **Proofread:** a second lil dude per 2–3 chunks writes `<code>_N_fix.json`. Always look at its examples yourself; known traps: "I speak a little Norwegian" turned into the target language, wrong gender or article, a hook with a made-up word origin, stress on the wrong syllable, a word that is slang or rude in that country.
4. **Set up in the app** (working copy only, not committed until ship): language info in `lang.js` (`LANG_META` + `LANG_META_IDS`), alphabet in `alphabet.js` (needs `title, count, intro, letters, combos`), Magnus's scarf colours and cheers in `mascot.js`, the culture motif `orn-<code>` in `index.html`, the home picture, the file in `sw.js`.
   - QA: `python -I -X utf8 tools/qa.py` (0 errors) and `tools/qa_app.html` with the language in `LANGS`.
5. **Build** the pack with `build_pack2.py <code> lang/<code>.js`.
6. **Full QA on every live language plus the new one:** `tools/qa.py`, `tools/qa_app.html`, a phone-size look (375×812) at Home, a set, Child mode, Practice and Duel, light and dark. Any new kind of bug gets a new QA check before shipping.
7. **Ship** (bump `sw.js`, commit only the language's files, push, check the live `sw.js`), then log it on the Norwegian App breadcrumb.

## Files here
- `words_en.tsv`: 4,603 words with set, subsection, English meaning, `adult`, and `norway_only` (words most languages skip: brunost, 17. mai…).
- `sentences_en.json`: the 120 everyday sentences, English meaning and level group.
- `brief_*.md`: fill-in briefs. `examples/`: the filled Swedish and Korean briefs and the set list.
