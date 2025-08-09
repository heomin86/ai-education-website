import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { AuthProvider } from '@/components/auth/auth-context'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AI Education Platform - Learn AI & Machine Learning',
  description: 'Master artificial intelligence and machine learning with our comprehensive, interactive courses. From beginner to advanced, learn AI skills that matter.',
  keywords: ['AI education', 'machine learning', 'artificial intelligence', 'online courses', 'AI training'],
  authors: [{ name: 'AI Education Team' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'AI Education Platform - Learn AI & Machine Learning',
    description: 'Master artificial intelligence and machine learning with our comprehensive, interactive courses.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Education Platform - Learn AI & Machine Learning',
    description: 'Master artificial intelligence and machine learning with our comprehensive, interactive courses.',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${poppins.variable} scroll-smooth`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="hsl(217 91% 60%)" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased selection:bg-primary/20 selection:text-primary-foreground">
        <AuthProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <div className="flex-1">
              {children}
            </div>
            <Footer />
          </div>
        </AuthProvider>
        
        {/* Skip link for keyboard navigation */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50 font-medium"
        >
          Skip to main content
        </a>
      </body>
    </html>
  )
}