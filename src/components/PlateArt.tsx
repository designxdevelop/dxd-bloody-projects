import type { Project } from "../types";

const MONO = "var(--font-mono)";
const DISPLAY = "var(--font-display)";

function FrameLines({ color = "#f3ede4" }: { color?: string }) {
  return (
    <g stroke={color} strokeOpacity="0.07" strokeWidth="1">
      <path d="M100 0v300M200 0v300M300 0v300M0 100h400M0 200h400" />
    </g>
  );
}

function PercentArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <defs>
        <radialGradient id="pc-glow" cx="62%" cy="48%" r="70%">
          <stop offset="0" stopColor="#ff4655" stopOpacity="0.28" />
          <stop offset="1" stopColor="#090909" stopOpacity="0" />
        </radialGradient>
        <pattern id="pc-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#f3ede4" fillOpacity="0.14" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="#0c0b0b" />
      <rect width="400" height="300" fill="url(#pc-dots)" />
      <rect width="400" height="300" fill="url(#pc-glow)" />
      <text x="24" y="46" fontFamily={MONO} fontSize="11" letterSpacing="1.6" fill="#a89d98">
        REPO → BLOOD SCORE
      </text>
      <text x="24" y="104" fontFamily={DISPLAY} fontSize="70" fill="#f3ede4">
        HOW MUCH
      </text>
      <text x="24" y="164" fontFamily={DISPLAY} fontSize="70" fill="var(--accent)">
        BLOOD?
      </text>
      <text x="24" y="196" fontFamily={MONO} fontSize="12" fill="#a89d98">
        github.com/owner/repo
      </text>
      <g transform="translate(250 52) rotate(8)">
        <rect x="0" y="0" width="112" height="188" rx="14" fill="#171415" stroke="#ff4655" strokeWidth="2.5" />
        <rect x="10" y="14" width="92" height="160" rx="7" fill="#0d0c0c" />
        <rect x="22" y="48" width="68" height="88" rx="3" fill="#f3ede4" />
        <text x="56" y="86" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#161313">
          BLOOD
        </text>
        <text x="56" y="122" textAnchor="middle" fontFamily={DISPLAY} fontSize="54" fill="#e11d33">
          %
        </text>
        <path d="M22 144h68M30 150v4M38 150v6M46 150v4M54 150v7M62 150v4M70 150v6M78 150v4" stroke="#161313" strokeWidth="2" />
        <circle cx="56" cy="-6" r="7" fill="#0c0b0b" stroke="#ff4655" strokeWidth="2.5" />
        <path d="M22 188v20c0 8 8 8 12 2s10-2 10 6 12 8 16 0 12-12 24-10" fill="none" stroke="#ff4655" strokeWidth="2.5" />
      </g>
      <g transform="translate(24 236)">
        <rect width="150" height="26" fill="var(--accent)" />
        <text x="12" y="17" fontFamily={MONO} fontSize="10.5" fontWeight="700" letterSpacing="0.6" fill="#150708">
          100 × .blood BYTES
        </text>
      </g>
    </svg>
  );
}

function TerminalArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <FrameLines />
      <rect width="400" height="300" fill="#0b0a0a" />
      <rect x="0" y="0" width="6" height="300" fill="var(--accent)" />
      <g className="art-terminal-float">
        <rect x="24" y="62" width="352" height="84" fill="#141213" stroke="#f3ede4" strokeOpacity="0.16" />
        <text x="40" y="88" fontFamily={MONO} fontSize="10" fill="var(--accent)">
          ~ ❯ msh
        </text>
        <text x="86" y="88" fontFamily={MONO} fontSize="11.5" fill="#f3ede4">
          "find every file over 100 MB"
        </text>
        <text x="40" y="114" fontFamily={MONO} fontSize="9.5" fill="#8c817c">
          translate → review → run
        </text>
        <rect x="40" y="124" width="100" height="3" fill="var(--accent)" />
        <rect x="146" y="124" width="22" height="3" fill="#3dd68c" />
      </g>
      <g className="art-terminal-reply">
        <rect x="50" y="164" width="326" height="72" fill="#0f1a15" stroke="#3dd68c" strokeOpacity="0.5" />
        <text x="66" y="187" fontFamily={MONO} fontSize="9.5" letterSpacing="1.2" fill="#3dd68c">
          PROPOSED COMMAND
        </text>
        <text x="66" y="212" fontFamily={MONO} fontSize="12.5" fill="#f3ede4">
          find . -type f -size +100M
        </text>
        <rect x="284" y="198" width="76" height="24" fill="#3dd68c" />
        <text x="322" y="214" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill="#07110c">
          RUN?
        </text>
      </g>
      <text x="28" y="272" fontFamily={DISPLAY} fontSize="42" fill="#f3ede4" fillOpacity="0.92">
        msh
      </text>
      <text x="102" y="271" fontFamily={MONO} fontSize="10" fill="#8c817c">
        8–16× faster startup
      </text>
    </svg>
  );
}

function LabArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <rect width="400" height="300" fill="#140a0c" />
      <g stroke="#ff4655" strokeOpacity="0.12" strokeWidth="1">
        <path d="M0 50h400M0 100h400M0 150h400M0 200h400M0 250h400M50 0v300M100 0v300M150 0v300M200 0v300M250 0v300M300 0v300M350 0v300" />
      </g>
      <g transform="translate(288 42) rotate(16)" opacity="0.9">
        <path d="M28 12c22 32 38 50 38 76a38 38 0 0 1-76 0c0-26 16-44 38-76Z" fill="none" stroke="#ff4655" strokeWidth="3" />
        <circle cx="44" cy="90" r="10" fill="#ff4655" />
      </g>
      <g transform="translate(24 34) rotate(-1.5)">
        <rect x="0" y="0" width="250" height="220" fill="#f2e8da" />
        <rect x="0" y="0" width="250" height="30" fill="#e11d33" />
        <text x="14" y="20" fontFamily={MONO} fontSize="10.5" fontWeight="700" letterSpacing="1.1" fill="#f8f1e7">
          THERANOS / BLOOD PANEL
        </text>
        <text x="14" y="54" fontFamily={MONO} fontSize="9" letterSpacing="1" fill="#766a63">
          3 RUNTIMES · ONE LEDGER
        </text>
        {[
          { y: 76, status: "PASS", lang: "Python", color: "#1a1716" },
          { y: 112, status: "FAIL", lang: "JavaScript", color: "#e11d33" },
          { y: 148, status: "PASS", lang: "Ruby", color: "#1a1716" },
        ].map((row) => (
          <g key={row.lang}>
            <text x="14" y={row.y} fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={row.status === "FAIL" ? "#e11d33" : "#1b7a4c"}>
              {row.status}
            </text>
            <text x="60" y={row.y} fontFamily={MONO} fontSize="11" fill={row.color}>
              B+ Ledger · cents
            </text>
            <text x="14" y={row.y + 15} fontFamily={MONO} fontSize="9" fill="#8b7e76">
              {row.lang}
            </text>
            {row.status === "FAIL" && <rect x="8" y={row.y + 22} width="234" height="1.5" fill="#e11d33" />}
          </g>
        ))}
        <path d="M14 186h222" stroke="#1a1716" strokeOpacity="0.25" />
        <text x="14" y="206" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#1a1716">
          11 passed · 1 failed
        </text>
      </g>
      <text x="376" y="286" textAnchor="end" fontFamily={DISPLAY} fontSize="30" fill="#f3ede4">
        ONE DROP.
      </text>
      <text x="26" y="286" fontFamily={MONO} fontSize="9.5" letterSpacing="1" fill="#ff8f99">
        40 RUNNERS · BLOOD TESTS
      </text>
    </svg>
  );
}

function LinkArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <rect width="400" height="300" fill="#110f0b" />
      <FrameLines color="#ffbd4a" />
      <text x="304" y="286" textAnchor="end" fontFamily={DISPLAY} fontSize="250" fill="#ffbd4a" fillOpacity="0.07">
        302
      </text>
      <rect x="26" y="66" width="310" height="72" fill="var(--accent)" />
      <text x="44" y="115" fontFamily={DISPLAY} fontSize="52" fill="#141006">
        dxd.fyi
      </text>
      <path d="m296 90 18 12-18 12" fill="none" stroke="#141006" strokeWidth="3.5" />
      <rect x="50" y="158" width="300" height="62" fill="#17130d" stroke="#ffbd4a" strokeOpacity="0.55" />
      <text x="68" y="182" fontFamily={MONO} fontSize="9" letterSpacing="1.2" fill="#ffbd4a">
        GET /r/blood
      </text>
      <text x="68" y="203" fontFamily={MONO} fontSize="11.5" fill="#f3ede4">
        → 302 designxdevelop.com
      </text>
      <g className="art-link-pulse">
        <circle cx="348" cy="189" r="5" fill="#3dd68c" />
        <circle cx="348" cy="189" r="11" fill="none" stroke="#3dd68c" strokeOpacity="0.45" />
      </g>
      <text x="26" y="266" fontFamily={MONO} fontSize="9.5" fill="#b7a785">
        ROUTES · VALIDATION · SQL · ADMIN HTML
      </text>
      <text x="26" y="282" fontFamily={MONO} fontSize="9.5" fill="#6f6450">
        all compiled from Blood 0.0.24
      </text>
    </svg>
  );
}

