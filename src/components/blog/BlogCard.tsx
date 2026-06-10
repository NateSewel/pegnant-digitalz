import Link from 'next/link'
import type { BlogPost } from '@/lib/mdx'

export default function BlogCard({ post }: { post: BlogPost }) {
  const { slug, frontmatter: f } = post
  const date = new Date(f.date).toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' })
  return (
    <Link
      href={`/blog/${slug}`}
      className="group flex flex-col border border-border rounded-sm overflow-hidden hover:border-primary/60 transition-colors duration-200"
    >
      <div className="bg-muted/30 h-40 overflow-hidden">
        {f.cover ? (
          <img src={f.cover} alt={f.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full bg-primary/5" />
        )}
      </div>
      <div className="p-5 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary">{f.category}</p>
          <p className="text-[11px] text-muted-foreground/60">{date}</p>
        </div>
        <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors leading-tight">{f.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{f.excerpt}</p>
      </div>
    </Link>
  )
}