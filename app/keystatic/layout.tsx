import { notFound } from 'next/navigation';
import { keystaticStorage } from '@/keystatic.config';
import KeystaticApp from './keystatic';

export const metadata = { title: 'Editor', robots: { index: false, follow: false } };

/*
 * The Keystatic editor. With local storage it can only write files on this
 * machine, so it exists only under `npm run dev`; the production site returns
 * 404 here. Switching to GitHub storage (NEXT_PUBLIC_KEYSTATIC_STORAGE=github)
 * turns it on in production too.
 */
export default function KeystaticLayout() {
  if (process.env.NODE_ENV === 'production' && keystaticStorage.kind === 'local') notFound();
  return <KeystaticApp />;
}
