# CLAUDE CONTEXT — Veterinary Microbiology Studio

Read this whole file before doing anything else. It tells you who I am, what we are building, the codebase layout, my conventions, and how I prefer to work.

---

## 👤 ABOUT ME

- **Name:** Fazal Zama
- **Role:** B.V.Sc & A.H. UG student at ICAR — Indian Veterinary Research Institute (IVRI), Bareilly (Roll No. B0-350-2025)
- **Background:** Veterinary science — **NOT a coder.** Explain in plain English with concrete file paths and simple steps.
- **Tools I use:** Windows PC, GitHub Desktop, File Explorer. I do NOT use a terminal. Give me GUI instructions or one-click `.bat` scripts.
- **Developer Credit:** `Mr. Fazal Zama · Developer · B.V.Sc & A.H. UG · Roll No. B0-350-2025 · vet.fazalzama@gmail.com`

---

## 🎯 WHAT WE ARE BUILDING

**Veterinary Microbiology Studio** — a free study website for **B.V.Sc second-year Veterinary Microbiology**, strictly aligned with the VCI MSVE syllabus (Credit hours 3+2=5).

- **Working folder:** `D:/VET MICROBIOLOGY APPLICATION/`
- **GitHub Repository:** `https://github.com/fazalzama77-sys/VET-MICROBIOLOGY`
- **Sister projects:**
  - `D:/PATHOLOGY APPLICATION/` (Veterinary Pathology Studio)
  - Anatomy Studio (Live at `https://veterinaryanatomy.com/`)
  - Veterinary Biochemistry

This project follows the exact proven architecture and shared IVRI Academic light theme of the Pathology Studio.

### The 8 Core Sections
1. **Theory** — Units 1–5 of the VCI theory syllabus (106 topics).
2. **Practical** — Units 1–5 of the practical syllabus (55 topics).
3. **WHY** — Comparative mechanism-first explanations.
4. **Question & Answer** — Written-exam practice: short notes, long answers, differentiate-between tables, definitions, practical spotting.
5. **Quiz** — MCQ / True-False / Fill-blank, with unit-wise, paper-wise, grand test, practical, Exam Mode (timed) and Smart Review (spaced repetition).
6. **Dashboard** — Coverage by unit, accuracy, streak, 12-week heatmap, Leitner boxes.
7. **Library** — Bookmarks · Notes · Highlights · Glossary.
8. **Settings** — Theme, backup/restore, about.

### Exam Structure (VCI Annual Examination)
| Paper | Units | Theory Marks | Practical Marks | Weightage |
|---|---|---|---|---|
| **Paper I** | Units 1, 2, 3 (Bacteriology, Mycology, Biotechnology) | 100 | 60 | 20 |
| **Paper II** | Units 4, 5 (Immunology & Serology, Virology) | 100 | 60 | 20 |

---

## 🎨 THE SHARED IVRI THEME — DO NOT TOUCH COLOURS

All IVRI subject sites share one standardised theme: **The Academic Light Theme** (institutional medical blue on a soft blue-grey ground, Inter + JetBrains Mono).

### The Rules
1. **`assets/css/tokens.css` is the single source of truth.** Every colour, font size and spacing value comes from it.
2. **`tokens.css` is copied byte-for-byte** from the Pathology project. Never re-theme per subject.
3. **Never hard-code a hex value** anywhere else.
4. **Light is the default and canonical theme.** Dark is an optional night-reading mode chosen by the student in Settings.
5. Only the **brand mark** (`VM`), site title, and `<meta name="theme-color">` change.

### Palette Tokens
- `--ivri-blue`: `#1565c0` (Primary: Theory, Dashboard, links, brand mark)
- `--ivri-teal`: `#00897b` (Practical / Lab)
- `--ivri-purple`: `#6a48b5` (WHY / Concepts)
- `--ivri-amber`: `#b25e00` (Quiz / Assessment)
- `--ivri-coral`: `#d84315` (Warning / Important)
- `--ivri-sage`: `#2e7d32` (Success / Healthy)
- `--bg`: `#f0f4f8` (Soft blue-grey page background)
- `--surface`: `#ffffff` (Cards and dialogs)
- `--border`: `rgba(21,101,192,.15)` (Subtle blue borders)

---

## 🗂️ FILE STRUCTURE

