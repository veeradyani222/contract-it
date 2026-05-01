import React from "react"
import type { Metadata } from 'next'
import { JetBrains_Mono, Newsreader, Space_Grotesk } from 'next/font/google'
import { TamboWrapper } from "@/components/providers/tambo-wrapper"

import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
})
const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
})
const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-newsreader',
})

export const metadata: Metadata = {
  title: 'Contract It | Legal AI',
  description: 'AI-powered contract negotiation platform',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} ${newsreader.variable} font-sans antialiased`}>
        <TamboWrapper>
          {children}
        </TamboWrapper>
      </body>
    </html>
  )
}
