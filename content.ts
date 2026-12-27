import type { Education, Experience, Now, Project, SkillGroup, SocialLink } from './types';
import amazonLogo from './public/logos/amazon.png';
import shellLogo from './public/logos/shell.png';
import nyuLogo from './public/logos/nyu.png';
import heroPortrait from './public/image.png';
import vitLogo from './public/logos/vit.webp';

export const site = {
  wordmark: 'PRAJESH',
  /** Canonical production origin. SEO metadata, sitemap, robots, and OG tags all derive from this. */
  url: 'https://prajesh.tech',
  email: 'prajeshkumarg@gmail.com',
  resumeHref: '/resume.pdf',
  blogHref: '/blog',
  /** The old Hugo blog; its pages redirect to /blog (see CLAUDE.md, Blog). */
  oldBlogHref: 'https://blog-praj3sh.web.app',
  githubHref: 'https://github.com/prajeshkumarg',
  linkedinHref: 'https://linkedin.com/in/prajeshkumarg',
  copyright: '© 2026 Prajesh Kumar Ganesh Kumar',
};

export const navLinks: SocialLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Blog', href: site.blogHref },
  { label: 'Contact', href: '#contact' },
];

/**
 * Section headers. Titles are split so one word can carry the serif italic
 * without copy living in JSX.
 */
export const sections = {
  work: { label: 'Experience', title: { lead: 'Where I’ve ', em: 'built and led' } },
  projects: { label: 'Projects', title: { lead: 'Selected ', em: 'builds' } },
  skills: { label: 'Skills', title: { lead: 'The ', em: 'toolkit' } },
  education: { label: 'Education', title: { lead: 'Where I ', em: 'studied' } },
  writing: { label: 'Writing', title: { lead: 'Notes & ', em: 'write-ups' } },
  contact: { label: 'Contact', title: { lead: 'Let’s ', em: 'talk' } },
} as const;

export type SectionKey = keyof typeof sections;

/** The hero's "Building now" cards — edit the items. */
export const now: Now = {
  items: [
    { id: 'psp', name: 'PSP-Infer', line: 'Getting a small LLM to run on a 2008 handheld.', art: 'psp' },
  ],
};

/** Copy around the cards in the hero. */
/** The hero's vertical nav, top-right, aligned with the top of the name. */
export const heroNav: SocialLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: site.blogHref },
];

export const nowCopy = {
  heading: 'Building now',
  ctaLabel: 'See my work',
  ctaHref: '#work',
  resumeLabel: 'Résumé',
};

export const hero = {
  /** The greeting above the stacked statement. */
  greeting: 'Hi, I’m Prajesh —',
  /**
   * The stacked identity. Each line is a word; `em` marks the one carried in the
   * accent (indigo). The scene the camera flies into is built from these.
   */
  statement: [
    { word: 'Engineer', em: false },
    { word: 'Compilers', em: true },
    { word: 'Security', em: false },
  ],
  caption: 'ENGINEER · COMPILERS · SECURITY',
  bio: 'SDE intern at Amazon and MSCS student at NYU Courant. I write compilers in C++ and OCaml, teach parallel computing, and do security research with OSIRIS Lab.',
  /** The hero portrait — the circular photo the scene is composed around. */
  portrait: heroPortrait,
  portraitAlt:
    'Prajesh Kumar at Belvedere Castle, Central Park, with the autumn trees and the skyline behind him',
  ctaLabel: 'See my work',
  ctaHref: '#work',
  resumeLabel: 'resume.pdf',
  /** The small cue inviting the scroll-zoom. */
  scrollCue: 'scroll to enter',
  /** Live clock readout in the scene's corner. */
  readout: {
    city: 'New York',
    timeZone: 'America/New_York',
    timeZoneLabel: 'ET',
  },
};