```
D:\VET MICROBIOLOGY APPLICATION\
├── 1-CLICK-PUSH-TO-GITHUB.bat 🌟 Auto-syncs, stages, commits & pushes to GitHub
├── SYNC-TO-REPO.bat           Local offline robocopy mirror into repo/
├── index.html                 Single-page app shell. All sections live here.
├── version.json               Generated SHA-256 release hash for browser update checks
├── manifest.json              PWA manifest
├── service-worker.js          Network-first offline cache, keyed by release hash
├── README.md                  Content writing guide
├── REPO.md                    GitHub repository guide
├── CLAUDE-CONTEXT.md          THIS FILE (AI reads this first)
│
├── repo/                      📦 PRISTINE MIRROR FOR GITHUB / USB SHARING
│   └── (Exact mirror of assets/, data/, images/, js/, tools/ and root files)
│
├── data/                      ← ALL CONTENT LIVES HERE
│   ├── data-syllabus.JS       Master index: units, topic titles, exam papers
│   ├── data-theory-unit1.JS   Unit 1: General & Systematic Bacteriology (34 topics)
│   ├── data-theory-unit2.JS   Unit 2: Veterinary Mycology (10 topics)
│   ├── data-theory-unit3.JS   Unit 3: Microbial Biotechnology (10 topics)
│   ├── data-theory-unit4.JS   Unit 4: Veterinary Immunology & Serology (19 topics)
│   ├── data-theory-unit5.JS   Unit 5: General & Systematic Veterinary Virology (33 topics)
│   ├── data-practical.JS      All 5 practical units (55 topics)
│   ├── data-why.JS            Mechanism-first WHY entries
│   ├── data-qa.JS             Written-exam Q&A bank
│   ├── data-quiz.JS           Quiz question bank
│   ├── data-images.js         Visual Atlas (Wikimedia Commons figures for theory/practical topics)
│   └── events-data.js         Department announcements & academic updates
│
├── revision/                  Standalone printable high-yield revision sheets (Units 1–5 + shared theme)
│   ├── unit1-bacteriology.html
│   ├── unit2-mycology.html
│   ├── unit3-biotechnology.html
│   ├── unit4-immunology.html
│   ├── unit5-virology.html
│   └── _shared-theme.html
│
├── js/
│   ├── store.js               localStorage layer. ALL keys prefixed "vmicro-"
│   ├── app.js                 Router + shell + section renderers + highlighter + audio
│   ├── pwa.js                 Release checks, automatic refresh, install and offline UI
│   ├── quiz.js                Quiz engine (window.quizApp)
│   ├── dashboard.js           Analytics (window.dashboardApp)
│   ├── glossary.js            690-term UG dictionary + tooltip decorator + SpeechSynthesis
│   ├── search.js              Global search engine (Ctrl+K)
│   ├── deep-guide.js          Contextual deep guide overlay controller
│   └── events.js              Department announcements renderer
│
├── assets/css/
│   ├── tokens.css             ★ SHARED IVRI THEME — copied verbatim
│   ├── main.css               Reset, layout, shared components, tooltip, hideable sidebar
│   ├── sections.css           Per-screen styles (lesson, quiz, dashboard, etc.)
│   ├── animations.css         GPU-accelerated micro-interactions (transform/opacity only)
│   ├── deep-guide.css         Deep guide presentation styles
│   └── events.css             Department announcements styles
│
├── images/                    theory/ practical/ why/ qa/ figures
└── tools/
    ├── devserver.py           Dev-only preview server that disables browser caching
    ├── generate-version.py    Generates version.json and versions index.html asset URLs
    ├── start-server.bat       Double-click → http://localhost:5177
    ├── make-data-files.bat    Double-click → scaffolds new topic blocks
    ├── make-data-files.py     Python topic block scaffolding script
    └── sync-repo.bat          Double-click → refreshes repo/ folder
```

---

## ✍️ CONTENT WRITING STANDARD

- **Target:** Full UG marks, rank 1 and 10 CGPA standard.
- **`desc` (Standard view):** The complete UG exam answer — well-structured, scannable, definitions, staining, morphology, culture characteristics, pathogenicity, diagnosis.
- **`eliteDesc` (Deep view):** Molecular and virulence mechanism depth for toppers.
- **`keyPoints`:** Marks-scoring bullet lines (10–18 per topic).
- **`tables`:** Comparison tables asked in university exams (2–3 per topic).
- **`clinical`:** Field veterinary applications for Indian livestock and poultry practice.

### Mandatory Content Boundaries
1. **No Darwinian origin narratives or phylogenetic speculation.** Explanations focus on established biology, cellular physiology, virulence mechanisms, and species comparisons.
2. **Religious and mythological neutrality.**
3. **Analogy boundary:** No alcohol, intoxication, or alcoholic drink analogies.

