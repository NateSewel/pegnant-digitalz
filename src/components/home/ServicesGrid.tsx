import Link from 'next/link'
import { Monitor, Palette, Search, Share2, ShoppingCart, BarChart3 } from 'lucide-react'

const services = [
  { icon: Monitor, title: 'Web Design & Dev', desc: 'Fast, modern websites built for conversion and performance.' },
  { icon: Palette, title: 'Brand Identity', desc: 'Logo, typography, and visual systems that command attention.' },
  { icon: Search, title: 'SEO', desc: 'Rank higher on Google and drive consistent organic traffic.' },
  { icon: Share2, title: 'Social Media', desc: 'Content strategy and community management across platforms.' },
  { icon: ShoppingCart, title: 'E-Commerce', desc: 'Online stores engineered for sales and seamless experience.' },
  { icon: BarChart3, title: 'Digital Strategy', desc: 'Data-driven plans that align your brand with business goals.' },
]

export default function ServicesGrid() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">What We Do</p>
        <h2 className="font-display text-4xl md:text-5xl font-black text-foreground mb-12 leading-none">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-background p-7 group hover:bg-primary/5 transition-colors duration-200">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="text-primary" size={20} />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-[15px]">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/services" className="text-sm text-primary hover:underline font-semibold tracking-wide">
            All services →
          </Link>
        </div>
      </div>
    </section>
  )
}