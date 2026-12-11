"""Wordstave QA gate. Run before every ship:  python -I -X utf8 tools/qa.py
Exit code 1 = problems found (do not ship). Checks files, photos, every language pack and Japanese readings."""
import io, json, os, re, sys
APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = lambda p: io.open(os.path.join(APP, p), encoding="utf-8").read()
errs, warns = [], []
def E(m): errs.append(m)
def W(m): warns.append(m)
# 1. offline file list: every cached file exists
sw = R("sw.js"); files = re.findall(r'"([^"]+\.(?:html|js|png|webmanifest|jpg|svg))"', sw)
for f in files:
    if not os.path.exists(os.path.join(APP, f)): E(f"sw.js lists missing file {f}")
# 2. photos.js: every image exists, has a license
src = R("photos.js"); m = re.search(r"const PHOTOS = (\{.*?\n\});", src, re.S); P = json.loads(m.group(1))
for k, v in P.items():
    if not os.path.exists(os.path.join(APP, v["u"])): E(f"photo file missing for '{k}': {v['u']}")
    if not v.get("l"): W(f"photo '{k}' has no license recorded")
# 2b. pics_fix.js (picture audit): new photos exist, are licensed for sale + cropping, credited
fx = R("pics_fix.js"); FX = json.loads(fx[fx.index("window.PIC_FIX = ") + 17:fx.rindex(";")])
for k, v in FX.get("add", {}).items():
    if not os.path.exists(os.path.join(APP, v["u"])): E(f"audit photo file missing for '{k}': {v['u']}")
    if not re.match(r"^(cc0|public domain|pd|cc by(-sa)? ?[0-9.]*)$", v.get("l", ""), re.I): E(f"audit photo '{k}' has a license not allowed for sale/cropping: {v.get('l')}")
    if not v.get("f"): E(f"audit photo '{k}' has no source file for its credit")
# 3. language packs
LANGS = [l[:-3] for l in os.listdir(os.path.join(APP, "lang")) if l.endswith(".js")]
NORDIC = re.compile(r"[æøå]", re.I)
nordic_for = lambda l: re.compile(r"[æø]", re.I) if l == "sv" else NORDIC   # Swedish has å of its own, but never æ or ø
for l in sorted(LANGS):
    t = R(f"lang/{l}.js"); Pk = json.loads(t[t.index("HJEM_PACK(") + 10:t.rindex(");")])
    for k, v in Pk.get("photos", {}).items():
        if not os.path.exists(os.path.join(APP, v["u"])): E(f"{l}: pack photo missing {k}")
    for sid, v in Pk.get("sets", {}).items():
        name = v[0] if isinstance(v, list) else v
        if not name or not str(name).strip(): E(f"{l}: set '{sid}' has no name")
        elif nordic_for(l).search(str(name)) and l not in ("no",): E(f"{l}: set '{sid}' name looks Norwegian: {name}")
    seen = {}
    for wid, v in Pk.get("words", {}).items():
        if v is None: continue
        if len(v) < 3 or not all(isinstance(x, str) and x.strip() for x in v[:3]): E(f"{l}: word '{wid}' incomplete {v}"); continue
        if len(v[2]) > 130: W(f"{l}: long hook for '{wid}'")
        if l != "ja" and nordic_for(l).search(v[0]) and l not in ("de",): W(f"{l}: '{wid}' -> '{v[0]}' contains æ/ø/å")
    if l == "ja":
        kana = Pk.get("kana", {})
        kanji = re.compile(r"[\u4e00-\u9fff]")
        for wid, v in Pk.get("words", {}).items():
            if v and kanji.search(v[0]) and v[0] not in kana: E(f"ja: '{v[0]}' has kanji but no kana reading")
            if v and re.search(r"[^a-zāēīōū' \-.,!?…/()0-9]", v[1].lower()): W(f"ja: odd romaji '{v[1]}' for {v[0]}")
        for s in Pk.get("culture", []):
            for w in s["words"]:
                if kanji.search(w[1]) and w[1] not in kana: E(f"ja: culture '{w[1]}' has kanji but no kana")
