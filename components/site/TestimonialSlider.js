'use client'

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "KP Consulting transformed our approach to data. Their insights led to a 40% increase in efficiency within six months.",
    author: "Sarah Jenkins",
    role: "CEO at TechFlow"
  },
  {
    quote: "The strategic roadmap they developed for us was exactly what we needed to navigate our international expansion.",
    author: "Michael Chen",
    role: "Operations Director at GlobalLink"
  },
  {
    quote: "Professional, thorough, and highly effective. They are truly partners in our growth journey.",
    author: "Amanda Ross",
    role: "Founder of GreenSpace"
  }
]

export default function TestimonialSlider() {
  const [emblaRef] = useEmblaCarousel({ loop: true })

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {testimonials.map((t, i) => (
          <div key={i} className="flex-[0_0_100%] min-w-0 px-4">
            <div className="glass p-12 rounded-[3rem] text-center max-w-4xl mx-auto">
              <Quote size={48} className="mx-auto mb-8 text-primary opacity-50" />
              <p className="text-2xl md:text-4xl font-medium mb-10 leading-relaxed italic">"{t.quote}"</p>
              <div>
                <h4 className="text-xl font-bold">{t.author}</h4>
                <p className="text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
