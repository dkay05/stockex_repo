import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata = {
  title: 'VXNESS | Multi-Asset Trading Platform',
  description: 'Trade global markets with precision, speed, and institutional-grade execution. VXNESS delivers deep liquidity, transparent pricing, and powerful platform technology.',
  generator: 'v0.app',
  icons: {
    icon: '/images/vxness_febicon.png',
    apple: '/images/vxness_febicon.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