const FLUID_DOTS: [number, number, number, number][] = [
  [86, 190, 5, 0.9], [108, 158, 3, 0.7], [130, 122, 6, 0.85], [160, 96, 3.5, 0.6],
  [192, 74, 5, 0.8], [228, 88, 3, 0.55], [256, 118, 6, 0.7], [284, 150, 3.5, 0.9],
  [300, 186, 5, 0.75], [286, 222, 3, 0.65], [254, 248, 6, 0.8], [222, 264, 3.5, 0.55],
  [182, 252, 5, 0.9], [148, 266, 3, 0.7], [118, 240, 6, 0.8], [72, 226, 3.5, 0.6],
  [142, 196, 10, 0.2], [212, 182, 14, 0.16], [176, 140, 8, 0.24], [240, 212, 7, 0.3],
  [102, 110, 4, 0.4], [322, 240, 4, 0.45], [58, 152, 3, 0.5], [334, 118, 3.5, 0.5],
];

function FluidArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <defs>
        <radialGradient id="fl-grad" cx="42%" cy="46%" r="62%">
          <stop offset="0" stopColor="#ffb199" />
          <stop offset="0.28" stopColor="#ff5c58" />
          <stop offset="0.65" stopColor="#e11d33" />
          <stop offset="1" stopColor="#4a0611" />
        </radialGradient>
        <radialGradient id="fl-lite" cx="34%" cy="32%" r="55%">
          <stop offset="0" stopColor="#ffe6d8" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#ff8b6b" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ff4655" stopOpacity="0" />
        </radialGradient>
        <pattern id="fl-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#f3ede4" fillOpacity="0.18" />
        </pattern>
        <filter id="fl-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <rect width="400" height="300" fill="#090708" />
      <rect width="400" height="300" fill="url(#fl-dots)" />
      <ellipse cx="200" cy="160" rx="140" ry="118" fill="#e11d33" fillOpacity="0.35" filter="url(#fl-soft)" />
      <g className="art-fluid-blob">
        <path
          d="M196 42c62 8 126 58 132 122 6 64-42 108-106 112-64 4-122-28-134-82-12-54 30-88 66-112 19-13 28-34 42-40Z"
          fill="url(#fl-grad)"
        />
        <path
          d="M196 42c62 8 126 58 132 122 6 64-42 108-106 112-64 4-122-28-134-82-12-54 30-88 66-112 19-13 28-34 42-40Z"
          fill="url(#fl-lite)"
        />
        <ellipse cx="164" cy="122" rx="46" ry="28" fill="#fff1e6" fillOpacity="0.28" transform="rotate(-28 164 122)" />
      </g>
      <g className="art-fluid-drops">
        {FLUID_DOTS.map(([cx, cy, r, o], index) => (
          <circle key={index} cx={cx} cy={cy} r={r} fill={index % 3 === 0 ? "#ffd7c9" : "#fff5ed"} fillOpacity={o} />
        ))}
      </g>
      <path
        className="art-fluid-orbit"
        d="M42 206c46-78 104-116 174-108 58 6 96 50 142 20"
        fill="none"
        stroke="#f3ede4"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeDasharray="2 5"
      />
      <text x="22" y="276" fontFamily={MONO} fontSize="11" letterSpacing="1" fill="#ffe9df">
        CLICK TO SPLASH ·
      </text>
      <text x="22" y="290" fontFamily={MONO} fontSize="9" letterSpacing="1" fill="#ffc7bb" fillOpacity="0.7">
        HOLD TO PULL
      </text>
    </svg>
  );
}

function AirlockArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <defs>
        <pattern id="al-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="2" height="8" fill="#3dd68c" fillOpacity="0.25" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="#09100e" />
      <FrameLines color="#3dd68c" />
      <rect x="156" y="15" width="88" height="24" fill="#3dd68c" />
      <text x="200" y="31" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" letterSpacing="1" fill="#06120c">
        PROVED
      </text>
      {[
        { x: 44, label: "INNER" },
        { x: 236, label: "OUTER" },
      ].map((door) => (
        <g key={door.label}>
          <rect x={door.x} y="68" width="120" height="132" fill="#0d1714" stroke="#3dd68c" strokeOpacity="0.4" />
          <rect x={door.x + 12} y="80" width="96" height="94" fill="url(#al-hatch)" stroke="#3dd68c" strokeOpacity="0.35" />
          <path d={`M${door.x + 12} 80l96 94M${door.x + 108} 80l-96 94`} stroke="#3dd68c" strokeOpacity="0.18" />
          <text x={door.x + 60} y="192" textAnchor="middle" fontFamily={MONO} fontSize="9.5" letterSpacing="1.2" fill="#8fb8a4">
            {door.label} DOOR
          </text>
          <rect x={door.x + 32} y="172" width="56" height="14" fill="#3dd68c" fillOpacity="0.18" />
          <text x={door.x + 60} y="182.5" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill="#3dd68c">
            SHUT
          </text>
        </g>
      ))}
      <g className="art-airlock-lock">
        <circle cx="200" cy="132" r="26" fill="#101a16" stroke="#ff4655" strokeWidth="2" />
        <rect x="191" y="128" width="18" height="15" rx="2" fill="#ff4655" />
        <path d="M194 128v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#ff4655" strokeWidth="2.5" />
      </g>
      <text x="200" y="228" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="#d7e9df">
        ¬(inner open ∧ outer open)
      </text>
      <text x="200" y="250" textAnchor="middle" fontFamily={MONO} fontSize="9" letterSpacing="1" fill="#8fb8a4">
        both open: unreachable
      </text>
      <text x="22" y="284" fontFamily={MONO} fontSize="9" letterSpacing="1" fill="#5c8170">
        verify.spec → try_explore → Proof.Proved
      </text>
    </svg>
  );
}

function VaultArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <rect width="400" height="300" fill="#100b0c" />
      <FrameLines color="#ff4655" />
      <text x="24" y="74" fontFamily={DISPLAY} fontSize="34" fill="#f3ede4">
        LOCKED ≠ SAFE
      </text>
      <g className="art-vault-receipt">
        <rect x="26" y="96" width="230" height="136" fill="#f2e8da" transform="rotate(-1.6 141 164)" />
        <g transform="rotate(-1.6 141 164)">
          <text x="44" y="122" fontFamily={MONO} fontSize="9" letterSpacing="1.1" fill="#7d7069">
            CASE 06 / ASSERTION_FAILED
          </text>
          <text x="44" y="164" fontFamily={DISPLAY} fontSize="54" fill="#e11d33">
            81 &lt; 104
          </text>
          <path d="M44 178h194" stroke="#1a1716" strokeOpacity="0.22" />
          <text x="44" y="198" fontFamily={MONO} fontSize="9.5" fill="#4d443f">
            before.locked = true
          </text>
          <text x="44" y="214" fontFamily={MONO} fontSize="9.5" fill="#e11d33">
            balance decreased by 23
          </text>
        </g>
      </g>
      <g transform="translate(284 112) rotate(9)">
        <rect x="0" y="0" width="92" height="54" fill="none" stroke="#ff4655" strokeWidth="2" />
        <text x="46" y="24" textAnchor="middle" fontFamily={DISPLAY} fontSize="21" fill="#ff4655">
          SHRUNK
        </text>
        <text x="46" y="42" textAnchor="middle" fontFamily={MONO} fontSize="8" letterSpacing="1" fill="#ff8f99">
          MINIMAL REPRO
        </text>
      </g>
      <text x="26" y="266" fontFamily={MONO} fontSize="9.5" fill="#b48b8e">
        SHRINK PATH
      </text>
      <path d="M112 263h46M174 263h46" stroke="#ff4655" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="26" y="286" fontFamily={MONO} fontSize="10" fill="#f3ede4">
        100 → 91 → 81
      </text>
      <text x="150" y="286" fontFamily={MONO} fontSize="10" fill="#3dd68c">
        still fails
      </text>
    </svg>
  );
}

