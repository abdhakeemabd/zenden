import React from 'react'
import Reveal from '@/components/site/Reveal'
import Link from 'next/link'
import { Calendar, User, ArrowRight } from 'lucide-react'

const posts = [
  {
    title: 'The Future of AI in Strategic Management',
    date: 'March 15, 2024',
    author: 'Dr. Emily Watson',
    excerpt: 'How machine learning is reshaping the way executives make long-term decisions.',
    category: 'Innovation'
  },
  {
    title: '5 Ways to Optimize Your Remote Operations',
    date: 'March 10, 2024',
    author: 'James Miller',
    excerpt: 'Practical strategies for maintaining high efficiency in a distributed workforce.',
    category: 'Operations'
  },
  {
    title: 'Understanding Market Volatility in 2024',
    date: 'March 05, 2024',
    author: 'Sarah Jenkins',
    excerpt: 'Navigating economic uncertainty with data-backed resilience strategies.',
    category: 'Market Trends'
  },
  {
    title: 'Sustainability as a Competitive Advantage',
    date: 'Feb 28, 2024',
    author: 'Robert Chen',
    excerpt: 'Why ESG is no longer optional for businesses looking to scale.',
    category: 'Sustainability'
  }
]

export default function BlogPage() {
  return (
    <div className="pt-40 pb-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <Reveal>
            <h1 className="text-5xl md:text-7xl font-bold mb-8">The <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Journal.</span></h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Insights, trends, and expert perspectives on the ever-evolving business landscape.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, i) => (
            <Reveal key={i} delay={0.1 * i}>
              <Link href={`/blog/${post.title.toLowerCase().replace(/ /g, '-')}`} className="group p-8 rounded-[3rem] bg-white/5 backdrop-blur-md border border-white/5 hover:border-primary/30 transition-all flex flex-col h-full">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-black uppercase tracking-widest px-3 py-1 bg-primary/10 text-primary rounded-full">{post.category}</span>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar size={14} /> {post.date}
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed flex-grow">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10" />
                    <span className="text-sm font-bold">{post.author}</span>
                  </div>
                  <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary group-hover:text-white transition-all">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
