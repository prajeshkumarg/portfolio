import 'server-only';
import { cache } from 'react';
import { createReader } from '@keystatic/core/reader';
import GithubSlugger from 'github-slugger';
import keystaticConfig from '@/keystatic.config';

/*
 * Blog content layer. Posts are content/blog/<slug>/index.mdx (written by hand
 * or from Keystatic); this reads them with Keystatic's reader and adds what
 * the pages need: visibility, reading time and the h2 table of contents.
 *
 * Visibility: a post is live when draft is false AND publishedAt is today or
 * earlier. Production builds (`next build`) only ever see live posts, so drafts
 * and scheduled posts are absent from the pages, RSS and sitemap. `npm run dev`
 * shows everything, with a badge on drafts and scheduled posts.
 */

export type Heading = { id: string; text: string };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string | null;
  tags: string[];
  draft: boolean;
  /** publishedAt is in the future (only ever visible in dev) */
  scheduled: boolean;
  cover: string | null;
  source: string;
  readingMinutes: number;
  /** the post's h2s, with the ids rehype-slug gives them */
  headings: Heading[];
};

const reader = createReader(process.cwd(), keystaticConfig);
const showUnpublished = process.env.NODE_ENV !== 'production';

const today = () => new Date().toISOString().slice(0, 10);

/* Plain text of a markdown heading, to match what rehype-slug slugs. */
const headingText = (md: string) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/\\(.)/g, '$1')
    .trim();

/*
 * Walk the markdown outside code fences. Every heading is slugged in order (so
 * duplicate titles get the same -1, -2 suffixes rehype-slug gives them), and
 * the h2s are kept for the table of contents.
 */
function extractHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const out: Heading[] = [];
  let fence: string | null = null;
  for (const line of source.split('\n')) {
    const f = line.match(/^\s*(```+|~~~+)/);
    if (f) {
      if (!fence) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
      continue;
    }
    if (fence) continue;
    const h = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!h) continue;
    const text = headingText(h[2]);
    const id = slugger.slug(text);
    if (h[1].length === 2) out.push({ id, text });
  }
  return out;
}

function readingMinutes(source: string): number {
  const words = source
    // code reads faster than prose: count a code block as a third of its words
    .replace(/```[\s\S]*?```/g, (code) => ' w'.repeat(Math.ceil(code.split(/\s+/).length / 3)))
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const getAllPosts = cache(async (): Promise<Post[]> => {
  const entries = await reader.collections.posts.all();
  const now = today();
  const posts = await Promise.all(
    entries.map(async ({ slug, entry }) => {
      const source = await entry.content();
      return {
        slug,
        title: entry.title,
        summary: entry.summary,
        publishedAt: entry.publishedAt,
        updatedAt: entry.updatedAt ?? null,
        tags: [...entry.tags],
        draft: entry.draft,
        scheduled: entry.publishedAt > now,
        cover: entry.cover ?? null,
        source,
        readingMinutes: readingMinutes(source),
        headings: extractHeadings(source),
      } satisfies Post;
    }),
  );
  return posts
    .filter((p) => showUnpublished || (!p.draft && !p.scheduled))
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));
});

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getAllPosts()).find((p) => p.slug === slug);
}

/** Tag -> URL segment ("C++ tips" -> "c-tips"). */
export const tagSlug = (tag: string) => new GithubSlugger().slug(tag);

export async function getAllTags(): Promise<{ tag: string; slug: string; count: number }[]> {
  const counts = new Map<string, { tag: string; count: number }>();
  for (const p of await getAllPosts()) {
    for (const tag of p.tags) {
      const s = tagSlug(tag);
      const prev = counts.get(s);
      counts.set(s, { tag: prev?.tag ?? tag, count: (prev?.count ?? 0) + 1 });
    }
  }
  return [...counts.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => a.tag.localeCompare(b.tag));
}

/* Dates are calendar days, so format them in UTC to avoid an off-by-one in other zones. */
export const formatDate = (d: string, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
