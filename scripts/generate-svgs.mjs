// Generates the animated SVGs used in the profile README.
// Run: node scripts/generate-svgs.mjs
import { writeFileSync, mkdirSync } from "node:fs";

mkdirSync("assets", { recursive: true });

const MONO = `ui-monospace, 'SFMono-Regular', 'Cascadia Code', Consolas, 'Liberation Mono', Menlo, monospace`;
const SANS = `-apple-system, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ------------------------------------------------------------------ */
/* 1. Hero banner — the flowing wave from ahmadelhaj.dev, animated     */
/* ------------------------------------------------------------------ */
function header() {
  const W = 1440, H = 340;
  const wave = (h, k) =>
    `M0 ${190 + h * 2} C${350 + k * 40} ${320 - h * 4} ${570 - k * 50} ${70 + h * 5} 900 ${194 + h} S${1260 + k * 30} ${80 - h * 2} 1440 ${45 + h * 3}`;
  const paths = Array.from({ length: 48 }, (_, h) => {
    const a = wave(h, 0), b = wave(h, 1), c = wave(h, -1);
    const dur = 9 + (h % 6);
    return `<path d="${a}"><animate attributeName="d" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1" keyTimes="0;0.33;0.66;1" values="${a};${b};${c};${a}"/></path>`;
  }).join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ahmad Elhaj — Software Development Engineer in Test">
  <title>Ahmad Elhaj — Software Development Engineer in Test</title>
  <defs>
    <linearGradient id="g" x1="0" x2="1">
      <stop stop-color="#1b5ea8" stop-opacity=".18"/>
      <stop offset=".57" stop-color="#2D8CEE" stop-opacity=".6"/>
      <stop offset="1" stop-color="#6eb4ff" stop-opacity=".38"/>
    </linearGradient>
    <radialGradient id="glow" cx=".18" cy=".35" r=".6">
      <stop stop-color="#2D8CEE" stop-opacity=".18"/>
      <stop offset="1" stop-color="#2D8CEE" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="r"><rect width="${W}" height="${H}" rx="18"/></clipPath>
    <style>
      .in { opacity: 0; animation: up .9s cubic-bezier(.2,.7,.2,1) forwards; }
      .d1 { animation-delay: .15s } .d2 { animation-delay: .45s } .d3 { animation-delay: .75s } .d4 { animation-delay: 1.05s }
      @keyframes up { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
      .dot { animation: pulse 2.4s ease-in-out infinite; }
      @keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
      .caret { animation: blink 1s steps(1) infinite; }
      @keyframes blink { 50% { opacity: 0 } }
    </style>
  </defs>
  <g clip-path="url(#r)">
    <rect width="${W}" height="${H}" fill="#0b0f14"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <g fill="none" stroke="url(#g)" stroke-width=".8">
    ${paths}
    </g>
    <g font-family="${SANS}">
      <text class="in d1" x="80" y="150" font-size="76" font-weight="800" fill="#f2f6fa" letter-spacing="-2">Ahmad Elhaj<tspan class="dot" fill="#2D8CEE">.</tspan></text>
      <text class="in d2" x="84" y="196" font-family="${MONO}" font-size="22" fill="#2D8CEE">Software Development Engineer in Test</text>
      <text class="in d3" x="84" y="236" font-size="19" fill="#9fb0c0">Scalable test automation architectures — Playwright · C# · .NET · AI-first workflows</text>
      <g class="in d4" font-family="${MONO}" font-size="16" fill="#7d8b99">
        <text x="84" y="282">📍 Corona, California   ↗ <tspan fill="#6eb4ff">ahmadelhaj.dev</tspan><tspan class="caret" fill="#2D8CEE"> ▋</tspan></text>
      </g>
    </g>
    <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="#26323b"/>
  </g>
</svg>`;
}

/* ------------------------------------------------------------------ */
/* 2. Animated Playwright test run (looping), dark + light             */
/* ------------------------------------------------------------------ */
function terminal(theme) {
  const t = theme === "dark"
    ? { bg: "#0d1117", bar: "#161b22", line: "#26323b", fg: "#e6edf3", dim: "#7d8b99", blue: "#2D8CEE", green: "#3fb950", yellow: "#d29922", str: "#a5d6ff" }
    : { bg: "#ffffff", bar: "#f3f5f8", line: "#d0d7de", fg: "#1f2328", dim: "#656d76", blue: "#0969da", green: "#1a7f37", yellow: "#9a6700", str: "#0a3069" };

  const W = 900, CW = 9, FS = 15, LH = 25, X = 28, Y0 = 78;
  const T = 16; // loop length in seconds
  const cmd = "npx playwright test profile.spec.ts --reporter=list";
  const typeStart = 0.6, typeEnd = 2.6;

  const tests = [
    ["identity", "name is 'Ahmad Elhaj'", 118],
    ["identity", "role is 'SDET'", 41],
    ["stack", "stack contains 'Playwright', 'C#', '.NET'", 87],
    ["focus", "focus is 'AI-first automation'", 63],
    ["location", "is based in 'Corona, California'", 29],
    ["website", "ahmadelhaj.dev responds 200 OK", 312],
    ["oss", "offline-emergency-library has 190+ ⭐", 154],
  ];

  // [content(svg tspans), appearAt]
  const lines = [];
  lines.push([`<tspan fill="${t.dim}">Running ${tests.length} tests using 4 workers</tspan>`, 3.1]);
  tests.forEach(([suite, name, ms], i) => {
    lines.push([
      `<tspan fill="${t.green}">  ✓ </tspan><tspan fill="${t.dim}">${i + 1} [chromium] › profile.spec.ts › ${suite} › </tspan><tspan fill="${t.fg}">${esc(name).replace(/'([^']*)'/g, `<tspan fill="${t.str}">'$1'</tspan>`)}</tspan><tspan fill="${t.dim}"> (${ms}ms)</tspan>`,
      3.7 + i * 0.45,
    ]);
  });
  const after = 3.7 + tests.length * 0.45 + 0.4;
  lines.push([``, after]);
  lines.push([`<tspan fill="${t.green}" font-weight="700">  ${tests.length} passed</tspan><tspan fill="${t.dim}"> (1.4s)</tspan>`, after + 0.1]);
  lines.push([`<tspan fill="${t.dim}">  To open the live report: </tspan><tspan fill="${t.blue}" text-decoration="underline">https://ahmadelhaj.dev</tspan>`, after + 0.6]);

  const kt = (s) => (s / T).toFixed(4);
  const show = (at) =>
    `<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;${kt(at)};${kt(T - 0.6)}" values="0;1;0"/>`;

  const body = lines
    .map(([c, at], i) => `<text x="${X}" y="${Y0 + LH * (i + 1)}" opacity="0">${c}${show(at)}</text>`)
    .join("\n    ");

  // typing effect for the command
  const promptW = "ahmad@corona:~$ ".length * CW;
  const n = cmd.length;
  const wKeys = [0], wVals = [0];
  for (let i = 1; i <= n; i++) { wKeys.push(typeStart + ((typeEnd - typeStart) * i) / n); wVals.push(i * CW); }
  const typeKT = ["0", ...wKeys.slice(1).map(kt), kt(T - 0.6)].join(";");
  const typeV = [...wVals, 0].join(";");
  const caretX = [X + promptW, ...wVals.slice(1).map((v) => X + promptW + v), X + promptW].join(";");

  const finalY = Y0 + LH * (lines.length + 1);
  const H = finalY + 40;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Animated Playwright test run: all profile tests pass">
  <title>npx playwright test profile.spec.ts — ${tests.length} passed</title>
  <defs>
    <clipPath id="type"><rect x="${X + promptW}" y="${Y0 - 20}" height="30" width="0">
      <animate attributeName="width" dur="${T}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${typeKT}" values="${typeV}"/>
    </rect></clipPath>
    <style>.c{animation:b 1s steps(1) infinite}@keyframes b{50%{opacity:0}}</style>
  </defs>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="${t.bg}" stroke="${t.line}"/>
  <path d="M.5 40V12.5a12 12 0 0 1 12-12h${W - 25}a12 12 0 0 1 12 12V40z" fill="${t.bar}"/>
  <line x1="0" x2="${W}" y1="40.5" y2="40.5" stroke="${t.line}"/>
  <circle cx="24" cy="20" r="6" fill="#ff5f57"/><circle cx="44" cy="20" r="6" fill="#febc2e"/><circle cx="64" cy="20" r="6" fill="#28c840"/>
  <text x="${W / 2}" y="25" text-anchor="middle" font-family="${MONO}" font-size="13" fill="${t.dim}">ahmad@corona — profile.spec.ts</text>
  <g font-family="${MONO}" font-size="${FS}" xml:space="preserve">
    <text x="${X}" y="${Y0}"><tspan fill="${t.blue}" font-weight="700">ahmad@corona</tspan><tspan fill="${t.dim}">:</tspan><tspan fill="${t.green}">~</tspan><tspan fill="${t.dim}">$ </tspan></text>
    <text x="${X + promptW}" y="${Y0}" fill="${t.fg}" clip-path="url(#type)" textLength="${n * CW}" lengthAdjust="spacingAndGlyphs">${esc(cmd)}</text>
    <rect y="${Y0 - 14}" width="9" height="18" fill="${t.blue}" opacity=".85">
      <animate attributeName="x" dur="${T}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${typeKT}" values="${caretX}"/>
      <animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;${kt(3.0)};${kt(T - 0.6)}" values=".85;0;.85"/>
    </rect>
    ${body}
    <text x="${X}" y="${finalY}" opacity="0"><tspan fill="${t.blue}" font-weight="700">ahmad@corona</tspan><tspan fill="${t.dim}">:</tspan><tspan fill="${t.green}">~</tspan><tspan fill="${t.dim}">$ </tspan><tspan class="c" fill="${t.blue}">▋</tspan>${show(after + 1.1)}</text>
  </g>
</svg>`;
}

/* ------------------------------------------------------------------ */
/* 3. Section dividers — animated "progress" bar in the site's blue     */
/* ------------------------------------------------------------------ */
function divider() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="8" viewBox="0 0 1200 8">
  <defs><linearGradient id="d" x1="0" x2="1"><stop stop-color="#2D8CEE" stop-opacity="0"/><stop offset=".5" stop-color="#6eb4ff"/><stop offset="1" stop-color="#2D8CEE" stop-opacity="0"/></linearGradient></defs>
  <rect y="3.5" width="1200" height="1" fill="#2D8CEE" opacity=".25"/>
  <rect y="2" width="300" height="4" rx="2" fill="url(#d)"><animate attributeName="x" from="-300" to="1200" dur="4s" repeatCount="indefinite"/></rect>
</svg>`;
}

writeFileSync("assets/header.svg", header());
writeFileSync("assets/terminal-dark.svg", terminal("dark"));
writeFileSync("assets/terminal-light.svg", terminal("light"));
writeFileSync("assets/divider.svg", divider());
console.log("SVGs written to assets/");
