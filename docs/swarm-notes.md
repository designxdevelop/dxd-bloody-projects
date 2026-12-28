# Design review notes

These notes record how Blood(y)Projects got from a Dribbble-style concept to the current curated index. The first half is history; the final version is described under **Final scope** and **QA**.

## Starting point

Fifty read-only subagents ran as a design swarm on the brief (brand, tagline, art direction, typography, color, motion, feed UX, detail UX, accessibility, copy, content architecture, data model, social features, search/filters, mobile, empty states, submit flow, maker views, microcopy, navigation, SEO, OG art, tokens, icons, setup, deployment, transitions, community signals, attribution, footer, contrast, reduced motion, responsive grid, risks and QA).

The first build combined blood-lang.org (near-black, crimson, OpenMono + Anton, ink grain, terminal hints) with designxdevelop.com (dark editorial, huge type, red-orange accents, ruled grids, mono labels). It included likes, saves, a Saved page, a Makers directory, and a local-only card-preview form.

## Gemini Neon review 1

Gemini 4 Neon reviewed desktop and mobile screenshots and called the first build **platform cosplay**: a 12-project curated index dressed in pretend community machinery. Specific problems it named:

- `Made in Blood. Built to pulse.`, `hand-picked proofs`, `on the board`, `zero invented metrics`, `No follower counts, no scores`, `Not a live API`.
- The hero “Index / live count” slab with a heartbeat line, which contradicted the “not a live API” disclaimer.
- Repeated fake CLI breadcrumbs (`BLOOD> ...`) and vague labels such as `Source peek` and `workbench`.
- Local-only likes/saves and a loud Submit CTA leading to a dead-end form.

It also noted (incorrectly) a `< >` overlap around `№ 03` on mobile; screenshots and DOM checks showed no such controls, so that item was ignored.

## Gemini Neon review 2

A second pass on the de-slopped screenshots called the concept much better. Remaining items adopted selectively:

- Remove the duplicate hero Submit CTA and make Submit secondary.
- Correct the top rail so it no longer implies the site itself is built with Blood.
- Soften the Design X Develop maker bio.
- Disable font ligatures in code blocks so Blood operators render as typed.
- Use an internal-page arrow `→` on card footers.
- Align the hero source panel better and tighten the mobile filter layout.
- Add a real fallback path for project submissions.

## Final scope

- **Independent curated index.** Tagline: **Real projects, built with Blood.** Curated by Design X Develop, with a clear non-affiliation note in the footer and README.
- **No fake social platform.** Likes, saves, Saved, local preview cards, the Makers directory and local-only submission state are removed from the app and UI.
- **Honest proof.** The hero shows a real Blood snippet from Beat Machine instead of a stats slab. Project cards and detail pages use real project links, real imagery/SVG plates and copyable source snippets.
- **Demo code toggle.** `Show demo code` overlays the real snippet on the 7 official demo cards, with a count that follows the visible results. It hides when the current filters leave no snippets.
- **Maker profiles.** Only the two actual makers remain (`designxdevelop`, `blood`), reachable from card maker chips; they show their projects, categories, features and links.
- **Real submission path.** The modal validates fields, offers Copy Markdown, and opens a pre-filled GitHub issue in the public `designxdevelop/dxd-bloody-projects` repository. The blank issue form lives in `.github/ISSUE_TEMPLATE/submit-project.yml`. Email fallback: `hello@designxdevelop.com`.
- **Accurate taxonomy.** Beat Machine is labeled `Cross-platform` rather than `Desktop`, matching its Web/macOS/Linux targets. `Cohort tabs` are `Built by DXD` and `Official demos`.
- **Accessibility and motion.** Semantic landmarks, skip link, labelled dialog, focus trap and restore, `/` search shortcut, `Esc` closes popovers/modal/search, arrow-key tabs, visible focus rings, and reduced-motion handling.
- **Deployment.** Static Vite build served by the Cloudflare Worker `bloody-projects` on the custom domain `bloody.designxdevelop.com`, with `workers_dev` and preview URLs disabled.

## QA performed

- `bun run check`: TypeScript build check, 18 Vitest tests and Vite production build pass.
- Desktop browser checks at 1440×1000: home, Show demo code overlay (7/7 snippets), search, empty state and reset, cohort/category filters, Beat Machine detail, Design X Develop maker profile, 404 route, `/` shortcut, `Esc` clearing search, modal validation and pre-filled issue URL, modal `Esc` close and body scroll restore; no horizontal overflow or console errors.
- Mobile browser checks at 390×844: home, filter grid, mobile menu, Show demo code, Beat Machine detail actions under the plate, and the full-width submit modal; no horizontal overflow or console errors.
- Open Graph card rendered at 1200×630 and inspected; code ligatures disabled there too.
- Live checks against `https://bloody.designxdevelop.com/`: HTML, OG image, fonts, CSS/JS assets, licenses and `_headers` cache settings.
