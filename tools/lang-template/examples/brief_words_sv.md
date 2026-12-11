# Brief: translate one word chunk for a language-learning app

The app teaches a language to **English-speaking parents and their young children**, with pictures. It already exists in Norwegian. You are making the **Swedish** version of a chunk of its words. Quality matters: this is a paid app and the owner uses it with his own child.

Input: a TSV with columns `id, set, subsection, norwegian, english, hook, adult`. The **english** column is the meaning to translate; the norwegian column is only context. The picture shown for each id stays the same, so your word must mean the same thing as the English.

For every row output one entry keyed by `id`:

```json
"w123": ["en katt", "en KATT", "Katt sounds like 'cat'."]
```

1. **word**: the most common, natural everyday standard Swedish (Sweden) word or phrase, with correct å ä ö.
   - **Nouns get the indefinite article**: en / ett (en katt, ett hus). This teaches gender. Mass nouns and plurals without (vatten, mjölk).
   - Verbs: the infinitive with att (att äta).
   - Phrases and sentences: natural, with correct punctuation.
   - Keep lowercase for common nouns.
2. **say**: an English-speaker pronunciation guide in the same style as the app: syllables split by hyphens, the stressed syllable in CAPITALS, simple English sounds (e.g. `en KATT`, `et HOOS`; show the Swedish sounds: sj/sk(e,i) as 'hw-sh', tj as 'ch', ä 'eh', ö 'uh', å 'oh', u as 'ew'). One guide for the whole word or phrase.
3. **hook**: one short memory hook in English (max 90 characters) that helps an English speaker remember it: a sound-alike, a cognate, or a culture fact about Sweden (fika, midsommar, allemansrätten, lagom…); never mention Norway. Never mention Norway.

**Skip rule:** if the English concept is specific to Norway and has no natural everyday Swedish equivalent (e.g. brunost, lefse, lutefisk, friluftsliv, dugnad, Kvikk Lunsj, nisse, fjord-specific words, Norwegian place names, Norwegian holidays like 17. mai), output `null` for that id. Do not invent words. A Christmas word with a natural Swedish equivalent (Christmas tree, gift, star) is NOT skipped.

Rules: PG only. Adult-only rows (column adult = "adult") still get translated normally. No slurs. Keep everything accurate: if unsure of a rare word, prefer the most common correct term.

Output: write a single valid UTF-8 JSON object (all ids from the input, each either an array of 3 strings or null) to the output path you are given. Then reply with only: number translated, number skipped, and up to 5 ids you were unsure about.
