import type { Metadata } from 'next'
import { Playfair_Display, Hanken_Grotesk } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
})

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'AetherPalm AI | Celestial Palmistry',
  description: 'Unlock clarity and purpose. Our AI merges ancient wisdom with modern precision.',
  openGraph: {
    title: 'AetherPalm AI',
    description: 'The universe is written in your palm.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${hanken.variable}`}>
      <body className="bg-[#f8f9fa] text-[#1a1c1e] font-hanken antialiased">
        {children}
      </body>
    </html>
  )
}
