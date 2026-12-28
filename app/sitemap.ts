import type { MetadataRoute } from 'next';
import { site } from '@/content';
import { getAllPosts, getAllTags } from '@/lib/blog';

/* The home page, the blog, every live post and every tag page. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);
  const blog = `${site.url}${site.blogHref}`;
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    {
      url: blog,
      lastModified: posts[0] ? new Date(posts[0].updatedAt ?? posts[0].publishedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...posts.map((p) => ({
      url: `${blog}/${p.slug}`,
      lastModified: new Date(p.updatedAt ?? p.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...tags.map((t) => ({
      url: `${blog}/tags/${t.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),
  ];
}
