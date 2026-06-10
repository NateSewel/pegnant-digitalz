import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] flex flex-col justify-center px-6 py-24 overflow-hidden">
      <div className="dot-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-5xl">
        <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-8 border border-primary/30 px-3 py-1.5 rounded-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Creative Digital Solutions · Lagos, Nigeria
        </div>

        <h1 className="font-display text-[clamp(2.8rem,8.5vw,6.5rem)] font-black leading-[0.93] tracking-tight text-foreground mb-6">
          We Build<br />
          Digital Products<br />
          That{' '}
          <span className="relative" style={{ color: '#e07a5f' }}>
            Convert.
            <span className="absolute -bottom-2 left-0 w-full h-[2px]" style={{ background: '#e07a5f', opacity: 0.35 }} />
          </span>
        </h1>

        <p className="text-muted-foreground text-lg max-w-lg mb-10 leading-relaxed">
          Pegnant Digitalz partners with SMEs, startups, and professionals across Africa to build
          websites, brands, and digital strategies that drive real growth.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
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
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  )
}