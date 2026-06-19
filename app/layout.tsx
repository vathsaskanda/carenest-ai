import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CareNest AI Smart Beds — Healthcare That Watches Without Touching',
  description: 'AI-powered smart beds that monitor patients continuously without wires, wearables, or discomfort. Hidden mattress pressure sensors + real-time AI analysis.',
  keywords: 'AI healthcare, smart hospital bed, patient monitoring, IoT healthcare, wire-free monitoring, CareNest',
  openGraph: {
    title: 'CareNest AI Smart Beds',
    description: 'The future of patient monitoring. No wires. No wearables. Just AI.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased font-sans bg-white text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
