import { Metadata } from 'next'
import { Zap, Target, Users, Award } from 'lucide-react'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = { title: 'About | Pegnant Digitalz' }

const usps = [
  { icon: Zap, title: 'Speed Without Compromise', desc: 'We move fast. Most projects launch within 2–4 weeks, without cutting corners on quality.' },
  { icon: Target, title: 'Results First', desc: 'Every decision — design, copy, strategy — is made in service of your business outcome.' },
  { icon: Users, title: 'Partnership, Not Just Service', desc: 'We become invested in your success. Your growth is our portfolio.' },
  { icon: Award, title: 'African Market Expertise', desc: 'We understand Nigerian and African consumers, networks, and buying behaviours — no guesswork.' },
]

export default function AboutPage() {
  return (
    <>
      <main className="px-6 py-20 max-w-5xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">Who We Are</p>
        <h1 className="font-display text-5xl md:text-6xl font-black text-foreground leading-none mb-8 max-w-2xl">
          Built for African Businesses. Designed for the World.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Pegnant Digitalz is a Lagos-based full-service digital agency founded on one belief: African businesses
              deserve world-class digital experiences. We combine sharp design, technical precision, and a deep
              understanding of local markets to build digital products that actually work.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We partner with SMEs, startup founders, corporate brands, and professionals to deliver websites, brand
              identities, and digital strategies that drive measurable growth.
            </p>
          </div>
          <div className="border border-border rounded-sm p-7">
            <p className="font-display text-[11px] font-black tracking-[0.2em] uppercase text-primary mb-4">Our Mission</p>
            <p className="text-foreground leading-relaxed font-medium mb-6">
              To make exceptional digital experiences accessible to every ambitious African business.
            </p>
            <p className="font-display text-[11px] font-black tracking-[0.2em] uppercase text-primary mb-4">Our Vision</p>
            <p className="text-foreground leading-relaxed font-medium">
              To be the most trusted digital partner for growth-stage businesses across Africa.
            </p>
          </div>
        </div>

        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">Why Us</p>
        <h2 className="font-display text-4xl font-black text-foreground leading-none mb-12">What Sets Us Apart</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-sm overflow-hidden mb-20">
          {usps.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-background p-7">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="text-primary" size={20} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="border border-border rounded-sm p-8 text-center">
          <p className="font-display text-3xl font-black text-foreground mb-3">Ready to work together?</p>
          <p className="text-muted-foreground mb-6">Tell us about your project and let's build something great.</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 text-sm font-bold tracking-wide hover:opacity-90 transition-opacity rounded-sm"
          >
            Start a Conversation
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}