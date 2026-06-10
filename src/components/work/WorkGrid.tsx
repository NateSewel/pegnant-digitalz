import type { WorkPost } from '@/lib/mdx'
import CaseStudyCard from './CaseStudyCard'

export default function WorkGrid({ items }: { items: WorkPost[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map(post => (
        <CaseStudyCard key={post.slug} post={post} />
      ))}
    </div>
  )
}