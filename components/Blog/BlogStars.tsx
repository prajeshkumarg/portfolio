'use client';

/*
 * BlogStars — the home page's fixed starfield for the blog, thinned out on a post
 * page (/blog/<slug>) so long reading stays clean. The index and tag pages keep the
 * full sky. Lives in the blog layout, outside <main>, so the stars stay behind the
 * text; it re-mounts when the route switches between a post and a list.
 */

import { usePathname } from 'next/navigation';
import StarField from '@/components/StarField/StarField';

const POST = /^\/blog\/(?!tags\/)[^/]+\/?$/;

export default function BlogStars() {
  const isPost = POST.test(usePathname() ?? '');
  return <StarField key={isPost ? 'post' : 'list'} density={isPost ? 0.35 : 1} />;
}
