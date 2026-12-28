/*
 * Affinity-Router (github.com/prajeshkumarg/Affinity-Router) — cache-aware routing
 * for multi-LoRA LLM serving:
 *   multi-turn chats (finance + coding, OpenAI API + X-Session-Id / X-Domain)
 *   → Affinity-Router (FastAPI): a new chat goes to the less busy GPU, a follow-up
 *     turn goes back to the GPU holding its prefix cache (unless that GPU has more
 *     than θ = 4 more requests in flight), tracked in a session → GPU map
 *   → two identical vLLM replicas (Llama 3.1 8B + finance & coding LoRA, prefix
 *     caching on), one per A100
 *   → measured result: 86% of requests within the latency SLO vs 15% for a static
 *     per-domain split (coding-heavy traffic), and 1.83× the capacity of one GPU.
 * Key idea (highlighted): the affinity rule in the router.
 */

import { ArrowDefs, Edge, IconNode } from './primitives';

const M = 'ar-arrow';

/* ---- iconography, drawn in a 28×28 box ---- */

// multi-turn chats: two speech bubbles
const ChatIcon = (
  <>
    <path d="M3 5 L17 5 Q19 5 19 7 L19 14 Q19 16 17 16 L9 16 L5 20 L5 16 L3 16 Q1 16 1 14 L1 7 Q1 5 3 5 Z" strokeLinejoin="round" />
    <path d="M22 10 L25 10 Q27 10 27 12 L27 19 Q27 21 25 21 L24 21 L24 25 L20 21 L13 21" strokeLinejoin="round" />
  </>
);

// the router: one path splitting into two
const RouteIcon = (
  <>
    <path d="M2 14 L10 14" />
    <path d="M10 14 Q14 14 16 8 L24 6" />
    <path d="M10 14 Q14 14 16 20 L24 22" />
    <path d="M21 3 L25 6 L21 9" strokeLinejoin="round" />
    <path d="M21 19 L25 22 L21 25" strokeLinejoin="round" />
  </>
);

// session -> GPU map: a key
const MapIcon = (
  <>
    <circle cx="8" cy="14" r="5" />
    <path d="M13 14 L26 14 M21 14 L21 19 M25 14 L25 18" />
  </>
);

// a GPU: a chip with pins
const GpuIcon = (
  <>
    <rect x="6" y="6" width="16" height="16" rx="2" />
    <rect x="10.5" y="10.5" width="7" height="7" rx="1" />
    <path d="M10 2 L10 6 M14 2 L14 6 M18 2 L18 6 M10 22 L10 26 M14 22 L14 26 M18 22 L18 26 M2 10 L6 10 M2 14 L6 14 M2 18 L6 18 M22 10 L26 10 M22 14 L26 14 M22 18 L26 18" />
  </>
);

// meeting the SLO: a gauge
const GaugeIcon = (
  <>
    <path d="M3 21 A11 11 0 0 1 25 21" />
    <path d="M14 21 L20 12" strokeLinecap="round" />
    <circle cx="14" cy="21" r="1.8" />
  </>
);

// capacity: bars stepping up with an arrow
const ScaleIcon = (
  <>
    <path d="M5 25 L5 18 M12 25 L12 13 M19 25 L19 8" strokeLinecap="round" strokeWidth="3" />
    <path d="M20 3 L26 3 L26 9 M26 3 L18 11" strokeLinejoin="round" />
  </>
);

export default function AffinityRouter() {
  const SKY = 'var(--viz-sky)';
  const VIOLET = 'var(--viz-violet)';
  const AMBER = 'var(--viz-amber)';
  const JADE = 'var(--viz-jade)';
  const ROSE = 'var(--viz-rose)';

  return (
    <svg viewBox="0 0 800 500" role="img" aria-label="Affinity-Router architecture">
      <title>Affinity-Router architecture</title>
      <ArrowDefs id={M} />

      <IconNode x={24} y={24} w={260} h={76} color={SKY} title="Multi-turn chats" sub="finance + coding" icon={ChatIcon} />
      <IconNode
        x={316}
        y={24}
        w={460}
        h={76}
        color={ROSE}
        title="Affinity-Router"
        sub="new chat → less busy GPU · follow-up → its cache"
        icon={RouteIcon}
        isKey
      />

      <IconNode x={24} y={186} w={260} h={76} color={AMBER} title="Session → GPU map" sub="in-flight counts" icon={MapIcon} />
      <IconNode x={316} y={186} w={220} h={76} color={VIOLET} title="vLLM · GPU 0" sub="Llama 8B + 2 LoRA" icon={GpuIcon} />
      <IconNode x={556} y={186} w={220} h={76} color={VIOLET} title="vLLM · GPU 1" sub="Llama 8B + 2 LoRA" icon={GpuIcon} />

      <IconNode x={24} y={340} w={372} h={76} color={JADE} title="86% vs 15% in SLO" sub="vs static split, coding-heavy traffic" icon={GaugeIcon} />
      <IconNode x={404} y={340} w={372} h={76} color={JADE} title="1.83× capacity" sub="two GPUs vs one" icon={ScaleIcon} />

      {/* edges */}
      <Edge d="M284 62 L316 62" markerId={M} />
      <Edge d="M426 100 L426 186" markerId={M} />
      <Edge d="M666 100 L666 186" markerId={M} />
      <Edge d="M340 100 L340 140 L154 140 L154 186" markerId={M} />
      <Edge d="M426 262 L426 300 L210 300 L210 340" markerId={M} />
      <Edge d="M666 262 L666 300 L590 300 L590 340" markerId={M} />
    </svg>
  );
}
