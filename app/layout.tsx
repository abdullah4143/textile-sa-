import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Textiles S.A - Premium Textile Manufacturing',
  description: 'Leading manufacturer and exporter of premium quality textiles, fabrics, and garments from Pakistan. Specializing in home textiles, terry towels, institutional linens, and custom manufacturing.',
  keywords: 'textiles, fabrics, towels, home textiles, institutional linens, Pakistan textiles, custom manufacturing, premium quality',
  authors: [{ name: 'Textiles S.A' }],
  creator: 'Textiles S.A',
  publisher: 'Textiles S.A',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://textilespakilistan.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Textiles S.A - Premium Textile Manufacturing',
    description: 'Leading manufacturer and exporter of premium quality textiles, fabrics, and garments from Pakistan.',
    url: 'https://textilespakilistan.com',
    siteName: 'Textiles S.A',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Textiles S.A - Premium Quality Textiles',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Textiles S.A - Premium Textile Manufacturing',
    description: 'Leading manufacturer and exporter of premium quality textiles, fabrics, and garments from Pakistan.',
    images: ['/og-image.jpg'],
    creator: '@textilesA',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#1B365D" />
        <meta name="msapplication-TileColor" content="#1B365D" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}