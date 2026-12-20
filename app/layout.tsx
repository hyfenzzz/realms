import type { Metadata } from 'next'
import { Special_Elite, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter' })
const elite = Special_Elite({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-elite',
})

export const metadata: Metadata = {
  title: 'Realms',
  description: 'Build worlds and stories together, one turn at a time.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${elite.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
