import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-50 pointer-events-none" aria-hidden="true" />
      <p className="font-display text-[10rem] md:text-[16rem] font-black text-primary/8 leading-none select-none relative">404</p>
      <div className="relative -mt-6 md:-mt-12">
        <h1 className="font-display text-3xl md:text-4xl font-black text-foreground mb-3">Page Not Found</h1>
        <p className="text-muted-foreground mb-8 max-w-sm">This page does not exist or has been moved.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-bold hover:opacity-90 transition-opacity rounded-sm"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </div>
  )
}