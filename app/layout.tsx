import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "India's Thanksgiving Extravaganza 2025",
  description: 'Join us for Thanksgiving Day 2025 - RSVP and share what you\'re bringing!',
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
