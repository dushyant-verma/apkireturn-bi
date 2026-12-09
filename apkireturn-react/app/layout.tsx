import type { Metadata } from 'next';
import { Urbanist } from 'next/font/google';
import './globals.css';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-urbanist',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ApkiReturn — Financial Clarity. Business Confidence. All in One Place.',
  description:
    'From income tax filing to business registrations and compliance, ApkiReturn makes every financial and regulatory step simpler with expert assistance.',
  openGraph: {
    title: 'ApkiReturn — Financial Clarity. Business Confidence. All in One Place.',
    description:
      'Expert-led Income Tax Return filing, GST compliance, company registration, ROC filings, and trademark services by H J Tax Solutions Pvt Ltd.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ApkiReturn — Financial Clarity. Business Confidence. All in One Place.',
    description:
      'Expert-led Income Tax Return filing, GST compliance, company registration, ROC filings, and trademark services by H J Tax Solutions Pvt Ltd.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body
        suppressHydrationWarning
        className="font-sans bg-page-bg text-ink min-h-screen antialiased selection:bg-deep-navy selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
