/*
 * Splat renderer — the Gaussian-splat rasterization pipeline, on the CPU:
 *   3D Gaussians (position · covariance · colour) → projected to 2D screen
 *   ellipses → binned into screen tiles and depth-sorted → per-tile sorted
 *   lists → tiles alpha-blended front to back in parallel → image.
 * Key idea: the blending runs tile by tile across CPU cores.
 */

import { ArrowDefs, Edge, Node } from './primitives';

const M = 'sr-arrow';

export default function SplatRenderer() {
  return (
    <svg viewBox="0 0 800 500" role="img" aria-label="Splat renderer architecture">
      <title>Splat renderer architecture</title>
      <ArrowDefs id={M} />

      {/* input: the 3D Gaussians */}
      <Node x={24} y={24} w={236} h={76} role="input" label="3D Gaussians" sub="position · covariance · colour" />

      {/* projection to screen space */}
      <Node x={300} y={24} w={236} h={76} role="processing" label="Project to 2D" sub="covariance → screen ellipse" />

      {/* binning + sort */}
      <Node x={300} y={168} w={236} h={76} role="processing" label="Tile binning" sub="screen tiles · depth sort" />

      {/* the per-tile lists */}
      <Node x={576} y={168} w={200} h={76} role="storage" label="Per-tile lists" sub="sorted splats" />

      {/* key idea: parallel blending across CPU cores */}
      <Node x={24} y={312} w={512} h={80} role="key" label="Parallel tile blending" sub="front-to-back alpha, tiles across CPU cores" />

      {/* output */}
      <Node x={576} y={312} w={200} h={80} role="output" label="Rendered image" />

      {/* edges */}
      <Edge d="M260 62 L300 62" markerId={M} />
      <Edge d="M418 100 L418 168" markerId={M} />
      <Edge d="M536 206 L576 206" markerId={M} />
      <Edge d="M676 244 L676 276 L420 276 L420 312" markerId={M} />
      <Edge d="M536 352 L576 352" markerId={M} />
    </svg>
  );
}
