'use client'

import React from 'react'
import Link from 'next/link'
import Reveal from '@/components/site/Reveal'
import HeroScene from '@/components/site/HeroScene'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-[#020617]">
      <HeroScene />
      <div className="container mx-auto px-6 text-center z-10">
        <Reveal>
          <h1 className="text-[12rem] md:text-[20rem] font-black leading-none bg-gradient-to-b from-white/20 to-transparent bg-clip-text text-transparent">
            404
          </h1>
        </Reveal>
        <div className="-mt-10 md:-mt-20">
          <Reveal delay={0.2}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Lost in <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Space?</span></h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-lg mx-auto">
              The page you are looking for has been moved, deleted, or never existed in this dimension.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                <Home size={18} /> Back to Home
              </Link>
              <button 
                onClick={() => window.history.back()} 
                className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full font-bold flex items-center gap-2 hover:bg-white/10 transition-all"
              >
                <ArrowLeft size={18} /> Go Back
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
