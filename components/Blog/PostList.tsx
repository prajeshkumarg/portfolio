import Link from 'next/link';
import type { Post } from '@/lib/blog';
import { formatDate, tagSlug } from '@/lib/blog';
import { blogCopy } from '@/content';
import styles from './Blog.module.css';

/* Posts grouped by year, newest first: year on the left, rows of date · title · summary · tags. */
export default function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return <p className={styles.empty}>{blogCopy.empty}</p>;

  const years = new Map<string, Post[]>();
  for (const p of posts) {
    const y = p.publishedAt.slice(0, 4);
    years.set(y, [...(years.get(y) ?? []), p]);
  }

  return (
    <div className={styles.years}>
      {[...years.entries()].map(([year, list]) => (
        <section key={year} className={styles.year} aria-labelledby={`y-${year}`}>
          <h2 id={`y-${year}`} className={styles.yearLabel}>
            {year}
          </h2>
          <ol className={styles.rows}>
            {list.map((p) => (
              <li key={p.slug} className={styles.row}>
                <time className={styles.date} dateTime={p.publishedAt}>
                  {formatDate(p.publishedAt, { month: 'short', day: 'numeric' })}
                </time>
                <div className={styles.rowMain}>
                  <Link href={`/blog/${p.slug}`} className={styles.rowTitle}>
                    {p.title}
                    {p.draft ? <span className={styles.badge}>{blogCopy.draft}</span> : null}
                    {!p.draft && p.scheduled ? (
                      <span className={styles.badge}>{blogCopy.scheduled}</span>
                    ) : null}
                  </Link>
                  <p className={styles.summary}>{p.summary}</p>
                  {p.tags.length ? (
                    <ul className={styles.tags}>
                      {p.tags.map((t) => (
                        <li key={t}>
                          <Link href={`/blog/tags/${tagSlug(t)}`}>{t}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
