import type { Metadata, Viewport } from 'next';
import { DM_Sans, Newsreader } from 'next/font/google';
import './globals.css';
import '../design/tokens.css';

const sans = DM_Sans({ variable: '--font-sans', subsets: ['latin'] });
const serif = Newsreader({ variable: '--font-serif', subsets: ['latin'] });
const ogUrl='https://tldrmacro.com/social-card-logo.png',ogAlt='TL;DR Macro logo.';
const socialTitle='TL;DR Macro | December 2026 Sample Edition';
const socialDescription='A source-backed market briefing connecting jobs, interest rates, AI stocks, oil, and gold in plain English.';

export const metadata: Metadata = {
  metadataBase: new URL('https://tldrmacro.com'),
  title: socialTitle,
  description: socialDescription,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: { title: socialTitle, description: socialDescription, url: 'https://tldrmacro.com/', siteName: 'TL;DR Macro', type: 'website', images: [{url:ogUrl,width:1200,height:630,alt:ogAlt}] },
  twitter: { card: 'summary_large_image', title: socialTitle, description: socialDescription, images: [ogUrl] },
};
export const viewport: Viewport = { themeColor: '#071824' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;
}
