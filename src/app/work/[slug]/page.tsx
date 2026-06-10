import type { Metadata } from 'next'
import { getWorkBySlug, getAllWork } from '@/lib/mdx'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { notFound } from 'next/navigation'
import Footer from '@/components/layout/Footer'

export async function generateStaticParams() {
  return getAllWork().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  try {
    const { frontmatter: f } = getWorkBySlug(slug)
    return { title: f.title, description: f.excerpt }
  } catch {
    return {}
  }
}

export default async function WorkSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  let post
  try { post = getWorkBySlug(slug) } catch { notFound() }
  const f = post.frontmatter
  return (
    <>
      <article className="px-6 py-16 max-w-3xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-4">{f.service}</p>
        <h1 className="font-display text-5xl md:text-6xl font-black text-foreground mb-4 leading-none">{f.title}</h1>
        <p className="text-muted-foreground mb-8">{f.client} &middot; {new Date(f.date).getFullYear()}</p>
        {f.tags && f.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {f.tags.map((tag: string) => (
              <span key={tag} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-sm border border-primary/20">{tag}</span>
            ))}
          </div>
        )}
        <div className="mdx-content">
          <MDXRemote source={post.content} />
        </div>
      </article>
      <Footer />
    </>
  )
}