# Design rules for lxyaverse.me

This file is the final word. Advice from any tool that conflicts with it is ignored.

## Idea
**One box of 720 blocks builds every page.** The blocks stay on screen while pages change: they fly apart and
rebuild into the next model. Each project's model runs that project's own rule, so a visitor tries the idea
before reading about it. Every project is a room with its own strong colour.

## Rules for the models
- Always exactly 720 blocks (`BLOCKS` in `src/blocks/types.ts`). A model that needs fewer hides none: it finds them a job.
- A model shows a real result. The rule comes from the project's repo, rewritten in `src/rules/`, and
  `npm run check:rules -- <folder with the repos>` must say it matches the original.
- Made-up input is labelled as made up, on the page.
- Everything a model shows is also written in the text beside it.
- Reduced motion gets finished models with no flight. No WebGL or no JavaScript gets the still picture in `public/posters/`.

## Never
Gradients, glows, glass, shadows on cards, blurred shapes, floating pills, moving strips, carousels, section numbers,
spaced-out capitals, a coloured or italic word inside a heading, arrows on links, dots between facts, cards in cards,
custom cursors, scroll hijacking, loading screens, music.

## Colour
- **Rooms:** `src/rooms.css`. Each has a ground, a text colour, a link colour for the plain sheets and six block colours, in both themes.
- **Sheets:** `src/index.css`. Plain paper for reading: paper, surface, ink, muted, rule, field.
- `npm run check:contrast` checks 48 pairs against WCAG AA.

## Type
Special Gothic Expanded One for headings, Special Gothic for the rest (both SIL Open Font License). Sentence case.
Sizes live in `tailwind.config.js`: hero, title, section, result, lead, body, small. Reading width is at most 38rem.

## Controls
- One solid button for the main action. Other actions are underlined links. Choices inside a model are chips.
- Targets are at least 44 px tall. Driftline's forty game squares are the one exception, at 36 px.
- The focus ring is 3 px in the room's text colour. One corner radius: 8 px.

## Motion
- The blocks are the only show: 1.25 s to rebuild, then still, unless a model is alive (Maplewood, ProofRail's train).
- Text rises 14 px in 420 ms after a page change. The first page never waits for it.
- The engine loads after the words, in small steps, and draws fewer pixels on slow devices.
