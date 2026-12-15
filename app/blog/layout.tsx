import Link from 'next/link';
import { blogCopy, site } from '@/content';
import Footer from '@/components/Footer/Footer';
import styles from '@/components/Blog/Blog.module.css';

/* Blog shell: a small top bar back to the home page, then the page, then the site footer. No starfield. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={styles.bar}>
        <div className={`wrap ${styles.barInner}`}>
          <Link href="/" className={styles.home}>
            {blogCopy.home}
          </Link>
          <nav className={styles.barLinks} aria-label="Blog">
            <Link href={site.blogHref}>{blogCopy.title}</Link>
            <a href={`${site.blogHref}/rss.xml`}>{blogCopy.rss}</a>
          </nav>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <Footer />
    </>
  );
}
