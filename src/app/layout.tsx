import '@/lib/react-polyfill'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { SmoothScroll } from '@/components/SmoothScroll'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

const siteUrl = 'https://adillaruby.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Adilla Ruby Kasyafani | Fullstack Developer',
    template: '%s | Adilla Ruby Kasyafani',
  },
  description:
    'Fullstack Developer yang membangun pengalaman digital elegan dan fungsional dengan React, Next.js, Laravel, dan Three.js.',
  keywords: [
    'Fullstack Developer',
    'React',
    'Next.js',
    'Laravel',
    'TypeScript',
    'Tailwind CSS',
    'Three.js',
    'Portfolio',
    'Web Developer',
    'Indonesia',
  ],
  authors: [{ name: 'Adilla Ruby Kasyafani', url: siteUrl }],
  creator: 'Adilla Ruby Kasyafani',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: siteUrl,
    siteName: 'Adilla Ruby Kasyafani',
    title: 'Adilla Ruby Kasyafani | Fullstack Developer',
    description: 'Membangun pengalaman digital yang elegan dan fungsional.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adilla Ruby Kasyafani | Fullstack Developer',
    description: 'Membangun pengalaman digital yang elegan dan fungsional.',
    creator: '@adkasyaa',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="canonical" href={siteUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Adilla Ruby Kasyafani',
              url: siteUrl,
              jobTitle: 'Fullstack Developer',
              description: 'Fullstack Developer from Bogor, Indonesia',
              sameAs: [
                'https://github.com/adillaruby',
                'https://instagram.com/adkasyaa',
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
