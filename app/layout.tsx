import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rolando Perez - Typescript Full-Stack Engineer',
  description: 'Full Stack Engineer with 12+ years under my belt, working with TypeScript, React & Node.js among other stacks. Right now I\'m completely absorbed in AI Engineering—experimenting with coding tools and intelligent agents.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
