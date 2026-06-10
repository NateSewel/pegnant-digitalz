import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CtaSection() {
  return (
    <section className="px-6 py-24 border-y border-border relative overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-3xl mx-auto text-center">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-4">Get Started</p>
        <h2 className="font-display text-4xl md:text-6xl font-black text-foreground mb-5 leading-none">
          Ready to Build<br />
          Something{' '}
          <span style={{ color: '#e07a5f' }}>Great?</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto leading-relaxed">
          Tell us about your project. We respond within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 text-sm font-bold tracking-wide hover:opacity-90 transition-opacity rounded-sm"
          >
            Start a Project <ArrowRight size={16} />
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center justify-center gap-2 border border-border px-8 py-3.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors rounded-sm"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  )
}