import React from 'react'
import Reveal from '@/components/site/Reveal'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const cases = [
  {
    title: 'EA Cyclic Marketplace',
    client: 'EA Cyclic',
    desc: 'A modern e-commerce marketplace for neighborhood discoveries, featuring a wide range of home, lifestyle, and personal care products.',
    tags: ['E-commerce', 'Marketplace', 'UI/UX'],
    color: 'from-orange-500/20 to-yellow-500/20',
    link: 'https://www.eacyclic.com/'
  },
  {
    title: 'Financial Services Overhaul',
    client: 'Stark Bank',
    desc: 'Increasing digital adoption by 300% through intuitive UX and backend modernization.',
    tags: ['Strategy', 'Tech'],
    color: 'from-blue-600/20 to-cyan-500/20'
  },
  {
    title: 'Supply Chain Revolution',
    client: 'Global Logistics Inc.',
    desc: 'Optimizing global routes saving $15M annually in operational costs.',
    tags: ['Logistics', 'Efficiency'],
    color: 'from-purple-600/20 to-pink-500/20'
  }
]

export default function CaseStudiesPage() {
  return (
    <div className="pt-40 pb-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <Reveal>
              <h1 className="text-5xl md:text-7xl font-bold mb-8">Our <span className="text-gradient">Projects.</span></h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Explore how we've helped leading organizations across various industries solve complex problems and achieve remarkable growth.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-12">
          {cases.map((c, i) => (
            <Reveal key={i} delay={0.1 * i}>
              <div className="group relative rounded-[4rem] overflow-hidden glass border border-white/5 flex flex-col md:flex-row min-h-[400px]">
                <div className={`md:w-1/3 bg-gradient-to-br ${c.color} p-12 flex flex-col justify-end`}>
                   <h4 className="text-sm font-black tracking-widest uppercase mb-2 opacity-60">Client</h4>
                   <p className="text-2xl font-bold">{c.client}</p>
                </div>
                <div className="md:w-2/3 p-12 md:p-20 flex flex-col justify-center">
                  <div className="flex gap-3 mb-6">
                    {c.tags.map(t => <span key={t} className="text-xs font-bold px-3 py-1 rounded-full bg-white/5 text-primary">{t}</span>)}
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold mb-6 group-hover:text-primary transition-colors">{c.title}</h3>
                  <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl">{c.desc}</p>
                  {c.link ? (
                    <Link href={c.link} target="_blank" className="flex items-center gap-3 font-bold group-hover:gap-5 transition-all text-lg text-primary">
                      Visit Website <ArrowRight />
                    </Link>
                  ) : (
                    <button className="flex items-center gap-3 font-bold group-hover:gap-5 transition-all text-lg">
                      Read Project Details <ArrowRight />
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