---

## ⚙️ KEY ARCHITECTURE FACTS

1. **Storage Prefix:** Every localStorage key uses `"vmicro-"` and is listed in `store.KEYS`.
2. **Empty Template Rule:** Empty rows (`q: ""`, `question: ""`, `title: ""`) must always be filtered out when counting questions or topics.
3. **Vanilla JS Only:** Static files run from `file:///` and HTTP servers with no framework or bundler. The release generator is a separate Python step.
4. **Desktop Sidebar:** Hideable via `< Hide Sidebar` button, hamburger button, or <kbd>Ctrl</kbd>+<kbd>B</kbd>.
5. **Mobile Bottom Nav:** Exactly 5 slots (Theory, Practical, Quiz FAB, Q&A, Progress).
6. **Zero Console Errors:** Always verify with `node --check` after editing data files.

### Website releases and offline updates

- The preview launcher, mirror sync scripts, and one-click GitHub uploader run `tools/generate-version.py`. For a manual GitHub Desktop commit, run `SYNC-TO-REPO.bat` first and include the regenerated `version.json` and `index.html`. Use `python tools/generate-version.py --check` to verify them.
- The generator hashes the site's HTML, CSS, JS and JSON files plus other files in `data/`. It excludes the `repo/` mirror and generated version values so unchanged inputs produce the same hash. The generated hash goes into `version.json`, the `app-version` meta tag, and local `<script>` and `<link>` URLs in `index.html`. Keep the worker's precache list current when adding a new core asset.
- `js/pwa.js` checks the site's relative `version.json` on page load, window focus, reconnect and every two minutes. A changed hash shows a small notice, removes outdated app caches, updates the worker and fetches the current page fresh. The page reloads once when the new HTML is available and keeps saved progress, notes and settings in `localStorage`.
- `service-worker.js` activates immediately and serves same-origin assets from the network first with `cache: 'no-store'`. Cached assets provide the offline fallback. Requests for `version.json` or with `update_check` go straight to the network. All registration URLs work under the GitHub Pages project subpath.
- **Paper I (Units 1–3) Accuracy & Alignment Audit:** All Units 1–3 Theory, Practical, WHY, Q&A, Quiz, Revision HTML sheets, Glossary, and Visual Atlas figures have been audited word-by-word against veterinary microbiology exam standards. Misaligned `topicId`s in `quizBank["unit-1"]` through `quizBank["unit-3"]` were remapped in-place (preserving exact array positions for `vmicro-` localStorage progress compatibility).
- **Paper II (Units 4–5) Accuracy & Alignment Audit:** All Units 4–5 Theory (`data-theory-unit4.JS`, `data-theory-unit5.JS`), Practical (`data-practical.JS` `unit-4`/`unit-5`), WHY (`data-why.JS`), Q&A (`data-qa.JS`), Quiz (`data-quiz.JS`), Revision HTML sheets (`revision/unit4-immunology.html`, `revision/unit5-virology.html`), and Glossary (`js/glossary.js`) entries were audited and corrected against VCI MSVE 2016 / standard veterinary immunology and virology references, including control-character cleanups, HA-to-HI and titration math fixes, boundary-compliant phrasing in `data-why.JS`, and in-place remapping of misaligned `topicId`s in `quizBank["unit-4"]` and `quizBank["unit-5"]` (preserving exact array indices for `vmicro-` progress).

## Visual reviews

- Every theory topic opens on a five-picture map. Slide over the pictures to trace the clues, cover them for recall or launch the timed review. Practical topics start in Explore.
- The 90-second path includes a 10-second orientation, five 12-second scenes, 10 seconds for recall and 10 seconds with the summary. It stops on the answer. Pausing or inspecting an image can extend the visit. No marks or progress data are written.
- Unit 1 and 5 stories and comparisons live in `data/visual-reviews.js` and `data/lesson-explorers.js`. Load `data/visual-connections.js` after both. It adds units 2–4 and the opening image references. The two renderers are `js/visual-review.js` and `js/lesson-explorer.js`.
- Keep the credit for every opening image in `images/review/CREDITS.md`, its atlas record and the offline worker in sync. Verify any new file at its source before use. Keep illustrative diagrams distinct from specimen images.
- Run `node tools/check-visual-reviews.cjs` to check syllabus coverage, scene references, attribution records and worker entries. This checks structure only. Check teaching accuracy and the visual features separately.
