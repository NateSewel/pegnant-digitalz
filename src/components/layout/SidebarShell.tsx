'use client'
import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import MobileDrawer from './MobileDrawer'

const KEY = 'sidebar-collapsed'

export default function SidebarShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(KEY)
    if (stored !== null) setCollapsed(stored === 'true')
    setMounted(true)
  }, [])

  const toggle = () => setCollapsed(prev => {
    const next = !prev
    localStorage.setItem(KEY, String(next))
    return next
  })

  return (
    <>
      <Sidebar collapsed={collapsed} onToggle={toggle} onMobileOpen={() => setMobileOpen(true)} />
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div
        suppressHydrationWarning
        className={`transition-[padding-left] duration-300 pt-14 md:pt-0 ${mounted && collapsed ? 'md:pl-16' : 'md:pl-60'}`}
      >
        {children}
      </div>
    </>
  )
}