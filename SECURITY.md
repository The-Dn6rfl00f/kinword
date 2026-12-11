# Security plan: Norsk Hjem

Norsk Hjem is a static, installable web app (PWA): HTML, CSS, JavaScript, images. It has **no server code, no accounts, no ads, no analytics and no network calls to anyone else**. Progress is saved only on the device (`localStorage`). That small footprint is the main security control: there is almost nothing to steal.

Last reviewed: 2026-12-10.

## 1. What we protect (assets)

| Asset | Why it matters | Where it lives |
|---|---|---|
| The code and content | Someone changing it could ship harmful content to kids | GitHub repo `kinword` (app name Wordstave), GitHub Pages |
| The owner's GitHub account | Full control of the code and the live site | GitHub |
| The Google Play developer account + app signing key | Control of the store listing and every update | Play Console (later) |
| Users' learning progress | Low value, but it's theirs | The user's own phone only |
| Children's privacy | Legal (COPPA, GDPR-K, Google Families policy) and trust | Nothing is collected |

## 2. Threat model (what could go wrong, most likely first)

1. **Account takeover of GitHub or Google Play** (phishing, password reuse). Impact: attacker ships a malicious version. *Most likely, highest impact.*
2. **Malicious or inappropriate content slipping in** (bad photo, wrong word in Child mode). Impact: harm to kids, store removal.
3. **Supply-chain**: a tool used to build the Android package (PWABuilder, Gradle plugins) is compromised.
4. **Copycat / clone apps** on Play using our name and content.
5. **Cross-site scripting (XSS)**: someone injects script through content. Low: all content is first-party and escaped.
6. **Service-worker cache poisoning / stale versions**: users stuck on an old or tampered version.
7. **Clickjacking / framing**: GitHub Pages can't send `frame-ancestors`; low impact (no sensitive actions).
8. **Privacy leaks to third parties**: removed. Photos are now stored inside the app, so the app no longer loads anything from Wikimedia.

## 3. Controls in place (security engineering)

- **Content-Security-Policy** (meta tag): `default-src 'self'`; images only from the app itself; no plugins (`object-src 'none'`); no `<base>` tricks; no form posting. Blocks injected scripts from loading code or sending data elsewhere.
- **Referrer-Policy: no-referrer**: tapping a photo credit link doesn't leak anything.
- **No third-party requests**: all photos, fonts and scripts are self-hosted. Nothing tracks users. No cookies.
- **All dynamic text is HTML-escaped** before it's shown (`esc()`); content comes only from the app's own files.
- **No secrets in the repo**: there are no API keys or tokens anywhere. Keep it that way.
- **Service worker** only caches same-origin files and is versioned; each release bumps `VERSION`, which clears old caches.
- **Child mode** never shows the Bad words set, phrases, or any word without a clear, reviewed picture. Photos of real people are never used; people are drawn cartoons.
- **Photo review**: every photo is checked by eye before release (no people, clear subject, family-friendly).

## 4. Owner checklist (do these once, in this order)

1. **GitHub**: turn on **two-factor with a passkey or authenticator app** (not SMS). Save recovery codes in your password manager.
2. **GitHub repo settings**: enable **secret scanning + push protection**, **Dependabot alerts**, and a **branch protection rule** on `main` (no force pushes, no deletion).
3. **Google account for Play**: use a **dedicated Google account** for the developer console, with a passkey/2FA and a recovery method you control.
4. **Play App Signing**: let Google hold the app signing key; keep the **upload key** in your password manager plus one offline backup (encrypted USB). Never commit a `.jks`/`.keystore` file.
5. **Password manager** for every account above; unique passwords; no reuse.

## 5. Blue team: detection and monitoring (TDR)

- **GitHub**: watch email alerts for new sign-ins, new SSH/deploy keys and security alerts. Review the account **security log** monthly.
- **Integrity check**: `tools/integrity.ps1` (to add) compares hashes of the live site files with the repo's `main`. A mismatch means something changed outside a normal push.
- **Play Console**: turn on email alerts for policy notices, new users added to the console and app updates.
- **Clone watch**: search the Play Store for "Norsk Hjem" and our screenshots every few months; report impersonators through Play's IP complaint form.

## 6. Red team: tests to run before each store release

| Test | How | Pass |
|---|---|---|
| Injected script blocked | In DevTools, try adding `<script src="https://example.com/x.js">` | CSP blocks it (console error) |
| No outside requests | DevTools Network tab, full session in both modes | Only the app's own origin |
| Child-mode content | Open every Child set | No bad words, no people photos, every picture matches its word |
| Old version cleared | Install, ship a new version, reopen twice | New version shows |
| Offline | Airplane mode after first load | App and photos work |
| Framing | Load the site in an `<iframe>` on a test page | Only a harmless view; no actions worth stealing |
| Store package | Inspect the AAB/APK permissions | **No permissions** beyond internet |

## 7. Incident response (if something goes wrong)

1. **Contain**: revoke the compromised account's sessions and tokens; change the password; re-check 2FA.
2. **Fix**: revert `main` to the last good commit and push; bump `VERSION` so phones drop the bad cache.
3. **Store**: in Play Console, halt the staged rollout or roll back; contact Google support for account issues.
4. **Tell users** (if they were affected) in the store listing's "What's new".
5. **Learn**: write down what happened and add a control so it can't recur.

## 8. Privacy and kids' rules

- No personal data is collected, stored off-device or shared. The Play **Data safety** form answer is "no data collected or shared".
- Google **Families policy**: the store version for kids must not include the Bad words set. Plan: ship it as a separate adults-only option or leave it out of the Play build.
- A short privacy policy page will be published with the store listing.

## 10. Anti-copy and anti-clone plan (set 2026-12-10)

**Honest limit:** any app that runs on a customer's phone can be copied by a determined expert. The goal is to make copying **hard, slow and not worth it**, and to be able to **take clones down fast**.

| Layer | What | When |
|---|---|---|
| Legal | `LICENSE` = all rights reserved (done). Copyright line in the app. Trademark the hub name once chosen. | Now / at launch |
| Source | Repo private + GitHub Pages off on launch day (decided). Optional before then: GitHub Pro (about $4/month) keeps Pages live from a private repo, which hides the history but not the live site's files. | Launch day |
| Build | Store builds ship only minified + obfuscated JavaScript (terser + javascript-obfuscator), word data packed and encoded, no source maps, debug off. | Every store build |
| Store | Google Play **App Signing** + Play Console **automatic integrity protection** (anti-tamper, blocks re-signed or sideloaded copies). Apple FairPlay DRM is automatic on iOS. | First store release |
| Runtime | App checks its own signature and installer at start (Capacitor plugin); tampered copies show "Please install from the store". | Phase 2 |
| Watch | Monthly search of each store for the app's name, screenshots and word lists; Google Alert on the name. Keep dated proof of authorship (git history, vault notes). | Monthly after launch |
| Takedown | File IP complaints with Google Play / Apple / Samsung / Amazon, and DMCA notices with web hosts. Templates to be written before launch. | When a clone appears |
| Moat | The real defense: native-speaker-checked content, 1,000+ hand-checked pictures, steady updates and new languages. Clones go stale fast. | Ongoing |

## 9. Open items

- Move the inline script and `onclick` handlers into `app.js` so the CSP can drop `'unsafe-inline'` (stronger XSS protection).
- Add `tools/integrity.ps1`.
- Run a full automated code scan (Claude Security) before the first store release.
