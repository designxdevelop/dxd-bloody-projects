import type { Category, Feature, Maker, Project } from "./types";

export const CATEGORIES: Category[] = [
  "Web",
  "Desktop",
  "Cross-platform",
  "CLI / TUI",
  "Testing",
  "Systems",
  "Language",
];

export const FEATURES: Feature[] = [
  "WebAssembly",
  "Native UI",
  "Verification",
  "Property tests",
  "Concurrency",
  "Metaprogramming",
  "Zero unsafe",
];

export const MAKERS: Maker[] = [
  {
    handle: "designxdevelop",
    name: "Design X Develop",
    initials: "DX",
    accent: "#ff6a3d",
    role: "Independent software studio · Dallas–Fort Worth",
    bio: "Design X Develop builds custom websites, apps and AI tools. Led by Austin Thesing since 2012, the studio builds products, open-source tools and experiments in Blood.",
    links: [
      { label: "designxdevelop.com", href: "https://designxdevelop.com" },
      { label: "GitHub", href: "https://github.com/designxdevelop" },
    ],
  },
  {
    handle: "blood",
    name: "Blood / anomalyco",
    initials: "BL",
    accent: "#ff4655",
    role: "The Blood programming language",
    bio: "Blood is a fast language with typed effects, built-in verification, no garbage collector and a native UI library. It is early pre-alpha; cryptography and TLS are unaudited.",
    links: [
      { label: "blood-lang.org", href: "https://blood-lang.org" },
      { label: "GitHub", href: "https://github.com/anomalyco/blood" },
    ],
  },
];

