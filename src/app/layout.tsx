import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Bebas_Neue } from 'next/font/google';
import { env } from '@/lib/env';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const onest = localFont({
  src: [
    {
      path: '../../public/fonts/onest-latin.woff2',
      weight: '100 900',
      style: 'normal',
    },
    {
      path: '../../public/fonts/onest-latin-ext.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  variable: '--font-onest',
  display: 'swap',
});

const siteUrl = env.NEXT_PUBLIC_SITE_URL;

export const viewport: Viewport = {
  themeColor: '#E8E4E0',
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s | Shivam Kumar',
    default: 'Shivam Kumar | B.Tech AI/ML Student | Aspiring Software Engineer',
  },
  description:
    'Portfolio of Shivam Kumar — B.Tech AI/ML Student & Aspiring Software Engineer building robust full-stack applications, algorithms, and real-world solutions.',
  keywords: [
    'Shivam Kumar',
    'B.Tech AI/ML',
    'Software Engineer',
    'Full Stack Developer',
    'Next.js',
    'TypeScript',
    'React',
    'Tailwind CSS',
    'Supabase',
    'Cloud Architecture',
    'Web Developer Portfolio',
  ],
  authors: [{ name: 'Shivam Kumar', url: siteUrl }],
  creator: 'Shivam Kumar',
  publisher: 'Shivam Kumar',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Shivam Kumar | B.Tech AI/ML Student | Aspiring Software Engineer',
    description:
      'Explore projects, skills, education, and credentials of Shivam Kumar — B.Tech AI/ML Student and Aspiring Software Engineer.',
    url: siteUrl,
    siteName: 'Shivam Kumar Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'Shivam Kumar — B.Tech AI/ML Student | Aspiring Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shivam Kumar | B.Tech AI/ML Student | Aspiring Software Engineer',
    description:
      'Portfolio of Shivam Kumar — B.Tech AI/ML Student & Aspiring Software Engineer.',
    creator: '@shxvaamm',
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${bebasNeue.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased selection:bg-[#0B7658]/20 selection:text-[#0B7658]">
        {children}
      </body>
    </html>
  );
}
