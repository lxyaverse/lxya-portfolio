# Design rules for lxyaverse.me

This file is the final word. Advice from any tool that conflicts with it is ignored.

## Idea
A quiet, printed-page look that lets the work speak. Each project owns one **line figure** and one
**accent colour**. Both appear on its card and at the top of its page, and nowhere else.

## Keep
Cream background, rust accent, serif headings, light and dark themes.

## Never
Blurred blobs, floating pills, moving strips, flip cards, section numbers, carousels, spaced-out capitals,
watermark words, gradients, glass effects, scroll hijacking, custom cursors, full-screen intros, music.

## Colour (all text pairs meet WCAG AA, checked by `npm run check:contrast`)
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| paper | #F6F3EC | #151210 | page |
| surface | #FFFDF8 | #1F1A17 | cards, form fields |
| ink | #1C1917 | #F5F1EA | headings, body |
| muted | #625950 | #B3A89C | secondary text |
| rule | #D9D1C2 | #3A322C | hairlines |
| field | #8A8073 | #857A6E | form borders (3:1) |
| rust | #A8472A | #E58A66 | links, button, focus ring |

Project accents: Driftline blue, Synapse AI moss, Maplewood ochre, Bridgr plum, DecisionGraph indigo,
ProofRail green. Values live in `src/index.css` under `[data-project]`.

## Type
Fraunces for headings, Inter for everything else. Sentence case everywhere.
| Name | Size | Line height |
| --- | --- | --- |
| hero | clamp(2.75rem, 7vw, 5rem) | 1 |
| title | clamp(2.25rem, 5vw, 3.5rem) | 1.05 |
| heading | clamp(1.5rem, 3vw, 2rem) | 1.2 |
| subhead | 1.25rem | 1.35 |
| body | 1.0625rem | 1.65 |
| small | 0.9375rem | 1.5 |

Reading width is at most 40rem.

## Space, shape, controls
- Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96 px. Sections sit 64 px apart on phones, 96 px on desktop.
- One corner radius: 6 px. No shadows; hairlines separate things.
- One button: solid rust. Every other action is an underlined text link.
- Touch targets are at least 44 px tall. The focus ring is 2 px rust with a 3 px gap.

## Figures
SVG, 320 x 200, 2 px lines, round caps, drawn in the project accent. They draw themselves once when they
come near the screen. Phones and reduced motion get the finished drawing. No WebGL anywhere.

## Motion
- Main moment: the figure moves from its card to the top of its page in 450 ms (GSAP, already in use).
- Page changes otherwise fade in 160 ms. With reduced motion, pages change instantly.
