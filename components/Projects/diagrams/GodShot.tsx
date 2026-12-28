/*
 * God-Shot (github.com/prajeshkumarg/God-Shot) — re-shoot a film scene from a new
 * angle, from its README / docs/RESULTS.md:
 *   one continuous shot (5–15 s, no cuts)
 *   → Gemini maps the scene: room, objects, actors, camera path (scene.v1)
 *   → verify + repair: code turns the map into yes/no checks, a verifier scores them
 *     on real frames, failed elements are repaired for up to 3 rounds
 *   → a verified, editable overhead map
 *   → direct a new shot in the editor (drag the camera, orbit, POV, text edits)
 *   → AI re-shoot, scored against the map: 88 takes over 5 camera moves kept 86%
 *     of continuity items on average (people, outfits, props, set, new angle).
 * Key idea (highlighted): the code-generated verify-and-repair loop.
 */

import { ArrowDefs, Edge, IconNode } from './primitives';

const M = 'gs-arrow';

/* ---- iconography, drawn in a 28×28 box ---- */

// the source shot: a clapperboard
const ClapIcon = (
  <>
    <rect x="3" y="11" width="22" height="14" rx="2" />
    <path d="M3 11 L5 4 L25 4 L25 11" strokeLinejoin="round" />
    <path d="M10 4 L8 11 M16 4 L14 11 M22 4 L20 11" />
  </>
);

// the scene map: a folded map with a pin
const MapIcon = (
  <>
    <path d="M2 7 L9 4 L19 7 L26 4 L26 22 L19 25 L9 22 L2 25 Z" strokeLinejoin="round" />
    <path d="M9 4 L9 22 M19 7 L19 25" />
  </>
);

// verify + repair: a loop arrow around a check mark
const VerifyIcon = (
  <>
    <path d="M23 9 A10 10 0 1 0 24 17" />
    <path d="M24 3 L24 9 L18 9" strokeLinejoin="round" />
    <path d="M9.5 14.5 L12.5 17.5 L18.5 11" strokeLinejoin="round" />
  </>
);

// the verified map: stacked layers
const LayersIcon = (
  <>
    <path d="M14 3 L26 9 L14 15 L2 9 Z" strokeLinejoin="round" />
    <path d="M2 14 L14 20 L26 14" strokeLinejoin="round" />
    <path d="M2 19 L14 25 L26 19" strokeLinejoin="round" />
  </>
);

// directing the new shot: a movie camera
const CameraIcon = (
  <>
    <rect x="2" y="10" width="17" height="12" rx="2" />
    <path d="M19 14 L26 10 L26 22 L19 18" strokeLinejoin="round" />
    <circle cx="7" cy="6" r="3" />
    <circle cx="15" cy="6" r="3" />
  </>
);

// the re-shoot: a play button in a frame
const PlayIcon = (
  <>
    <rect x="2" y="4" width="24" height="20" rx="3" />
    <path d="M11 9 L19 14 L11 19 Z" strokeLinejoin="round" />
  </>
);

export default function GodShot() {
  const SKY = 'var(--viz-sky)';
  const VIOLET = 'var(--viz-violet)';
  const AMBER = 'var(--viz-amber)';
  const JADE = 'var(--viz-jade)';
  const ROSE = 'var(--viz-rose)';

  return (
    <svg viewBox="0 0 800 500" role="img" aria-label="God-Shot architecture">
      <title>God-Shot architecture</title>
      <ArrowDefs id={M} />

      <IconNode x={24} y={24} w={236} h={76} color={SKY} title="Film shot" sub="one take, 5–15 s" icon={ClapIcon} />
      <IconNode x={292} y={24} w={236} h={76} color={VIOLET} title="Map the scene" sub="room · actors · camera" icon={MapIcon} />
      <IconNode x={560} y={24} w={216} h={76} color={ROSE} title="Verify + repair" sub="checks · 3 rounds" icon={VerifyIcon} isKey />

      <IconNode x={560} y={168} w={216} h={76} color={AMBER} title="Verified map" sub="editable, overhead" icon={LayersIcon} />

      <IconNode x={24} y={312} w={300} h={80} color={VIOLET} title="Direct a new shot" sub="drag camera · orbit · POV" icon={CameraIcon} />
      <IconNode x={356} y={312} w={420} h={80} color={JADE} title="Re-shoot · 86% continuity" sub="88 AI takes across 5 camera moves" icon={PlayIcon} />

      {/* edges */}
      <Edge d="M260 62 L292 62" markerId={M} />
      <Edge d="M528 62 L560 62" markerId={M} />
      <Edge d="M668 100 L668 168" markerId={M} />
      <Edge d="M668 244 L668 276 L174 276 L174 312" markerId={M} />
      <Edge d="M324 352 L356 352" markerId={M} />
    </svg>
  );
}
