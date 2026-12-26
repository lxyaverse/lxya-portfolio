# Progress

Read MASTER_PROMPT.md first, then continue from **Next**.

## Done
- Phase 1: audit of the live site, light and dark, 1440 and 390 px
- Phase 2: DESIGN.md and CONTENT_MAP.md

## Next
- Phase 3: build pages in the order given in MASTER_PROMPT.md

## Audit (report only)
- One page, 12,766 px tall on desktop and 19,757 px on a phone. No project had its own link.
- Seven canvases on one page. The 3D shape does load; if it fails, the hero shows an empty space that still says "Drag to rotate".
- On a phone the name starts 598 px down, below the 3D shape. The music button covers the first line of the bio.
- Blobs, floating tech pills, section numbers, spaced-out capitals and watermark words all present.
- Skills appear three times. "How I work" hides its text behind "Flip to read". Nine wins sit in a rotating ring.

## Skills checked against the repos
| Skill | Proof |
| --- | --- |
| AWS, Amazon Aurora | bridgr-marketplace `lib/db/db.ts` signs in to the database with AWS IAM |
| MongoDB | TPC `backend/models` |
| Express.js | alumni-mentorship-portal `server.js`, TPC `backend/server.js` |
| WordPress | wardwatch plugin |
| Hugo, GitHub Actions | ai-with-lxya, `.github/workflows/hugo.yml` |
| Stripe Escrow | **Not proven.** Bridgr simulates it in `lib/payments.ts`. Left out. |

## Decisions
- Kept Create React App, Tailwind and GSAP. Added React Router, TypeScript and a prerender step so every page is real HTML.
- Removed three.js: no page needs WebGL, and the figures are SVG.
- The name intro published earlier on 26 Dec is not carried over, because the brief rules out full-screen intros.
- Driftline's false-positive figure is 1.2% (its own validation run), not the 1.3% on the old site.
- Synapse AI's README says a model scores each passage. The code counts shared words, so the page says that.
- ProofRail's public page only displays results and has no engine, so it is not offered as a live demo.
- Phone number is left off, because the brief's contact page does not list it.
- Design tools: unslop, Hallmark, Taste Skill, Hairline, GetLayers and Astryx are not installed here. Nothing was bought or signed up for. Reviews are done by hand against DESIGN.md.

## Blocked
- `~/.claude/usage.json` does not exist. The status line only runs in Claude Code's terminal, so usage is unknown and the branch is pushed after every phase.

## Questions for Lakshya
- Synapse AI: what was one hard technical choice, and why? The repo does not record one, so the section is left out.
- Synapse AI: were AI coding agents used to build it? The page says nothing either way.
