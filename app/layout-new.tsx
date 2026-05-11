import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hanif Dzakwan | Full Stack Developer',
  description: 'Full Stack Developer creating modern, responsive digital experiences with clean code and thoughtful design.',
  keywords: ['developer', 'full stack', 'next.js', 'react', 'portfolio', 'web development'],
  authors: [{ name: 'Hanif Dzakwan' }],
  creator: 'Hanif Dzakwan',
  openGraph: {
    title: 'Hanif Dzakwan | Full Stack Developer',
    description: 'Full Stack Developer creating modern, responsive digital experiences with clean code and thoughtful design.',
    url: 'https://hanifdzakwan.com',
    siteName: 'Hanif Dzakwan Portfolio',
    images: [
      {
        url: 'https://hanifdzakwan.com/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hanif Dzakwan | Full Stack Developer',
    description: 'Full Stack Developer creating modern, responsive digital experiences with clean code and thoughtful design.',
    images: ['https://hanifdzakwan.com/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased bg-white text-slate-900`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
