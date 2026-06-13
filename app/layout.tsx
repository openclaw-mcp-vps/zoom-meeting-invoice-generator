import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zoom Meeting Invoice Generator',
  description: 'Generate invoices from Zoom meeting recordings. Transcribe calls, extract billable work items, and create PDF invoices automatically.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="863c3ded-e229-4979-a8c1-b4696552eb89"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
