import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Local Competitor Price Monitor',
  description: 'Monitor local competitor pricing automatically. Get alerts on price changes and smart pricing strategy suggestions for your business.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1d4d9197-5a81-4ee0-b519-643868f1bc21"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
