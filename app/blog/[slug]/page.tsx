import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogCopy, site } from '@/content';
import { formatDate, getAllPosts, getPost, tagSlug } from '@/lib/blog';
import { PostBody } from '@/components/Blog/mdx';
import Toc from '@/components/Blog/Toc';
import styles from '@/components/Blog/Post.module.css';

type Props = { params: Promise<{ slug: string }> };

/* Only posts that exist at build time; in production that means live posts only. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const url = `${site.blogHref}/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.summary,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? undefined,
      tags: post.tags,
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.summary },
  };
}

const MIN_TOC = 3; // fewer h2s than this and the page has no table of contents

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getAllPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = posts[i];
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const hasToc = post.headings.length >= MIN_TOC;

  const metaRows = (
    <dl className={styles.meta}>
      <div className={styles.metaRow}>
        <dt>{blogCopy.published}</dt>
        <dd>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </dd>
      </div>
      {post.updatedAt ? (
        <div className={styles.metaRow}>
          <dt>{blogCopy.updated}</dt>
          <dd>
            <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
          </dd>
        </div>
      ) : null}
      <div className={styles.metaRow}>
        <dt>{blogCopy.reading}</dt>
        <dd>{blogCopy.minRead(post.readingMinutes)}</dd>
      </div>
      {post.tags.length ? (
        <div className={styles.metaRow}>
          <dt>{blogCopy.tags}</dt>
          <dd>
            <ul className={styles.metaTags}>
              {post.tags.map((t) => (
                <li key={t}>
                  <Link href={`/blog/tags/${tagSlug(t)}`}>{t}</Link>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ) : null}
    </dl>
  );

  return (
    <article className={`wrap ${styles.article}`}>
      <header className={styles.head}>
        {post.draft || post.scheduled ? (
          <p className={styles.badge}>{post.draft ? blogCopy.draft : blogCopy.scheduled}</p>
        ) : null}
        <h1 className={styles.title}>{post.title}</h1>
        {/* tablet and phone: the metadata as one line under the title */}
        <p className={styles.metaLine}>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden="true"> · </span>
          {blogCopy.minRead(post.readingMinutes)}
          {post.tags.length ? (
            <>
              <span aria-hidden="true"> · </span>
              {post.tags.map((t, n) => (
                <span key={t}>
                  {n ? ', ' : ''}
                  <Link href={`/blog/tags/${tagSlug(t)}`}>{t}</Link>
                </span>
              ))}
            </>
          ) : null}
        </p>
      </header>

      <div className={styles.grid} data-toc={hasToc ? 'true' : undefined}>
        <aside className={styles.left}>
          {hasToc ? <Toc headings={post.headings} label={blogCopy.tocLabel} /> : null}
        </aside>

        <div className={styles.center}>
          {post.cover ? (
            // eslint-disable-next-line @next/next/no-img-element -- cover size is unknown
            <img className={styles.cover} src={post.cover} alt="" />
          ) : null}

          {hasToc ? (
            <details className={styles.tocMobile}>
              <summary>{blogCopy.tocLabel}</summary>
              <ol>
                {post.headings.map((h, n) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>
                      <span className={styles.tocIndex}>{String(n + 1).padStart(2, '0')}</span>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          ) : null}

          <PostBody source={post.source} />

          {newer || older ? (
            <nav className={styles.pager} aria-label="More posts">
              {older ? (
                <Link href={`/blog/${older.slug}`} className={styles.pagerLink}>
                  <span className={styles.pagerLabel}>{blogCopy.previous}</span>
                  <span className={styles.pagerTitle}>{older.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {newer ? (
                <Link href={`/blog/${newer.slug}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
                  <span className={styles.pagerLabel}>{blogCopy.next}</span>
                  <span className={styles.pagerTitle}>{newer.title}</span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>

        <aside className={styles.right}>{metaRows}</aside>
      </div>
    </article>
  );
}