function BytesArt() {
  const bytes = ["4d", "6f", "6f", "6e", "00", "1f", "a3", "7c", "62", "6c", "6f", "6f", "64", "ff", "08", "90", "11", "22", "33", "44", "b", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "12", "34", "56", "78", "9a", "bc", "de", "f0", "0a", "1b", "2c", "3d", "4e", "5f", "60", "71", "82", "93"];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <defs>
        <linearGradient id="by-scan" x1="0" x2="1">
          <stop offset="0" stopColor="#3dd68c" stopOpacity="0" />
          <stop offset="0.5" stopColor="#3dd68c" stopOpacity="0.22" />
          <stop offset="1" stopColor="#3dd68c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="#07100c" />
      <text x="24" y="47" fontFamily={MONO} fontSize="10" letterSpacing="1.2" fill="#7ea893">
        has_byte(data, b) · safe simd
      </text>
      <text x="376" y="47" textAnchor="end" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#3dd68c">
        0 unsafe
      </text>
      {bytes.map((byte, index) => {
        const col = index % 8;
        const row = Math.floor(index / 8);
        const x = 28 + col * 43.5;
        const y = 57 + row * 27;
        const inWindow = index < 32;
        const isNeedle = index === 20;
        return (
          <g key={index}>
            <rect
              x={x}
              y={y}
              width="37"
              height="21"
              fill={isNeedle ? "#ff4655" : inWindow ? "#0f2a1f" : "#0b1511"}
              stroke={isNeedle ? "#ff4655" : inWindow ? "#3dd68c" : "#233a2f"}
              strokeOpacity={isNeedle ? 1 : 0.65}
            />
            <text
              x={x + 18.5}
              y={y + 14.5}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="10.5"
              fontWeight={isNeedle || inWindow ? 700 : 400}
              fill={isNeedle ? "#140607" : inWindow ? "#c7f5dd" : "#5e7f6e"}
            >
              {byte}
            </text>
          </g>
        );
      })}
      <rect className="art-bytes-window" x="24" y="52" width="356" height="162" fill="url(#by-scan)" pointerEvents="none" />
      <path d="M24 218v8h352v-8" fill="none" stroke="#3dd68c" strokeWidth="1.5" />
      <text x="200" y="242" textAnchor="middle" fontFamily={MONO} fontSize="9.5" letterSpacing="1" fill="#3dd68c">
        32 BYTES · ONE LOAD
      </text>
      <text x="24" y="266" fontFamily={MONO} fontSize="11" fill="#f3ede4">
        while pos + 32 &lt;= data.len()
      </text>
      <text x="24" y="286" fontFamily={MONO} fontSize="9.5" fill="#7ea893">
        extra bounds check: removed in release
      </text>
    </svg>
  );
}

function DeriveArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <rect width="400" height="300" fill="#130e0d" />
      <FrameLines color="#ff8b5e" />
      <text x="24" y="48" fontFamily={MONO} fontSize="11" letterSpacing="1" fill="#ff8b5e">
        @derive(std.Json)
      </text>
      <g className="art-derive-struct">
        <rect x="24" y="54" width="190" height="142" fill="#0d0b0b" stroke="#f3ede4" strokeOpacity="0.18" />
        <text x="38" y="78" fontFamily={MONO} fontSize="10" fill="#f3ede4">
          struct Observation {"{"}
        </text>
        <text x="38" y="104" fontFamily={MONO} fontSize="9.5" fill="#ff8b5e">
          @std.Json(rename: "target")
        </text>
        <text x="38" y="122" fontFamily={MONO} fontSize="10" fill="#f3ede4">
          name: str,
        </text>
        <text x="38" y="148" fontFamily={MONO} fontSize="9" fill="#a89d98">
          @std.Json(omit_empty: true)
        </text>
        <text x="38" y="166" fontFamily={MONO} fontSize="10" fill="#f3ede4">
          crater: Option&lt;str&gt;,
        </text>
        <text x="38" y="186" fontFamily={MONO} fontSize="10" fill="#f3ede4">
          {"}"}
        </text>
      </g>
      <path d="M218 126h22" stroke="#ff8b5e" strokeWidth="2" />
      <path d="m234 119 7 7-7 7" fill="none" stroke="#ff8b5e" strokeWidth="2" />
      <g className="art-derive-json">
        <rect x="246" y="76" width="130" height="112" fill="#ff8b5e" />
        <text x="260" y="98" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#1a0d08">
          {"{"}
        </text>
        <text x="260" y="118" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#1a0d08">
          "target": "moon",
        </text>
        <text x="260" y="138" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#1a0d08">
          "crater":
        </text>
        <text x="260" y="154" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#1a0d08">
          "Tycho"
        </text>
        <text x="260" y="178" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#1a0d08">
          {"}"}
        </text>
      </g>
      <text x="24" y="232" fontFamily={DISPLAY} fontSize="31" fill="#f3ede4">
        GENERATED AT COMPILE TIME
      </text>
      <text x="24" y="258" fontFamily={MONO} fontSize="9.5" letterSpacing="0.8" fill="#a89d98">
        one Blood function → a JSON codec
      </text>
      <rect x="24" y="272" width="54" height="3" fill="#ff8b5e" />
    </svg>
  );
}

