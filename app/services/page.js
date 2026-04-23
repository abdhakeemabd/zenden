'use client'

import React from 'react'
import Reveal from '@/components/site/Reveal'
import { Megaphone, Code2, Video, Search, PenTool, ArrowRight } from 'lucide-react'

const services = [
  { 
    title: 'Digital Marketing', 
    desc: 'Driving visibility, engagement, and growth through tailored social and paid strategies.',
    sub: ['Social Media Campaigns', 'Paid Advertising', 'Content Strategy'],
    image: '/services/digital_marketing.png',
    color: 'from-blue-600/20 to-transparent'
  },
  { 
    title: 'Web & App Development', 
    desc: 'Building high-performance websites and apps that scale with your unique business needs.',
    sub: ['Responsive Design', 'Front-End & Back-End', 'App Development'],
    image: '/services/web_dev.png',
    color: 'from-purple-600/20 to-transparent'
  },
  { 
    title: 'Media Production', 
    desc: 'Bringing stories to life with compelling visuals, professional sound, and motion.',
    sub: ['Video Production', 'Photography', 'Motion Graphics'],
    image: '/services/media_production.png',
    color: 'from-pink-600/20 to-transparent'
  },
  { 
    title: 'Search Engine Optimization', 
    desc: 'Boosting your online visibility through proven, data-driven SEO strategies.',
    sub: ['On-Page Optimization', 'Technical SEO', 'Keyword Strategy'],
    image: '/services/seo.png',
    color: 'from-emerald-600/20 to-transparent'
  },
  { 
    title: 'UI/UX Design', 
    desc: 'Designing seamless, intuitive digital experiences that delight your target users.',
    sub: ['Wireframes & Prototypes', 'User Journey Mapping', 'Accessibility Design'],
    image: '/services/ui_ux.png',
    color: 'from-orange-600/20 to-transparent'
  },
]

export default function ServicesPage() {
  return (
    <div className="pt-40 pb-20 bg-[#020617]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-32">
          <Reveal>
            <h1 className="text-5xl md:text-8xl font-black mb-8">Our <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Solutions.</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We combine creative thinking with technical excellence to deliver results that matter.
            </p>
          </Reveal>
        </div>

        <div className="space-y-32">
          {services.map((s, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}>
              {/* Content */}
              <div className="flex-1 space-y-8">
                <Reveal delay={0.1}>
                  <h2 className="text-4xl md:text-6xl font-bold leading-tight">{s.title}</h2>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                    {s.desc}
                  </p>
                </Reveal>
                
                <div className="space-y-0 max-w-md">
                  {s.sub.map((item, idx) => (
                    <Reveal key={idx} delay={0.3 + idx * 0.1}>
                      <div className="py-5 border-b border-white/10 group cursor-default flex justify-between items-center hover:px-2 transition-all">
                        <span className="text-lg font-medium group-hover:text-primary transition-colors">{item}</span>
                        <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-primary" />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="flex-1 relative w-full group">
                 <Reveal delay={0.4}>
                   <div className={`relative aspect-[4/3] rounded-[3rem] overflow-hidden border border-white/5 bg-gradient-to-br ${s.color}`}>
                     <img 
                       src={s.image} 
                       alt={s.title} 
                       className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                     />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                   </div>
                 </Reveal>
                 {/* Decorative elements */}
                 <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full -z-10 group-hover:bg-primary/40 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
