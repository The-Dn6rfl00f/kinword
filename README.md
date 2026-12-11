# Wordstave · words for the whole family

Norwegian (Bokmål) for a parent and child. An installable web app (PWA), built for Chrome on Android.

**Live:** https://the-dn6rfl00f.github.io/kinword/ (GitHub Pages, from `main`, root folder). A push to `main` updates it in about 1 minute.

- **Adult mode:** 5 cards per session, spaced repetition (comes back after 0, 1, 3, 7, 14 days), no streaks.
- **Child mode:** tap a big picture, hear the word. No reading needed.
- **Words:** 935 in 26 sets, in `words.js`: 25 sets of 36 (tools, space, Jul, daily, feelings, food, technology, love, children, family, people, places, things, Old Norse gods, Vikings, animals, nature & weather, body, colors & shapes, numbers & time, clothes, home, outdoors & sport, baking, common phrases) + real photos (`photos.js`, Wikipedia lead images, free licenses) + a pronunciation guide (`say.js`) + **Bad words** (35, with 🌶️ strength and usage notes). Bad words are Adult-mode only: never in Child mode or the mixed session.
- **Voice:** the phone's own text-to-speech. Needs Google TTS + the Norsk bokmål voice installed.
- **Progress:** saved on the phone only (`localStorage`).

## Run it on the PC

```
python -m http.server 8765   # run inside this folder
```

Then open http://localhost:8765.

## Files

| File | Job |
|---|---|
| `index.html` | Screens, layout and logic |
| `words.js` | Every set (with descriptions) and every word |
| `manifest.webmanifest` | Tells Android the name, icon and colors so it installs like an app |
| `sw.js` | Service worker: keeps a copy on the phone for offline use. Bump `VERSION` after changes |
| `icons/` | App icons (192, 512, maskable) |

Plan and decisions: Obsidian vault, `Norwegian App - Design Brief`.

## License

All rights reserved. See `LICENSE`. This is not open source: do not copy, reuse or republish any part of it.
