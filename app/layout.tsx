import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AnomalyAlert — Growth Metric Anomaly Detector',
  description: 'Alerts when growth metrics suddenly break patterns. ML-powered anomaly detection for startup founders and growth teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1a2c81fa-be0f-4a17-b019-412cebe96aeb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
