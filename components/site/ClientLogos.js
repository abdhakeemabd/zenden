import React from 'react'
import { motion } from 'framer-motion'

const logos = [
  'FORTUNE', 'GLOBEX', 'ACME', 'STARK', 'WAYNE', 'UMBRELLA'
]

export default function ClientLogos() {
  return (
    <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
      {logos.map((logo) => (
        <span key={logo} className="text-3xl font-black tracking-tighter cursor-default">
          {logo}
        </span>
      ))}
    </div>
  )
}