export const experiences: Experience[] = [
  {
    meta: 'JUN – AUG 2026 · SEATTLE',
    org: 'Amazon',
    years: '2026',
    logo: amazonLogo,
    logoLetters: { top: 0.023, bottom: 0.58 },
    role: 'Software Development Intern',
    points: [
      'Built a Grants Console that tracks every temporary access grant across Amazon Connect, showing exactly who can reach which resources and revoking access as soon as it is no longer needed.',
      'Modeled its authorization layer on AWS IAM and Amazon Connect’s permission model, so each admin sees only the grants their role permits.',
    ],
  },
  {
    meta: 'JAN 2026 – NOW · NEW YORK',
    current: true,
    org: 'NYU Courant',
    years: '2026–',
    logo: nyuLogo,
    logoLetters: { top: 0.229, bottom: 0.789 },
    role: 'Course Assistant',
    points: [
      'Teach OpenMP, MPI, and CUDA to 100+ students a week in Courant’s parallel computing course, from their first parallel loop to reasoning about races, deadlocks, and why the speedup never quite matches the core count.',
      'Design and lead the weekly review sessions, from multi-core optimizations to GPU kernels.',
    ],
  },
  {
    meta: 'AUG 2023 – JUL 2025 · BENGALURU',
    org: 'Shell',
    years: '2023–25',
    logo: shellLogo,
    logoLetters: { top: 0.217, bottom: 0.973 },
    role: 'Software Engineer',
    points: [
      'Shipped features and APIs and fixed security vulnerabilities in a commissioning data platform, cut deployment time from 4 hours to under 1 with a CI/CD pipeline, and migrated 50K+ records to SQLite for 3x faster queries.',
      'Built a project on-boarding service that cut setup for construction sites from 3 weeks to 3 days, saving an estimated $80K a year.',
    ],
  },
];

export const projects: Project[] = [
  {
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'RAG', 'pgvector', 'Redis'],
    title: 'repo-scout',
    short: 'Q&A over any codebase',
    body: 'Ask questions about any codebase and get answers with citations. An agent walks the code, handler to service to model, and every claim carries a file:line range you can open.',
    linkLabel: 'repo-scout.live ↗',
    href: 'https://repo-scout.live/',
    diagram: 'repo-scout',
  },
  {
    tags: ['Python', 'FastAPI', 'vLLM', 'QLoRA', 'Llama 3.1', 'Slurm'],
    title: 'Affinity-Router',
    short: 'Cache-aware multi-LoRA routing',
    body: 'A routing proxy for multi-LoRA LLM serving: one Llama 3.1 8B with finance and coding adapters on two A100s behind vLLM. New chats go to the less busy GPU, and follow-up turns go back to the GPU holding their prefix cache. Across 554K measured requests it met or beat a static per-domain split at every traffic mix: on coding-heavy traffic 86% of requests met the latency SLO versus 15%, and two GPUs gave 1.83× the capacity of one.',
    linkLabel: 'github ↗',
    href: 'https://github.com/prajeshkumarg/Affinity-Router',
    diagram: 'affinity-router',
  },
  {
    tags: ['Python', 'FastAPI', 'Gemini', 'Depth Anything V2', 'MediaPipe', 'Cloud Run'],
    title: 'God-Shot',
    short: 'Re-shoot a film scene from a new angle',
    body: 'Turns one continuous film shot into a verified overhead map of the room, actors and camera, then re-shoots the scene from a new angle. Code turns the map into yes/no checks that a verifier scores against real frames, and failed elements are repaired for up to three rounds before you edit the map. Across 88 AI re-shoots over five camera moves, each kept 86% of its continuity items on average: people, outfits, props, set and the new angle.',
    linkLabel: 'github ↗',
    href: 'https://github.com/prajeshkumarg/God-Shot',
    diagram: 'god-shot',
  },
  {
    tags: ['C++', 'MLIR', 'LLVM', 'JIT'],
    title: 'MiniTensorCompiler',
    short: 'Tensor language to LLVM',
    body: 'A tensor language that compiles to LLVM through MLIR. It fuses and folds operations, catches shape mismatches at compile time, and runs native or JIT.',
    linkLabel: 'github ↗',
    href: 'https://github.com/prajeshkumarg/MiniTensorCompiler',
    diagram: 'mini-tensor-compiler',
  },
  {
    tags: ['OCaml', 'RISC-V', 'CFG analysis'],
    title: 'AnyLang',
    short: 'Typed language to RISC-V',
    body: 'A four-stage compiler that lowers a typed language to RISC-V, optimizes it with control-flow-graph analysis, and verifies the output on a simulator I wrote by hand.',
    linkLabel: 'github ↗',
    href: 'https://github.com/prajeshkumarg/anylang',
    diagram: 'anylang',
  },
  {
    tags: ['C++17', 'ParlayLib', 'Fork-join', '3D Gaussian splatting'],
    title: 'fork-join-splat',
    short: 'Parallel Gaussian splat renderer',
    body: 'Renders trained 3D Gaussian splatting scenes on the CPU: the reference CUDA rasterizer, ported to C++ and split into five fork-join stages (project, cull, bin, sort, blend). Every frame is bit-identical to the sequential baseline, so the parallelism never changes a pixel. It renders 67× faster than the sequential CPU implementation, with blending split into one task per 16×16 tile.',
    linkLabel: 'github ↗',
    href: 'https://github.com/prajeshkumarg/fork-join-splat',
    diagram: 'splat-renderer',
  },
];

