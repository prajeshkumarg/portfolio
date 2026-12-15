'use client';

/*
 * Toc — the post's "On this page" list (its h2s, numbered because they are in
 * order). The section being read is marked with aria-current and shown in jade:
 * the last heading whose top has passed ~30% of the viewport.
 */

import { useEffect, useState } from 'react';
import styles from './Post.module.css';

type Heading = { id: string; text: string };

export default function Toc({ headings, label }: { headings: Heading[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const update = () => {
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current ?? els[0].id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [headings]);

  return (
    <nav className={styles.toc} aria-label={label}>
      <ol>
        {headings.map((h, i) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? 'location' : undefined}
              className={styles.tocLink}
            >
              <span className={styles.tocIndex}>{String(i + 1).padStart(2, '0')}</span>
              <span>{h.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
