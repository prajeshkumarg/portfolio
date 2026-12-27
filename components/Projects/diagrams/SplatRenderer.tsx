/*
 * fork-join-splat — the five-stage CPU rasterizer from the repo
 * (github.com/prajeshkumarg/fork-join-splat, src/par/render.cpp), each stage a
 * ParlayLib fork-join step:
 *   trained 3DGS scene (.ply Gaussians + cameras.json)
 *   → project + cull      (parlay::tabulate, then filter; keeps the .ply order)
 *   → bin into tiles      (count tiles per Gaussian, scan to offsets, parallel write)
 *   → sort records        (parlay::sort on key = tile << 32 | depth bits, ties by id)
 *   → blend per tile      (parallel_for, one task per 16×16 tile, no write conflicts)
 *   → image, bit-identical to the sequential baseline.
 * Key idea (highlighted): the per-tile fork-join blend.
 */

import { ArrowDefs, Edge, Node } from './primitives';

const M = 'sr-arrow';

export default function SplatRenderer() {
  return (
    <svg viewBox="0 0 800 500" role="img" aria-label="fork-join-splat architecture">
      <title>fork-join-splat architecture</title>
      <ArrowDefs id={M} />

      {/* input: a trained 3DGS scene */}
      <Node x={24} y={24} w={236} h={76} role="input" label="Trained 3DGS scene" sub=".ply Gaussians + cameras" />

      {/* project every Gaussian, keep the visible ones */}
      <Node x={300} y={24} w={236} h={76} role="processing" label="Project + cull" sub="parallel map + filter" />

      {/* bin into 16x16 tiles */}
      <Node x={576} y={24} w={200} h={76} role="processing" label="Bin into tiles" sub="count · scan · write" />

      {/* sort the (tile, depth) records */}
      <Node x={576} y={168} w={200} h={76} role="storage" label="Sort records" sub="by tile, depth, id" />

      {/* key idea: blend, one fork-join task per tile */}
      <Node x={24} y={312} w={512} h={80} role="key" label="Blend per tile" sub="one fork-join task per 16×16 tile" />

      {/* output */}
      <Node x={576} y={312} w={200} h={80} role="output" label="Image" sub="bit-identical to seq" />

      {/* edges */}
      <Edge d="M260 62 L300 62" markerId={M} />
      <Edge d="M536 62 L576 62" markerId={M} />
      <Edge d="M676 100 L676 168" markerId={M} />
      <Edge d="M676 244 L676 276 L280 276 L280 312" markerId={M} />
      <Edge d="M536 352 L576 352" markerId={M} />
    </svg>
  );
}
