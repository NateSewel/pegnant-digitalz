import { MetadataRoute } from 'next'
import { getAllWork, getAllPosts } from '@/lib/mdx'

const BASE = 'https://pegnantdigitalz.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const workPages = getAllWork().map((p) => ({
    url: `${BASE}/work/${p.slug}`,
    lastModified: new Date(p.frontmatter.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))
  const blogPages = getAllPosts().map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.frontmatter.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))
  const statics = ['', '/services', '/work', '/about', '/blog', '/contact'].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))
  return [...statics, ...workPages, ...blogPages]
}