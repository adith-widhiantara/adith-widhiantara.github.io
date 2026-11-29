import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

const SITE_URL = 'https://adith-widhiantara.github.io'
const NAME = 'Aditya Saktyawan Widhiantara'
const TITLE = `${NAME} — Software Engineer & AI Orchestrator`
const DESCRIPTION =
  'Software Engineer and AI Orchestrator who directs AI coding agents to ship enterprise systems faster. Open-Source Creator specializing in PHP, Laravel, Java, and scalable backend architecture.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Software Engineer',
    'AI Orchestrator',
    'Backend Developer',
    'Full Stack Developer',
    'PHP',
    'Laravel',
    'Java',
    'Spring',
    'React',
    'Next.js',
    'Open Source',
    'Indonesia',
  ],
  authors: [{ name: NAME, url: 'https://github.com/adith-widhiantara' }],
  creator: NAME,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: NAME,
    images: [{ url: '/photo.jpeg', width: 800, height: 800, alt: NAME }],
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/photo.jpeg'],
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: NAME,
  url: SITE_URL,
  image: `${SITE_URL}/photo.jpeg`,
  jobTitle: 'Software Engineer',
  sameAs: [
    'https://github.com/adith-widhiantara',
    'https://linkedin.com/in/aditya-s-widhiantara',
  ],
  knowsAbout: ['PHP', 'Laravel', 'Java', 'Spring', 'React', 'Next.js', 'PostgreSQL', 'RabbitMQ'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${mono.variable} font-sans`}>
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
