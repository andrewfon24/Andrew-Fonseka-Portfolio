# Andrew Fonseka’s portfolio

The site helps agency and in-house hiring managers decide whether to interview Andrew for a paid media role. Agency roles managing multiple accounts come first; in-house paid media roles are a secondary target, so the contact and About copy speak to both. The primary action is an email to Andrew. Production is `andrewfonseka.com`, built by Vercel project `andrew-fonseka-portfolio` from `main` in [the GitHub repository](https://github.com/andrewfon24/Andrew-Fonseka-Portfolio).

## Where to edit

| Task | Start here |
| --- | --- |
| Home page sections (hero, hook, metrics, work, skills, approach, toolkit, story, AI and range, references) | `src/pages/index.astro`. All public copy and figures live in `src/content/v4.js`. |
| Case-study pages | `src/pages/case-studies/[slug].astro`, one block per story id: `aegon`, `panasia`, `godrej`, `petmart`. |
| Tilted 3D chart cards | `src/components/v4/Chart3D.astro` (kinds: loop, direction, builder, split, funded, sales, roas, engagement, event). |
| Navigation, contact panel, footer, metadata, analytics | `src/layouts/Site.astro`. |
| Styles and tokens | `src/styles/v4.css`. Icons: `src/components/v3/Icon.astro`. `src/content/v3.js` and `src/styles/v3.css` are the previous design, no longer imported. |
| Downloadable PDFs | `public/documents/`: copies of Andrew’s Drive masters (see docs/career-facts.md). |
| Build and checks | [README](README.md). `tests/portfolio.spec.js` covers content, withdrawn claims, responsive layout, accessibility, links and documents. |

## Redesign decisions (3 December 2026)

These supersede the homepage order, hero, navigation and visual-style bullets in the 26 November list below.

- Layout follows airbnb.tech closely: floating white pill nav, centred hero with tilted floating cards, 2×2 case cards, “Explore by skill” tiles, a two-column read list, a horizontal toolkit row, duo panels, a navy contact panel and a pale footer. Light theme only, in Andrew’s navy #0c2037 and blue #2164a9. Font: Plus Jakarta Sans (a Cereal-like geometric). No extras (no search, drifting cards or pause button).
- Imagery: Andrew’s real headshot and campaign creatives. Charts are tilted 3D cards drawn from real figures only; Aegon charts show direction only, and the loop and builder cards say “schematic” or “dummy fields”. Never invent chart values.
- Storytelling: the home page opens on the reader’s problem with Andrew as the guide (StoryBrand). Each case uses the Pixar story spine (Every day, One day, Because of that, Until finally) and ends with a “What I’d do next time” lesson. Voice is balanced Neil Patel: short lines, a few bucket brigades (“Sound familiar?”, “Here’s the catch”), every claim with a figure, period or source. The story section opens on the 2023 Pan Asia Bank pushback.
- Home order: hero, hook and metrics, Results (`#results`, eyebrow “Selected results”), Approach (with the “How I use AI in paid media” panel), Toolkit (the live site's format: title beside the intro, six labelled groups of tool chips in two columns, then four certification chips; each logo sits on a white rounded tile with a soft shadow), About (`#about`), References, then a full-width navy contact band and a slim footer (copyright left, “Greater Vancouver, BC” centre, Back to top right). No hero creative row, no Range panel, no “next layer” or context-engineering wording, no read times. Navigation: Results, Approach, About, References. No “Explore by skill” section and no Portfolio (PDF) pill in the results header. Below 960px the nav becomes a second row in the pill.
- Approach and About (Andrew, 3 Dec, from his screenshots): each opens with a blue section label over a hairline. Approach: “Follow an enquiry to its next step.” (Pan Asia story) beside a navy “How a lead becomes a signal for bidding” card linking to the Aegon case, then four “How I make the next decision” columns and the monthly-review note, then the AI panel. About replaces Story: “The brief changed. My question stayed the same.”, Résumé and Portfolio buttons, and a “From Colombo to Greater Vancouver” icon timeline, newest first: Aegon and Kites Global highlighted, UCW, Enfection, then University of London BSc (Hons), September 2019 to June 2022.
- Case cards (Andrew, 3 Dec): two columns, Aegon and Pan Asia Bank on top, Godrej and Petmart below. All four visuals are identical 520px square tiles (same radius and shadow), and tags, titles, text and meta lines align across each row. Square creatives fill the tile; Petmart (4:5) shows in full over a blurred copy of itself, never cropped. The Aegon tile is the loop chart as a white card with the flow running top to bottom. Single column below 960px (tiles up to 520px); on phones the Aegon tile follows its content height.
- Case pages: every chart and creative is static (no 3D tilt) and sits on the page with no tinted background panel.
- AI panel: “How I use AI in paid media” as three icon cards (Build, Govern, Automate), worded only from approved facts: the AI-assisted Apps Script builder the team adopted, compliance sign-off by the launcher and compliance before launch, and agentic workflows that helped move most paid media processes in-house.
- Hero (Andrew, 3 Dec): two columns, copy on the left and his portrait on the right (stacked on phones). The portrait matches the live site: straight (no tilt), 4:5, 24px radius, hairline border, cropped from the top. Eyebrow “Andrew Fonseka · Paid Media Specialist · Greater Vancouver”, headline unchanged, buttons “Contact me” (email) and “View résumé (PDF)”. No floating cards and no creative row. Contact band: centred text, no headshot, note card or availability line; buttons in order: Contact me, Connect on LinkedIn, View résumé (PDF), Portfolio (PDF).

## Editorial decisions (26 November 2026)

- Andrew’s Drive résumé and portfolio (dated 27 Nov) are the source of truth, and LinkedIn follows the same rules (see the 27 Nov table in docs/career-facts.md). The site copy follows them; see docs/career-facts.md. Aegon figures are cleared to share.
- Aegon results are confidential under Andrew’s NDA (3 Dec 2026): direction only, no figures; see `docs/career-facts.md`. The Aegon case page carries no NDA wording (Andrew, 3 Dec); the Aegon home card has no NDA pill either; only the metrics note on the home page mentions the NDA. Comparison wording is “H2 2025 vs. H1 2026”.
- Freelance work (Saudi university, DIMO Academy) and the B2B apparel account stay removed. `/case-studies/university/` and `/case-studies/dats/` redirect to `/#results` in `vercel.json`.
- Homepage order: hero, four-metric strip, Results (Aegon, then Kites Global: Pan Asia Bank, Godrej, Petmart), Approach, About, Toolkit, References, contact. Navigation: Results, Approach, About, References, Contact.
- Hero: eyebrow “Andrew Fonseka, MBA · Paid Media Specialist”, headline “Most ad reports stop at the click. Mine start there.”, one-liner “Paid media measured to the sale, with the automation to run it at scale.”, “Contact me” and “View résumé (PDF)”, then “Based in Greater Vancouver. Open to paid media roles.” Contact heading “Let’s talk about what happens after the click.” addresses agencies first, then in-house teams. No phone on the site.
- About (27 Nov 2026): headline “Each move added a layer.” and the layered career arc; positioning, core messages and voice are in docs/career-facts.md.
- The PDFs in `public/documents/` are copies of the Drive masters, not generated. Replace them byte for byte when Andrew updates the masters.
- Plain white navbar with a hairline and a square headshot before the name. Pill buttons; tags and chips use small radii. Navy #0c2037 and blue #2164a9, Archivo headings (600 at most), Inter body. Sentence-case labels, no uppercase tracking. Full-width footer bar.
- 27 Nov 2026 unslop polish (heydamir/unslop, light-slop mode): no glass or gradient surfaces, one accent per chart, quiet meta text instead of pills, spacing on a 4px grid. The contact section keeps four buttons in one row on desktop (Contact me, LinkedIn, résumé, portfolio). The hero no longer repeats the campaign builder; it stays in the metric strip and the Aegon story.
- Update this guide or docs/career-facts.md in the same commit as a change to an approved decision or claim.
