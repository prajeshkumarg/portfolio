import Link from 'next/link';
import { blogCopy, site } from '@/content';
import Footer from '@/components/Footer/Footer';
import StarField from '@/components/StarField/StarField';
import styles from '@/components/Blog/Blog.module.css';

/* Blog shell: the same fixed starfield as the home page behind everything, a small top bar back
   to the home page, then the page, then the site footer. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StarField />
      <header className={styles.bar}>
        <div className={`wrap ${styles.barInner}`}>
          <Link href="/" className={styles.home}>
            {blogCopy.home}
          </Link>
          <nav className={styles.barLinks} aria-label="Blog">
            <Link href={site.blogHref}>{blogCopy.title}</Link>
          </nav>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <Footer />
    </>
  );
}
