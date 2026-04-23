'use client'

import React from 'react'
import Reveal from '@/components/site/Reveal'
import { Send, Phone, MapPin, Mail } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="pt-40 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20">
          <div>
            <Reveal>
              <h1 className="text-5xl md:text-7xl font-bold mb-8">Let's build <br /><span className="text-gradient">something great.</span></h1>
              <p className="text-xl text-muted-foreground mb-12">
                Ready to take your business to the next level? Our team of experts is here to help you navigate your biggest challenges.
              </p>
            </Reveal>

            <div className="space-y-8">
              {[
                { icon: <Mail className="text-primary" />, title: 'Email', detail: 'hello@kpconsulting.com' },
                { icon: <Phone className="text-primary" />, title: 'Phone', detail: '+1 (555) 000-0000' },
                { icon: <MapPin className="text-primary" />, title: 'Location', detail: '123 Strategy Blvd, San Francisco, CA' },
              ].map((item, i) => (
                <Reveal key={i} delay={0.1 * i}>
                  <div className="flex items-center gap-6 p-6 rounded-2xl glass">
                    <div className="p-4 rounded-xl bg-primary/10">{item.icon}</div>
                    <div>
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{item.title}</p>
                      <p className="text-lg font-medium">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="glass p-12 rounded-[3rem] border border-white/5">
            <Reveal delay={0.2}>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-all" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Last Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-all" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Message</label>
                  <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-all" placeholder="Tell us about your project..."></textarea>
                </div>
                <button className="w-full py-5 bg-primary text-primary-foreground rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-all">
                  Send Message <Send size={20} />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  )
}
