---
name: weekly-update
description: The weekly Cranky Engines update on this website (usually Sunday): the new week page, the hub, status, ideas and decisions, from the game repo's logs. Only when Erik asks for the weekly update.
disable-model-invocation: true
---

# Weekly update of the Cranky Engines pages

The full procedure is in this repo's `CLAUDE.md`, section "Cranky Engines section (project log)". Follow it; this is the checklist around it.

1. **Logs first, in the game repo** (`E:\_Work\_Specialisterne\UE_CrankyEngines\UE_CrankyEngines`): the personal logs must already be merged into `Docs/log.md` with the week's "week in numbers" summary. If not, do that first with the game repo's `/sunday-merge` skill (Erik's okay needed).
2. **Read** in the game repo: the new week in `Docs/log.md`, `Docs/decisions.md`, `Docs/roadmap.md`, `Content/Developers/epe/Docs/next-steps.md`. Ask Erik for screenshots, ideas and vote results he wants in. Pictures go to `assets/project/<monday>/` as webp, at most 1600 px wide.
3. **Do steps 1 to 6** of the procedure in `CLAUDE.md`: the week page `project/log/<monday>.html` and its card in `project/log.html`, the line in `assets/js/week-numbers.js` (and the canvas `data-until`), `project.html`, `project/status.html`, ideas, decisions, and the plan if the vision changed.
4. **Rules that are easy to miss:**
   - Dates look like `2026 Dec 7`; file names use ISO dates (the Monday).
   - Name only the students in the "Students who may be named" table. Everyone else is "a student"; the audio team is never named; storytelling students stay unnamed until their work is used.
   - "students and teachers", students first.
   - If `style.css` changed, bump `?v=<date>` on every page.
5. **Add a line** to "History" in `CLAUDE.md` for the week.
6. **Show Erik** what changed (file list and the week's headline). **Never commit or push** unless he asks.
