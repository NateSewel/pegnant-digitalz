import { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'
import CalendlyEmbed from '@/components/contact/CalendlyEmbed'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = { title: 'Contact | Pegnant Digitalz' }

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP

export default function ContactPage() {
  return (
    <>
      <main className="px-6 py-20 max-w-5xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">Get In Touch</p>
        <h1 className="font-display text-5xl md:text-6xl font-black text-foreground leading-none mb-4">Let's Build Something</h1>
        <p className="text-muted-foreground text-lg max-w-xl mb-16">We respond within 24 hours. Prefer WhatsApp? Even faster.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <ContactForm />
          </div>
          <div className="space-y-6">
            <div className="border border-border rounded-sm p-6">
              <p className="text-[11px] font-black tracking-[0.18em] uppercase text-primary mb-3">WhatsApp (Fastest)</p>
              <p className="text-sm text-muted-foreground mb-4">Message us directly. We typically reply within 2 hours during business hours.</p>
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 text-sm font-bold rounded-sm hover:opacity-90 transition-opacity"
                >
                  Chat on WhatsApp
                </a>
              )}
            </div>
            <div className="border border-border rounded-sm p-6">
              <p className="text-[11px] font-black tracking-[0.18em] uppercase text-primary mb-3">Email</p>
              <p className="text-sm text-muted-foreground">hello@pegnantdigitalz.com</p>
            </div>
            <div className="border border-border rounded-sm p-6">
              <p className="text-[11px] font-black tracking-[0.18em] uppercase text-primary mb-3">Location</p>
              <p className="text-sm text-muted-foreground">Lagos, Nigeria</p>
            </div>
          </div>
        </div>

        <CalendlyEmbed />
      </main>
      <Footer />
    </>
  )
}