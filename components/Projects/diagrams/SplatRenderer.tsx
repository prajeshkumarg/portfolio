/*
 * fork-join-splat — the five-stage CPU rasterizer from the repo
 * (github.com/prajeshkumarg/fork-join-splat, src/par/render.cpp), each stage a
 * ParlayLib fork-join step:
 *   trained 3DGS scene (.ply Gaussians + cameras.json)
 *   → project + cull      (parlay::tabulate, then filter; keeps the .ply order)
 *   → bin into tiles      (count tiles per Gaussian, scan to offsets, parallel write)
 *   → sort records        (parlay::sort on key = tile << 32 | depth bits, ties by id)
 *   → blend per tile      (parallel_for, one task per 16×16 tile, no write conflicts)
 *   → image: 67× faster than the sequential CPU implementation, bit-identical to it.
 * Key idea (highlighted): the per-tile fork-join blend. Icons follow repo-scout's
 * style (stroked, in the node's role colour) and the shared --viz-* palette.
 */

import { ArrowDefs, Edge } from './primitives';

const M = 'sr-arrow';

/* ---- a role-coloured node with an inline icon, title and sub-label ---- */
function IconNode({
  x,
  y,
  w,
  h,
  color,
  title,
  sub,
  icon,
  isKey,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  title: string;
  sub?: string;
  icon: React.ReactNode;
  isKey?: boolean;
}) {
  const tx = x + 58; // text starts to the right of the icon
  const titleY = sub ? y + h / 2 - 5 : y + h / 2 + 1;
  return (
    <g>
      {/* opaque backing, so the starfield never shows through a node */}
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--bg)" />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="1.5"
        className={isKey ? 'vizKeyNode' : undefined}
      />
      <g transform={`translate(${x + 18}, ${y + h / 2 - 14})`} stroke={color} fill="none" strokeWidth="1.8">
        {icon}
      </g>
      <text x={tx} y={titleY} fill="var(--ink)" fontSize="18" fontWeight="600" dominantBaseline="middle">
        {title}
      </text>
      {sub ? (
        <text x={tx} y={y + h / 2 + 17} fill="var(--muted)" fontSize="14.5" dominantBaseline="middle">
          {sub}
        </text>
      ) : null}
    </g>
  );
}

/* ---- iconography, drawn in a 28×28 box ---- */

// the scene: a point cloud of Gaussians (soft ellipses)
const SceneIcon = (
  <>
    <ellipse cx="8" cy="9" rx="5" ry="3.2" transform="rotate(-25 8 9)" />
    <ellipse cx="19" cy="7" rx="4" ry="2.6" transform="rotate(20 19 7)" />
    <ellipse cx="14" cy="18" rx="6" ry="3.6" transform="rotate(10 14 18)" />
    <circle cx="23" cy="20" r="1.6" />
    <circle cx="4" cy="22" r="1.3" />
  </>
);

// project: a camera frustum looking at the scene
const ProjectIcon = (
  <>
    <rect x="2" y="9" width="10" height="10" rx="2" />
    <path d="M12 12 L26 5 L26 23 L12 16" strokeLinejoin="round" />
  </>
);

// bin: a 3×3 tile grid
const BinIcon = (
  <>
    <rect x="3" y="3" width="22" height="22" rx="2" />
    <path d="M10.3 3 L10.3 25 M17.7 3 L17.7 25 M3 10.3 L25 10.3 M3 17.7 L25 17.7" />
  </>
);

// sort: bars in ascending order
const SortIcon = (
  <>
    <path d="M5 24 L5 18 M11 24 L11 13 M17 24 L17 8 M23 24 L23 3" strokeLinecap="round" strokeWidth="3" />
  </>
);

// blend: a fork-join — one line forks into four tasks and joins again
const ForkJoinIcon = (
  <>
    <path d="M2 14 L7 14" />
    <path d="M7 14 L12 4 L16 4 L21 14" />
    <path d="M7 14 L12 10.5 L16 10.5 L21 14" />
    <path d="M7 14 L12 17.5 L16 17.5 L21 14" />
    <path d="M7 14 L12 24 L16 24 L21 14" />
    <path d="M21 14 L26 14" />
  </>
);

// image: a picture frame
const ImageIcon = (
  <>
    <rect x="2" y="4" width="24" height="20" rx="2.5" />
    <circle cx="9" cy="11" r="2.4" />
    <path d="M3 22 L11 15 L16 19 L20 15 L25 20" strokeLinejoin="round" />
  </>
);

export default function SplatRenderer() {
  const SKY = 'var(--viz-sky)';
  const VIOLET = 'var(--viz-violet)';
  const AMBER = 'var(--viz-amber)';
  const JADE = 'var(--viz-jade)';
  const ROSE = 'var(--viz-rose)';

  return (
    <svg viewBox="0 0 800 500" role="img" aria-label="fork-join-splat architecture">
      <title>fork-join-splat architecture</title>
      <ArrowDefs id={M} />

      <IconNode x={24} y={24} w={240} h={76} color={SKY} title="3DGS scene" sub="Gaussians + cameras" icon={SceneIcon} />
      <IconNode x={296} y={24} w={240} h={76} color={VIOLET} title="Project + cull" sub="parallel map + filter" icon={ProjectIcon} />
      <IconNode x={568} y={24} w={208} h={76} color={VIOLET} title="Bin into tiles" sub="count · scan · write" icon={BinIcon} />
      <IconNode x={568} y={168} w={208} h={76} color={AMBER} title="Sort records" sub="tile · depth · id" icon={SortIcon} />
      <IconNode
        x={24}
        y={312}
        w={512}
        h={80}
        color={ROSE}
        title="Blend per tile"
        sub="one fork-join task per 16×16 tile"
        icon={ForkJoinIcon}
        isKey
      />
      <IconNode x={568} y={312} w={208} h={80} color={JADE} title="67× faster" sub="bit-identical image" icon={ImageIcon} />

      {/* edges */}
      <Edge d="M264 62 L296 62" markerId={M} />
      <Edge d="M536 62 L568 62" markerId={M} />
      <Edge d="M672 100 L672 168" markerId={M} />
      <Edge d="M672 244 L672 276 L280 276 L280 312" markerId={M} />
      <Edge d="M536 352 L568 352" markerId={M} />
    </svg>
  );
}
