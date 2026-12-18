# SkillLoft v0.1.0
**Learning without barriers.**  
A free Kindness.exe project by JustJason Designs, dedicated to Barb. Because kindness is free.

SkillLoft is a local-first, installable Progressive Web App for accessible, personalized education. It is designed for educators, families, support professionals, and learners with intellectual and developmental disabilities. No accounts, subscriptions, advertising, analytics, or student record collection.

## Quick start
Unzip the package. Serve the contents of this folder over localhost or HTTPS (opening index.html directly as a file is not supported). For a local test, install Python 3, open a terminal in this folder and run:

```sh
python -m http.server 8000
```

Open http://localhost:8000 in your browser. The app includes six starter activities.

## Deploy to GitHub Pages
1. Create a repository, for example JustJason-SkillLoft.
2. Upload the contents of this folder (index.html, app.js, style.css, sw.js, manifest.webmanifest, icons/, README.md, and optionally tests/). Ensure index.html is at the root of the publishing branch. Do not upload student information.
3. Go to the repository's Settings > Pages. Select Deploy from a branch, main, and / (root), then Save.
4. Once deployment finishes, open the HTTPS URL GitHub Pages provides. All app paths are relative, so repository subdirectories work. Do not use the old ChittyChat URL.
5. To release updates, replace the files and increment the CACHE constant in sw.js so old app assets are retired. Keep IndexedDB database name/schema unless implementing an explicit migration. Export backups before testing upgrades.

## Install
- iPhone/iPad: open in Safari > Share (or the browser's menu) > Add to Home Screen.
- Android: open in Chrome or a compatible browser > Install app or Add to Home screen.
- Desktop: use Install app in a supported browser or the browser's install menu.
- Once all app assets have been cached successfully, it works offline. First launch requires internet; open the installed app online at least once before relying on offline use. Browser support, storage isolation between home screen and browser, speech voice availability and installation steps vary by operating system. 

## Educator mode
Open the app to the activity library. Create an activity, choose its type, add a title and category, then enter content. Save when finished. Use Edit, Preview, or the extra options menu to duplicate, export or delete. The library supports search and filtering by activity type. Sample materials use built-in symbols and text rather than external images; add age-appropriate photos of everyday objects with the image uploader if desired.

### Activity types
- **Matching:** create two or more prompt/answer pairs, presented one at a time.
- **Sorting:** create two to six categories; assign each item to a category.
- **Sequencing:** enter at least two steps in the correct order. Learners choose steps successively from a shuffled list.
- **Identification:** enter an instruction and two to six answer choices, optionally with pictures. Mark the correct choice using its radio button.
- **Multiple choice:** enter a question and two to six options, and mark the correct answer. Add as many questions as needed (up to 100 items per activity).

Images are resized locally to 1000 pixels maximum dimension, encoded as WebP where supported, and embedded in activities. Give images meaningful text labels. Avoid student names, faces or identifying information, particularly in shareable packs. Only use media you have permission to use. Image input is limited to compatible raster formats (PNG/JPEG/WebP/GIF, 15 MB input max); animated GIFs are converted to a static image.

## Learner mode
Switch to Learner mode using the header. Select and complete activities using touch, mouse, or standard keyboard controls. Incorrect answers can be retried without penalty. Correct answers show a customizable encouraging message and a Continue button. No performance reports or identifiable student profiles are collected.

## Settings
- Vibrant orange/purple/pink, high contrast or reduced stimulation themes.
- Standard, large or extra-large text; larger targets and classroom display mode.
- Optional automatic spoken prompts and manual Read button (including choices). Uses the browser's speech synthesis, which may use platform speech services depending on the installed voice. Offline speech is not guaranteed. Avoid putting sensitive information in spoken text; disable speech if needed.
- Optional global/per-activity errorless learning: highlights correct answer and disables distractors. Visual hints after an incorrect answer can be turned off.
- Custom reinforcement text and optional shuffled choices (sequencing always shuffles).
- Optional educator PIN (4–12 digits). Set it before switching to learner mode. A PIN is locally salted and hashed, not a secure authentication or encryption mechanism; it prevents casual accidental access only. Educator mode stays unlocked until switched to Learner mode; do this before handing a device to a learner. If the PIN is lost, clearing browser storage resets the app and deletes activities. Do not store sensitive records.

## Save, backup, share and transfer
All activity data and settings save in the browser's IndexedDB, scoped to the site's origin. There is no external database, automatic synchronization or developer access to the contents. Clearing browser storage, changing domains, uninstalling, or storage eviction may delete local activities. Export regularly.

Use Export all or an activity's extra-options menu. SkillLoft saves a JSON activity pack containing embedded images; these files are **not encrypted**. Import a pack to create new copies of its activities (rather than overwriting existing ones). Settings/PIN are device-specific and not included. Imports are validated, limited to 40 MB and up to 200 activities per pack. Larger libraries should be exported in smaller individual packs. Do not distribute a pack containing identifiable student data. Hosting providers may receive normal web request information when loading static files; SkillLoft does not include trackers or analytics.

## Testing
No build step or dependencies are required for the app. The package includes:
- `node tests/logic.cjs` (run from project root with Node 20+): tests sample and imported activity validation, all five lesson engines, incorrect-answer handling, errorless behavior, safe image URL validation, basic markup and PIN hashing. Passed in development.
- `node --check app.js` and `node --check sw.js`: passed; manifest parsed as valid JSON.
- `tests/smoke.cjs`: optional end-to-end Playwright test (requires Playwright and Chromium). Serve the app at port 8765, install Playwright in a separate development directory or project, and run `node tests/smoke.cjs`. Set CHROMIUM_PATH to an installed Chromium binary, or change launch options to use Playwright's installed browser. Set SKILLLOFT_URL to test another local URL. This test covers all sample lessons, create/edit with image, persistence, export/import, settings, PIN access, errorless playback, offline reload and viewport overflow. **The browser test could not run in the development environment because its Chromium executable was missing.** Real device installation, offline caching, image rendering, screen-reader operation, and responsive presentation must be verified before public rollout.

## Known prototype limitations
This is an early functional prototype, not a certified accessibility or security product. Play sessions reset if the page is reloaded. There is no performance tracking, student profile system, switch scanning, recorded voice editor, or cloud sync in v0.1. The accessibility features need testing with actual learners and educators. The initial visual assets are simple emoji/symbol-based samples; image uploads enable realistic personal lessons. The educator PIN is a convenience lock only. The app name is provisional until appropriate name clearance. This package has not been published.

## Project
SkillLoft is free to use. No monetization in the app. Copyright JustJason Designs; no distribution or modification license for the source is implied by free use. Choose and add an explicit source license before sharing a public repository if desired.
