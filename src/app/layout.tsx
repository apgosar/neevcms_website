import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Neev CMS — The All-in-One CRM for Indian Real Estate Developers',
  description: 'From booking to possession — automate demand letters, track payments, send WhatsApp notifications, and manage KYC. No spreadsheets. No chaos.',
  keywords: 'real estate CRM, property developer software, demand letter automation, WhatsApp notifications, KYC management, India',
  openGraph: {
    title: 'Neev CMS — Built for Indian Real Estate Developers',
    description: 'Automate demand letters, track payments, and manage buyers — all in one place.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
