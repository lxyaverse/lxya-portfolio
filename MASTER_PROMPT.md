Redesign my portfolio, lxyaverse.me, from one long scrolling page into a finished multi-page site.
I am Lakshya Mittal, a full-stack developer and CSE undergraduate at LNMIIT Jaipur.
Visitors: recruiters, engineering leads and open-source maintainers.
Main goal: they open a project, trust it, then email me or open my resume.

=== HOW TO WORK ===
- Keep working through every phase without asking me to approve steps. Choose the safer option and log it in PROGRESS.md.
- First, save this whole prompt as MASTER_PROMPT.md. Keep PROGRESS.md current: done, next, decisions, blocked, questions for me. A new session must be able to continue from it.
- If PROGRESS.md already exists, read it and continue from "next". Do not start again.
- Work on the branch redesign/multipage. Commit after every finished page or component, with a clear message.
- Read the repo first. Keep the framework, motion library and hosting setup already in use.
- Use only facts on the site or in my repos. Never invent results, dates, users, quotes or screenshots.
- Never commit secrets, .env files or usage.json.

=== USAGE LIMIT AND PUSH ===
- After every commit, read "highest" from ~/.claude/usage.json. It is the larger of my 5-hour and 7-day usage.
- Below 90: keep working on the next item.
- 90 to 95: start no new page. Finish the current item, fix errors and make the build pass.
- 96 or more: stop building. Update PROGRESS.md, run the build, commit, then run: git push -u origin redesign/multipage
- If the build fails at that point, start the commit message with "WIP:" and write the error in PROGRESS.md. Push anyway.
- If the file is missing, empty or over 15 minutes old, treat usage as unknown and push after every phase.
- If all phases finish before 96, push the branch then. If usage remains, use it on the EXTRA ROUNDS below.
- You have my permission to push this branch only. Do not force-push, merge, push to main or deploy to production.

=== TOOLS: WHAT TO USE AND WHEN ===
DESIGN.md is the final word. If a tool's advice conflicts with it, ignore that advice.
If a tool is missing, note it in PROGRESS.md and carry on without it. Do not buy anything or create accounts.
- unslop: phase 1 audit and phase 6 polish. Main reviewer.
- Hallmark: phase 3, building pages. Give it DESIGN.md as fixed direction.
- Taste Skill: phase 6, one second opinion on the home page and one project page. Report only.
- Hairline: phase 4, one line figure per project.
- GetLayers: phase 4, search for one quiet home background. Use it only if it beats a plain background.
- MotionSites and ThreeUI: reference for the home hero if GetLayers has nothing suitable. Do not copy a full template.
- 21st.dev: phase 3, patterns for the contact form, project filter and mobile menu.
- React Bits: phase 5, one text or hover effect at most.
- GSAP: phase 5, only if the current motion library cannot do the project transition. Never run both for the same job.
- Astryx: phase 3, reference for accessible form, menu and focus behaviour. Do not install the whole system.
- Restyle anything borrowed to match DESIGN.md, and check its licence first.

=== PHASE 1: AUDIT (unslop, report only) ===
Review the live site at 1440px and 390px, in light and dark. Save screenshots. Check these points:
- One page holds everything, so no project has its own link.
- Blurred blobs, floating tech pills, section numbers and spaced-out capitals look like a template.
- The hero says "Drag to rotate". Check that a 3D object loads, and what shows if it fails.
- On phones the hero visual pushes my name down, and the music button covers intro text.
- Skills appear three times. "How I work" hides text behind flips. Nine wins sit in a carousel.
- The site says every skill appears in my projects or roles. Search my repos for proof of AWS, Amazon Aurora, MongoDB, Express.js, WordPress, Hugo, GitHub Actions and Stripe Escrow. Leave out any you cannot prove and list them for me.

=== PHASE 2: PLAN (no design tool) ===
Write DESIGN.md and a content map, then continue.

