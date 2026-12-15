import type { Metadata } from 'next';
import Script from 'next/script';
import 'lenis/dist/lenis.css';
import './globals.css';
import { site } from '@/content';

const title = 'Prajesh Kumar — software engineer';
const description =
  'Software engineer. Amazon, NYU Courant, Shell. I build systems, compilers, and the security that holds them together — and I am looking for a 2027 SDE role.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: '%s — Prajesh Kumar',
  },
  description,
  applicationName: 'Prajesh Kumar',
  authors: [{ name: 'Prajesh Kumar', url: site.url }],
  creator: 'Prajesh Kumar',
  keywords: [
    'Prajesh Kumar',
    'software engineer',
    'compilers',
    'systems',
    'security',
    'LLVM',
    'MLIR',
    'CUDA',
    'NYU Courant',
    'Amazon',
    'SDE 2027',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: 'Prajesh Kumar',
    title,
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

/* Runs before first paint. Marks the page as animated so the hero lines can
   start masked, unless the visitor prefers reduced motion. If the motion bundle
   never boots, the class is dropped after 3s so nothing stays hidden. */
const motionBoot = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');setTimeout(function(){if(!window.__motion)d.classList.remove('motion')},3000)})()`;

/* Person schema so search engines can resolve "Prajesh Kumar" to an entity. */
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Prajesh Kumar',
  url: site.url,
  jobTitle: 'Software Engineer',
  email: `mailto:${site.email}`,
  image: `${site.url}/image.png`,
  sameAs: [site.githubHref, site.linkedinHref, site.blogHref],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'NYU Courant Institute of Mathematical Sciences' },
    { '@type': 'CollegeOrUniversity', name: 'Vellore Institute of Technology' },
  ],
  knowsAbout: ['Compilers', 'Systems Programming', 'Security Research', 'LLVM', 'MLIR', 'CUDA'],
};

const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
/* Only count visits on the real domain: deploy previews, branch deploys and
   localhost load the script but Umami ignores them. */
const umamiHost = new URL(site.url).hostname;
const umamiDomains = `${umamiHost},www.${umamiHost}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        {children}
        {/* Umami: privacy-friendly, cookieless analytics. Loads only when both
            env vars are set, so local/dev builds stay untracked. */}
        {umamiWebsiteId && umamiSrc ? (
          <Script
            src={umamiSrc}
            data-website-id={umamiWebsiteId}
            data-domains={umamiDomains}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
