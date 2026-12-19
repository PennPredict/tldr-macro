import type { Metadata, Viewport } from 'next';
import { DM_Sans, Newsreader } from 'next/font/google';
import './globals.css';
import '../design/tokens.css';
import edition from '../content/current-edition.json';
import {generateSummary} from '../lib/edition-summary.mjs';

const sans = DM_Sans({ variable: '--font-sans', subsets: ['latin'] });
const serif = Newsreader({ variable: '--font-serif', subsets: ['latin'] });
const longSummary=generateSummary(edition).sentence;
const ogUrl='https://tldrmacro.com/social-card.png',ogAlt='TL;DR Macro. Market intelligence, for everyone.';
const socialTitle='TL;DR Macro | Market intelligence, for everyone';
const socialDescription='A concise, source-backed briefing that explains what changed, why it matters, and how the economic picture fits together.';

export const metadata: Metadata = {
  metadataBase: new URL('https://tldrmacro.com'),
  title: 'TL;DR Macro | Market intelligence for everyone',
  description: longSummary,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: { title: socialTitle, description: socialDescription, url: 'https://tldrmacro.com/', siteName: 'TL;DR Macro', type: 'website', images: [{url:ogUrl,width:1200,height:630,alt:ogAlt}] },
  twitter: { card: 'summary_large_image', title: socialTitle, description: socialDescription, images: [ogUrl] },
};
export const viewport: Viewport = { themeColor: '#071824' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;
}
