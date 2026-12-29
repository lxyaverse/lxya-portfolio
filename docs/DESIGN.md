# lxyaverse.me: design and motion notes

## What was studied

- **Phosphor** and **Neural Studio** on MotionSites, from their public preview clips. The other references in the brief (Wildtype, 3D Milo Portfolio, Saurian Atlas, Umbra Index) are not in its public list. Its other dark portfolios filled the gap. Paid prompts were not used.
- **Hallmark** (MIT) and **unslop** (CC BY 4.0) for direction and for the final audit.
- **Hairline** (MIT) for line figures, **React Bits** and **Astryx** for ideas only. No code was taken from the last two.

Principles kept, not pixels:

1. One object stays on stage for the whole visit. It changes scale, place and state, and the words change around it.
2. The scroll plays the scene. A pinned scene has one idea and three beats, then lets go.
3. Big type carries the layout. Width is the variable that moves: letters open from narrow to wide as they arrive.
4. A chapter can take a whole screen in one flat colour. Colour means something, so it is never decoration.
5. Fast start, long settle: 0.5 to 1.3 s with `expo.out`. Scrubbed motion lags by about half a second at most.
6. Phones get the same story with a smaller core, no pointer effects and no overlaps.

## Three directions

| | Idea | Unique | Impact | Motion | Feasible | Speed | Fits Lakshya |
|---|---|---|---|---|---|---|---|
| **A. Six pieces** | The core from the first site becomes a silver shell broken into six pieces, one for each project. Opening it is how you browse. | 5 | 5 | 5 | 4 | 4 | 5 |
| B. Control room | The visitor sits at a dark terminal and the site is a set of live readouts. | 2 | 3 | 4 | 5 | 5 | 3 |
| C. One long wire | A single line runs through every page and draws each project as it passes. | 4 | 3 | 4 | 3 | 5 | 3 |

**A was chosen.** It keeps the one thing worth keeping from the old site, gives the 3D a job, and still works when paused. B has been done many times. C is weak in a still picture.

## System

- **Black** `#050505`, raised `#0A0A0A`, text `#F5F5F5`, quiet text `#929292`, silver `#C9CDD2` as the only site accent.
- **Colour belongs to the projects.** Driftline cyan, Synapse AI highlighter yellow, Maplewood orange, Bridgr amber, DecisionGraph blue, ProofRail green. A colour appears only where its project does: inside the core, on its page, and in the page change that leads to it.
- **Type:** Anybody (variable width, 50 to 150) for headlines, Instrument Sans for reading. Both OFL.

## How it is built

- `src/server.jsx` renders every page to real HTML at build time. `src/client.jsx` wakes it up. No framework beyond React and esbuild.
- `src/scene/state.js` holds the pose of the core. Pages move it with GSAP. `src/scene/core.js` draws it, rests when it is out of view and lowers its sharpness on slow machines.
- `src/motion/index.js` runs all page motion inside `gsap.matchMedia`, so it is cleaned up on every page change and skipped for people who ask for less motion.
- `src/parts/Cover.jsx` is the page change. Back and forward run it in the other direction.
- `src/parts/scenes.jsx` has one pinned scene for each project. Each one runs the project's own rule from `src/rules`.
- Without JavaScript, WebGL or motion, every page is still complete and readable.

## Second pass, 27 December 2026

- **The project is inside the shell.** When a piece turns to the front it lifts away like a lid, and 1,400 small cubes build the project itself (`src/scene/shapes.js`): Driftline's season with the change in it, an open book, a maple tree, a bridge, a decision graph, a tick on two rails. Scrolling on takes one apart and builds the next.
- **It answers you.** A click throws the pieces apart and a spring brings them back. While the song plays, the shell and centre move with its low notes (`src/parts/sound.js`).
- **Page change.** Six facets close over the window in the next page's colour, show its name and open again.
- **Menu.** On wide screens the core stands beside the links and changes for the one you are on.
- **Tools.** They ride on a silver ribbon around the core on Home, and spread out as a globe on About. Both are built after the first picture is up, so they do not slow the opening.
- With reduced motion the core is a still picture, and none of the movement above runs.

## Third pass, 30 December 2026

- **The ground.** After the six pieces the cubes pour out of the core and become a landscape, and the core hangs over it like a moon (`src/scene/ground.js`). It has six states, one for each thing I keep going back to, and each runs a small real process: a search through pages of notes, seasons with a change in them, a cluster that restarts a node, a quicksort, six branches, and a town with six towers. It answers the pointer, a click and the song.
- **Colour still belongs to the projects.** States without a project stay silver.
- **Work** shows itself once, from top to bottom, until someone points at a project. On a phone a small core stands beside the name you have scrolled to.
- **Pictures** on the project pages lie on their backs and stand up as you reach them.
- **Contact:** the core moves with the page, so it no longer crosses the form or the footer.
- With reduced motion, without JavaScript or without WebGL, the ground is a plain list.
