import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Miles Family Thanksgiving 2025',
  description: 'Join us for Thanksgiving dinner on November 26, 2025',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
