import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DevBreak — Force Healthy Breaks During Coding Sessions',
  description: 'Monitor IDE activity, enforce break schedules, track eye strain metrics, and stay healthy while coding. Built for individual developers and dev teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f06a213c-930f-4e53-8dec-5a0800458214"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
