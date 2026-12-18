# SkillLoft v0.4.0
**Learning without barriers.** A free Kindness.exe project by JustJason Designs, dedicated to Barb. Because kindness is free.

SkillLoft is an installable, local-first educational activity studio for individuals of all abilities, special education teachers, families and support professionals. No accounts, subscriptions, ads, analytics, external database or student roster. Educators create and share activities; learners practice at their own pace.

## Upgrade an existing GitHub Pages repository
Extract the v0.4.0 update ZIP and upload its contents to the existing v0.3.0 repository root (where index.html is). Replace index.html, app.js, style.css, sw.js, content.js, and README.md (tests/ is optional). For installations older than v0.3.0, use the full package instead. Do not delete or rename the icons or manifest; the corrected SkillLoft app icon, Apple icon and scoped PWA identity remain unchanged. Keep the existing domain, repository path and IndexedDB name skillloft-v1. Back up activities first using Share / export. Wait for Pages deployment and reload while online. On Windows try Ctrl+F5. Do not clear browser data. The service worker cache is versioned and scoped to SkillLoft. Existing installations should retain activities and settings; browser storage eviction can still occur.

## Expanded default library (216 activities)
Fresh installations include 216 activities (875 activity rows, including questions, pairs, steps, and other practice items), across 21 topics with five difficulty levels in every populated topic: Beginner (1/5), Intermediate (2/5), Advanced (3/5), Expert (4/5) and Master (5/5). This release adds 42 new tests, one Expert and one Master per topic, with 168 original four-choice questions. Existing installations automatically receive missing default content on the first updated launch, without replacing saved activities or duplicating existing titles of the same type. Unchanged legacy examples receive difficulty labels; previously customized activities without a difficulty label remain Unspecified until an educator edits them. The **Add default lessons** button fills missing examples again on demand.

Search by title, description or keyword; filter by topic, difficulty, and activity type individually or together. The library defaults to grouping activities alphabetically by topic, with options to group by difficulty or activity type or sort by title or most recently added. It initially displays 36 activities per view, with a Show more button for the rest. Both educator and learner modes have the same library controls, and the learner assignment filter works alongside the new filters.

Topics include community skills, independent living, vocational skills, functional mathematics, social skills, literacy & language, reading comprehension, money & shopping, time & calendar, health & hygiene, home & household, food & cooking, safety & emergencies, travel & transportation, communication, self-advocacy & boundaries, emotional wellbeing, digital literacy, science & nature, school & learning, and recreation & leisure. Beginner activities use familiar concrete concepts and simple tasks; Intermediate activities use additional context and multi-step practice; Advanced activities use more applied decision-making and problem solving. Expert activities require multi-step calculations, comparison of evidence, contextual inference, and more plausible distractors. Master activities require synthesizing several facts, resolving conflicting constraints, evaluating assumptions, and selecting solutions that satisfy multiple requirements. Ranks are shown numerically on activity cards and difficulty selectors, and sort from 1/5 to 5/5 (Unspecified appears last). These are flexible practice levels, not age ranges, grade equivalents or validated assessments. Educators can edit any default activity, choose its difficulty, and type their own topic or choose an existing one. Topic and difficulty travel with activity packs.

## New and existing activity types (30)
| Type | How it works |
|---|---|
| Matching | Match each prompt to a corresponding image or label. |
| Sorting | Place items into educator-defined categories by tapping. |
| Sequencing | Tap the steps in order. |
| Identification | Select an answer from text/images. |
| Multiple choice | Answer educator-created questions. |
| Hotspot identification | Upload an image; tap a target rectangle. |
| True or false | Choose true or false. |
| Fill in the blank | Select a word or image to complete a statement. |
| Memory matching | Turn cards over to find pairs; manual reset for mismatches. |
| Odd one out | Choose the item that does not belong. |
| Counting | Choose a number after counting repeated symbols. |
| Size & quantity comparison | Compare images, labels or groups. |
| Pattern completion | View a custom pattern and select what comes next. |
| Sound identification | Play an uploaded sound and choose its source. |
| Flashcards | Reveal the answer; progress at your own pace. |
| Tracing | Follow educator-defined points with a finger, mouse or tap-next alternative. |
| Spot the difference | Compare two images and locate a changed region. |
| Label the picture | Tap the named part; display its label on success. |
| Interactive scenarios | Choose responses with individual feedback and forward branches. |
| Following directions | Practice one- or multi-question instructions. |
| Task walkthrough | Follow step-by-step instructions with optional details. |
| Emotion recognition | Explore potential emotions using photos, text or symbols. |
| Conversation practice | Branching dialogue with multiple appropriate choices. |
| Visual search | Locate a target in an uploaded scene. |
| Cause and effect | Choose responses with optional outcome-specific feedback. |
| Money practice | Build an exact payment from customizable US cash denominations. |
| Interactive clock | Set analog clock hands using tap controls or hour/minute selectors. |
| Virtual shopping | Choose products on a list and stay within a custom budget. |
| Calendar practice | Select a requested date on a monthly calendar. |
| Interactive object simulation | Tap controls or parts of an uploaded image in successive steps. |

Use Create activity, select a type, name it, and fill out its editable fields. All types support multiple items where appropriate; Memory uses 2–12 pairs in one board. Images are processed locally. Upload supported PNG, JPEG, WebP or GIF (max 15 MB source), and use meaningful text labels. Sound identification accepts MP3, WAV, OGG, M4A, WebM or other supported audio MIME types (max 5 MB; browser codec support varies). Interactive image types use percentage-coordinate target rectangles: tap the educator preview to center the region; adjust Left/Top/Width/Height fields. Tracing uses percentage positions (5–95%) and ordered points. For branching scenarios, set each response's feedback and a destination: -1 goes to the next item, 0 ends, and a positive number goes to a later question (forward only). Mark at least one response appropriate. Money amounts, prices and budgets are integer US cents (315 = $3.15). Calendar uses a valid year (1900–2100), month and day. Choose custom titles, categories and positive reinforcement.