function RaceArt() {
  const lanes = [
    { label: "EAST", note: "failed", width: 54, color: "#ff4655", dim: true },
    { label: "EU", note: "first · 34 ms", width: 214, color: "#3dd68c", dim: false },
    { label: "WEST", note: "cancelled", width: 172, color: "#56645d", dim: true },
    { label: "ASIA", note: "cancelled", width: 152, color: "#56645d", dim: true },
  ];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <rect width="400" height="300" fill="#08100d" />
      <FrameLines color="#3dd68c" />
      <text x="22" y="48" fontFamily={MONO} fontSize="10.5" letterSpacing="1" fill="#8fb8a4">
        race_ok {"{"} fetch × 4 {"}"}
      </text>
      <text x="378" y="48" textAnchor="end" fontFamily={MONO} fontSize="10" fontWeight="700" fill="#3dd68c">
        EU WINS
      </text>
      {lanes.map((lane, index) => {
        const y = 64 + index * 44;
        return (
          <g key={lane.label}>
            <text x="22" y={y + 15} fontFamily={MONO} fontSize="10" fontWeight="700" fill={lane.dim ? "#6f8a7c" : "#f3ede4"}>
              {lane.label}
            </text>
            <rect x="72" y={y + 2} width="204" height="20" fill="#0e1a15" stroke="#f3ede4" strokeOpacity="0.1" />
            <rect
              className={index === 1 ? "art-race-win" : undefined}
              x="72"
              y={y + 2}
              width={lane.width}
              height="20"
              fill={lane.color}
              fillOpacity={lane.dim ? 0.32 : 1}
              stroke={lane.dim ? lane.color : "none"}
              strokeDasharray={lane.dim ? "4 3" : undefined}
            />
            <text x="286" y={y + 16} fontFamily={MONO} fontSize="9" fill={lane.dim ? "#6f8a7c" : "#3dd68c"}>
              {lane.note}
            </text>
          </g>
        );
      })}
      <path d="M218 56v184" stroke="#ffbd4a" strokeWidth="1" strokeDasharray="3 3" />
      <text x="218" y="252" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#ffbd4a">
        28 ms cancel
      </text>
      <path d="M356 56v184" stroke="#3dd68c" strokeWidth="1" strokeDasharray="3 3" />
      <text x="352" y="252" textAnchor="end" fontFamily={MONO} fontSize="8.5" fill="#3dd68c">
        34 ms return
      </text>
      <text x="22" y="280" fontFamily={MONO} fontSize="9.5" fill="#8fb8a4">
        scope waits for cleanup · no orphan tasks
      </text>
    </svg>
  );
}

export function PlateArt({ project, detail = false }: { project: Project; detail?: boolean }) {
  const { plate, image, imageAlt, title } = project;

  if (image && (plate === "percent" || plate === "film" || plate === "beat")) {
    return (
      <img
        className="plate-img"
        src={image}
        alt={imageAlt ?? `${title} preview`}
        loading={detail ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    );
  }

  switch (plate) {
    case "percent":
      return <PercentArt />;
    case "terminal":
      return <TerminalArt />;
    case "lab":
      return <LabArt />;
    case "link":
      return <LinkArt />;
    case "fluid":
      return <FluidArt />;
    case "airlock":
      return <AirlockArt />;
    case "vault":
      return <VaultArt />;
    case "bytes":
      return <BytesArt />;
    case "derive":
      return <DeriveArt />;
    case "race":
    default:
      return <RaceArt />;
  }
}
