import type { Metadata } from 'next'
import { Space_Mono, Space_Grotesk, Syne } from 'next/font/google'
import './globals.css'

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'Akhila Sai Ambadipudi | AI Engineer & Full Stack Developer',
  description:
    'Portfolio of Akhila Sai Ambadipudi – AI Research Intern at IIT Tirupati PNT Labs, full-stack developer specialising in AI, GNSS forecasting, IoT systems, and futuristic web experiences.',
  keywords: ['AI Engineer', 'GNSS', 'Full Stack Developer', 'IIT Tirupati', 'IoT', 'Machine Learning'],
  themeColor: '#010208',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${spaceGrotesk.variable} ${syne.variable} bg-[#010208]`}
    >
      <body className="font-sans antialiased scanlines">{children}</body>
    </html>
  )
}
