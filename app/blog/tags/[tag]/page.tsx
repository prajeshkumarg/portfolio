import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogCopy, site } from '@/content';
import { getAllPosts, getAllTags, tagSlug } from '@/lib/blog';
import PostList from '@/components/Blog/PostList';
import styles from '@/components/Blog/Blog.module.css';

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllTags()).map((t) => ({ tag: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const t = (await getAllTags()).find((x) => x.slug === tag);
  if (!t) return {};
  return {
    title: blogCopy.tagTitle(t.tag),
    alternates: { canonical: `${site.blogHref}/tags/${t.slug}` },
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const t = (await getAllTags()).find((x) => x.slug === tag);
  if (!t) notFound();
  const posts = (await getAllPosts()).filter((p) => p.tags.some((x) => tagSlug(x) === tag));
  return (
    <div className="wrap">
      <header className={styles.pageHead}>
        <h1 className={styles.pageTitle}>{blogCopy.tagTitle(t.tag)}</h1>
        <p className={styles.pageIntro}>{blogCopy.tagCount(t.count)}</p>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
