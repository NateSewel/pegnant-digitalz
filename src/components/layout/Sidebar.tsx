'use client'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react'
import SidebarNav from './SidebarNav'

function PIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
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

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  onMobileOpen: () => void
}

export default function Sidebar({ collapsed, onToggle, onMobileOpen }: SidebarProps) {
  return (
    <>
      <aside
        className={`hidden md:flex flex-col fixed top-0 left-0 h-screen bg-sidebar border-r border-border z-40 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}
      >
        <div className="flex items-center h-16 px-3 border-b border-border shrink-0 overflow-hidden">
          {collapsed ? (
            <Link href="/" className="mx-auto" aria-label="Pegnant Digitalz home">
              <PIcon size={34} />
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2.5 min-w-0" aria-label="Pegnant Digitalz home">
              <PIcon size={34} />
              <div className="leading-tight min-w-0">
                <p className="text-[13px] font-black text-foreground tracking-tight whitespace-nowrap">Pegnant</p>
                <p className="text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap" style={{ color: '#e07a5f' }}>Digitalz</p>
              </div>
            </Link>
          )}
        </div>

        <SidebarNav collapsed={collapsed} />

        {!collapsed && (
          <div className="p-3 border-t border-border shrink-0">
            <Link
              href="/contact"
              className="block w-full text-center bg-primary text-primary-foreground rounded-sm py-2.5 text-[13px] font-bold tracking-wide hover:opacity-90 transition-opacity"
            >
              Get a Quote
            </Link>
          </div>
        )}

        <button
          onClick={onToggle}
          className="absolute -right-3.5 top-[4.5rem] bg-sidebar border border-border rounded-full p-1 text-muted-foreground hover:text-foreground transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>
      </aside>

      <button
        onClick={onMobileOpen}
        className="md:hidden fixed top-3 left-3 z-50 bg-sidebar border border-border rounded-sm p-2 text-foreground"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>
    </>
  )
}