export const SEED_PROJECTS: Project[] = [
  {
    slug: "percent-blood",
    title: "Percent Blood",
    tagline: "How much Blood is in your code?",
    summary:
      "A blood test for GitHub repos. Paste a URL, get the share of recognized source written in Blood.",
    story: [
      "Percent Blood scores any public GitHub URL or owner/repo. It requests repository metadata and the recursive Git tree from GitHub, then computes 100 × .blood bytes / recognized source bytes, with Blood kept in the denominator.",
      "The interface is a Blood WebAssembly island. web.View renders the UI, a blood-web hook fetches GitHub data, and Blood computes and formats the score. A WebGL2 surface follows the count with a damped response to the pointer; an SVG fill and reduced-motion mode keep it readable without it.",
      "Tests and examples count. Dependencies, vendor, generated, minified bundles, binary formats, docs and build paths are skipped. It is a filename heuristic, not a full parse; the page lists what it counts and what it skips.",
    ],
    notes: [
      "Runs the UI, score logic and formatting in a Blood WebAssembly island.",
      "Reads only repository metadata and the Git tree; it never clones or executes a submitted repo.",
      "OpenMono and Anton are shared with blood-lang.org; both ship with their OFL notices.",
    ],
    makerHandle: "designxdevelop",
    cohort: "dxd",
    category: "Web",
    tags: ["Web", "WASM", "GitHub"],
    features: ["WebAssembly"],
    plate: "percent",
    year: "2026",
    bloodVersion: "0.0.24",
    target: "Web · WASM",
    accent: "#ff4655",
    accent2: "#f4eadb",
    image: "/img/percent-blood.png",
    imageAlt:
      "Percent Blood title card: a halftone blood bag stamped with a percent sign beside the words how much Blood is in your code?",
    links: {
      demo: "https://blood.designxdevelop.com/",
      repo: "https://github.com/designxdevelop/dxd-percent-blood",
    },
    specs: [
      { label: "UI", value: "Blood WebAssembly island" },
      { label: "Runtime deps", value: "None to run locally" },
      { label: "Scoring", value: "100 × .blood / recognized source" },
    ],
    order: 1,
  },
  {
    slug: "crimson",
    title: "Crimson",
    tagline: "Type a line. Get a film.",
    summary:
      "A free, open-source video studio, now a fully native Blood desktop app for Mac, Windows and Linux.",
    story: [
      "Crimson started as a small tool for the studio's own videos. It is now a native desktop studio that combines local 3D, AI video, stories, motion graphics and sound on one timeline.",
      "Version 1.5 runs on Blood 0.0.24, including mouse handling on Windows, X11 and Wayland. The Workshop adds a story workspace, typed edit plans with dry-run and undo, a persistent job ledger, motion presets, continuity checks and named checkpoints.",
      "Everything is also available on the command line and through MCP. Words edits wording in place, updates captions, and turns a changed voiceover line into a fresh prompt.",
    ],
    notes: [
      "Native Blood desktop UI only; the old Web Studio and WebKit views are gone.",
      "One timeline for local 3D, generated film, voices, music and sound effects.",
      "Free and open source on macOS, Windows and Linux.",
    ],
    makerHandle: "designxdevelop",
    cohort: "dxd",
    category: "Desktop",
    tags: ["Desktop", "Video", "Open source"],
    features: ["Native UI"],
    plate: "film",
    year: "2026",
    bloodVersion: "0.0.24",
    target: "Native · macOS / Windows / Linux",
    accent: "#ff2d46",
    accent2: "#f5e9d8",
    image: "/img/crimson.jpg",
    imageAlt:
      "Crimson title card showing one woman in a red coat rendered five ways: film, clay, anime, woodblock print and felt.",
    gallery: [
      {
        src: "/img/crimson-editor.jpg",
        alt: "The Crimson editor with a film preview above a multi-track timeline and a prompt panel.",
        caption: "The native editor: preview, prompt, tracks and a 94-layer motion timeline.",
      },
    ],
    links: {
      demo: "https://designxdevelop.com/tools/crimson/",
      repo: "https://github.com/designxdevelop/dxd-crimson",
    },
    specs: [
      { label: "Current release", value: "1.5.5" },
      { label: "Blood runtime", value: "0.0.24" },
      { label: "Platforms", value: "Mac · Windows · Linux" },
    ],
    order: 2,
  },
  {
    slug: "beat-machine",
    title: "Beat Machine",
    tagline: "Tap a drum. It runs on three targets.",
    summary:
      "One Blood UI codebase for macOS, Linux and the browser. Tap a step and watch the hit light up.",
    story: [
      "Beat Machine is a native UI demo built with Blood's own ui package. The same code runs on macOS, Linux and in the browser; the platform switch is one match on s.os.",
      "Four tracks — kick, snare, hat and bass — share an eight-step grid. Patterns like pulse, heartbeat, drip and rush drive the room at 96 bpm, and every hit on screen is a real control.",
      "The drum grid shows what a native UI library in Blood looks like: state, messages and commands, with no web view in the middle.",
    ],
    notes: [
      "Uses Blood's included native UI library, pkg/ui.",
      "One match statement selects .Web, .Mac or .Linux rendering.",
      "Shown on blood-lang.org with an interactive beat grid.",
    ],
    makerHandle: "blood",
    cohort: "official",
    category: "Cross-platform",
    tags: ["Native UI", "Audio", "Web"],
    features: ["Native UI"],
    plate: "beat",
    year: "2026",
    bloodVersion: "Blood demo",
    target: "Native UI · Web, macOS, Linux",
    accent: "#ff3b5c",
    accent2: "#f2e9df",
    image: "/img/beat-still.png",
    imageAlt:
      "The Beat Machine grid: four rows for kick, snare, hat and bass with dotted red steps across eight beats.",
    links: {
      demo: "https://blood-lang.org/#ui",
      repo: "https://github.com/anomalyco/blood/tree/HEAD/pkg/ui",
    },
    specs: [
      { label: "Targets", value: "macOS · Linux · Browser" },
      { label: "Tracks", value: "kick / snare / hat / bass" },
      { label: "Demo tempo", value: "96 bpm" },
    ],
    snippet: {
      caption: "Same code, three hosts.",
      code: `match s.os {
    .Web => web(mut v, s, p)
    .Mac => mac(mut v, s, wide, p)
    .Linux => linux(mut v, s, p)
}`,
    },
    order: 3,
  },
  {
    slug: "magic-shell",
    title: "Magic Shell",
    tagline: "Plain English in. A shell command out.",
    summary:
      "The msh CLI and mshell TUI turn natural language into commands you review before running.",
    story: [
      "Magic Shell turns plain English into shell commands. msh is the one-shot CLI; mshell is the full-screen TUI with a command palette, model and provider pickers, safety confirmation, and history.",
      "The previous TypeScript/Bun release is retired. The npm package now ships prebuilt native Blood binaries behind a thin launcher, so it installs through npm, Bun, pnpm or Yarn without a JavaScript runtime or Blood toolchain.",
      "The studio's benchmark puts the Blood CLI at 8–16× faster to start and about 3× faster for translate-and-run than its TypeScript/Bun predecessor.",
    ],
    notes: [
      "Native Blood binaries for macOS arm64, Linux x64 and Linux arm64.",
      "mshell adds themes, provider pickers, history and a confirmation step before running.",
      "Install with npm, Bun, pnpm or Yarn: @austinthesing/magic-shell.",
    ],
    makerHandle: "designxdevelop",
    cohort: "dxd",
    category: "CLI / TUI",
    tags: ["CLI", "TUI", "AI"],
    features: [],
    plate: "terminal",
    year: "2026",
    bloodVersion: "0.0.24",
    target: "Native · npm",
    accent: "#ff5a4a",
    accent2: "#3dd68c",
    links: {
      demo: "https://designxdevelop.com/tools/magic-shell/",
      repo: "https://github.com/designxdevelop/magic-shell",
    },
    specs: [
      { label: "Package", value: "@austinthesing/magic-shell" },
      { label: "Binaries", value: "macOS arm64 · Linux x64 / arm64" },
      { label: "Startup", value: "8–16× faster than v1" },
    ],
    order: 4,
  },
  {
    slug: "fluid-webgl",
    title: "Fluid WebGL",
    tagline: "A fluid simulation written in Blood. WebGL2 draws it.",
    summary:
      "A particle fluid written in Blood, compiled to WebAssembly and drawn with WebGL2 on blood-lang.org. Click to splash, hold to pull.",
    story: [
      "A particle fluid simulation written in Blood and compiled to WebAssembly. WebGL2 draws the particles while Blood updates their momentum, orbits and drift.",
      "The whole simulation is a small set of Blood functions: share momentum between nearby drops, orbit a slice of them, then drift the field toward the pointer.",
      "Blood compiles to WebAssembly and updates the particles in the browser; WebGL2 draws them.",
    ],
    notes: [
      "Compiled from Blood to WebAssembly; WebGL2 handles rendering.",
      "Click to splash the field; hold to pull it toward the pointer.",
      "Source and the live demo sit on blood-lang.org.",
    ],
    makerHandle: "blood",
    cohort: "official",
    category: "Web",
    tags: ["Web", "WASM", "Graphics"],
    features: ["WebAssembly"],
    plate: "fluid",
    year: "2026",
    bloodVersion: "Blood demo",
    target: "WebAssembly · WebGL2",
    accent: "#ff4655",
    accent2: "#ff8b5e",
    links: {
      demo: "https://blood-lang.org/#wasm",
      repo: "https://github.com/anomalyco/blood",
    },
    specs: [
      { label: "Output", value: "WebAssembly" },
      { label: "Renderer", value: "WebGL2" },
      { label: "Interaction", value: "Click / hold" },
    ],
    snippet: {
      caption: "Moving particles in Blood.",
      code: `fn move_fluid(
    mut drops: [Particle],
    hand: Hand, time: f32, dt: f32,
) {
    let radius = reach(drops.len())
    let n = SPRAY
    share_momentum(mut drops[..n], radius)
    share_momentum(mut drops[n..], radius)
    orbit(mut drops[..n], time)
    drift(mut drops, hand, time, dt)
}`,
    },
    order: 5,
  },
  {
    slug: "theranos",
    title: "Theranos",
    tagline: "Run your tests on a single drop of Blood.",
    summary:
      "An unofficial test runner for Blood and 40 other runtimes, with shrinking when two implementations disagree.",
    story: [
      "Theranos is an unofficial test runner for Blood and a way to test code across languages. Run pytest, Vitest and Cargo together, check a single C++ file, or compare a Rust port with its Python reference.",
      "When two implementations disagree, Theranos can shrink the input and hand you a regression test. Native Blood tests turn the compiler's JSON into individual results with cached verdicts, case counts and replay commands.",
      "The demo is a ledger that loses a cent in JavaScript and keeps it everywhere else: one command, every runtime, the disagreement isolated.",
    ],
    notes: [
      "Unofficial: Theranos is a Design X Develop tool, not part of the Blood compiler.",
      "Supports 40 test runners, including native Blood tests, pytest, Vitest and Cargo.",
      "Installs from a signed release archive with no sudo required.",
    ],
    makerHandle: "designxdevelop",
    cohort: "dxd",
    category: "Testing",
    tags: ["Testing", "CLI", "Native"],
    features: [],
    plate: "lab",
    year: "2026",
    bloodVersion: "0.0.21+",
    target: "Native · CLI",
    accent: "#ff4655",
    accent2: "#f2e8da",
    links: {
      demo: "https://designxdevelop.com/tools/theranos/",
      repo: "https://github.com/designxdevelop/theranos",
    },
    specs: [
      { label: "Runners", value: "40, including native Blood tests" },
      { label: "Demo board", value: "8 blood types" },
      { label: "Install", value: "Prebuilt release archive" },
    ],
    order: 6,
  },
  {
    slug: "airlock",
    title: "Airlock",
    tagline: "Prove both doors never open at once.",
    summary:
      "Blood's model checker explores every reachable state. Break the interlock and it shows the shortest path to the bug.",
    story: [
      "The checker explores the states a model can reach. If a rule breaks, it shows the shortest path there.",
      "This airlock has two doors that must never be open together. With the interlock on, the checker proves the rule. With it off, both doors open in zero steps and the counterexample is right there.",
      "It is a small, legible example of built-in verification: a rule, a model, and a verdict you can replay.",
    ],
    notes: [
      "Built-in model checking: verify.spec and try_explore.",
      "Reports verify.Proof.Proved when the invariant holds.",
      "Toggle between fixed and buggy interlock on blood-lang.org.",
    ],
    makerHandle: "blood",
    cohort: "official",
    category: "Language",
    tags: ["Verification", "Systems", "Model checking"],
    features: ["Verification"],
    plate: "airlock",
    year: "2026",
    bloodVersion: "Blood demo",
    target: "Model checker",
    accent: "#ff4655",
    accent2: "#3dd68c",
    links: { demo: "https://blood-lang.org/#verify" },
    specs: [
      { label: "Invariant", value: "¬(inner open ∧ outer open)" },
      { label: "Buggy model", value: "Both open in 0 steps" },
      { label: "Good model", value: "Proved, no counterexample" },
    ],
    snippet: {
      caption: "An airlock that must never open both doors.",
      code: `test "both doors must never be open together" {
    let lock = Airlock { interlock: false }
    let model = verify.spec<Airlock, State, Action>(lock)
    let report = model.try_explore(.{ name: "airlock" })
    assert report.verdict is verify.Proof.Proved { .. }
}`,
    },
    order: 7,
  },
  {
    slug: "dxd-fyi",
    title: "dxd.fyi",
    tagline: "A URL shortener with a Blood engine.",
    summary:
      "Routing, validation, SQL and server-rendered admin HTML run as one Blood WebAssembly module inside a Cloudflare Worker.",
    story: [
      "dxd.fyi is Design X Develop's personal URL shortener: short links redirect, a branded admin lives at /admin, and a bearer-token API sits at /api/v1/*.",
      "One Cloudflare Worker serves everything. Blood 0.0.24 compiles to worker/server.wasm and owns routing, validation, SQL text, state transitions, server-rendered HTML and JSON. A thin JavaScript host handles D1, Better Auth, assets and click rollup.",
      "Every redirect reads D1 directly. No KV, Durable Objects, Cache API, R2 or Analytics Engine in v1 — just one Worker, one database per environment, and a Blood engine in the middle.",
    ],
    notes: [
      "Blood 0.0.24 compiled to a zero-import WebAssembly module.",
      "Host injects trusted request facts; SQL runs against D1 with bound parameters only.",
      "Static assets come from the Worker's assets binding; no redirect cache.",
    ],
    makerHandle: "designxdevelop",
    cohort: "dxd",
    category: "Web",
    tags: ["Web", "WASM", "Cloudflare"],
    features: ["WebAssembly"],
    plate: "link",
    year: "2026",
    bloodVersion: "0.0.24",
    target: "WebAssembly · Cloudflare Worker",
    accent: "#ffbd4a",
    accent2: "#f3ede4",
    links: {
      demo: "https://dxd.fyi",
    },
    specs: [
      { label: "Engine", value: "Blood → server.wasm" },
      { label: "Storage", value: "Cloudflare D1" },
      { label: "Auth", value: "Passkeys + Bearer API" },
    ],
    order: 8,
  },
  {
    slug: "vault",
    title: "Vault",
    tagline: "Property tests that shrink the bug for you.",
    summary:
      "Random inputs try to break your invariants. When one fails, the runner shrinks it to the smallest failing case.",
    story: [
      "Property tests run on random inputs. On failure, the runner looks for a smaller input that still fails.",
      "This vault demo has a deliberate bug: a locked balance can still be withdrawn. The test catches it after six cases and shrinks the failure to the smallest repro, 81 < 104.",
      "You write the invariant; Blood finds a counterexample and shrinks it to something readable.",
    ],
    notes: [
      "Randomized inputs come from std.Tape.",
      "Shrinking reduces a failure while the assertion still breaks.",
      "The lock check is deliberately missing from Withdraw in the demo.",
    ],
    makerHandle: "blood",
    cohort: "official",
    category: "Testing",
    tags: ["Testing", "Shrinking", "Property tests"],
    features: ["Property tests"],
    plate: "vault",
    year: "2026",
    bloodVersion: "Blood demo",
    target: "Property tests · shrinker",
    accent: "#ff4655",
    accent2: "#3dd68c",
    links: { demo: "https://blood-lang.org/#shrinking" },
    specs: [
      { label: "Invariant", value: "A locked balance never decreases" },
      { label: "Failing case", value: "6" },
      { label: "Minimal repro", value: "81 < 104" },
    ],
    snippet: {
      caption: "A locked balance must never decrease.",
      code: `test "a locked balance never decreases" (seed: u64, mut random: std.Tape) {
    let v = Vault { balance: 0, locked: false }
    for _ in 0..random.pick(10) {
        let before = v
        apply(mut v, random.draw<Action>())
        if !before.locked { continue }
        assert v.balance >= before.balance
    }
}`,
    },
    order: 9,
  },
  {
    slug: "byte-search",
    title: "Byte Search",
    tagline: "Safe code. Thirty-two bytes at a time.",
    summary:
      "A SIMD loop whose length check lets the compiler remove the extra bounds check. No unsafe block in sight.",
    story: [
      "A 32-byte SIMD load sits inside a loop whose condition proves the load stays in bounds, so release builds drop the extra bounds check.",
      "The remaining tail is handled by an ordinary slice scan. Click a byte on blood-lang.org to watch the window move, or drag it past the end to see the bounds proof in action.",
      "Safe code can load 32 bytes at once. The compiler does the bookkeeping.",
    ],
    notes: [
      "std.simd.u8x32.load reads 32 bytes per iteration.",
      "Loop condition pos + 32 <= data.len() proves each load is in bounds.",
      "The tail uses a normal data[pos..].any scan.",
    ],
    makerHandle: "blood",
    cohort: "official",
    category: "Systems",
    tags: ["Systems", "SIMD", "Zero unsafe"],
    features: ["Zero unsafe"],
    plate: "bytes",
    year: "2026",
    bloodVersion: "Blood demo",
    target: "SIMD · release build",
    accent: "#3dd68c",
    accent2: "#ff4655",
    links: { demo: "https://blood-lang.org/#proof" },
    specs: [
      { label: "Load width", value: "32 bytes (u8x32)" },
      { label: "Unsafe blocks", value: "0" },
      { label: "Extra bounds check", value: "Removed in release" },
    ],
    snippet: {
      caption: "A bounds-check-free SIMD loop, written in safe Blood.",
      code: `fn has_byte(data: [u8], b: u8) -> bool {
    let needle = std.simd.u8x32.splat(b)
    let pos: u64 = 0
    while pos + 32 <= data.len() {
        let block = std.simd.u8x32.load(data, pos)
        if (block == needle).any() { return true }
        pos += 32
    }
    data[pos..].any { byte => byte == b }
}`,
    },
    order: 10,
  },
  {
    slug: "derive-json",
    title: "Derive JSON",
    tagline: "Write the struct. Derive the codec.",
    summary:
      "@derive calls a Blood function at compile time to generate a JSON codec, field names and all.",
    story: [
      "Metaprogramming in Blood: @derive(std.Json) calls a Blood function at compile time to generate code. Rename a field, omit an empty option, and watch the output change.",
      "On blood-lang.org, the demo is a moon observation: select a crater to add or remove its name and the JSON updates with the renamed target field. When the option is empty, the crater key disappears.",
      "It is a practical kind of compile-time code generation: no runtime reflection, just generated code you can inspect.",
    ],
    notes: [
      "@std.Json(rename: \"target\") changes the serialized field name.",
      "@std.Json(omit_empty: true) drops an empty Option field.",
      "The codec is generated during compilation by a Blood function.",
    ],
    makerHandle: "blood",
    cohort: "official",
    category: "Language",
    tags: ["Meta", "JSON", "Compile time"],
    features: ["Metaprogramming"],
    plate: "derive",
    year: "2026",
    bloodVersion: "Blood demo",
    target: "Compile-time metaprogramming",
    accent: "#ff8b5e",
    accent2: "#f2e8da",
    links: { demo: "https://blood-lang.org/#meta" },
    specs: [
      { label: "Attribute", value: "@derive(std.Json)" },
      { label: "Field rename", value: "name → target" },
      { label: "Empty policy", value: "crater omitted" },
    ],
    snippet: {
      caption: "A struct that generates its own JSON codec.",
      code: `@derive(std.Json)
struct Observation {
    @std.Json(rename: "target")
    name: str,
    @std.Json(omit_empty: true)
    crater: Option<str>,
}`,
    },
    order: 11,
  },
  {
    slug: "race-ok",
    title: "Race OK",
    tagline: "First success wins. The rest get cancelled.",
    summary:
      "Structured concurrency with race_ok: four fetches start together; the first win returns and the losers are cancelled.",
    story: [
      "Run tasks together, or race them and cancel the rest. A scope waits for every task to finish, including cleanup after cancellation.",
      "In the demo, race_ok takes the first success. East fails, then EU succeeds. The remaining fetches are cancelled and the scope returns at 34 ms, six milliseconds after the cancel at 28 ms.",
      "It is a compact look at structured concurrency: no orphaned tasks, no manual cancellation bookkeeping.",
    ],
    notes: [
      "race_ok returns the first success and cancels the rest.",
      "A scope waits for all tasks, including cleanup after cancellation.",
      "East fails first; EU wins at 34 ms; West and Asia are cancelled at 28 ms.",
    ],
    makerHandle: "blood",
    cohort: "official",
    category: "Language",
    tags: ["Concurrency", "Effects", "Cancellation"],
    features: ["Concurrency"],
    plate: "race",
    year: "2026",
    bloodVersion: "Blood demo",
    target: "Structured concurrency",
    accent: "#3dd68c",
    accent2: "#ff4655",
    links: { demo: "https://blood-lang.org/#concurrency" },
    specs: [
      { label: "Winner", value: "EU, first success" },
      { label: "Losers", value: "West, Asia cancelled" },
      { label: "Timing", value: "Cancel 28 ms · return 34 ms" },
    ],
    snippet: {
      caption: "Four requests, first success wins.",
      code: `let hit = race_ok {
    fetch(.East)?,
    fetch(.Eu)?,
    fetch(.West)?,
    fetch(.Asia)?
}`,
    },
    order: 12,
  },
];

export function makerFor(handle: string): Maker | undefined {
  return MAKERS.find((maker) => maker.handle === handle);
}

export function getMakerForProject(project: Project): Maker {
  return makerFor(project.makerHandle) ?? MAKERS[0];
}
