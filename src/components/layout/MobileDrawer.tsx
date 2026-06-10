'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, Home, Briefcase, Layers, Info, BookOpen, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/work', label: 'Work', icon: Briefcase },
  { href: '/services', label: 'Services', icon: Layers },
  { href: '/about', label: 'About', icon: Info },
  { href: '/blog', label: 'Blog', icon: BookOpen },
  { href: '/contact', label: 'Contact', icon: Mail },
]

function PIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 120 120" aria-hidden="true">
      <rect x="0" y="0" width="120" height="120" rx="28" fill="#006d77"/>
      <rect x="12" y="12" width="96" height="96" rx="20" fill="#004f57"/>
      <rect x="34" y="30" width="14" height="62" rx="4" fill="#e07a5f"/>
      <rect x="34" y="30" width="42" height="14" rx="4" fill="#e0f4f5"/>
      <rect x="34" y="57" width="38" height="12" rx="4" fill="#e0f4f5"/>
      <rect x="76" y="30" width="12" height="41" rx="4" fill="#e0f4f5"/>
      <circle cx="82" cy="73" r="6" fill="#f2c57c"/>
    </svg>
  )
}

export default function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()
  return (
    <>
      {open && <div className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" onClick={onClose} />}
      <aside
        className={cn(
          'md:hidden fixed top-0 left-0 h-screen w-64 bg-sidebar border-r border-border z-50 flex flex-col transition-transform duration-300',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between h-14 px-3 border-b border-border shrink-0">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
            <PIcon />
            <div className="leading-tight">
              <p className="text-[13px] font-black text-foreground">Pegnant</p>
              <p className="text-[11px] font-semibold tracking-[0.12em]" style={{ color: '#e07a5f' }}>Digitalz</p>
            </div>
          </Link>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 py-2 overflow-y-auto">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                  active ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
                )}
              >
                <Icon size={17} /><span>{label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-3 border-t border-border shrink-0">
          <Link
            href="/contact"
            onClick={onClose}
            className="block w-full text-center bg-primary text-primary-foreground rounded-sm py-2.5 text-[13px] font-bold tracking-wide hover:opacity-90 transition-opacity"
          >
            Get a Quote
          </Link>
        </div>
      </aside>
    </>
  )
}