import type { Terrain } from "@/data/practice";

/** A drawn survey plate for one kind of terrain: contours, soundings, a flight
 *  path. It stands where a field photograph will go, and it is plainly a chart
 *  so nobody mistakes it for one. Pure geometry, no randomness, so the server
 *  and the browser draw the same lines. */
const W = 800;
const H = 600;
const f = (n: number) => n.toFixed(1);
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Nested closed contours round one summit. One shape scaled outward, so the
 *  rings never cross. */
const contours = (cx: number, cy: number, count: number, step: number, seed: number) =>
  range(count).map((k) => {
    const r = step * (k + 0.6);
    const pts = range(36).map((i) => {
      const a = (i / 36) * Math.PI * 2;
      const d = 1 + 0.2 * Math.sin(2 * a + seed) + 0.11 * Math.sin(3 * a + seed * 2.1) + 0.05 * Math.sin(5 * a + seed * 0.7);
      return [cx + Math.cos(a) * r * d * 1.3, cy + Math.sin(a) * r * d];
    });
    // Quadratic curves through the midpoints, so the line stays smooth at any size.
    const mid = (i: number) => {
      const [p, q] = [pts[i % 36], pts[(i + 1) % 36]];
      return `${f((p[0] + q[0]) / 2)} ${f((p[1] + q[1]) / 2)}`;
    };
    return `M${mid(35)}${pts.map((p, i) => `Q${f(p[0])} ${f(p[1])} ${mid(i)}`).join("")}Z`;
  });

const swell = (y: number, amp: number, phase: number) =>
  `M${range(41).map((i) => `${i * 20} ${f(y + amp * Math.sin(i * 0.42 + phase) + amp * 0.5 * Math.sin(i * 0.19 + phase * 2))}`).join("L")}`;

const Lines = ({ paths, major = 4 }: { paths: string[]; major?: number }) => (
  <>
    {paths.map((d, i) => (
      <path key={i} d={d} opacity={i % major === 0 ? 0.5 : 0.22} />
    ))}
  </>
);

const Label = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text x={x} y={y} fill="currentColor" stroke="none" opacity={0.6} fontSize={13} letterSpacing={2} fontFamily="'IBM Plex Mono', monospace">
    {children}
  </text>
);

const drawings: Record<Terrain, () => React.ReactNode> = {
  aerial: () => (
    <>
      <Lines paths={contours(520, 270, 17, 34, 1.2)} />
      {/* Survey legs, then one orbit round the summit. */}
      <path className="survey-legs" d="M70 500H700V440H70V380H700V320H70V260H400" strokeDasharray="10 8" opacity={0.85} strokeWidth={1.6} />
      <circle cx={520} cy={260} r={120} strokeDasharray="10 8" opacity={0.85} strokeWidth={1.6} />
      <path d="M520 246V274M506 260H534" opacity={1} strokeWidth={1.6} />
      <path className="survey-legs" d="M62 500a8 8 0 1 0 16 0a8 8 0 1 0 -16 0" opacity={1} />
    </>
  ),
  underwater: () => (
    <>
      <Lines paths={contours(300, 430, 20, 34, 3.4)} major={5} />
      {[[300, 436, "42"], [430, 380, "31"], [220, 290, "24"], [560, 270, "18"], [640, 140, "9"], [150, 130, "12"]].map(([x, y, d]) => (
        <Label key={String(d)} x={Number(x)} y={Number(y)}>{String(d)}</Label>
      ))}
    </>
  ),
  sea: () => (
    <>
      <path d="M0 210H800" opacity={0.7} />
      <Lines paths={range(17).map((i) => swell(226 + i * i * 1.25 + i * 5, 1.5 + i * 0.95, i * 1.3))} major={3} />
      <circle cx={590} cy={210} r={46} opacity={0.5} />
    </>
  ),
  mountain: () => (
    <>
      <Lines paths={contours(260, 250, 12, 25, 0.4)} major={3} />
      {/* The nearer hill covers the one behind it. */}
      <path d={contours(660, 430, 8, 23, 2.2)[7]} className="fill-[hsl(var(--surface-2))]" />
      <Lines paths={contours(660, 430, 8, 23, 2.2)} major={3} />
      <path d="M260 238l10 17h-20zM660 418l10 17h-20z" opacity={1} />
      <path d="M40 560C180 500 360 540 440 450S420 300 270 262" strokeDasharray="3 8" opacity={0.85} strokeWidth={1.8} />
    </>
  ),
  border: () => (
    <>
      <Lines paths={contours(180, 160, 22, 36, 5.1)} major={5} />
      <path d="M470 0C440 110 560 170 520 290S380 440 450 600" strokeDasharray="26 8 3 8" opacity={1} strokeWidth={2} />
      <path d="M512 278h20v20h-20z" opacity={1} strokeWidth={1.6} />
      <path d="M150 520L512 292" strokeDasharray="3 8" opacity={0.85} strokeWidth={1.8} />
    </>
  ),
  road: () => (
    <>
      <Lines paths={contours(620, 180, 16, 34, 4.2)} />
      <path d="M-10 540C160 520 180 400 330 400S520 480 610 380 640 220 810 200" strokeWidth={9} opacity={0.35} />
      <path d="M-10 540C160 520 180 400 330 400S520 480 610 380 640 220 810 200" strokeDasharray="14 10" opacity={1} />
    </>
  ),
  industrial: () => (
    <>
      <Lines paths={contours(140, 520, 16, 40, 2.9)} major={5} />
      {/* A closed site on a survey grid, and the one road that reaches it. */}
      <path d="M340 130H680V420H340zM380 170H500V270H380zM540 170H640V230H540zM380 310H460V380H380zM540 270H640V380H540z" opacity={0.85} strokeWidth={1.6} />
      <path d="M320 110H700V440H320z" strokeDasharray="4 8" opacity={0.8} />
      <path d="M510 440V600M0 340H320" strokeDasharray="14 10" opacity={0.9} strokeWidth={1.8} />
    </>
  ),
};

const FieldPlate = ({ terrain, className = "" }: { terrain: Terrain; className?: string }) => (
  <svg
    viewBox={`0 0 ${W} ${H}`}
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    stroke="currentColor"
    strokeWidth={1}
    aria-hidden="true"
    className={`bg-surface-2 text-foreground ${className}`}
  >
    {drawings[terrain]()}
  </svg>
);

export default FieldPlate;
