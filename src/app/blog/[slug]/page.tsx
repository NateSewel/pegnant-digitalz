import type { Metadata } from 'next'
import { getPostBySlug, getAllPosts } from '@/lib/mdx'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { notFound } from 'next/navigation'
import Footer from '@/components/layout/Footer'

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  try {
    const { frontmatter: f } = getPostBySlug(slug)
    return { title: f.title, description: f.excerpt }
  } catch {
    return {}
  }
}

export default async function BlogSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  let post
  try { post = getPostBySlug(slug) } catch { notFound() }
  const f = post.frontmatter
  const date = new Date(f.date).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })
  return (
    <>
      <article className="px-6 py-16 max-w-3xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-4">{f.category}</p>
        <h1 className="font-display text-5xl md:text-6xl font-black text-foreground mb-4 leading-none">{f.title}</h1>
        <p className="text-muted-foreground mb-4 text-sm">{date}</p>
        <p className="text-muted-foreground text-lg mb-10 leading-relaxed border-b border-border pb-10">{f.excerpt}</p>
        <div className="mdx-content">
          <MDXRemote source={post.content} />
        </div>
      </article>
      <Footer />
    </>
  )
}