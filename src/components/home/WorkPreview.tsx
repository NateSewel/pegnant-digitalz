import Link from 'next/link'
import { getFeaturedWork } from '@/lib/mdx'
import CaseStudyCard from '@/components/work/CaseStudyCard'

export default function WorkPreview() {
  const featured = getFeaturedWork()
  return (
    <section className="px-6 py-20 bg-muted/10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">Portfolio</p>
            <h2 className="font-display text-4xl md:text-5xl font-black text-foreground leading-none">Selected Work</h2>
          </div>
          <Link href="/work" className="text-sm text-primary hover:underline font-semibold tracking-wide hidden sm:block">
            All projects →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((post) => (
            <CaseStudyCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-8 sm:hidden">
          <Link href="/work" className="text-sm text-primary hover:underline font-semibold tracking-wide">
            All projects →
          </Link>
        </div>
      </div>
    </section>
  )
}