Activity mechanics are designed for practice, not diagnoses, assessment or certification. Many new formats reuse the core accessible choice engine with tailored content; picture simulations use educator-defined touch regions, not a full physics simulation. Printed worksheets are adapted to paper; audio must be played separately and interactive branches are printed as choices. Visual examples include original simple illustrations and symbols rather than third-party photo assets.

## Educator sharing and assignments
1. In Educator Mode, choose **Share / export** (or an activity's ⋯ > Share activity).
2. Select one or more activities, give the pack a title, and optionally mark it as an assignment.
3. Choose **Download activity pack** to send the JSON via a school-approved file-sharing tool, email, Google Classroom or AirDrop.
4. Students open SkillLoft in Learner Mode and click **Receive activities** to import the JSON without entering the educator PIN. Imports append copies; they do not replace earlier activities.
5. Marked assignments appear in **Show assignments only**. The filter is a convenience view, not a security restriction.
6. The learner may select **Export result** after a completed activity or **My results > Export my results** for a local collection. Send the JSON to the educator. Educators use **Results > Import student result file** to view completed practice records. Records contain activity/assignment title and ID, date/time, attempts and successful responses; no student names, accounts, or roster. Educators should use their existing approved process to know who sent a file. Results are self-reported local practice data and are editable JSON, not tamper-proof grades or clinical progress records.

Existing v0.1 activity packs (format version 1) remain importable. New packs are v2; older app versions cannot necessarily import them. Import file limit 40 MB and 500 activities. No automatic syncing or student tracking. Result history is limited to 500 learner records and 2000 received records on a device. Clear local results in the Results screen.

### Shareable links
**Create shareable link** builds a self-contained URL fragment for small activities, without uploading content. Copy the link and send it to learners. Opening it prompts to receive the pack. The link contains the questions and answers; it is not private or appropriate for sensitive records. Links are limited to 7,500 characters; images, sound, and large collections will usually exceed the limit.

For larger packs use **Download hosted pack + link**. Download the file and upload it into your repository's public packs/ directory using exactly the filename generated. Deploy GitHub Pages, then send the generated URL. Students open the URL and accept the import. Hosted pack files are publicly accessible and include answers. Do not host any personal information, student work, or copyrighted material without permission. No file is uploaded by SkillLoft itself, and hosted links require an internet connection on first retrieval. No custom backend is needed.

### Printing
In the share dialog choose **Print selected worksheets**, or use an individual activity's ⋯ > Print worksheet. Your browser print dialog lets you print or save as PDF. Matching, sorting and sequencing use paper adaptations; other interactive activities are represented by pictures, choices or prompts.

## Accessibility and privacy
Adjust theme (vibrant, high contrast, reduced stimulation), text size, touch targets, classroom display mode, speech, feedback, and visual hints in Settings. Errorless learning guides standard choices, hotspots, branching responses, memory and selected functional activities; open-ended, review, clock and tracing formats use their own guidance. No timer or punishment. Standard keyboard buttons and selectors provide alternatives to many pointer controls; region activities also provide named accessible choices, and tracing offers a tap-next button. Speech uses platform text-to-speech (availability/offline behavior depends on device); uploaded audio is stored locally. We have not independently audited accessibility.

Optional educator PIN is a convenience lock, not encryption or tamper-resistant authentication. Learners can import activity packs and export anonymous results without accessing editor/settings. Keep the app in Learner Mode on shared devices. No medical or identifiable student records should be entered, uploaded or shared. Activity data, settings and results are stored in IndexedDB on the device; backups and activity/result packs are not encrypted. Clearing browser storage or changing origin may delete data. Export packs periodically. Sharing always requires the educator/learner's explicit file or link action.

## Fresh deployment / install
Upload contents of the skillloft/ folder to the root of a GitHub repository. Enable Settings > Pages > Deploy from a branch > main > / (root), wait for the HTTPS link. No build step. Local test: run python -m http.server 8765 in the folder and visit http://localhost:8765. Install on iPhone/iPad through Safari > Share > Add to Home Screen; on Android through the browser Install or Add to Home Screen option; desktop through a supported browser. First launch online caches the static shell, after which offline use should work; verify on target devices. Existing icon references and relative manifest identity are unchanged.

## Tests and limitations
Run `node tests/logic.cjs`, `node tests/expanded.cjs`, and `node tests/content.cjs` from the project folder with Node 20+. Passed: all 216 default activities validated and played to completion in the automated engine tests; all 21 topics have all five levels; filtering, sorting, pagination, safe migration, and full library pack roundtrip verified. Also passed: editor markup, 30 activity playback types, correct/incorrect behavior from the original engine, branching, money, clock, shopping, calendar, old/new pack roundtrip, embedded link decoding, printable content, malformed values and PIN hashing. JavaScript syntax and ZIP integrity checked. `tests/smoke.cjs` is an optional Playwright browser test (install Playwright and a compatible Chromium browser, then serve port 8765; see environment variables in test). Chromium executable was not installed in the development environment, so real end-to-end browser testing, photo/hotspot interaction, touch/drag, printing, speech, offline/PWA installation, and mobile presentation remain to be verified. Educator-created audio files and images may exceed device storage; results are local and unsynchronized. This is an early prototype, not a certified accessibility, security or assessment product. No code has been published by the developer in this session.
