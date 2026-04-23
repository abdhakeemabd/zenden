import HeroScene from '@/components/site/HeroScene'
import Reveal from '@/components/site/Reveal'
import ClientLogos from '@/components/site/ClientLogos'
import TestimonialSlider from '@/components/site/TestimonialSlider'
import { ArrowRight, Megaphone, Code2, PenTool } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        <div className="container mx-auto px-6 text-center z-10">
          <Reveal delay={0.1}>
            <span className="px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-xs font-bold tracking-widest uppercase mb-6 inline-block text-primary">
              Leading the Future of Business
            </span>
          </Reveal>
          <Reveal delay={0.2}>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
              Transforming <br />
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Potential into Profit</span>
            </h1>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              We provide data-driven strategies and innovative solutions to help your business scale faster and smarter.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/services" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all">
                Book a Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white/5 backdrop-blur-lg border-y border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Client Satisfaction', value: '98%' },
              { label: 'Revenue Growth', value: '45%+' },
              { label: 'Experts', value: '150+' },
              { label: 'Completed Projects', value: '1,200+' },
            ].map((stat, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <div className="flex flex-col">
                  <span className="text-4xl md:text-5xl font-black mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{stat.value}</span>
                  <span className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Expertise</h2>
              <p className="text-lg text-muted-foreground">Comprehensive solutions tailored to your unique business challenges. We don't just advise; we execute.</p>
            </div>
            <Link href="/services" className="group flex items-center gap-2 font-bold text-primary">
              View All Services <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Digital Marketing', icon: <Megaphone className="text-primary" size={32} />, desc: 'Driving visibility, engagement, and growth through tailored social and paid strategies.' },
              { title: 'Web Development', icon: <Code2 className="text-primary" size={32} />, desc: 'Building high-performance websites and apps that scale with your business needs.' },
              { title: 'UI/UX Design', icon: <PenTool className="text-primary" size={32} />, desc: 'Designing seamless, intuitive digital experiences that delight your users.' },
            ].map((service, i) => (
              <Reveal key={i} delay={0.2 * i}>
                <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/5 hover:border-primary/50 transition-all group">
                  <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform">{service.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{service.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-20 border-y border-white/5">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm font-bold text-muted-foreground uppercase tracking-[0.3em] mb-12">Trusted by Global Leaders</p>
          <ClientLogos />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/10 blur-[120px] rounded-full -z-10" />
        <div className="container mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-4xl md:text-7xl font-bold mb-8">Ready to Scale?</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto">Join hundreds of successful businesses that have transformed their operations with our help.</p>
            <Link href="/contact" className="px-12 py-5 bg-white text-black rounded-full font-black text-xl hover:scale-105 transition-transform inline-block">
              Start Your Journey
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
