import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kids Learning Schedule | Fun Learning for Ages 4-6',
  description: 'A colorful, fun weekly learning schedule for children ages 4-6. Plan daily learning activities with topics like Numbers, Animals, Colors, and more!',
  keywords: ['kids learning', 'children education', 'learning activities', 'preschool', 'kindergarten'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
