import React from 'react'
import Reveal from '@/components/site/Reveal'

export default function AboutPage() {
  return (
    <div className="pt-40 pb-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <Reveal>
              <h1 className="text-5xl md:text-7xl font-bold mb-8">Redefining <br /><span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Consultancy.</span></h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Founded in 2015, KP Consulting was born out of a desire to bridge the gap between abstract strategy and real-world results.
              </p>
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                We believe that the best solutions are born from a deep understanding of data, coupled with a relentless focus on human-centric design and operational efficiency.
              </p>
              <div className="flex gap-12">
                <div>
                  <h4 className="text-4xl font-bold mb-2 text-primary">10+</h4>
                  <p className="text-sm font-bold text-muted-foreground uppercase">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-4xl font-bold mb-2 text-primary">500+</h4>
                  <p className="text-sm font-bold text-muted-foreground uppercase">Global Clients</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="relative aspect-square rounded-[4rem] overflow-hidden glass border border-white/10 flex items-center justify-center p-20">
            <img 
              src="/abstract_corporate_hero.png" 
              alt="Premium abstract background" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 animate-pulse"
            />
            <h2 className="text-4xl font-black text-center relative z-10 leading-tight">DRIVING <br /> INNOVATION <br /> EVERY DAY</h2>
          </div>
        </div>

        <div className="mb-32">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">Our Core Values</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'We operate with radical transparency and honesty in every interaction.' },
              { title: 'Innovation', desc: 'We never settle for the status quo, constantly pushing for better solutions.' },
              { title: 'Impact', desc: 'Our success is measured by the tangible growth we deliver to our clients.' },
            ].map((v, i) => (
              <Reveal key={i} delay={0.2 * i}>
                <div className="p-12 rounded-[3rem] glass border border-white/5 text-center">
                  <h3 className="text-2xl font-bold mb-4">{v.title}</h3>
                  <p className="text-muted-foreground">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
