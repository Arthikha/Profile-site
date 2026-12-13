// The cover shown for a project that has no pictures yet: a small
// "flow field" pattern that is unique to each project (it is generated
// from the project's id, so it always looks the same for that project).
// It disappears automatically when you add pictures to the project folder.

// Turns a text id into a repeatable number between 0 and 1.
function seeded(id) {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const round = (n) => Math.round(n * 10) / 10;

export default function ProjectCover({ id, label }) {
  const rand = seeded(id);
  const cols = 14, rows = 8, step = 20;
  // A "hotspot" where motion is strongest, and a swirl strength.
  const hx = 60 + rand() * 160, hy = 40 + rand() * 80;
  const swirl = rand() > 0.5 ? 1 : -1;
  const f1 = 0.01 + rand() * 0.03, f2 = 0.01 + rand() * 0.03;

  const arrows = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 10 + c * step, y = 10 + r * step;
      const dx = x - hx, dy = y - hy;
      const d = Math.hypot(dx, dy);
      const strength = Math.exp(-(d * d) / 3200); // 0..1, near the hotspot
      const base = Math.sin(x * f1) + Math.cos(y * f2);
      const ux = Math.cos(base) * 5 + (-dy / (d || 1)) * swirl * 12 * strength;
      const uy = Math.sin(base) * 5 + (dx / (d || 1)) * swirl * 12 * strength;
      arrows.push({ x, y, x2: round(x + ux), y2: round(y + uy), hot: strength > 0.35 });
    }
  }

  return (
    <div className="cover-generated">
      <svg viewBox="0 0 280 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {arrows.map((a, i) => (
          <g key={i} className={a.hot ? "arrow hot" : "arrow"}>
            <line x1={a.x} y1={a.y} x2={a.x2} y2={a.y2} />
            <circle cx={a.x} cy={a.y} r={a.hot ? 1.8 : 1.3} />
          </g>
        ))}
      </svg>
      <span className="cover-label">{label}</span>
    </div>
  );
}
