// Custom "regression snake": eats the whole contribution graph but leaves
// the letters "AE" standing, spelled out in contribution boxes.
//
//   GITHUB_TOKEN=... node scripts/snake-ae.mjs <user> <outDir>
//
// Writes <outDir>/snake.svg (light) and <outDir>/snake-dark.svg (dark).
import { mkdirSync, writeFileSync } from "node:fs";

const user = process.argv[2] || "elhajahmadj";
const outDir = process.argv[3] || "dist";
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is required");

/* ---------------- contribution calendar ---------------- */
const query = `query($login:String!){ user(login:$login){ contributionsCollection{ contributionCalendar{
  weeks{ contributionDays{ weekday contributionLevel } } } } } }`;
const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "snake-ae" },
  body: JSON.stringify({ query, variables: { login: user } }),
});
const json = await res.json();
if (json.errors) throw new Error(JSON.stringify(json.errors));
const weeks = json.data.user.contributionsCollection.contributionCalendar.weeks;
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const COLS = weeks.length;
const grid = Array.from({ length: COLS }, () => Array(7).fill(null)); // null = no day (partial week)
weeks.forEach((w, x) => w.contributionDays.forEach((d) => (grid[x][d.weekday] = LEVEL[d.contributionLevel] ?? 0)));

/* ---------------- the letters ---------------- */
const GLYPHS = {
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  E: ["####", "#...", "#...", "###.", "#...", "#...", "####"],
};
const word = ["A", "E"], GAP = 2;
const wordW = word.reduce((n, l) => n + GLYPHS[l][0].length, 0) + GAP * (word.length - 1);
const letter = new Set();
let cx = Math.floor((COLS - wordW) / 2);
for (const l of word) {
  GLYPHS[l].forEach((row, y) => [...row].forEach((c, i) => c === "#" && letter.add(`${cx + i},${y}`)));
  cx += GLYPHS[l][0].length + GAP;
}
// letter cells always exist so the word is complete
for (const k of letter) { const [x, y] = k.split(",").map(Number); if (grid[x][y] === null) grid[x][y] = 0; }

/* ---------------- snake path (column serpentine) ---------------- */
const STEP = 0.045;            // seconds per cell
const SNAKE = 7;               // body segments
const path = [];
for (let x = 0; x < COLS; x++) for (let i = 0; i < 7; i++) path.push([x, x % 2 ? 6 - i : i]);
// run in from off-grid and out past the end so the snake enters/leaves cleanly
const lead = Array.from({ length: SNAKE }, (_, i) => [-1 - (SNAKE - 1 - i), 0]);
const last = path[path.length - 1];
const tail = Array.from({ length: SNAKE + 1 }, (_, i) => [last[0] + 1 + i, last[1]]);
const full = [...lead, ...path, ...tail];
const travel = (full.length - 1) * STEP;
const HOLD = 4;                // seconds the finished "AE" stays on screen
const T = travel + HOLD;
const arrive = new Map();      // "x,y" -> seconds when the head reaches it
full.forEach(([x, y], i) => { if (x >= 0 && x < COLS && !arrive.has(`${x},${y}`)) arrive.set(`${x},${y}`, i * STEP); });

/* ---------------- render ---------------- */
const SIZE = 11, PITCH = 14, PAD = 14;
const W = PAD * 2 + COLS * PITCH - (PITCH - SIZE), H = PAD * 2 + 7 * PITCH - (PITCH - SIZE);
const pos = (v) => PAD + v * PITCH;
const k = (s) => Math.min(1, s / T).toFixed(5);

const THEMES = {
  "snake.svg":      { empty: "#ebedf0", levels: ["#ebedf0", "#b6d4f5", "#7fb5ee", "#4a96e6", "#1b5ea8"], letter: "#0969da", snake: "#2D8CEE", head: "#1b5ea8" },
  "snake-dark.svg": { empty: "#161b22", levels: ["#161b22", "#0f2a4a", "#1b5ea8", "#2D8CEE", "#6eb4ff"], letter: "#6eb4ff", snake: "#2D8CEE", head: "#6eb4ff" },
};

function render(t) {
  const cells = [];
  for (let x = 0; x < COLS; x++) for (let y = 0; y < 7; y++) {
    const lvl = grid[x][y];
    if (lvl === null) continue;
    const key = `${x},${y}`;
    const from = t.levels[lvl];
    const to = letter.has(key) ? t.letter : t.empty;
    const at = arrive.get(key);
    const anim = from === to ? "" :
      `<animate attributeName="fill" dur="${T.toFixed(3)}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;${k(at)};1" values="${from};${to};${to}"/>`;
    cells.push(`<rect x="${pos(x)}" y="${pos(y)}" width="${SIZE}" height="${SIZE}" rx="2" fill="${from}">${anim}</rect>`);
  }
  // snake: each segment follows the same polyline, offset by its index
  const d = "M" + full.map(([x, y]) => `${pos(x) + SIZE / 2} ${pos(y) + SIZE / 2}`).join("L");
  const segs = [];
  for (let s = 0; s < SNAKE; s++) {
    const lag = s * STEP;                       // segment s trails the head by s cells
    const r = SIZE / 2 + 0.5 - s * 0.35;
    const p0 = (lag / travel), start = lag / T, end = (travel) / T;
    // keyPoints: wait at start for `lag`, then move along, finishing with the head
    const kp = `0;0;${(1 - p0).toFixed(5)};${(1 - p0).toFixed(5)}`;
    segs.push(`<rect x="${-r}" y="${-r}" width="${r * 2}" height="${r * 2}" rx="${r * 0.7}" fill="${s === 0 ? t.head : t.snake}" opacity="${(1 - s * 0.09).toFixed(2)}">
      <animateMotion dur="${T.toFixed(3)}s" repeatCount="indefinite" calcMode="linear" keyPoints="${kp}" keyTimes="0;${start.toFixed(5)};${end.toFixed(5)};1" path="${d}"/>
    </rect>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Contribution snake eating the graph and leaving the letters AE">
  <title>Regression snake — AE</title>
  ${cells.join("\n  ")}
  <g>${segs.reverse().join("\n  ")}</g>
</svg>`;
}

mkdirSync(outDir, { recursive: true });
for (const [file, t] of Object.entries(THEMES)) writeFileSync(`${outDir}/${file}`, render(t));
console.log(`snake: ${COLS} weeks, ${letter.size} letter cells, loop ${T.toFixed(1)}s -> ${outDir}/`);
