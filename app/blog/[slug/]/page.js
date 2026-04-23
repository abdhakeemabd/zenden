'use client'

import React from 'react'
import Reveal from '@/components/site/Reveal'
import Link from 'next/link'
import { Calendar, User, ArrowLeft, Share2, Bookmark } from 'lucide-react'

export default function BlogPost({ params }) {
  // In a real app, you would fetch the post data based on params.slug
  const post = {
    title: 'The Future of AI in Strategic Management',
    date: 'March 15, 2024',
    author: 'Dr. Emily Watson',
    category: 'Innovation',
    content: `
      <p>Artificial Intelligence is no longer just a buzzword; it is a fundamental shift in how businesses operate. In the realm of strategic management, AI is providing executives with unprecedented levels of data analysis, allowing for more informed decision-making than ever before.</p>
      <p>By leveraging machine learning algorithms, companies can now predict market trends with remarkable accuracy, identify operational bottlenecks before they become critical issues, and personalize customer experiences at a massive scale.</p>
      <h3>The Shift in Decision Making</h3>
      <p>Traditionally, strategic decisions were often based on a combination of historical data and executive intuition. While this approach served businesses well for decades, the sheer volume and velocity of data in today's digital economy make manual analysis nearly impossible.</p>
      <p>AI-driven tools can process millions of data points from diverse sources—including market reports, social media sentiment, and internal supply chain metrics—to provide a holistic view of the business landscape in real-time.</p>
    `
  }

  return (
    <div className="pt-40 pb-20 bg-[#020617]">
      <div className="container mx-auto px-6 max-w-4xl">
        <Reveal>
          <Link href="/blog" className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-12 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Journal
          </Link>
        </Reveal>

        <article>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-xs font-black uppercase tracking-widest px-3 py-1 bg-primary/10 text-primary rounded-full">{post.category}</span>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar size={14} /> {post.date}
              </div>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold mb-12 leading-tight">
              {post.title}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-between gap-8 py-8 border-y border-white/10 mb-16">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10" />
                <div>
                  <p className="font-bold">{post.author}</p>
                  <p className="text-sm text-muted-foreground">Senior Strategy Consultant</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all text-muted-foreground hover:text-white">
                  <Share2 size={20} />
                </button>
                <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all text-muted-foreground hover:text-white">
                  <Bookmark size={20} />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div 
              className="prose prose-invert prose-lg max-w-none 
                prose-headings:font-bold prose-headings:text-white 
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-strong:text-white prose-a:text-primary"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </Reveal>
        </article>

        {/* CTA */}
        <div className="mt-32 p-12 rounded-[3rem] bg-gradient-to-br from-primary/20 to-transparent border border-white/10 text-center">
          <Reveal>
            <h3 className="text-3xl font-bold mb-6">Stay ahead of the curve</h3>
            <p className="text-muted-foreground mb-10 max-w-md mx-auto">Subscribe to our newsletter to receive the latest strategic insights directly in your inbox.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input type="email" placeholder="Enter your email" className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:border-primary outline-none" />
              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold hover:bg-primary/90 transition-all">
                Subscribe
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
