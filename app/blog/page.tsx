import type { Metadata } from 'next';
import { blogCopy, site } from '@/content';
import { getAllPosts } from '@/lib/blog';
import PostList from '@/components/Blog/PostList';
import styles from '@/components/Blog/Blog.module.css';

export const metadata: Metadata = {
  title: blogCopy.title,
  description: blogCopy.intro,
  alternates: {
    canonical: site.blogHref,
    types: { 'application/rss+xml': `${site.blogHref}/rss.xml` },
  },
  openGraph: { url: `${site.url}${site.blogHref}`, title: blogCopy.title, description: blogCopy.intro },
};

export default async function BlogIndex() {
  const posts = await getAllPosts();
  return (
    <div className="wrap">
      <header className={styles.pageHead}>
        <h1 className={styles.pageTitle}>{blogCopy.title}</h1>
        <p className={styles.pageIntro}>{blogCopy.intro}</p>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
