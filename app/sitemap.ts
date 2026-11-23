import type { MetadataRoute } from 'next';
import { site } from '@/content';

/* Single-page portfolio: one canonical entry. Add more when real routes exist. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
