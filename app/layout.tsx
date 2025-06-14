import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rolando Perez - Typescript Full-Stack Engineer',
  description: 'Full Stack Engineer with 12+ years under my belt, working with TypeScript, React & Node.js among other stacks. Right now I\'m completely absorbed in AI Engineering—experimenting with coding tools and intelligent agents.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
