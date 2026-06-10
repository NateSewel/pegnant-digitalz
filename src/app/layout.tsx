import type { Metadata } from 'next'
import { Playfair_Display, Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import SidebarShell from '@/components/layout/SidebarShell'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { GoogleAnalytics } from '@next/third-parties/google'

const playfair = Playfair_Display({ variable: '--font-playfair', subsets: ['latin'], weight: ['700', '800', '900'] })
const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: { default: 'Pegnant Digitalz — Creative Digital Agency Nigeria', template: '%s | Pegnant Digitalz' },
  description: 'Full-service creative digital agency in Nigeria. Web design, branding, SEO, and digital marketing for SMEs and startups.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${geistSans.variable} ${geistMono.variable} dark`} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased min-h-screen">
        <SidebarShell>{children}</SidebarShell>
        <WhatsAppButton />
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  )
}