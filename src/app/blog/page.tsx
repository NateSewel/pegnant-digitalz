import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/mdx'
import BlogGrid from '@/components/blog/BlogGrid'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  const posts = getAllPosts()
  return (
    <>
      <div className="px-6 pt-16 pb-12 max-w-6xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-4">Insights</p>
        <h1 className="font-display text-5xl md:text-6xl font-black text-foreground mb-3 leading-none">The Blog</h1>
        <p className="text-muted-foreground mb-12 max-w-lg">Digital strategy, web design, and growth tactics for Nigerian businesses.</p>
        <BlogGrid posts={posts} />
      </div>
      <Footer />
    </>
  )
}