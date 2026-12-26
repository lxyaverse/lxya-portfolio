# Progress

## Now
- Branch `redesign/blocks` holds the new site: many pages, all built by one box of 720 blocks. **Not live.**
- It goes live only after Lakshya has seen the pictures and said yes to the look.
- `main` is the old one-page site. The first redesign was merged on 26 December 2026 and taken back the same day.

## Before merging into `main`
Revert commit `21ce7d5` on `main` first, and keep the LinkedIn change `20c74e0`, which is already in this branch. It undid the first redesign, so without this git leaves out the
older half of this branch.

## Checks (27 December 2026, production build served locally)
- Rules: 1,222 of 1,222 random cases give the same answer as the original project code (`npm run check:rules -- <repos>`).
- 11 pages at 320, 390, 768, 1024, 1280 and 1920 px: no sideways scrolling. Targets are at least 44 px tall, except
  Driftline's game squares and ProofRail's picture link on a 320 px phone (42 px).
- Keyboard only, 11 pages at 390 and 1440 px: every control is reachable and shows its focus ring.
- Contrast: 48 pairs pass WCAG AA (`npm run check:contrast`).
- Every model, the picker, the tour, Back, filters, form errors, failed and sent messages (with a stubbed mail service),
  phone menu, theme memory and old links work. Reduced motion, no WebGL and no JavaScript each show finished pictures.
- 56 frames a second on Maplewood, the heaviest page, on Lakshya's laptop. Not tested on a real phone.
- Lighthouse, phone settings: home 92, 86 and 93 in three runs, Driftline 91, Work 87. Accessibility and SEO 100.
  Best practices 96, because Vercel's analytics script does not exist on a local server.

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
- The models use each project's own rule, so a visitor tries the real idea and not an animation of it.
- Synapse AI's rule counts small words such as "the", so an unrelated question can be labelled High. The page shows this
  as "Fooled" and lists it as a limit. Fixing it belongs in the Synapse AI repo.
- three.js is back, because the blocks need it. GSAP is gone, because the blocks move themselves.
- Driftline's false-positive figure is 1.2% (its own validation run), not the 1.3% on the old site.
- Synapse AI's README says a model scores each passage. The code counts shared words, so the page says that.
- ProofRail's public page only displays results and has no engine, so it is not offered as a live demo.
- Bridgr's page describes its payment file, not its webhook: the code marks milestones as funded in two places.
- Design tools: guidance read from Hallmark, unslop, Taste Skill, Hairline and Astryx. No code was copied from any of them.
  React Bits was read but not used. ThreeUI, MotionSites, 21st.dev and GetLayers were skipped: no free open source was found.

## Blocked
- **The contact form cannot send, and the live site uses the same service.** EmailJS answers: "Gmail_API: Invalid grant.
  Please reconnect your Gmail account". Fix: EmailJS dashboard, Email Services, reconnect Gmail.

## Still wanted
Screenshots of Synapse AI after sign-in, DecisionGraph's Jira panel, and a Bridgr match list with the first row fully visible.
