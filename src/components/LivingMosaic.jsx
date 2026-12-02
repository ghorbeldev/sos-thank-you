import { useEffect, useId, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

const VIEW_W = 1200;
const VIEW_H = 520;

function createRandom(seed) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const PAL = {
  sky: {
    muted: ['#DDE3EC', '#D5DCE7', '#E5EAF2', '#CDD5E1'],
    vivid: ['#D9F7FF', '#C3F1FF', '#EDFCFF', '#B0E9FB'],
  },
  sun: {
    muted: ['#E3E3E0', '#DADAD6', '#EDEDE9', '#D2D2CE'],
    vivid: ['#FFF6D6', '#FFEAA8', '#FFFDF2', '#FFDD8C'],
  },
  far: {
    muted: ['#C9D1DE', '#BFC8D7', '#D3DAE5', '#B4BECD'],
    vivid: ['#BFEFFB', '#A5E7F6', '#D6F6FE', '#8CDFF2'],
  },
  near: {
    muted: ['#BCC7D8', '#B2BDD0', '#C7D1E0', '#A7B3C8'],
    vivid: ['#9FE7F7', '#84DFF2', '#BEF2FB', '#6FD6EB'],
  },
  ground: {
    muted: ['#CBD6CE', '#C0CDC4', '#D6E0D8', '#B4C3B9'],
    vivid: ['#A8E8BE', '#8EDCAD', '#C6F2D3', '#75D199'],
  },
  road: {
    muted: ['#3A4168', '#31385A', '#434B74', '#2C3252'],
    vivid: ['#0E0868', '#141063', '#0A2B7A', '#123A8C'],
  },
  wall: {
    muted: ['#CDD5E1', '#C4CDDB', '#D6DDE8', '#BBC5D5'],
    vivid: ['#FFFFFF', '#EFFAFF', '#DEF6FF', '#FAFEFF'],
  },
  roof: {
    muted: ['#5A6484', '#505A78', '#646E8E', '#485270'],
    vivid: ['#0E0868', '#141063', '#0077CC', '#0A2B7A'],
  },
  window: {
    muted: ['#A6B6CB', '#B2C1D3', '#9DAEC4', '#BDCADB'],
    vivid: ['#BFEFFF', '#9EE7FF', '#E2FAFF', '#7FDFFF'],
  },
  door: {
    muted: ['#5E6887', '#687391', '#566080', '#717C9B'],
    vivid: ['#0077CC', '#0B5FA8', '#1690DA', '#0066B3'],
  },
  bus: {
    muted: ['#B7C3D3', '#ADBACB', '#C2CDDC', '#A4B2C5'],
    vivid: ['#00AEEF', '#19BAF4', '#0077CC', '#35C6FF'],
  },
  page: {
    muted: ['#D9DFE8', '#D0D8E3', '#E1E6EE', '#C8D2DF'],
    vivid: ['#FFFFFF', '#F7FDFF', '#EAF9FF', '#F0FBFF'],
  },
  cover: {
    muted: ['#A9B8CD', '#9EAEC6', '#B4C1D4', '#94A5BF'],
    vivid: ['#0077CC', '#00AEEF', '#0B5FA8', '#19BAF4'],
  },
  tree: {
    muted: ['#C3D2C8', '#B8C9BE', '#CEDAD2', '#ACBEB3'],
    vivid: ['#69D6B4', '#4EC9A6', '#93E5CC', '#37BB98'],
  },
  supply: {
    muted: ['#BCC9DA', '#B2BFD2', '#C8D3E0', '#A8B6CB'],
    vivid: ['#00AEEF', '#0077CC', '#19BAF4', '#0E0868'],
  },
  wood: {
    muted: ['#D8D2C9', '#CFC8BE', '#E0DBD3', '#C6BEB2'],
    vivid: ['#F5C2A0', '#EBA77E', '#FBD7BD', '#DE966B'],
  },
  accent: {
    muted: ['#C9B3B9', '#C0A9B0', '#D1BDC2', '#B79FA6'],
    vivid: ['#C82A45', '#E04562', '#B01F39', '#D93A57'],
  },
};

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const r = (rnd, amount) => (rnd() * 2 - 1) * amount;
const pointsOf = (pts) =>
  pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

function jitteredQuad(x, y, w, h, rnd) {
  const m = Math.min(w, h);
  const inset = Math.max(0.4, m * (0.02 + rnd() * 0.014));
  const j = Math.max(0.6, m * (0.035 + rnd() * 0.05));
  const edge = inset * 0.6;
  const jx = () => (rnd() * 2 - 1) * j;
  const jy = () => (rnd() * 2 - 1) * j;
  return [
    [Math.max(x + edge, x + inset + jx()), Math.max(y + edge, y + inset + jy())],
    [Math.min(x + w - edge, x + w - inset + jx()), Math.max(y + edge, y + inset + jy())],
    [Math.min(x + w - edge, x + w - inset + jx()), Math.min(y + h - edge, y + h - inset + jy())],
    [Math.max(x + edge, x + inset + jx()), Math.min(y + h - edge, y + h - inset + jy())],
  ];
}

function splitPieces(quad, rnd, tone) {
  if (rnd() < 0.45) {
    return [
      { pts: pointsOf([quad[0], quad[1], quad[3]]), tone },
      { pts: pointsOf([quad[1], quad[2], quad[3]]), tone: (tone + 1) % 4 },
    ];
  }
  return [{ pts: pointsOf(quad), tone }];
}

function buildTiling(box, cell, seed) {
  const rnd = createRandom(seed);
  const out = [];
  for (let y = box.y; y < box.y + box.h; y += cell) {
    for (let x = box.x; x < box.x + box.w; x += cell) {
      const quad = jitteredQuad(x, y, cell, cell, rnd);
      out.push(...splitPieces(quad, rnd, Math.floor(rnd() * 4)));
    }
  }
  return out;
}

const hillFar = (x) => 208 + 26 * Math.sin(x / 230) + 10 * Math.sin(x / 61 + 1.4);
const hillMid = (x) => 266 + 20 * Math.sin(x / 175 + 2.2);
const hillNear = (x) => 320 + 16 * Math.sin(x / 250 + 0.6);

function contour(fn) {
  let d = '';
  for (let x = 0; x <= VIEW_W; x += 30) {
    d += `${x === 0 ? 'M' : 'L'}${x} ${fn(x).toFixed(1)} `;
  }
  return d;
}

function buildBackground() {
  const rnd = createRandom(20261202);
  const out = [];
  const cell = 54;
  const height = 40;
  for (let y = 0; y < VIEW_H; y += height) {
    for (let x = 0; x < VIEW_W; x += cell) {
      const cx = x + cell / 2;
      const cy = y + height / 2;
      let region = 'sky';
      if (Math.hypot(cx - 196, cy - 98) < 48) region = 'sun';
      else if (cy > hillNear(cx)) region = 'ground';
      else if (cy > hillMid(cx)) region = 'near';
      else if (cy > hillFar(cx)) region = 'far';

      let order =
        0.05 + 0.54 * (cx / VIEW_W) + 0.12 * (1 - cy / VIEW_H) + r(rnd, 0.022);
      if (cx > 800 && region === 'ground') order = Math.max(order, 0.76);
      order = clamp01(order);

      const quad = jitteredQuad(x, y, cell, height, rnd);
      splitPieces(quad, rnd, Math.floor(rnd() * 4)).forEach((piece) => {
        out.push({ ...piece, palette: region, order });
      });
    }
  }
  return out;
}

const ROAD_POINTS = [
  [26, 514],
  [150, 480],
  [272, 462],
  [366, 430],
  [388, 374],
  [340, 332],
  [364, 292],
  [470, 276],
  [600, 298],
  [706, 346],
  [820, 388],
  [930, 376],
  [986, 340],
];

function catmullRom(points, segments = 9) {
  const pts = [points[0], ...points, points[points.length - 1]];
  const out = [];
  for (let i = 0; i < pts.length - 3; i += 1) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const [x2, y2] = pts[i + 2];
    const [x3, y3] = pts[i + 3];
    for (let step = 0; step < segments; step += 1) {
      const t = step / segments;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * x1 +
          (-x0 + x2) * t +
          (2 * x0 - 5 * x1 + 4 * x2 - x3) * t2 +
          (-x0 + 3 * x1 - 3 * x2 + x3) * t3);
      const y =
        0.5 *
        (2 * y1 +
          (-y0 + y2) * t +
          (2 * y0 - 5 * y1 + 4 * y2 - y3) * t2 +
          (-y0 + 3 * y1 - 3 * y2 + y3) * t3);
      out.push([x, y]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

const ROAD_SAMPLES = (() => {
  const raw = catmullRom(ROAD_POINTS);
  let total = 0;
  return raw.map(([x, y], index) => {
    if (index > 0) {
      const [px, py] = raw[index - 1];
      total += Math.hypot(x - px, y - py);
    }
    return { x, y, length: total };
  });
})();

const ROAD_D = ROAD_SAMPLES.reduce(
  (d, point, index) =>
    `${d}${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)} `,
  '',
);

const ROAD_TOTAL = ROAD_SAMPLES[ROAD_SAMPLES.length - 1].length;

const ROAD_TILES = (() => {
  const rnd = createRandom(4471);
  const out = [];
  const offsets = [-27, -9, 9, 27];
  for (let i = 0; i < ROAD_SAMPLES.length - 3; i += 3) {
    const a = ROAD_SAMPLES[i];
    const b = ROAD_SAMPLES[i + 3];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const order = clamp01(0.03 + 0.67 * (a.length / ROAD_TOTAL) + r(rnd, 0.01));
    for (let lane = 0; lane < 3; lane += 1) {
      const o0 = offsets[lane];
      const o1 = offsets[lane + 1];
      const quad = [
        [a.x + nx * (o0 + r(rnd, 1.8)), a.y + ny * (o0 + r(rnd, 1.8))],
        [b.x + nx * (o0 + r(rnd, 1.8)), b.y + ny * (o0 + r(rnd, 1.8))],
        [b.x + nx * (o1 + r(rnd, 1.8)), b.y + ny * (o1 + r(rnd, 1.8))],
        [a.x + nx * (o1 + r(rnd, 1.8)), a.y + ny * (o1 + r(rnd, 1.8))],
      ];
      out.push({
        pts: pointsOf(quad),
        tone: Math.floor(rnd() * 4),
        order,
      });
    }
  }
  return out;
})();

const TILES = {
  background: buildBackground(),
  facade: buildTiling({ x: 876, y: 168, w: 222, h: 170 }, 18, 9101),
  roof: buildTiling({ x: 856, y: 94, w: 262, h: 80 }, 18, 9102),
  window: buildTiling({ x: 0, y: 0, w: 34, h: 26 }, 11, 9103),
  door: buildTiling({ x: 0, y: 0, w: 42, h: 66 }, 12, 9104),
  bus: buildTiling({ x: 0, y: 0, w: 128, h: 48 }, 15, 9105),
  pageA: buildTiling({ x: 0, y: 0, w: 58, h: 68 }, 11, 9106),
  pageB: buildTiling({ x: 0, y: 0, w: 58, h: 68 }, 11, 9107),
  canopyA: buildTiling({ x: 804, y: 272, w: 62, h: 62 }, 12, 9108),
  canopyB: buildTiling({ x: 1114, y: 272, w: 72, h: 72 }, 12, 9109),
  canopyC: buildTiling({ x: 128, y: 228, w: 46, h: 46 }, 11, 9110),
  canopyD: buildTiling({ x: 408, y: 244, w: 38, h: 38 }, 10, 9111),
};

const WINDOW_XS = [894, 944, 994, 1044];
const WINDOW_YS = [196, 240];
const HOTSPOTS = [
  { key: 'supplies', x: 12.8, y: 64 },
  { key: 'books', x: 38.8, y: 76 },
  { key: 'bus', x: 50, y: 52.5 },
  { key: 'school', x: 82.3, y: 48 },
];

function TiledGroup({ tiles, palette, order, progress, mounted, joined, className = '' }) {
  const lit = mounted && progress >= order;
  const fresh = joined && progress >= order && progress - order <= 0.035;
  return (
    <g className={className}>
      {tiles.map((tile, index) => (
        <polygon
          key={index}
          points={tile.pts}
          className={`lm-tile${lit ? ' is-lit' : ''}${fresh ? ' is-fresh' : ''}`}
          style={{
            '--lm-muted': PAL[palette].muted[tile.tone % 4],
            '--lm-vivid': PAL[palette].vivid[tile.tone % 4],
            '--lm-delay': `${Math.round(order * 380)}ms`,
          }}
        />
      ))}
    </g>
  );
}

function DetailShape({ className, tag = 'rect', ...props }) {
  const Tag = tag;
  return <Tag className={`lm-detail ${className}`} {...props} />;
}

function Window({ x, y, order, progress, mounted, joined }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <TiledGroup
        tiles={TILES.window}
        palette="window"
        order={order}
        progress={progress}
        mounted={mounted}
        joined={joined}
      />
      <DetailShape
        x="0"
        y="0"
        width="34"
        height="26"
        rx="2"
        fill="none"
        strokeWidth="2"
      />
      <DetailShape x="16.4" y="2" width="1.2" height="22" strokeWidth="0" fill="#0E0868" opacity="0.24" className="lm-detail-line" />
      <DetailShape x="2" y="12.4" width="30" height="1.2" strokeWidth="0" fill="#0E0868" opacity="0.24" className="lm-detail-line" />
    </g>
  );
}

function Tree({ name, tiles, cx, cy, radius, order, progress, mounted, joined, uid }) {
  const clipId = `${uid}-${name}`;
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={radius} />
        </clipPath>
      </defs>
      <rect
        x={cx - 3}
        y={cy + radius - 6}
        width="6"
        height={VIEW_H - (cy + radius - 6)}
        fill="#0E0868"
        opacity="0.45"
      />
      <g clipPath={`url(#${clipId})`}>
        <TiledGroup
          tiles={tiles}
          palette="tree"
          order={order}
          progress={progress}
          mounted={mounted}
          joined={joined}
        />
      </g>
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="#0E0868"
        strokeWidth="1.5"
        opacity="0.22"
      />
    </g>
  );
}

function Flower({ x, y, tone = 0, order, progress, mounted, joined }) {
  const lit = mounted && progress >= order;
  return (
    <g
      className={`lm-flower${lit ? ' is-lit' : ''}`}
      style={{ '--lm-delay': `${Math.round(order * 380)}ms` }}
    >
      <path
        d={`M${x} ${y} v-12`}
        stroke="var(--lm-stem)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx={x} cy={y - 15} r="3.2" className="lm-petal" />
      <circle cx={x - 4} cy={y - 19} r="2.6" className="lm-petal" />
      <circle cx={x + 4} cy={y - 19} r="2.6" className="lm-petal" />
      <circle cx={x} cy={y - 23} r="2.4" className={`lm-petal lm-petal-${tone}`} />
    </g>
  );
}

export function LivingMosaic({
  progress = 0,
  ariaLabel,
  joined = false,
  joinMessage,
  joinNote,
  hotspots,
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const explorerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const node = explorerRef.current;
    if (!node) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMounted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMounted(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const schoolOrder = 0.8;
  const pct = clamp01(progress);
  const suppliesLit = mounted && pct >= 0.34;
  const booksLit = mounted && pct >= 0.45;
  const busLit = mounted && pct >= 0.58;
  const schoolLit = mounted && pct >= schoolOrder;

  return (
    <div className="mosaic-explorer" ref={explorerRef}>
      <div className="mosaic-viewport">
        <div className="mosaic-frame">
          <svg
            className="mosaic-svg living-mosaic"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            role="img"
            aria-label={ariaLabel}
          >
            <defs>
              <radialGradient id={`${uid}-grout`} cx="42%" cy="42%" r="78%">
                <stop offset="0%" stopColor="#151B4E" />
                <stop offset="58%" stopColor="#0C103A" />
                <stop offset="100%" stopColor="#05071E" />
              </radialGradient>
              <radialGradient id={`${uid}-sun`}>
                <stop offset="0%" stopColor="#FFF3C9" stopOpacity="0.75" />
                <stop offset="60%" stopColor="#FFE9A9" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FFE9A9" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${uid}-vig`} cx="50%" cy="46%" r="74%">
                <stop offset="58%" stopColor="#05071E" stopOpacity="0" />
                <stop offset="100%" stopColor="#05071E" stopOpacity="0.55" />
              </radialGradient>
              <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
                <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0.02" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.07" />
              </linearGradient>
              <linearGradient id={`${uid}-road`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7FE9FF" />
                <stop offset="55%" stopColor="#00AEEF" />
                <stop offset="100%" stopColor="#C9F7FF" />
              </linearGradient>
              <clipPath id={`${uid}-roof`}>
                <polygon points="856,172 987,94 1118,172" />
              </clipPath>
              <clipPath id={`${uid}-bus`}>
                <rect x="0" y="0" width="128" height="48" rx="10" />
              </clipPath>
              <clipPath id={`${uid}-door`}>
                <path d="M0 66 V21 A21 21 0 0 1 42 21 V66 Z" />
              </clipPath>
              <clipPath id={`${uid}-pageA`}>
                <polygon points="2,26 58,8 58,56 2,74" />
              </clipPath>
              <clipPath id={`${uid}-pageB`}>
                <polygon points="0,8 56,26 56,74 0,56" />
              </clipPath>
            </defs>

            <rect width={VIEW_W} height={VIEW_H} fill={`url(#${uid}-grout)`} />

            <g>
              {TILES.background.map((tile, index) => {
                const lit = mounted && pct >= tile.order;
                const fresh =
                  joined && pct >= tile.order && pct - tile.order <= 0.035;
                return (
                  <polygon
                    key={index}
                    points={tile.pts}
                    className={`lm-tile${lit ? ' is-lit' : ''}${fresh ? ' is-fresh' : ''}`}
                    style={{
                      '--lm-muted': PAL[tile.palette].muted[tile.tone % 4],
                      '--lm-vivid': PAL[tile.palette].vivid[tile.tone % 4],
                      '--lm-delay': `${Math.round(tile.order * 380)}ms`,
                    }}
                  />
                );
              })}
            </g>

            <circle cx="196" cy="98" r="120" fill={`url(#${uid}-sun)`} />

            <g className="lm-contours" aria-hidden="true">
              <path d={contour(hillFar)} />
              <path d={contour(hillMid)} />
              <path d={contour(hillNear)} />
            </g>

            <path
              d={ROAD_D}
              fill="none"
              stroke="#05071E"
              strokeWidth="62"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <g>
              {ROAD_TILES.map((tile, index) => {
                const lit = mounted && pct >= tile.order;
                const fresh =
                  joined && pct >= tile.order && pct - tile.order <= 0.035;
                return (
                  <polygon
                    key={index}
                    points={tile.pts}
                    className={`lm-tile${lit ? ' is-lit' : ''}${fresh ? ' is-fresh' : ''}`}
                    style={{
                      '--lm-muted': PAL.road.muted[tile.tone % 4],
                      '--lm-vivid': PAL.road.vivid[tile.tone % 4],
                      '--lm-delay': `${Math.round(tile.order * 380)}ms`,
                    }}
                  />
                );
              })}
            </g>

            <path
              d={ROAD_D}
              pathLength="1"
              className="lm-road-glow"
              fill="none"
              stroke={`url(#${uid}-road)`}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ strokeDashoffset: 1 - pct }}
            />
            <path
              d={ROAD_D}
              className="lm-road-dashes"
              fill="none"
              stroke="#D6F8FF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="2 22"
              opacity={0.18 + 0.57 * pct}
            />

            <g className="lm-birds" stroke="#0E0868" fill="none" strokeWidth="3" strokeLinecap="round">
              <path d="M258 122c9-9 17-9 25 0" opacity="0.45" />
              <path d="M300 108c7-7 13-7 19 0" opacity="0.36" />
              <path d="M712 92c8-8 15-8 22 0" opacity="0.4" />
            </g>

            <Tree
              name="treeA"
              tiles={TILES.canopyA}
              cx={835}
              cy={303}
              radius={31}
              order={0.58}
              progress={pct}
              mounted={mounted}
              joined={joined}
              uid={uid}
            />
            <Tree
              name="treeB"
              tiles={TILES.canopyB}
              cx={1150}
              cy={308}
              radius={36}
              order={0.66}
              progress={pct}
              mounted={mounted}
              joined={joined}
              uid={uid}
            />
            <Tree
              name="treeC"
              tiles={TILES.canopyC}
              cx={151}
              cy={251}
              radius={23}
              order={0.3}
              progress={pct}
              mounted={mounted}
              joined={joined}
              uid={uid}
            />
            <Tree
              name="treeD"
              tiles={TILES.canopyD}
              cx={427}
              cy={263}
              radius={19}
              order={0.38}
              progress={pct}
              mounted={mounted}
              joined={joined}
              uid={uid}
            />

            <g className="lm-flowers">
              <Flower x={742} y={458} tone={0} order={0.52} progress={pct} mounted={mounted} joined={joined} />
              <Flower x={792} y={474} tone={1} order={0.56} progress={pct} mounted={mounted} joined={joined} />
              <Flower x={1086} y={452} tone={2} order={0.68} progress={pct} mounted={mounted} joined={joined} />
              <Flower x={1146} y={432} tone={0} order={0.7} progress={pct} mounted={mounted} joined={joined} />
              <Flower x={690} y={214} tone={1} order={0.44} progress={pct} mounted={mounted} joined={joined} />
            </g>

            <g className="lm-field-rows" aria-hidden="true">
              <path d="M760 448c96-14 210-10 336 6" />
              <path d="M776 472c94-12 198-8 316 8" />
              <path d="M794 496c90-10 186-6 294 10" />
              <path d="M22 420c46-8 92-8 138 2" />
            </g>

            <g className={`lm-books${booksLit ? ' is-lit' : ''}`}>
              <ellipse cx="468" cy="436" rx="78" ry="9" fill="rgba(5,7,30,0.4)" />
              <polygon points="404,384 468,364 468,414 404,432" className="lm-cover lm-cover-a" />
              <polygon points="472,364 536,384 536,432 472,414" className="lm-cover lm-cover-b" />
              <g transform="translate(406 360)">
                <g clipPath={`url(#${uid}-pageA)`}>
                  <TiledGroup
                    tiles={TILES.pageA}
                    palette="page"
                    order={0.45}
                    progress={pct}
                    mounted={mounted}
                    joined={joined}
                  />
                </g>
                <g transform="translate(62 0)" clipPath={`url(#${uid}-pageB)`}>
                  <TiledGroup
                    tiles={TILES.pageB}
                    palette="page"
                    order={0.45}
                    progress={pct}
                    mounted={mounted}
                    joined={joined}
                  />
                </g>
              </g>
              <g className="lm-book-lines">
                <path d="M418 384l38-11" />
                <path d="M418 398l38-11" />
                <path d="M418 412l38-11" />
                <path d="M480 373l38 11" />
                <path d="M480 387l38 11" />
                <path d="M480 401l38 11" />
              </g>
              <path
                d="M468 366v48l-10-6v-36Z"
                className="lm-accent lm-bookmark"
              />
            </g>

            <g
              className={`lm-supplies${suppliesLit ? ' is-lit' : ''}`}
              transform="translate(70 300)"
            >
              <ellipse cx="92" cy="58" rx="78" ry="9" fill="rgba(5,7,30,0.38)" />
              <g transform="translate(24 24) rotate(-17)">
                <rect x="0" y="-7" width="9" height="14" className="lm-accent" />
                <polygon points="9,-7 58,-7 58,7 9,7" className="lm-pencil-shell" />
                <polygon points="58,-7 76,0 58,7" className="lm-wood" />
                <polygon points="70,-2 76,0 70,2" fill="#232323" />
              </g>
              <g transform="translate(48 44) rotate(7)">
                <rect x="0" y="-6" width="8" height="12" className="lm-accent" />
                <polygon points="8,-6 52,-6 52,6 8,6" className="lm-pencil-two" />
                <polygon points="52,-6 68,0 52,6" className="lm-wood" />
                <polygon points="63,-2 68,0 63,2" fill="#232323" />
              </g>
              <g transform="translate(76 6) rotate(-4)">
                <rect x="0" y="0" width="62" height="42" rx="4" fill="#0E0868" opacity="0.7" />
                <rect x="4" y="4" width="54" height="34" rx="2" className="lm-notebook" />
                <path d="M12 12h38M12 20h38M12 28h30" className="lm-book-lines notebook-lines" />
                <rect x="58" y="2" width="4" height="10" className="lm-accent" />
              </g>
            </g>

            <g className={`lm-bus${busLit ? ' is-lit' : ''}`} transform="translate(536 246)">
              <ellipse cx="64" cy="61" rx="74" ry="7" fill="rgba(5,7,30,0.42)" />
              <g clipPath={`url(#${uid}-bus)`}>
                <TiledGroup
                  tiles={TILES.bus}
                  palette="bus"
                  order={0.58}
                  progress={pct}
                  mounted={mounted}
                  joined={joined}
                />
              </g>
              <rect x="0" y="0" width="128" height="9" rx="4" fill="#0E0868" opacity="0.4" />
              <rect x="10" y="14" width="22" height="16" rx="2" className="lm-bus-window" />
              <rect x="36" y="14" width="22" height="16" rx="2" className="lm-bus-window" />
              <rect x="62" y="14" width="22" height="16" rx="2" className="lm-bus-window" />
              <path d="M16 27l8-10M42 27l8-10M68 27l8-10" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.45" />
              <rect x="112" y="12" width="12" height="30" rx="2" fill="#0E0868" opacity="0.72" />
              <rect x="0" y="36" width="128" height="3" fill="#F8FCFF" opacity="0.55" />
              <circle cx="122" cy="33" r="3" fill="#FFF6D8" />
              <circle cx="26" cy="50" r="11" fill="#0E0868" />
              <circle cx="26" cy="50" r="4" fill="#F8FAFC" />
              <circle cx="102" cy="50" r="11" fill="#0E0868" />
              <circle cx="102" cy="50" r="4" fill="#F8FAFC" />
            </g>

            <g className={`lm-school${schoolLit ? ' is-lit' : ''}`}>
              <ellipse cx="988" cy="340" rx="150" ry="14" fill="rgba(5,7,30,0.42)" />
              <g>
                <TiledGroup
                  tiles={TILES.facade}
                  palette="wall"
                  order={schoolOrder}
                  progress={pct}
                  mounted={mounted}
                  joined={joined}
                />
              </g>
              <g clipPath={`url(#${uid}-roof)`}>
                <TiledGroup
                  tiles={TILES.roof}
                  palette="roof"
                  order={schoolOrder}
                  progress={pct}
                  mounted={mounted}
                  joined={joined}
                />
              </g>
              <path
                d="M850 172h272"
                className="lm-school-trim"
                strokeWidth="5"
                fill="none"
              />
              <rect
                x="876"
                y="168"
                width="222"
                height="170"
                fill="none"
                className="lm-school-trim"
                strokeWidth="3"
              />
              <circle cx="987" cy="141" r="13" fill="#F8FCFF" stroke="#0E0868" strokeWidth="3" />
              <path d="M987 134v7l5 3" stroke="#0077CC" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M987 94V58" stroke="#0E0868" strokeWidth="3" />
              <path
                d="M987 58c12-6 24-5 34 1v18c-12-5-23-6-34-1Z"
                className="lm-accent lm-flag"
              />

              {WINDOW_XS.map((x) =>
                WINDOW_YS.map((y) => (
                  <Window
                    key={`${x}-${y}`}
                    x={x}
                    y={y}
                    order={schoolOrder}
                    progress={pct}
                    mounted={mounted}
                    joined={joined}
                  />
                )),
              )}

              <g transform="translate(966 272)" clipPath={`url(#${uid}-door)`}>
                <TiledGroup
                  tiles={TILES.door}
                  palette="door"
                  order={schoolOrder}
                  progress={pct}
                  mounted={mounted}
                  joined={joined}
                />
              </g>
              <path
                d="M966 338V293a21 21 0 0 1 42 0v45"
                fill="none"
                stroke="#0E0868"
                strokeWidth="3"
                opacity="0.55"
              />
              <circle cx="998" cy="308" r="2.2" fill="#F8FCFF" />
              <rect x="956" y="338" width="64" height="6" rx="2" fill="#0E0868" opacity="0.4" />
              <rect x="948" y="344" width="80" height="6" rx="2" fill="#0E0868" opacity="0.3" />
              <circle cx="862" cy="330" r="13" className="lm-petal" />
              <circle cx="876" cy="335" r="10" className="lm-petal" />
              <circle cx="1114" cy="332" r="12" className="lm-petal" />
            </g>

            <rect width={VIEW_W} height={VIEW_H} fill={`url(#${uid}-vig)`} />
            <rect width={VIEW_W} height={VIEW_H} fill={`url(#${uid}-sheen)`} />
          </svg>

          <span className={`mosaic-shine ${joined ? 'is-active' : ''}`} aria-hidden="true" />
          <div className={`mosaic-sparks ${joined ? 'is-active' : ''}`} aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => (
              <Sparkles key={index} size={14} />
            ))}
          </div>
          <div className={`mosaic-join ${joined ? 'is-visible' : ''}`} aria-live="polite">
            <span className="mosaic-join-title">
              <Sparkles size={15} aria-hidden="true" />
              {joinMessage}
            </span>
            <span className="mosaic-join-note">{joinNote}</span>
          </div>

          <div className="mosaic-hotspots">
            {HOTSPOTS.map((spot, index) => {
              const data = hotspots[spot.key];
              return (
                <button
                  key={spot.key}
                  type="button"
                  className={`mosaic-spot ${active === spot.key ? 'is-active' : ''}`}
                  style={{ '--spot-x': `${spot.x}%`, '--spot-y': `${spot.y}%` }}
                  aria-pressed={active === spot.key}
                  aria-controls={`${uid}-info`}
                  aria-label={data.title}
                  onClick={() => setActive(active === spot.key ? null : spot.key)}
                >
                  <span className="mosaic-spot-dot" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="mosaic-spot-label" aria-hidden="true">
                    {data.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mosaic-info" id={`${uid}-info`} aria-live="polite">
        {active ? (
          <>
            <div className="mosaic-info-head">
              <h4>{hotspots[active].title}</h4>
              <span className="mosaic-info-tag">{hotspots[active].tag}</span>
            </div>
            <p>{hotspots[active].text}</p>
          </>
        ) : (
          <p className="mosaic-info-hint">
            <Sparkles size={15} aria-hidden="true" />
            <span>{hotspots.hint}</span>
          </p>
        )}
      </div>
    </div>
  );
}
