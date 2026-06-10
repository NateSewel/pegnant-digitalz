import Link from 'next/link'
import { getLatestPosts } from '@/lib/mdx'
import BlogCard from '@/components/blog/BlogCard'

export default function BlogPreview() {
  const posts = getLatestPosts(3)
  return (
    <section className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">Insights</p>
            <h2 className="font-display text-4xl md:text-5xl font-black text-foreground leading-none">From the Blog</h2>
          </div>
          <Link href="/blog" className="text-sm text-primary hover:underline font-semibold tracking-wide hidden sm:block">
            All articles →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-8 sm:hidden">
          <Link href="/blog" className="text-sm text-primary hover:underline font-semibold tracking-wide">
            All articles →
          </Link>
        </div>
      </div>
    </section>
  )
}