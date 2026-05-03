import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AWS Cost Spike Emergency Shutoff',
  description: 'Monitor AWS billing in real-time and automatically shut down expensive resources when costs exceed your thresholds.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b4affc6e-6ec2-410e-a071-e21b773f1dab"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
