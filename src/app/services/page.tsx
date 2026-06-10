import { Metadata } from 'next'
import { Monitor, Palette, Search, Share2, ShoppingCart, BarChart3, Check } from 'lucide-react'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = { title: 'Services | Pegnant Digitalz' }

const services = [
  {
    icon: Monitor,
    title: 'Web Design & Development',
    desc: 'Custom websites and web apps built for speed, conversion, and long-term maintainability. We design with intent and build with modern tech.',
    items: ['Landing pages', 'Corporate websites', 'Web applications', 'E-commerce stores', 'CMS integration'],
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    desc: 'A brand is more than a logo. We craft complete identity systems — logo, typography, color, and visual language — that command attention and build trust.',
    items: ['Logo design', 'Brand guidelines', 'Typography systems', 'Color strategy', 'Stationery & collateral'],
  },
  {
    icon: Search,
    title: 'Search Engine Optimization',
    desc: 'We build organic traffic that compounds over time. Technical SEO, on-page optimization, and content strategy working together.',
    items: ['Technical audit', 'On-page optimization', 'Local SEO', 'Keyword strategy', 'Link building'],
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    desc: 'Consistent, on-brand presence across the platforms that matter to your audience. Strategy, content creation, and community management.',
    items: ['Content calendar', 'Copywriting & design', 'Community management', 'Analytics reporting', 'Ad management'],
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    desc: 'Online stores built to sell. From product display to checkout flow, we optimize every step of the buyer journey.',
    items: ['Shopify / WooCommerce', 'Product page design', 'Cart optimization', 'Payment integration', 'Inventory management'],
  },
  {
    icon: BarChart3,
    title: 'Digital Strategy',
    desc: 'A clear digital roadmap aligned to your business goals. We audit your current presence, identify gaps, and build a plan that drives real results.',
    items: ['Digital audit', 'Competitor analysis', 'Growth roadmap', 'Channel strategy', 'KPI framework'],
  },
]

const tiers = [
  {
    name: 'Starter',
    price: '₦150k',
    desc: 'For solo founders and early-stage businesses.',
    features: ['5-page website', 'Mobile responsive', 'Basic SEO setup', '1 round of revisions', '2-week delivery'],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: '₦350k',
    desc: 'For growing SMEs ready to scale their digital presence.',
    features: ['Up to 10 pages', 'Custom brand identity', 'Full SEO audit', 'Contact form + CRM', '3 rounds of revisions', '4-week delivery'],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Scale',
    price: 'Custom',
    desc: 'For established businesses with complex needs.',
    features: ['Unlimited pages', 'E-commerce ready', 'Advanced analytics', 'Social media setup', 'Monthly retainer option', 'Dedicated account manager'],
    cta: 'Let\'s Talk',
  },
]

export default function ServicesPage() {
  return (
    <>
      <main className="px-6 py-20 max-w-5xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">What We Do</p>
        <h1 className="font-display text-5xl md:text-6xl font-black text-foreground leading-none mb-4">Our Services</h1>
        <p className="text-muted-foreground text-lg max-w-xl mb-16">
          Full-service digital solutions for SMEs, startups, and professionals across Africa.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden mb-24">
          {services.map(({ icon: Icon, title, desc, items }) => (
            <div key={title} className="bg-background p-7">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="text-primary" size={20} />
              </div>
              <h2 className="font-semibold text-foreground mb-2">{title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{desc}</p>
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check size={12} className="text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">Pricing</p>
        <h2 className="font-display text-4xl md:text-5xl font-black text-foreground leading-none mb-12">Simple, Transparent Pricing</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24">
          {tiers.map(({ name, price, desc, features, cta, highlight }) => (
            <div
              key={name}
              className={`rounded-sm p-7 border flex flex-col ${highlight ? 'border-primary bg-primary/5' : 'border-border bg-background'}`}
            >
              <p className="text-[11px] font-black tracking-[0.18em] uppercase text-primary mb-1">{name}</p>
              <p className="font-display text-4xl font-black text-foreground mb-1">{price}</p>
              <p className="text-sm text-muted-foreground mb-6">{desc}</p>
              <ul className="space-y-2 mb-8 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check size={12} className="text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className={`text-center py-3 text-sm font-bold tracking-wide rounded-sm transition-opacity hover:opacity-90 ${
                  highlight ? 'bg-primary text-primary-foreground' : 'border border-border text-foreground'
                }`}
              >
                {cta}
              </a>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}