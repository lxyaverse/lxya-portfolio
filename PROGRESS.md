# Progress

Read MASTER_PROMPT.md first, then continue from **Next**.

## Done
- All seven phases. Every page in CONTENT_MAP.md is finished.
- Before and after pictures: `docs/redesign/`

## Next
- Merged into `main` on 26 December 2026, with Lakshya's approval. To undo it, revert the merge commit.
- On `redesign/multipage` only, not merged: WordPress removed from the skills list.
- Still open: the contact form under **Blocked**, and the questions at the end.

## Checks (26 December 2026, production build served locally)
- 11 pages at 390, 768 and 1440 px in both themes: no sideways scrolling, every button and standalone link at least 44 px tall.
- Keyboard only, every page at 390 and 1440 px: every control is reachable and shows its focus ring.
- Text is present with JavaScript off. Contrast passes AA (`npm run check:contrast`).
- Figure moves from card to page in about 450 ms; none with reduced motion. Back returns to the same scroll position.
- Old links, filters, phone menu, theme memory, form errors, titles, share images, canonicals, sitemap and 404 status all pass.
- Lighthouse mobile, performance: home 97, about 98, Driftline 95 and 98, Synapse AI 98 on the final code; just before the last change, Work 97, Contact 94, Maplewood 95, Bridgr 95, DecisionGraph 94.
  The first page measured after starting Chrome scored lower (Driftline 88) because of warm-up.
  Accessibility and SEO are 100. Best practices is 96, because Vercel's analytics script does not exist on a local server.
- Every outside link answers. LinkedIn blocks scripts, so check that one by hand.

## Audit (report only)
- One page, 12,766 px tall on desktop and 19,757 px on a phone. No project had its own link.
- Seven canvases on one page. The 3D shape does load. A failure was not tested; the code had no fallback picture for it.
- On a phone the name starts 598 px down, below the 3D shape. The music button covers the first line of the bio.
- Blobs, floating tech pills, section numbers, spaced-out capitals and watermark words all present.
- Skills appear three times. "How I work" hides its text behind "Flip to read". Nine wins sit in a rotating ring.

## Skills checked against the repos
| Skill | Proof |
| --- | --- |
| AWS, Amazon Aurora | bridgr-marketplace `lib/db/db.ts` signs in to the database with AWS IAM |
| MongoDB | TPC `backend/models` |
| Express.js | alumni-mentorship-portal `server.js`, TPC `backend/server.js` |
| WordPress | **Not confirmed.** The only proof, the wardwatch plugin, was committed from an account Lakshya has not confirmed. Left out. |
| Hugo, GitHub Actions | ai-with-lxya, `.github/workflows/hugo.yml` |
| Stripe Escrow | **Not proven.** Bridgr simulates it in `lib/payments.ts`. Left out. |

## Decisions
- Kept Create React App, Tailwind and GSAP. Added React Router, TypeScript and a prerender step so every page is real HTML.
- Removed three.js: no page needs WebGL, and the figures are SVG.
- The name intro published earlier on 26 Dec is not carried over, because the brief rules out full-screen intros.
- Driftline's false-positive figure is 1.2% (its own validation run), not the 1.3% on the old site.
- Synapse AI's README says a model scores each passage. The code counts shared words, so the page says that.
- ProofRail's public page only displays results and has no engine, so it is not offered as a live demo.
- Bridgr's page describes its payment file, not its webhook: the code marks milestones as funded in two places.
- The motion library loads on the visitor's first move, so it does not slow the page down.
- Phone number is left off, because the brief's contact page does not list it.
- Design tools: unslop, Hallmark, Taste Skill, Hairline, GetLayers and Astryx are not installed here. Nothing was bought or signed up for. Reviews are done by hand against DESIGN.md.

## Blocked
- **The contact form cannot send, and the live site uses the same service.** EmailJS answers: "Gmail_API: Invalid grant. Please reconnect your Gmail account". Fix: EmailJS dashboard, Email Services, reconnect Gmail. No test message has been delivered yet.
- The preview needs a Vercel sign-in, so it was not tested on Vercel itself.
- `~/.claude/usage.json` does not exist. The status line only runs in Claude Code's terminal, so usage is unknown and the branch is pushed after every phase.

## Questions for Lakshya
Asked on 26 December 2026. The answer was "I don't know", so nothing was added to the pages.
- Synapse AI, one hard technical choice and why: not known. The section stays out.
- Synapse AI, were AI coding agents used: not known. The commits do not say, so the page says nothing either way.
- Stripe Escrow: no project named. It stays out.
- WardWatch account: not confirmed, so WordPress was removed from the skills list. A "yes" is enough to put it back.
- Screenshots: none yet. Wanted: Synapse AI after sign-in, DecisionGraph's Jira panel, and a Bridgr match list with the first row fully visible.
