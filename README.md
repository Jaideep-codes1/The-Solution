# The Solution — Frontend

A static learning-platform frontend with Practice Problems sections for C++, DSA, Java and Python.

## Run locally

Keep all five root files and the notes/ folder together, then open `index.html` or `practice.html` in a modern browser. You can also use VS Code Live Server. No build step or backend is required. Google Fonts are optional; local fallback fonts work offline.

## C++ study lessons

Open **Practice → C++**, then select any of the 31 topic cards. Each lesson includes:

- An introduction and key concepts specific to that topic
- A complete C++17 example and expected output (plus sample input where needed)
- A walkthrough and common mistakes
- A practice exercise with an expandable hint

The reading panel supports Previous/Next lesson links, All C++ topics, a close button and Escape. Keyboard users can open cards with Enter; focus stays within the open panel and returns to the card on close. Code blocks scroll horizontally on small screens.

Lessons can be bookmarked or shared using URLs such as `index.html#cpp/15` (Pointers). Refresh and browser history preserve the selected lesson. Examples are for studying and copying into a compiler; the site does not execute C++ code.

## Files

- `index.html` — landing page, subject topic lists, 31 C++ lessons, 36 Java lessons and 36 Python lessons
- `practice.html` — the four-subject Practice Problems overview
- `style.css` — existing dark theme and responsive lesson reader styles
- `dsa.html` — DSA problem library and concept notes, including its embedded data, JavaScript and DSA-specific CSS
- `README.md` — usage notes

DSA now opens a separate problem library and concept-notes workspace. C++, Java and Python have separate local progress trackers based on lessons explicitly marked completed. Authentication, account synchronization and online code execution are not implemented.

## Expanded C++ notes

All 31 lessons now include additional topic-specific study notes, subheadings and illustrative syntax snippets. Existing complete examples, exercises and navigation are retained. Snippets are explanatory and may require surrounding code or headers.

## Full-screen lessons and visual explanations

All 31 C++ lessons open in a viewport-sized reading panel on desktop and mobile. Each includes a topic-specific inline SVG diagram (33 total); diagrams scroll horizontally on small screens. The original notes, examples, outputs, exercises, and navigation are preserved. No new dependencies are needed.

## Java study lessons

Practice → Java now contains 36 full-screen lessons using the same theme as C++. Each lesson includes five detailed study-note subheadings, diagrams, a Java 17 program, expected output, walkthrough, common mistake and an exercise with a hint. All programs were compiled with `javac --release 17` and executed in isolated temporary folders. Use a separate folder for each Main.java; the packages lesson uses mypackage/Main.java. Java uses explicit completion and separate browser localStorage keys.

## Study tools upgrade

All 103 lessons include a guided interactive dry run with state and cumulative output, a concept comparison table, two additional runnable practice variations with compiler-checked outputs, and quick revision notes. Code blocks have Copy code controls. Bookmark topics at the top of a lesson and reopen them from the subject's Bookmarked topics section. Use Mark as completed to update progress; click again to undo. Completion and bookmarks persist per browser and subject when localStorage is available. Previously visited-only history is not counted as completed.

Use Download notes as PDF to download the bundled offline topic PDF. The `notes/` folder contains all 103 PDFs; do not remove it when deploying or replacing the website. PDFs include the original notes, diagrams, worked trace, comparison, practice solutions and revision points. The dry run is a fixed teaching simulation of the existing program, not a live debugger or compiler. The 134 added variations were compiled and executed with C++17 / Java 17; expected outputs were captured from those executions.

## Verification

Static checks verified the original lesson text and code, all PDF links and the new study tools. Browser DOM tests using injected local HTML/CSS/JS verified routing, trace navigation, sample output, completion/undo, subject isolation, bookmarks, solution expansion and copy controls using mocked browser storage and clipboard. Direct browser navigation was restricted in the testing environment; test actual browser storage, downloads and clipboard on your own Live Server.

## Python study section

