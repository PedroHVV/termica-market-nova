import { useId, type ReactNode } from "react";

// Seeded RNG: the same holes on the server and in the browser.
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => Number(n.toFixed(1));
const { PI, sin, cos, abs, min, max, hypot, floor } = Math;

// Collects the cut-outs of one design. The sheet is 200 x 400 with a 16 margin.
function cutter() {
  const out: ReactNode[] = [];
  const k = () => out.length;
  return {
    out,
    rect(x: number, y: number, w: number, h: number, rx = 2.5) {
      out.push(<rect key={k()} x={f(x)} y={f(y)} width={f(w)} height={f(h)} rx={rx} />);
    },
    circle(cx: number, cy: number, r: number) {
      out.push(<circle key={k()} cx={f(cx)} cy={f(cy)} r={f(r)} />);
    },
    ellipse(cx: number, cy: number, rx: number, ry: number, rot: number) {
      out.push(
        <ellipse key={k()} cx={f(cx)} cy={f(cy)} rx={f(rx)} ry={f(ry)} transform={`rotate(${f(rot)} ${f(cx)} ${f(cy)})`} />,
      );
    },
    poly(pts: [number, number][]) {
      out.push(<polygon key={k()} points={pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ")} />);
    },
    slot(pts: [number, number][], w = 5) {
      out.push(
        <polyline
          key={k()}
          points={pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ")}
          fill="none"
          stroke="black"
          strokeWidth={w}
          strokeLinecap="round"
          strokeLinejoin="round"
        />,
      );
    },
    leaf(cx: number, cy: number, len: number, wid: number, rot: number) {
      out.push(
        <path
          key={k()}
          d={`M0,${f(-len)} Q${f(wid)},0 0,${f(len)} Q${f(-wid)},0 0,${f(-len)}Z`}
          transform={`translate(${f(cx)} ${f(cy)}) rotate(${f(rot)})`}
        />,
      );
    },
  };
}

const DESIGNS: Record<string, () => ReactNode[]> = {
  // ---------- Linhas ----------
  "linhas-1": () => {
    const c = cutter();
    for (let i = 0; i < 27; i++) {
      const t = i / 26;
      const w = 34 + 126 * abs(sin(t * PI * 1.5 + 0.35));
      c.rect(100 - w / 2 + 14 * sin(t * PI * 3), 28 + i * 13, w, 5);
    }
    return c.out;
  },
  "linhas-2": () => {
    const c = cutter();
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const h = 100 + 220 * abs(sin(t * PI * 1.5 + 0.4));
      c.rect(17.5 + i * 12.3, 200 - h / 2 + 16 * sin(t * PI * 3), 5, h);
    }
    return c.out;
  },
  "linhas-3": () => {
    const c = cutter();
    const r = rng(11);
    for (let d = 52; d <= 548; d += 16) {
      const x1 = min(182, d - 18);
      let x = max(18, d - 382);
      while (x < x1 - 6) {
        const len = min(18 + r() * 62, x1 - x);
        c.slot([[x, d - x], [x + len, d - x - len]]);
        x += len + 10;
      }
    }
    return c.out;
  },
  "linhas-4": () => {
    const c = cutter();
    const r = rng(5);
    for (let i = 0; i < 27; i++) {
      let x = 18;
      while (x < 176) {
        const len = min(10 + r() * 46, 182 - x);
        c.rect(x, 24 + i * 13.3, len, 5);
        x += len + 8;
      }
    }
    return c.out;
  },
  "linhas-5": () => {
    const c = cutter();
    for (let i = 0; i < 17; i++) {
      const ang = PI * (0.05 + (0.9 * i) / 16);
      const dx = cos(ang);
      const dy = sin(ang);
      const r0 = i % 2 ? 84 : 50;
      const lim = abs(dx) < 0.001 ? 999 : 82 / abs(dx);
      const r1 = min(lim, 354 / dy) - 3;
      if (r1 > r0 + 8) c.slot([[100 + dx * r0, 372 - dy * r0], [100 + dx * r1, 372 - dy * r1]]);
    }
    return c.out;
  },
  "linhas-6": () => {
    const c = cutter();
    const r = rng(9);
    for (let i = 0; i < 22; i++) {
      const gap = 40 + r() * 120;
      let seg: [number, number][] = [];
      for (let x = 20; x <= 180; x += 4) {
        if (abs(x - gap) < 7) {
          if (seg.length > 1) c.slot(seg, 4.5);
          seg = [];
        } else seg.push([x, 31 + i * 16 + 5.5 * sin(x / 22 + i * 0.45)]);
      }
      if (seg.length > 1) c.slot(seg, 4.5);
    }
    return c.out;
  },

  // ---------- Chuva ----------
  "chuva-1": () => {
    const c = cutter();
    const r = rng(7);
    for (let col = 0; col < 14; col++) {
      const end = 150 + r() * 200;
      let y = 18 + r() * 10;
      while (y < end) {
        const len = 5 + r() * 34 * (1 - y / 420);
        c.rect(16 + col * 12.6, y, 5, len);
        y += len + 8;
      }
    }
    return c.out;
  },
  "chuva-2": () => {
    const c = cutter();
    const r = rng(13);
    for (let row = 0; row < 22; row++) {
      for (let col = 0; col < 11; col++) {
        const rad = 6.6 * (1 - row / 22) ** 0.8 * (0.75 + 0.25 * r());
        if (rad > 0.9) c.circle(22 + col * 15.6, 24 + row * 16.6, rad);
      }
    }
    return c.out;
  },
  "chuva-3": () => {
    const c = cutter();
    const r = rng(17);
    for (let row = 0; row < 15; row++) {
      for (let col = 0; col < 9; col++) {
        const x = 26 + col * 18.5 + (r() - 0.5) * 7;
        const y = 32 + row * 24 + (r() - 0.5) * 8;
        const l = 9 + r() * 12;
        if (r() < 0.86) c.slot([[x + l * 0.17, y - l * 0.47], [x - l * 0.17, y + l * 0.47]], 4.5);
      }
    }
    return c.out;
  },
  "chuva-4": () => {
    const c = cutter();
    const r = rng(23);
    for (let col = 0; col < 14; col++) {
      const x = 16 + col * 12.6;
      const len = 80 + 220 * (0.5 + 0.5 * sin(col * 0.55 + 0.6)) * (0.7 + 0.3 * r());
      c.rect(x, 18, 5, len);
      let y = 18 + len + 10;
      for (let d = 0; d < 3; d++) {
        const l = 14 - d * 4.5;
        if (y + l < 382) c.rect(x, y, 5, l);
        y += l + 9;
      }
    }
    return c.out;
  },
  "chuva-5": () => {
    const c = cutter();
    const r = rng(31);
    for (let row = 0; row < 19; row++) {
      for (let col = 0; col < 9; col++) {
        const depth = row / 18;
        const show = r() < 0.12 + 0.88 * depth;
        const rad = 2.5 + r() * 5 * (0.35 + 0.65 * depth);
        const x = 20 + col * 20 + (r() - 0.5) * 4;
        const y = 20 + row * 20 + (r() - 0.5) * 4;
        if (show) c.circle(x, y, rad);
      }
    }
    return c.out;
  },
  "chuva-6": () => {
    const c = cutter();
    const r = rng(37);
    for (let col = 0; col < 12; col++) {
      const x = 19 + col * 14;
      const top = 3 + floor(r() * 14);
      const bottom = floor(r() * 7);
      for (let i = 0; i < top; i++) if (r() > 0.12) c.rect(x, 18 + i * 13, 7, 7, 1.5);
      for (let i = 0; i < bottom; i++) if (r() > 0.12) c.rect(x, 375 - i * 13, 7, 7, 1.5);
    }
    return c.out;
  },

  // ---------- Geométrico ----------
  "geo-1": () => {
    const c = cutter();
    const r = rng(21);
    const s = 23;
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 8; col++) {
        const x = 8 + col * s;
        const y = 16 + row * s;
        const a = 2;
        const b = s - 2;
        const corners: [number, number][] = [[x + a, y + a], [x + b, y + a], [x + b, y + b], [x + a, y + b]];
        const skip = floor(r() * 4);
        c.poly(corners.filter((_, i) => i !== skip));
      }
    }
    return c.out;
  },
  "geo-2": () => {
    const c = cutter();
    for (let row = 0; row < 21; row++) {
      const odd = row % 2;
      const size = 9.5 * (0.35 + 0.65 * sin((PI * row) / 20));
      for (let col = 0; col < 8; col++) {
        const cx = 24 + col * 19.9 + odd * 9.95;
        const cy = 27 + row * 17.25;
        const pts: [number, number][] = [];
        for (let i = 0; i < 6; i++) {
          const a = (PI / 3) * i + PI / 6;
          pts.push([cx + size * cos(a), cy + size * sin(a)]);
        }
        c.poly(pts);
      }
    }
    return c.out;
  },
  "geo-3": () => {
    const c = cutter();
    for (let row = 0; row < 15; row++) {
      const odd = row % 2;
      for (let col = 0; col < 7 - odd; col++) {
        const cx = 28 + col * 24 + odd * 12;
        const cy = 30 + row * 24.3;
        const s = 1 - 0.65 * min(1, hypot((cx - 100) / 100, (cy - 200) / 200));
        c.poly([[cx, cy - 13 * s], [cx + 10 * s, cy], [cx, cy + 13 * s], [cx - 10 * s, cy]]);
      }
    }
    return c.out;
  },
  "geo-4": () => {
    const c = cutter();
    for (let row = 0; row < 17; row++) {
      for (let col = 0; col < 8; col++) {
        const size = 5 + 12 * (0.5 + 0.5 * sin((col + row) * 0.55));
        c.rect(16 + col * 21 + (21 - size) / 2, 21.5 + row * 21 + (21 - size) / 2, size, size, 1);
      }
    }
    return c.out;
  },
  "geo-5": () => {
    const c = cutter();
    for (let row = 0; row < 19; row++) {
      const odd = row % 2;
      for (let col = 0; col < 8 - odd; col++) {
        const cx = 24 + col * 21.7 + odd * 10.85;
        const cy = 24.5 + row * 19.5;
        c.circle(cx, cy, 3 + 5.5 * (0.5 + 0.5 * cos(hypot(cx - 100, cy - 200) / 28)));
      }
    }
    return c.out;
  },
  "geo-6": () => {
    const c = cutter();
    for (let row = 0; row < 19; row++) {
      const dir = row % 2 ? -1 : 1;
      for (let col = 0; col < 4; col++) {
        const x = 18 + col * 42;
        const y = 29 + row * 19;
        c.slot([[x + 2, y + 5 * dir], [x + 19, y - 5 * dir], [x + 36, y + 5 * dir]]);
      }
    }
    return c.out;
  },

  // ---------- Orgânico ----------
  "organico-1": () => {
    const c = cutter();
    const r = rng(42);
    for (let row = 0; row < 12; row++) {
      for (let col = 0; col < 6; col++) {
        const cx = 25 + col * 30 + (r() - 0.5) * 10;
        const cy = 35 + row * 30 + (r() - 0.5) * 10;
        c.ellipse(cx, cy, 8 + r() * 6, 5 + r() * 5, floor(r() * 180));
      }
    }
    return c.out;
  },
  "organico-2": () => {
    const c = cutter();
    const r = rng(53);
    for (let row = 0; row < 11; row++) {
      for (let col = 0; col < 6; col++) {
        const cx = 28 + col * 28.8 + (r() - 0.5) * 6;
        const cy = 32 + row * 33.6 + (r() - 0.5) * 6;
        const s = 0.8 + r() * 0.4;
        c.leaf(cx, cy, 11 * s, 7.5 * s, (r() - 0.5) * 100);
      }
    }
    return c.out;
  },
  "organico-3": () => {
    const c = cutter();
    [46, 100, 154].forEach((cx, stem) => {
      const sx = (y: number) => cx + 6 * sin(y / 55 + stem * 2);
      let i = 0;
      for (let y = 34; y <= 368; y += 17, i++) {
        const side = i % 2 ? 1 : -1;
        c.leaf(sx(y) + side * 11, y, 10.5, 5.5, side * 55);
        if (y + 13 <= 368) c.slot([[sx(y + 5), y + 5], [sx(y + 9), y + 9], [sx(y + 13), y + 13]], 2.6);
      }
      c.leaf(sx(18), 22, 7, 4, 0);
    });
    return c.out;
  },
  "organico-4": () => {
    const c = cutter();
    const r = rng(61);
    for (let col = 0; col < 6; col++) {
      const w = 9 + r() * 4;
      let y = 18 + r() * 14;
      while (y < 370) {
        const len = min(34 + r() * 40, 382 - y);
        if (len > 10) c.rect(30 + col * 28 - w / 2, y, w, len, 4);
        y += len + 7;
      }
    }
    return c.out;
  },
  "organico-5": () => {
    const c = cutter();
    const r = rng(71);
    for (let col = 0; col < 9; col++) {
      let y = 20 + r() * 12;
      while (y < 370) {
        const end = min(y + 50 + r() * 80, 380);
        const seg: [number, number][] = [];
        for (let yy = y; yy <= end; yy += 5) seg.push([26 + col * 18.5 + 7 * sin(yy / 38 + col * 0.5), yy]);
        if (seg.length > 2) c.slot(seg);
        y = end + 13;
      }
    }
    return c.out;
  },
  "organico-6": () => {
    const c = cutter();
    const r = rng(83);
    for (let row = 0; row < 8; row++) {
      const odd = row % 2;
      for (let col = 0; col < 4 - odd; col++) {
        const cx = 34 + col * 44 + odd * 22;
        const cy = 39 + row * 46;
        const s = 0.8 + r() * 0.35;
        const rot = r() * 72;
        for (let p = 0; p < 5; p++) {
          const a = ((rot + p * 72) * PI) / 180;
          c.ellipse(cx + 9 * s * cos(a), cy + 9 * s * sin(a), 6.5 * s, 3.6 * s, rot + p * 72);
        }
      }
    }
    return c.out;
  },
};

export const panelDesigns = Object.keys(DESIGNS);

export function panelHoles(design: string): ReactNode[] {
  const generate = DESIGNS[design] ?? DESIGNS["linhas-1"];
  return generate ? generate() : [];
}

export function LaserPanel({
  design,
  finish = "steel",
  className = "",
  label,
}: {
  design: string;
  finish?: "steel" | "black";
  className?: string;
  label: string;
}) {
  // Unique per instance: the same design can appear more than once on a page.
  const id = `panel-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div className={`bg-backlight shadow-panel overflow-hidden ${className}`}>
      <svg viewBox="0 0 200 400" role="img" aria-label={label} className="block h-full w-full">
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: finish === "steel" ? "var(--steel)" : "var(--steel-dark)" }} />
            <stop offset="1" style={{ stopColor: finish === "steel" ? "var(--steel-dark)" : "var(--steel-black)" }} />
          </linearGradient>
          <mask id={`${id}-m`}>
            <rect width="200" height="400" fill="white" />
            <g fill="black">{panelHoles(design)}</g>
          </mask>
        </defs>
        <rect width="200" height="400" fill={`url(#${id}-g)`} mask={`url(#${id}-m)`} />
      </svg>
    </div>
  );
}
