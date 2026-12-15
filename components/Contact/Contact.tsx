import { site, contact, contactLinks, contactRow } from '@/content';
import styles from './Contact.module.css';

/*
 * Contact — the close. The pitch sits first at display scale; the ways to reach
 * Prajesh follow as a two-column grid of link blocks (label above its value, no
 * bars); the jade button sends the email. No form. On phones everything sits in
 * one green-black card with smaller type.
 */
/* Umami event name for a contact link: "Résumé" -> "resume", "GitHub" -> "github" */
const eventName = (label: string) =>
  label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* External links and the résumé PDF open in a new tab; in-site pages (/blog) and mailto stay put. */
const newTab = (href: string) =>
  /^https?:\/\//.test(href) || href.endsWith('.pdf') ? { target: '_blank', rel: 'noreferrer' } : {};

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-h">
      <div className="wrap">
        <div className={styles.card}>
        <h2 id="contact-h" className={styles.pitch} data-reveal>
          {contact.heading}
        </h2>
        <p className={styles.body} data-reveal>
          {contact.body}
        </p>

        <ul className={styles.rows}>
          {contactLinks.map((l) => (
            <li key={l.label} data-reveal>
              <a
                className={styles.rowLink}
                href={l.href}
                {...newTab(l.href)}
                data-umami-event={eventName(l.label)}
                data-umami-event-location="contact"
              >
                <span className={styles.rowLabel}>{l.label}</span>
                <span className={styles.rowValue}>
                  {l.value}
                  <span className={styles.rowArrow} aria-hidden="true">
                    ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* phone (<=600px): one row of links, in place of the grid and the big button */}
        <ul className={styles.phoneRow}>
          {contactRow.map((l) => (
            <li key={l.label} data-reveal>
              <a
                className={styles.phoneLink}
                href={l.href}
                data-umami-event={eventName(l.label)}
                data-umami-event-location="contact-phone"
                {...newTab(l.href)}
              >
                {l.label}
                <span className={styles.rowArrow} aria-hidden="true">
                  {l.href.startsWith('mailto:') ? '→' : '↗'}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          className={styles.cta}
          href={contact.ctaHref}
          data-reveal
          data-umami-event="email"
          data-umami-event-location="contact"
        >
          {site.email}
          <span className={styles.arrow} aria-hidden="true">
            →
          </span>
        </a>
        </div>
      </div>
    </section>
  );
}