Python now includes 36 lessons, 36 topic diagrams and guided dry runs, 36 difference tables and quick-revision summaries, 108 complete Python 3 examples (including two variations per topic), independent bookmarks and explicit completion tracking, and 36 downloadable PDFs in `notes/`. Use Python 3.10 or later to run examples in your own interpreter. All 108 examples were executed in isolated temporary directories; environment-specific output is labelled in lesson 36. Python progress uses its own browser-storage keys. C++ and Java lessons and existing PDFs are retained. DSA now has its own workspace (see below).


## DSA Problem Library

Open Practice → DSA (or `dsa.html` directly). The original 31 concept names are retained, with an additional Bit Manipulation lesson. The 150 independently selected problems are organized into 60 Easy, 70 Medium and 20 Hard questions; this is not a copy of LeetCode's official study plan. Each entry has an original explanation, example, hint, approach, complexity analysis, guided trace, Python solution and a link to its source challenge. 77 entries additionally have C++17 and Java 17 solutions; disabled language buttons clearly indicate the remaining 73. The implementation does not reproduce official statements or constraints. Refer to LeetCode for the exact requirements and submissions.

- `dsa.html`: independent DSA workspace with embedded DSA data, JavaScript and DSA-specific CSS. The shared `style.css` remains external.
- Search by number/name/topic, filter by topic/difficulty/status, sort and paginate; use Random to pick from current filters.
- Full-screen problem and concept readers: notes, approach, code, guided trace, revision, previous/next, bookmarks, downloadable PDFs. Concepts have standalone Python examples and associated problems. Bubble sort has a comparison-by-comparison bar visualizer; selected structures use state diagrams and other traces use step cards.
- Separate localStorage key `theSolutionDSA_v1` saves user-reported solved/attempted problems, bookmarks and concept completion. There is no judge, compiler, account synchronization or automatic import of LeetCode results.
- 182 additional PDFs in `notes/` (150 problem guides and 32 concept notes). Keep the entire directory.
- Verification: all 32 standalone concept programs executed; 150 Python solutions passed syntax checks, and 77 C++/Java pairs compiled with supplied node definitions where needed. Solutions have not all been tested against official judge cases. Browser DOM tests passed for filters, tabs, trace navigation, bookmarks, completion, mocked storage, PDF link and mobile width. Direct navigation and actual downloads were blocked by the environment; verify on Live Server.

## Compact file layout

The site now uses five root files: `index.html`, `practice.html`, `dsa.html`, `style.css`, and `README.md`, plus the `notes/` directory. The original `script.js` is embedded at the end of `index.html`; `dsa.css`, `dsa-data.js` and `dsa.js` are embedded in `dsa.html` in their original order. Page URLs, localStorage keys, shared CSS, and all 285 PDF files are unchanged. Use the new folder rather than mixing it with previous copies.

## Interview & Placement Hub

Open Step 04 on the homepage to access `interview.html`. All ten modules contain study content or interactive practice. Includes 25 company tracks with up to 25-question practice papers, 536 aptitude MCQs, 252 technical Q&As across 14 subjects, 60 HR Q&As, 42 GD topics, 12 role tracks, 45 debugging exercises, resume-based preparation, text mock interviews and timed assessments. Company papers and new debugging exercises are independently authored practice material, not authenticated past company questions. Current recruitment details vary by employer and job posting. The aptitude bank includes parameterized numerical variations. Search, category and difficulty filters and pagination are available in question libraries. Mock interviews use keyword and self-assessment feedback, not AI. No voice or backend. Session history is stored locally when available. The six root files and all 285 notes PDFs remain in place.

## Step 03 — Project Development Hub

Open Step 03 on the homepage or `projects.html`. Includes 36 original project guides (12 categories, 3 levels), runnable core starter files, 15 Git lessons and six deployment guides. Full applications require implementing the remaining build steps. Browser previews use temporary sandbox storage. Project tasks, bookmarks, notes and guide completion are stored locally when supported; export a project record to save a copy. No backend or deployment automation is included.
