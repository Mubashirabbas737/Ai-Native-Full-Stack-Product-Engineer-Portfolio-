import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mubashir Abbas | AI-Native Full-Stack Product Engineer',
  description:
    'Mubashir Abbas is an AI-Native Full-Stack Product Engineer and Founder of Logicive, building web applications, mobile apps and SaaS products from idea to production.',
  keywords: [
    'Mubashir Abbas',
    'AI-Native Full-Stack Product Engineer',
    'Flutter Developer',
    'Next.js Developer',
    'SaaS Product Builder',
    'Logicive',
    'Pakistan Developer',
  ],
  authors: [{ name: 'Mubashir Abbas' }],
  icons: {
    icon: '/images/ai-native-mark.png',
    shortcut: '/images/ai-native-mark.png',
    apple: '/images/ai-native-mark.png',
  },
  openGraph: {
    title: 'Mubashir Abbas | AI-Native Full-Stack Product Engineer',
    description:
      'Building complete digital products from idea to production — mobile apps, web SaaS platforms and AI-powered tools.',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
