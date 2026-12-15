import type { ComponentProps } from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypePrettyCode from 'rehype-pretty-code';
import styles from './Prose.module.css';

/*
 * MDX rendering for blog posts. The components here are the ones Keystatic's
 * editor knows about (keystatic.config.ts): YouTube and ImageGrid. Headings get
 * ids from rehype-slug (the table of contents links to them) and code blocks
 * are highlighted at build time by rehype-pretty-code (Shiki, vitesse-dark).
 */

function YouTube({ id, start }: { id: string; start?: number }) {
  const t = start && start > 0 ? `?start=${start}` : '';
  return (
    <span className={styles.video}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}${t}`}
        title="YouTube video"
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </span>
  );
}

function ImageGrid({ children }: { children?: React.ReactNode }) {
  return <div className={styles.imageGrid}>{children}</div>;
}

/* Images keep their alt text as a caption. Spans, not figure: markdown wraps an image in a <p>. */
function Img({ alt, src, ...rest }: ComponentProps<'img'>) {
  return (
    <span className={styles.figure}>
      {/* eslint-disable-next-line @next/next/no-img-element -- MDX images have no known size */}
      <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" {...rest} />
      {alt ? <span className={styles.caption}>{alt}</span> : null}
    </span>
  );
}

/* External links open in a new tab; in-site links stay in the tab. */
function A({ href = '', ...rest }: ComponentProps<'a'>) {
  const external = /^https?:\/\//.test(href);
  return <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest} />;
}

const components = { YouTube, ImageGrid, img: Img, a: A };

export function PostBody({ source }: { source: string }) {
  return (
    <div className={styles.prose}>
      <MDXRemote
        source={source}
        components={components}
        options={{
          parseFrontmatter: true,
          // posts are our own trusted files; numeric props like start={14} need JS expressions
          blockJS: false,
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [rehypePrettyCode, { theme: 'vitesse-dark', keepBackground: false }],
            ],
          },
        }}
      />
    </div>
  );
}