# 4. learning checks per language live in tools/qa_app.html (needs a browser): make sure they exist
idx = R("index.html")
if "CORE_PATH" not in idx: E("beginner path (CORE_PATH) missing from index.html")
if not os.path.exists(os.path.join(APP, "tools", "qa_app.html")): E("tools/qa_app.html (per-language learning QA) is missing")
# 4b. every live language is checked, has a pack, an alphabet and is cached offline (added v119: the in-app QA list had fallen behind)
live = re.findall(r'"([a-z]{2})"', re.search(r"function LANG_META_IDS\(\) \{ return (\[[^\]]*\])", R("lang.js")).group(1))
qa_l = re.findall(r'"([a-z]{2})"', re.search(r"const LANGS = (\[[^\]]*\])", R("tools/qa_app.html")).group(1))
alpha = R("alphabet.js")
for L in live:
    if L not in qa_l: E(f"language '{L}' is live but not in tools/qa_app.html LANGS (it would never be checked)")
    if f"ALPHABET.{L} = " not in alpha and L != "no": E(f"language '{L}' has no alphabet in alphabet.js")
    if f"ALPHABET.{L} = " in alpha:
        blk = alpha[alpha.index(f"ALPHABET.{L} = "):]; blk = blk[:blk.find("\nALPHABET.", 5) if blk.find("\nALPHABET.", 5) > 0 else None]
        for need in ("title:", "count:", "intro:", "letters:", "combos:"):
            if need not in blk: E(f"alphabet '{L}' is missing {need[:-1]} (the app crashes without it)")
    if L != "no" and f'"lang/{L}.js"' not in sw: E(f"lang/{L}.js is not cached in sw.js (would not work offline)")
# authenticity: Norway-only words (template column norway_only) may only appear in another language when they
# are genuinely part of that country's life too (reviewed 2026-12-11). Anything else is Norway passed off as local.
import csv as _csv, glob
_NO_ONLY = {r[0] for r in _csv.reader(io.open(os.path.join(APP, "tools", "lang-template", "words_en.tsv"), encoding="utf-8"), delimiter="\t") if len(r) > 5 and r[5] == "yes"}
_LOCAL_OK = {"fr": {"medisterkaker", "sandkake", "surkål"}, "de": {"romjul", "nissen"}, "it": {"skolebrød"},
  "ja": {"bunad", "skillingsbolle"}, "ro": {"medisterkaker", "kaviar", "bunad", "pulk"},
  "ru": {"mørketid", "medisterkaker", "kaviar", "juletrefest", "multe", "bunad", "pulk", "bandy"},
  "sv": {"Melodi Grand Prix", "vinmonopol", "Vipps", "bandy", "bunad", "fattigmann", "fellesferie", "joik", "julebrus", "julebukk", "julenek",
         "juletrefest", "kaviar", "kransekake", "lillejulaften", "lussekatt", "multe", "nissen", "pulk", "romjul", "sandkake", "skillingsbolle", "skolebrød"},
  "ko": {"bunad", "pulk"}}
for _f in sorted(glob.glob(os.path.join(APP, "lang", "*.js"))):
    _L = os.path.basename(_f)[:-3]; _t = io.open(_f, encoding="utf-8").read()
    try: _P = json.loads(_t[_t.index("{"):_t.rindex("}") + 1])
    except Exception: continue
    for _k in sorted(_NO_ONLY):
        if (_P.get("words") or {}).get(_k) and _k not in _LOCAL_OK.get(_L, set()):
            errs.append(f"{_L}: Norway-only word '{_k}' is taught as if it were local ({_P['words'][_k][0]}); null it in tr2/{_L}_9_fix.json or allow it in qa.py _LOCAL_OK")
print("Also run: http://localhost:8765/tools/qa_app.html (title must say QA PASS)")
print(f"QA: {len(errs)} errors, {len(warns)} warnings")
for e in errs[:60]: print("  ERROR", e)
for w in warns[:25]: print("  warn ", w)
sys.exit(1 if errs else 0)