/** Small bits of copy used by the Projects phone list. */
export const projectsCopy = {
  showDiagram: 'Show diagram',
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    short: 'Languages',
    items: ['C/C++', 'OCaml', 'Python', 'Java', 'C#', 'JavaScript'],
  },
  {
    label: 'Systems & Compilers',
    short: 'Systems',
    items: ['LLVM/MLIR', 'CUDA', 'OpenMP', 'MPI', 'Linux', 'RISC-V'],
  },
  {
    label: 'ML & AI',
    short: 'ML',
    items: [
      'PyTorch',
      'Hugging Face',
      'Diffusion LLMs',
      'Inference Optimization',
      'NumPy/Pandas',
    ],
  },
  {
    label: 'Cloud & Infra',
    short: 'Cloud',
    items: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'PostgreSQL'],
  },
];

export const education: Education[] = [
  {
    degree: 'Masters - Computer Science',
    degreeShort: 'MS Computer Science',
    schoolShort: 'NYU Courant',
    years: '2025–27',
    institution: 'NYU Courant Institute of Mathematical Sciences',
    meta: '2025–27 · NEW YORK, USA',
    logo: nyuLogo,
  },
  {
    degree: 'Bachelors - Computer Science & Engineering',
    degreeShort: 'BTech CSE',
    schoolShort: 'VIT',
    years: '2019–23',
    institution: 'Vellore Institute of Technology',
    meta: '2019–23 · VELLORE, INDIA',
    logo: vitLogo,
    logoPlate: true,
  },
];

export const writing = {
  title: 'Notes on compilers and systems',
  body: 'I write about MLIR dialect design, dataflow analysis, and the CTF challenges I work through with OSIRIS Lab.',
  linkLabel: 'prajesh.tech/blog ↗',
  href: site.blogHref,
};

export const contact = {
  label: 'Email',
  heading: 'Looking for my next role.',
  body: 'I’m seeking a 2027 SDE position on a compilers, systems, or security team. If that sounds like a fit, I’d like to hear from you.',
  ctaLabel: site.email,
  ctaHref: `mailto:${site.email}`,
  arrow: '↗',
};

/** The link tiles beside the contact tile. `value` is the handle shown large. */
export const contactLinks = [
  { label: 'Résumé', value: 'resume.pdf', href: site.resumeHref },
  { label: 'GitHub', value: 'prajeshkumarg', href: site.githubHref },
  { label: 'LinkedIn', value: 'in/prajeshkumarg', href: site.linkedinHref },
  { label: 'Blog', value: 'prajesh.tech/blog', href: site.blogHref },
];

/** The phone's single row of contact links (each a 44px tap target). */
export const contactRow = [
  { label: 'Résumé', href: site.resumeHref },
  { label: 'GitHub', href: site.githubHref },
  { label: 'LinkedIn', href: site.linkedinHref },
  { label: 'Email', href: `mailto:${site.email}` },
];

/** Blog chrome copy (/blog, posts, tag pages, RSS). Post content lives in content/blog/. */
export const blogCopy = {
  title: 'Writing',
  intro: 'Notes on systems, security, and the occasional song.',
  home: 'Prajesh Kumar',
  allPosts: 'All posts',
  tocLabel: 'On this page',
  published: 'Published',
  updated: 'Updated',
  reading: 'Reading time',
  tags: 'Tags',
  minRead: (n: number) => `${n} min read`,
  tagTitle: (tag: string) => `Tagged “${tag}”`,
  tagCount: (n: number) => (n === 1 ? '1 post' : `${n} posts`),
  previous: 'Previous',
  next: 'Next',
  draft: 'Draft',
  scheduled: 'Scheduled',
  empty: 'Nothing published yet.',
};