Pages:
- / : name, one-line pitch, three featured projects, current status, email and resume. About two screens.
- /work : all six projects, with filters for AI, web app and developer tool.
- /work/[slug] : synapse-ai, driftline, maplewood, bridgr, decisiongraph, proofrail.
- /about : bio, Ascure Technologies, Magma Core mentorship, education, how I work, skills, wins.
- /contact : email, form, GitHub, LinkedIn, location.
- 404 : a short message and a link to /work.

Each project page, in order:
1. Name, one-line summary, live link, source link.
2. A real screenshot. If the live site or repo cannot provide one, leave a clean text layout and list it for me.
3. The problem and who it is for.
4. How it works, with one simple diagram based on the real code.
5. One hard decision and why. Use the repo, or leave the section out and list a question for me.
6. Proof: the result already on the site and how it was measured.
7. Limits: simulated payments in Bridgr, synthetic data in Driftline, and where AI coding agents were used.
8. Next project.

DESIGN.md rules:
- Keep: warm cream background, rust accent, serif headings, light and dark themes.
- Remove: blurred blobs, floating pills, moving skill strip, flip cards, section numbers, wins carousel.
- Set one type scale, one spacing scale, one corner radius and one button style.
- Signature idea: each project has its own line figure and accent colour, on its card and on its page.

=== PHASE 3: BUILD (Hallmark, with 21st.dev and Astryx as reference) ===
Build in this order, so the most useful pages are ready if usage runs out:
1. Shared header, footer, theme and typed project data file
2. Driftline page, as the pattern
3. Home
4. /work
5. The other five project pages
6. /about
7. /contact
8. 404
- Use real page links. Mark the current page in the header. Going back restores the scroll position.
- Send old links such as /#work and /#contact to the right new page with a small client-side check.
- List wins plainly: LFX selection, academic results, then certifications.
- Label the Deloitte, JPMorgan Chase and Goldman Sachs items as job simulations.
- Show skills once, each tied to a project or role.
- Keep the contact form's current backend. Add clear loading, success and error states.

=== PHASE 4: ART (Hairline, optional GetLayers) ===
One Hairline figure per project, same line weight throughout:
- Synapse AI: linked notes leading to a source page
- Driftline: a steady line that shifts
- Maplewood: a small town with a study table
- Bridgr: two sides joined by a scored bridge
- DecisionGraph: a decision tree with one flagged branch
- ProofRail: a rail with a pass, fail or inconclusive gate
Load each one near the screen only. Provide a still version for phones and reduced motion.
Use one WebGL canvas per page at most.

=== PHASE 5: MOTION (current library first, then GSAP or React Bits if needed) ===
- Main moment: the project figure moves from its card to the top of its page in under 500ms.
- Everything else is a quick fade. No scroll hijacking, custom cursor or full-screen intro.
- Remove the music button, or make it small, off by default and clear of all text.
- With reduced motion on, pages change instantly.

=== PHASE 6: POLISH (unslop, then one Taste Skill opinion) ===
- Fix spacing, colour, icons, wording, type and layout on every page, inside DESIGN.md.
- Take Taste Skill's advice only where it fits DESIGN.md. Do not change facts or page structure.

=== PHASE 7: CHECK ===
- Test every page at 390px, 768px and 1440px, in both themes and with the keyboard only.
- Text contrast meets WCAG AA. Main text is readable with JavaScript off.
- Every page has its own title, description, share image and canonical link. Add a sitemap and Person schema.
- Aim for Lighthouse mobile scores of 90 or more. Report the real scores.
- Test every live, source and resume link. Do not send real messages through the contact form more than once.
- Production build, type check and lint all pass.

=== EXTRA ROUNDS (only if usage remains) ===
Repeat in this order: find the weakest page, fix its worst problem, test it, commit, check usage.
Stop when usage reaches 96 or when three pages in a row need no real fix. Do not add features to fill time.

=== FINAL REPORT ===
- Branch name, last commit, push result and preview link if the host makes one.
- Usage at the time of the push, or "unknown".
- Pages finished and not finished, with before and after screenshots.
- Which tools you used, skipped or could not find.
- What you need from me: screenshots, unproven skills and open questions.
