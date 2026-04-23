import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/site/Navbar'
import Footer from '@/components/site/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'KP Consulting | Strategic Business Solutions',
  description: 'Driving growth through innovative consulting and data-driven insights.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
