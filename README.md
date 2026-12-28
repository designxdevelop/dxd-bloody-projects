# Blood(y)Projects

**Real projects, built with Blood.**

Live at **<https://bloody.designxdevelop.com/>**

An independent, curated index of real projects built with [Blood](https://blood-lang.org): five builds from [Design X Develop](https://designxdevelop.com) and seven official demos from blood-lang.org.

It is not affiliated with anomalyco or the Blood maintainers.

## Run it

Requires Bun (or npm/pnpm) and Node 20+.

```sh
bun install
bun run dev      # http://localhost:5173
bun run test     # unit tests (Vitest)
bun run build    # typecheck + production build into dist/
bun run preview  # http://localhost:4173
bun run check    # typecheck + test + build
```

## What is in it

- **The index** — 12 real projects in two cohorts: 5 built by Design X Develop and 7 official Blood demos from blood-lang.org.
- **Project plates** — real project artwork where available (Percent Blood, Crimson, Beat Machine) and custom SVG plates for the rest.
- **Show demo code** — a filter-bar toggle that overlays Blood source on the 7 official demo cards that include a snippet. The count follows the current results, and the toggle hides when none are visible.
- **Project detail pages** — overview, copyable Blood snippet, gallery, build notes, maker card, spec table, feature/tag chips, outbound demo/source links and related projects.
- **Maker profiles** — one page per maker (`designxdevelop`, `blood`), reachable from any card's maker chip.
- **Search and filters** — live search across titles, makers, tags, features and specs; cohort tabs; category, feature and sort popovers; removable active chips; reset; empty state.
- **Submit a project** — a focus-trapped modal that validates fields and opens a pre-filled GitHub issue in [designxdevelop/dxd-bloody-projects](https://github.com/designxdevelop/dxd-bloody-projects), with a Copy Markdown fallback. Blank submissions use `.github/ISSUE_TEMPLATE/submit-project.yml`; email is `hello@designxdevelop.com`.
- **Keyboard and motion** — `/` focuses search, `Esc` closes popovers/modal/search, the modal traps focus and restores it on close, tabs use arrow keys, and all motion respects `prefers-reduced-motion`.

## Routes

Hash routing keeps the build deployable as pure static files.

| Hash | View |
| --- | --- |
| `#/` | Explore feed (hero + index) |
| `#/project/:slug` | Project detail |
| `#/maker/:handle` | Maker profile and their projects |
| `#/submit` | GitHub issue submission modal over the home feed |

Legacy `#/makers` and `#/saved` hashes fall back to the feed. Missing projects or makers get a 404 state with a recovery link.

## Project facts and links

| Project | Cohort | Link |
| --- | --- | --- |
| Percent Blood | Design X Develop | <https://blood.designxdevelop.com/> |
| Crimson | Design X Develop | <https://designxdevelop.com/tools/crimson/> |
| Magic Shell | Design X Develop | <https://designxdevelop.com/tools/magic-shell/> |
| Theranos | Design X Develop | <https://designxdevelop.com/tools/theranos/> |
| dxd.fyi | Design X Develop | <https://dxd.fyi> |
| Beat Machine | Official Blood demo | <https://blood-lang.org/#ui> |
| Fluid WebGL | Official Blood demo | <https://blood-lang.org/#wasm> |
| Airlock | Official Blood demo | <https://blood-lang.org/#verify> |
| Vault | Official Blood demo | <https://blood-lang.org/#shrinking> |
| Byte Search | Official Blood demo | <https://blood-lang.org/#proof> |
| Derive JSON | Official Blood demo | <https://blood-lang.org/#meta> |
| Race OK | Official Blood demo | <https://blood-lang.org/#concurrency> |

Project facts were written from the local `dxd-percent-blood`, `dxd-crimson`, `magic-shell`, `theranos` and `dxd-fyi` repositories and from blood-lang.org. Images in `public/img` belong to their makers. Blood is early pre-alpha; cryptography and TLS are unaudited.

## Deploy

Production runs at **<https://bloody.designxdevelop.com/>** as the Cloudflare Worker `bloody-projects` with static assets from `dist/`. `wrangler.jsonc` pins the custom domain `bloody.designxdevelop.com`, turns off `workers_dev` and preview URLs, and uses SPA fallback for unknown paths. `public/_headers` sets long-lived caching for hashed assets and fonts.

```sh
bun run check
npx wrangler deploy
```

## Credits

- Typefaces: **OpenMono** (Kinky 400, Brand 700, Cond 500) and **Anton**, under the SIL Open Font License; notices are in `public/licenses/`.
- Blood and its official demos: [anomalyco/blood](https://github.com/anomalyco/blood) and [blood-lang.org](https://blood-lang.org).
- Studio projects and imagery: [Design X Develop](https://designxdevelop.com).
