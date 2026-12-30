# TrollByte — notes for Claude

Context for anyone (human or Claude) picking this project up on a fresh machine. Open Claude in this repo folder and this file is read automatically. `README.md` has the how-to steps for people.

## What this is

A **static website** for a **Specialisterne STU** game-development class: a curated hub of teaching material (mostly hand-picked YouTube lessons) and project pitches. Hosted **free on GitHub Pages** at **https://trollbytestu.github.io**. It replaces the old Joomla site (`trollbyte.io`, being retired).

## Ground rules

- **No build step.** Plain HTML and one shared stylesheet. No frameworks, no bundler, no CLI.
- **The maintainer (Erik) knows HTML and CSS well but does not want build tooling or new languages.** Keep it that way.
- **Dark theme by default** (near-black, like the old site). The light toggle is in `assets/js/main.js`.
- All design lives in **`assets/css/style.css`**, with the colours as CSS variables at the top. Change them there once.
- JavaScript: `assets/js/main.js` (theme toggle) on every page, the vendored **reveal.js** in `assets/vendor/reveal/`, used only by the pitch slide pages, and the vendored **Chart.js** in `assets/vendor/chartjs/` with `assets/js/week-numbers.js`, used only by the weekly numbers chart (from the week of 2026 Nov 16). Nothing else.
- `.nojekyll` is present so Pages serves the files exactly as they are.
- Always write **"students and teachers"**, in that order, never "teachers and students". The projects get students jobs and internships, so they come first.
- The stylesheet is linked as `style.css?v=<date>` on every page so browsers fetch the new version. When `style.css` changes, bump the date on every page.
- Commit and push only when Erik asks.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Splash page: "We moved from trollbyte.io to here." |
| `lessons.html` | Lesson cards in five sections: Unreal Engine, Greyboxing & Level Design, Project Planning & Design, 3D, 2D. |
| `lessons/<alias>.html` | One page per lesson (63). |
| `pitchdeck.html` | Pitch cards in two sections: LLM Driven (7) and VR Arcade (14). |
| `pitchdeck/<alias>.html` | One page per pitch. Each LLM pitch also has `<alias>-slides.html`, a reveal.js deck. |
| `project.html` | Cranky Engines hub: "New here?" steps, milestone bar, latest week. |
| `project/plan.html` | The Plan: the whole game as it stands now ("As of <date>", with a "What changed" list at the bottom). |
| `project/canon.html` | Canon: the story bible. Stories, world, map, places, factions, cultures, people (cards), makers, and what Erik still has to decide. |
| `project/status.html` | Where we are: milestones, progress bars, feature table, "Next up". |
| `project/log.html` + `project/log/<week-start>.html` | Work log, one page per week (Mon–Sun), newest first. File name is the ISO date of the Monday (`2026-10-12.html`). |
| `project/ideas.html` + `project/ideas/<slug>.html` | Idea journal, one page per idea with a status and a dated history. |
| `project/decisions.html` | Decisions and student votes, newest first. |
| `about.html` | About. Still placeholder text. |
| `assets/css/style.css` | The whole design system. |
| `assets/js/main.js` | Light/dark toggle, and the "Show all spoilers" button on the Canon page. |
| `assets/js/week-numbers.js` | The weekly numbers (one line per week) and the chart on the week pages. |
| `assets/vendor/chartjs/` | Chart.js 4.4.1 (MIT), used only by `week-numbers.js`. |
| `assets/vendor/reveal/` | reveal.js for the slide pages. |
| `assets/lessons/` | Lesson images and example PDFs (`Lessons/PitchPlan/`, about 90 MB; some are third-party industry documents, kept at Erik's decision). |
| `assets/project/<week-start>/` | Screenshots for the work log (webp, max 1600 px wide). |
| `assets/pitchdeck/` | Pitch art: `LLMDriven/` for the LLM pitches, `Pitchdeck/` for the VR Arcade pitches (including their music). |

## Conventions

- **Lesson card** in `lessons.html`: a `.card` with a `.thumb.video` (YouTube thumbnail from `https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg`), a `▶ YouTube` tag, an `<h3>` linking to the lesson page, and a `.note` paragraph. Lessons with more than one video show a `.parts` badge (`▶ 2`). Reading lessons use a plain `.thumb` with 📄 and a `Reading` tag.
- **Lesson page**: `.article` with `.crumbs` (Lessons · section · series), `<h1>`, `.article-body` with the text, then one `.video-embed` per video (`youtube-nocookie.com/embed/…`).
- Each series heading in `lessons.html` shows its lesson count (`· 13`). Update it when adding or removing a lesson.
- The card note in `lessons.html` is the first ~130 characters of the page text, ending in `…`. If you edit a lesson's text, check the card too.
- Copy an existing page to make a new one, and keep the shared `<header>` nav and `<footer>` the same on every page.
- Some file names don't match their lessons (`5-minute-metrials-…`, `statetree-course-02-transitions-conditions.html` is lesson 03, `statetree-course-08-subtree-and-linked-assets.html` is about state transition events). Leave them: renaming breaks links people have saved.
- Lesson text is Erik's own voice (some of it typed into Joomla years ago). Fix typos, keep the tone. Don't edit the quoted third-party article in `lessons/pitchdeck-examples.html` or the students' VR Arcade pitch texts.

## Cranky Engines section (project log)

For current and future students, colleagues and interested outsiders. Claude updates it about once a week; Erik reviews and pushes.

- **Dates are written `2026 Oct 18`** (year, short month, day), never American style. File names use ISO dates.
- **Don't name students** unless they are on the list below. Everyone else is "we made" or "a student".

### Students who may be named

Only these students have said yes to their name in the weekly updates. Add a name only when Erik says that student gave permission, with the date. Never add a name because it appears in the game repo's docs (those use names for practical reasons).

| Name | Permission given | Credited for (so far) |
|---|---|---|
| Mikkel | 2026 Oct 22 | The health component (`BPC_Health`); loot spawners and tank stats; the ping marker (Discord: wavebleak) |
| Emil | 2026 Oct 22 | The turrets in C++ |
| Bastian | 2026 Oct 22 | The exploding cannonball |
| Sebastian | 2026 Nov 1 | The antenna model (three levels) |
| Tobias | 2026 Nov 1 | The bolt model, scrap metal |
| Bjørn | 2026 Nov 1 | Bug hunting |
| Mathias | 2026 Nov 4 | Mechanical parts and scrap metal models, with Tobias (posted on Discord by a teacher); the 130 mm twin cannon "Gallowmere Thunderkettle Twin" |
| Adrian | 2026 Nov 17 | Discord adri1670: the chandelier part and the industrial wall lamp; the 170 mm triple cannon "Hammerstead Rustjaw Mk II"; the BoomboomFab BigBob HM-4 missile model (week of 2026 Nov 23) |

Not asked yet (keep anonymous until Erik says otherwise): the student who modelled the 75 mm turret (asked not to be named); Tao (the homing missile in C++; counted in the totals from the week of 2026 Nov 16; asked three times, no answer yet, so he stays "a student"). Emil is Discord data.33.

The 350 mm Bellower model is credited to "the teachers", without a name, as asked.

The audio team (several students) asked not to be named: write "the audio team", never names, and don't guess how many students made a sound.

Mikkel is also credited for the welding torch model and Emil for online play and the menus (week of 2026 Oct 26); Mikkel for text chat and respawning, Emil for the speedometer, credits, network info, the crew list and sound settings (week of 2026 Nov 16); Mikkel for doors and the welding torch for joined players and the Repaired quest hook, Emil for the 30 mm minigun (seat, gears, jamming) and Discord presence (week of 2026 Nov 23).

The storytelling class: a student (Discord danelaw69, not asked yet, so "a student from the storytelling class") wrote the first faction, Pormilus Fabrica (week of 2026 Nov 23).

- Weekly update: first, in the game repo, move this week's entries from the personal logs `Docs/logs/Log_<Name>.md` into `Docs/log.md` (sorted by date, newest first) and empty the personal logs, keeping the files (since 2026-10-28; see `Docs/logs/README.md`). Then read the game repo's `Docs/log.md`, `Docs/decisions.md`, `Docs/roadmap.md` and Erik's `Content/Developers/epe/Docs/next-steps.md` (the Unreal project folder), plus whatever Erik sends (screenshots, ideas, vote results). Then:
  1. add `project/log/<monday>.html` (copy the last week) and a card at the top of `project/log.html`; start it with "The week in numbers" (Students / Everything / Progress: bugs crushed, new features, changes, new assets, students this week, students in total; Progress = everything added up since the week of 2026 Oct 26, the students' share in brackets), using the counts and counting rules in the game repo's `Docs/log.md` week summary. Add the week as a new line at the bottom of `assets/js/week-numbers.js` (the chart under the table reads it; set the canvas `data-until` to the week's label so old pages keep their own chart);
  2. update the hub's "Latest week" panel and progress bar in `project.html`;
  3. update `project/status.html` (feature statuses, percentage = working + half of in progress, divided by the number of parts; "Next up"; "Last updated");
  4. add or update idea pages and their status pills; move cards between groups in `project/ideas.html`;
  5. add decisions and votes (with the count) to `project/decisions.html`;
  6. if the vision changed, update `project/plan.html` and add a line to its "What changed" list.
- Status pills: `pill ok` (Working, Done, Adopted), `pill doing` (In progress, Partly built, Planned, To test), `pill idea` (Proposed, Open, Waiting for a vote), plain `pill` (Not started, Parked), `pill stop` (Cancelled, Replaced).
- Outstanding tasks live on Discord, not here. The site shows milestones and a short "Next up" list.
- Cancelled ideas and replaced decisions stay, marked as such.

## Canon page

- Collect, don't invent. Every entry has a status pill: Settled (Canon post on Discord, a vote or a decision), Chosen (the Plan, or Erik picked it), In the game (draft names and texts), Idea.
- When a story is accepted, a vote closes or Erik decides something: change the entry, its pill and the "As of" date, and remove the question from "To decide".
- Anything players should find out by playing goes in `<details class="spoiler"><summary>Show spoiler</summary><div>…</div></details>`, closed. Erik is fine with spoilers being readable in the source.
- A person's picture: replace `<div class="portrait">Picture to come</div>` with `<img class="portrait" src="../assets/project/canon/<name>.webp" alt="…">` (3:4 portrait). Keep big originals out of the repo. The mayor's picture (`mayor-full.webp`, 2026-12-22) is the style reference for the other portraits.
- The sheet on each card (between the `<!-- sheet -->` marks) is written by a script in the game repo from the game's own data: never edit it by hand. `python Tools/CanonSheets/make_sheets.py`, see its `README.md`. A new card needs the two marks and an entry in `people.json`.
- Empty Wants and Hides fields stay visible as "Not written yet", so storytellers can see what is missing.
- Naming rules for students apply; a storytelling student is "a student from the storytelling class".

## Deploy

Edit, commit, `git push` to `origin/main`. GitHub Pages rebuilds and the site is live in a minute or two. Hard-refresh (Ctrl/Cmd+F5) to beat the browser cache.

## History

- **Lessons and VR Arcade pitches** were rebuilt from the old Joomla backup (`.JPA` → `installation/sql/site.*` → parsed). The one-off scripts were in a scratchpad and are gone; the pages are now edited by hand.
- **Greyboxing & Level Design** and **Framework & Multiplayer** were added after the rebuild.
- **LLM Driven pitches** (BOILERHEART, Meat Machines, Silly Empires, Mutated Henchman, Fantasy Stalker, GUESTS?, BOILERHEART II: Cranky Engines) were written new, each with a slide deck. Cranky Engines is the class's current project.
- 2026-10-18: Cranky Engines section added (hub, plan, status, work log backfilled from the game repo, idea journal, decisions) and linked from every page's nav and the splash page.
- 2026-10-22: week of 2026 Oct 19 added (damage, cannonballs, turrets); first named students, see "Students who may be named".
- 2026-10-25: week of 2026 Oct 19 finished (tracks, engine, control panels, combined armour, houses, design sharing); new idea page `repairs.html`; tracks and workshop ideas moved to "Being built"; Repair counted as in progress on the status page.
- 2026-11-01: week of 2026 Oct 26 (turrets on the tank, enemy tank, money, shops, quests, online play and menus); first "week in numbers" table (students and everything: bugs crushed, features, changes, assets, students); new idea pages `quests.html` and `money.html`; Repairs moved to "Being built"; status 65 %. Sebastian, Tobias and Bjørn may now be named.
- 2026-11-15: week of 2026 Nov 9 (the commandant feels his tank, knows his crew and drives along the roads; crew roles and worn gear; ladders and ropes; health; flying scrap; students' pings, lamps and sounds); votes closed: tone 6 of 10, a mixed map (decisions, plan "How it feels" and "What changed"); status notes and "Next up" updated, still 74 %.
- 2026-11-22: week of 2026 Nov 16 (people of the world: dying, spawners, cultures, State Trees, the parade; three named cannons; students' chat, respawn, speedometer, credits, multiplayer menus; 32 bugs, 21 found by students). New: a Progress column and a Chart.js chart of every week's numbers (`assets/js/week-numbers.js`); new idea page `people.html`; two votes opened (what dead people drop, tanks stuck on their belly); NPC engineers now in progress, status 76 %. Adrian may now be named.
- 2026-11-29: week of 2026 Nov 23 (zeppelins; townsfolk who sit, sleep, shop and have jobs, the tavern; the military annex; furniture anywhere; joined players can build; wind and music; S.T.A.T.S.; students' minigun, Discord presence, doors and welding online, the first faction). New idea page `zeppelins.html`; five decisions (the 2026 Oct 15 "host builds" marked replaced); status notes and "Next up" updated, still 76 %. The monowheel is in the week page only under "Also this week" near the bottom, with no picture, on Erik's wish (not a headliner, no spoilers).
- 2026-12-06: week of 2026 Nov 30 (people who talk: voices, memories, trading, street chats; soldiers who fight, Fort Free Forall, aiming; jobs and markers; Highlevel Hill three times faster; keys; students' town crier, quest hooks and turret sounds). New idea page `village-gossip.html`; `money.html` renamed "one money, many names"; two votes closed (dead people drop what is worth something, 3 of 5; a tank may get stuck with a way out, 4 of 6) and four decisions; NPC civilians now Working, status 79 %; plan "How AI is used" and "What changed" updated. Pictures from Erik's #prototyping posts.
- 2026-12-13: week of 2026 Dec 7 (the scrap mine: modular rock pieces, a lift, a pickaxe and nodes that grow back, a big wrench; Uncle Bob's farm with farmhouse, barn and mine; bandages, shop talk, the monowheel running people down; students' stats screen and Monday's bug hunt). Pictures are Claude's editor captures (Erik was away). Steampunk vote shown as almost decided (4 to 0, closing 2026 Dec 14): close it next week. D-36 (players place their own points) added to decisions.
- 2026-12-20: week of 2026 Dec 14 (people with needs, homes and beds, life off screen, moods, gossip and memory clean-up; events in stages, the Event Maker, the war panic and the kidnapped daughter, the storyteller; Newbie Town's plaza, City Hall and inn, the scrapyard; the loot trike, FatLady, the mechanical core, ingots, the steam horn; Unreal 5.9; students' shells, scrap piles, power coin, bomb bays and Bastian's Monday bugs). The personal logs were merged into the game repo's `Docs/log.md` first (week 51). Steampunk vote closed (aesthetics, 4 to 0): decisions, plan ("How it feels", "How AI is used", "What changed"). New idea page `events.html`; village gossip moved to "Being built". NPC quest giver now Working, status 82 %. Pictures from the project's own screenshots.
- 2026-12-27: week of 2026 Dec 21 (the tutorial's six quests, the bandit camp with alert, drunk party and disguise, bodies, hair and about 230 pieces of clothing, the character workshop, named people, saved damage, flying tanks fixed). School holiday: no student work, no votes. The quest steps are behind a spoiler button in the week page. 847 new assets counted as new files, materials included. New idea page `disguises.html`; five decisions (D-42 to D-46); still 82 %. The personal logs in the game repo were NOT merged into `Docs/log.md` (a play-test was running there): do it before the next weekly update.
- 2026-12-30: Canon page: Sidequest Canyon (story, town, temple, children's song, flag and logo) its elder, Phineas Sweetwater, and his daughter Dot. Pictures in `assets/project/canon/` (`plumbum-*.webp`, `phineas*.webp`, `dot*.webp`, `dodo*.webp`, `temple-laws.webp`). Later the same day: the brass dodo's card and the dungeon under the temple (an idea, not built). The cards of the mayor, Driftwood, the General and the Colonel now read from the game.
- 2026-12-22: Canon page added (`project/canon.html`) and linked from every Cranky Engines page; `style.css?v=` raised on all pages. Erik's wish: an easy overview of the stories, what will happen and who is involved.
- 2026-10-18: typo pass on the lesson texts, duplicate light-theme block removed from `style.css`, README and this file brought up to date.

## To do / next

- A **Lore** section in the weekly update, once the storytelling class delivers (Erik hopes from the week of 2026 Nov 23): their places, people and stories as they become canon.

- Fill in the About page.
- Some cards have no note yet (Blender, UV unwrap, Arcane painting).
- Repo is about 180 MB (lesson PDFs, pitch art and music). Fine for GitHub, but keep an eye on it.
- A graphics-focused colleague may later provide a **2D image** to build a real visual template around (swap the emoji placeholders for art, derive the palette from the image).
