# Brief: translate one word chunk for a language-learning app

The app teaches a language to **English-speaking parents and their young children**, with pictures. It already exists in Norwegian. You are making the **Korean** version of a chunk of its words. Quality matters: this is a paid app and the owner uses it with his own child.

Input: a TSV with columns `id, set, subsection, norwegian, english, hook, adult`. The **english** column is the meaning to translate; the norwegian column is only context. The picture shown for each id stays the same, so your word must mean the same thing as the English.

For every row output one entry keyed by `id`:

```json
"w123": ["고양이", "go-YANG-ee", "Cats in Korea are 고양이: go-YANG-ee."]
```

1. **word**: the most common, natural everyday standard Korean (Seoul) word or phrase **in Hangul** (고양이, 집, 감사합니다). Use the polite 해요 style for phrases a parent teaches; nouns plain (no particles); verbs and adjectives in dictionary form (먹다, 크다).
   - Phrases and sentences: natural, with correct punctuation.
2. **say**: an English-speaker pronunciation guide in the same style as the app: syllables split by hyphens, the stressed syllable in CAPITALS, simple English sounds (e.g. `go-YANG-ee`, `kam-sa-ham-ni-da`; Korean has no strong word stress, so use light syllable breaks and capitals only on a syllable that sounds stronger; follow Revised Romanization but spelled for English readers, including sound changes (감사합니다 → kam-sa-ham-ni-da)). One guide for the whole word or phrase.
3. **hook**: one short memory hook in English (max 90 characters) that helps an English speaker remember it: a sound-alike, a cognate, or a culture fact about Korea (hanok, kimchi, Chuseok, hangul's design…); no politics, no North/South politics, no celebrities. Never mention Norway.

**Skip rule:** if the English concept is specific to Norway and has no natural everyday Korean equivalent (e.g. brunost, lefse, lutefisk, friluftsliv, dugnad, Kvikk Lunsj, nisse, fjord-specific words, Norwegian place names, Norwegian holidays like 17. mai), output `null` for that id. Do not invent words. A Christmas word with a natural Korean equivalent (Christmas tree, gift, star) is NOT skipped.

Rules: PG only. Adult-only rows (column adult = "adult") still get translated normally. No slurs. Keep everything accurate: if unsure of a rare word, prefer the most common correct term.

Output: write a single valid UTF-8 JSON object (all ids from the input, each either an array of 3 strings or null) to the output path you are given. Then reply with only: number translated, number skipped, and up to 5 ids you were unsure about.
