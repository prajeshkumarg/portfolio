import { blogCopy, site } from '@/content';
import { getAllPosts } from '@/lib/blog';

/* /blog/rss.xml — RSS 2.0 for live posts, built at build time. */
export const dynamic = 'force-static';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = await getAllPosts();
  const blogUrl = `${site.url}${site.blogHref}`;
  const items = posts
    .map((p) => {
      const url = `${blogUrl}/${p.slug}`;
      return [
        '    <item>',
        `      <title>${esc(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(`${p.publishedAt}T12:00:00Z`).toUTCString()}</pubDate>`,
        `      <description>${esc(p.summary)}</description>`,
        ...p.tags.map((t) => `      <category>${esc(t)}</category>`),
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${blogCopy.title} — ${blogCopy.home}`)}</title>
    <link>${blogUrl}</link>
    <description>${esc(blogCopy.intro)}</description>
    <language>en-us</language>
    <atom:link href="${blogUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
