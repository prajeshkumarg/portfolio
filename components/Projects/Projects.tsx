"use client";

/*
 * Projects — a split index/preview. Left: the list of project names. Right: a
 * sticky preview that shows the hovered (or focused) project's architecture
 * diagram, its one-line description and its stack. Defaults to the first
 * project; the preview follows hover/focus on desktop. On phone it collapses
 * to stacked rows, each with its own inline diagram, so nothing depends on
 * hover.
 *
 * Each diagram is a hand-authored inline SVG in the shared --viz-* system
 * (no screenshots). Only the active diagram animates its edges and key-idea
 * pulse; motion is disabled under prefers-reduced-motion in the CSS.
 *
 * Carousel (desktop, >860px): the list shows five names at a time and the
 * active project advances on its own every few seconds, scrolling the list to
 * keep it in view and looping back to the top. It pauses while the pointer is
 * over the list or the preview (or a row has focus), and stops for good once a
 * project is clicked. Off under reduced motion.
 */

import { useEffect, useRef, useState } from "react";
import { projects, projectsCopy } from "@/content";
import { diagrams } from "./diagrams";
import styles from "./Projects.module.css";

const VISIBLE = 5; // names shown at once
const ADVANCE_MS = 4500; // time on each project

export default function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false); // pointer over the list / preview, or a row focused
  const [stopped, setStopped] = useState(false); // a project was clicked: the user took over
  const auto = useRef(false); // true while the carousel (not the user) changed `active`
  const listRef = useRef<HTMLOListElement>(null);
  const current = projects[active];

  // the window: the list is exactly as tall as its first five rows
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const fit = () => {
      const rows = Array.from(list.children).slice(0, VISIBLE) as HTMLElement[];
      list.style.maxHeight =
        projects.length > VISIBLE ? `${rows.reduce((h, r) => h + r.offsetHeight, 0)}px` : '';
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  // advance on its own, desktop only, unless paused, stopped or reduced motion
  useEffect(() => {
    if (paused || stopped) return;
    if (!matchMedia('(min-width: 861px)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      auto.current = true;
      setActive((a) => (a + 1) % projects.length);
    }, ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, stopped]);

  // after an automatic step, scroll the list so the active row is in view
  useEffect(() => {
    if (!auto.current) return;
    auto.current = false;
    const list = listRef.current;
    const row = list?.children[active] as HTMLElement | undefined;
    if (!list || !row) return;
    const below = row.offsetTop + row.offsetHeight - list.clientHeight;
    const top = active === 0 ? 0 : Math.max(0, Math.max(below, Math.min(list.scrollTop, row.offsetTop)));
    list.scrollTo({ top, behavior: 'smooth' });
  }, [active]);
  const CurrentDiagram = diagrams[current.diagram];

  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-h"
    >
      <div className="wrap">
        <h2 id="projects-h" className={styles.heading} data-reveal>
          Things I have built
        </h2>

        <div
          className={styles.split}
          data-reveal
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* left: the index of names */}
          <ol className={styles.list} ref={listRef} data-lenis-prevent>
            {projects.map((p, i) => {
              const Diagram = diagrams[p.diagram];
              return (
                <li key={p.title}>
                  {p.href ? (
                    <a
                      className={styles.item}
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      data-umami-event="project"
                      data-umami-event-project={p.title}
                      data-active={i === active ? "true" : undefined}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setStopped(true)}
                    >
                      <span className={styles.name}>{p.title}</span>
                      <span className={styles.arrow} aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ) : (
                    // no public link yet: still previews on hover / focus
                    <div
                      className={styles.item}
                      tabIndex={0}
                      data-active={i === active ? "true" : undefined}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => {
                        setActive(i);
                        setStopped(true);
                      }}
                    >
                      <span className={styles.name}>{p.title}</span>
                    </div>
                  )}
                  {/* phone-only inline preview for this project */}
                  <div className={styles.inline}>
                    <div className={styles.viz}>
                      <Diagram />
                    </div>
                    <p className={styles.caption}>{p.body}</p>
                    {p.tags.length ? (
                      <p className={styles.stack}>{p.tags.join(" · ")}</p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* right: the sticky preview of the active project */}
          <div className={styles.preview} aria-hidden="true">
            <div className={styles.previewInner}>
              <div className={`${styles.viz} ${styles.vizActive}`}>
                <CurrentDiagram key={current.title} />
              </div>
              <p className={styles.caption}>{current.body}</p>
              {current.tags.length ? (
                <p className={styles.stack}>{current.tags.join(" · ")}</p>
              ) : null}
            </div>
          </div>
        </div>

        {/* phone (<=600px): a plain list — name, one-liner, link; the diagram,
            description and tags sit behind a "Show diagram" toggle */}
        <ol className={styles.phoneList}>
          {projects.map((p) => {
            const Diagram = diagrams[p.diagram];
            return (
              <li key={p.title} className={styles.prow} data-reveal>
                <div className={styles.phead}>
                  <div className={styles.ptitles}>
                    <span className={styles.pname}>{p.title}</span>
                    <span className={styles.pshort}>{p.short}</span>
                  </div>
                  {p.href ? (
                    <a
                      className={styles.plink}
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      data-umami-event="project"
                      data-umami-event-project={p.title}
                      aria-label={`${p.title}: ${p.linkLabel}`}
                    >
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
                <details className={styles.pmore}>
                  <summary className={styles.ptoggle}>
                    {projectsCopy.showDiagram}
                  </summary>
                  <div className={styles.pscroll}>
                    <div className={styles.pdiagram}>
                      <Diagram />
                    </div>
                  </div>
                  <p className={styles.caption}>{p.body}</p>
                  {p.tags.length ? (
                    <p className={styles.stack}>{p.tags.join(" · ")}</p>
                  ) : null}
                </details>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
