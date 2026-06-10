import type { Metadata } from 'next'
import { getAllWork } from '@/lib/mdx'
import WorkGrid from '@/components/work/WorkGrid'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = { title: 'Our Work' }

export default function WorkPage() {
  const items = getAllWork()
  return (
    <>
      <div className="px-6 pt-16 pb-12 max-w-6xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-4">Portfolio</p>
        <h1 className="font-display text-5xl md:text-6xl font-black text-foreground mb-3 leading-none">Our Work</h1>
        <p className="text-muted-foreground mb-12 max-w-lg">Selected projects from our engagements across Nigeria and beyond.</p>
        <WorkGrid items={items} />
      </div>
      <Footer />
    </>
  )
}