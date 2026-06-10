import Link from 'next/link'
import type { WorkPost } from '@/lib/mdx'

export default function CaseStudyCard({ post }: { post: WorkPost }) {
  const { slug, frontmatter: f } = post
  return (
    <Link
      href={`/work/${slug}`}
      className="group flex flex-col border border-border rounded-sm overflow-hidden hover:border-primary/60 transition-colors duration-200"
    >
      <div className="bg-muted/30 h-48 overflow-hidden">
        {f.cover ? (
          <img src={f.cover} alt={f.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-display text-5xl font-black text-primary/20 group-hover:text-primary/40 transition-colors">
              {f.client?.charAt(0) ?? 'P'}
            </span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-2">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary">{f.service}</p>
        <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors text-lg leading-tight">{f.title}</h3>
        {f.excerpt && <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{f.excerpt}</p>}
        <p className="text-xs text-muted-foreground/60 mt-auto pt-3 border-t border-border">{f.client}</p>
      </div>
    </Link>
  )
}