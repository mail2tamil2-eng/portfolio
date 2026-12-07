import localFont from 'next/font/local';
import Effects from '../components/Effects';
import './globals.css';

// Fonts are self-hosted (latin, variable) so the build never depends on Google Fonts.
const fraunces = localFont({
  src: [
    { path: './fonts/fraunces-latin.woff2', weight: '300 500', style: 'normal' },
    { path: './fonts/fraunces-italic-latin.woff2', weight: '300 500', style: 'italic' },
  ],
  variable: '--font-fraunces',
  fallback: ['Georgia', 'serif'],
});
const manrope = localFont({
  src: [{ path: './fonts/manrope-latin.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-manrope',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata = {
  metadataBase: new URL('https://tamilarasan-portfolio-azure.vercel.app'),
  title: 'Tamilarasan M — Senior Product Designer',
  description: 'Tamilarasan M is a Senior Product Designer in Chennai with 9+ years of experience. He designs SaaS, LMS and AI products and builds them as working prototypes with Claude Code and Codex.',
  openGraph: {
    title: 'Tamilarasan M — Senior Product Designer',
    description: 'Dots are the rules. The line is the design. SaaS, LMS and AI products, from requirement to working prototype.',
    url: '/',
    siteName: 'Tamilarasan M',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tamilarasan M — Senior Product Designer',
    description: 'Dots are the rules. The line is the design. SaaS, LMS and AI products, from requirement to working prototype.',
  },
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='5' y='5' width='14' height='14' rx='4' transform='rotate(45 12 12)' fill='none' stroke='%23b33f26' stroke-width='2'/%3E%3Ccircle cx='12' cy='12' r='2.2' fill='%231e1b17'/%3E%3C/svg%3E" },
};
export const viewport = { themeColor: '#f6f1e8' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <Effects />
      </body>
    </html>
  );
}
