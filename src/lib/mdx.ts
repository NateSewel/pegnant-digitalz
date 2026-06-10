import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentDir = path.join(process.cwd(), 'content')

export interface WorkFrontmatter {
  title: string
  client: string
  service: string
  tags: string[]
  cover: string
  featured: boolean
  date: string
  excerpt?: string
}

export interface BlogFrontmatter {
  title: string
  excerpt: string
  category: string
  cover: string
  date: string
}

export interface WorkPost {
  slug: string
  frontmatter: WorkFrontmatter
  content: string
}

export interface BlogPost {
  slug: string
  frontmatter: BlogFrontmatter
  content: string
}

function getSlugs(dir: string): string[] {
  const fullDir = path.join(contentDir, dir)
  if (!fs.existsSync(fullDir)) return []
  return fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

function readMdx<T>(dir: string, slug: string): { frontmatter: T; content: string } {
  const filePath = path.join(contentDir, dir, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return { frontmatter: data as T, content }
}

export function getAllWork(): WorkPost[] {
  return getSlugs('work')
    .map((slug) => {
      const { frontmatter, content } = readMdx<WorkFrontmatter>('work', slug)
      return { slug, frontmatter, content }
    })
    .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime())
}

export function getWorkBySlug(slug: string): WorkPost {
  const { frontmatter, content } = readMdx<WorkFrontmatter>('work', slug)
  return { slug, frontmatter, content }
}

export function getFeaturedWork(): WorkPost[] {
  return getAllWork().filter((p) => p.frontmatter.featured).slice(0, 3)
}

export function getAllPosts(): BlogPost[] {
  return getSlugs('blog')
    .map((slug) => {
      const { frontmatter, content } = readMdx<BlogFrontmatter>('blog', slug)
      return { slug, frontmatter, content }
    })
    .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime())
}

export function getPostBySlug(slug: string): BlogPost {
  const { frontmatter, content } = readMdx<BlogFrontmatter>('blog', slug)
  return { slug, frontmatter, content }
}

export function getLatestPosts(count = 3): BlogPost[] {
  return getAllPosts().slice(0, count)
}
