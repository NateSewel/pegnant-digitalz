const testimonials = [
  {
    quote: 'Pegnant Digitalz transformed our online presence. Our website now converts 3x better than before. Professional, fast, and obsessive about detail.',
    author: 'Adebayo Okonkwo',
    role: 'CEO, FinTrack Solutions',
  },
  {
    quote: 'They understood our brand vision immediately. The identity they created has become the cornerstone of everything we do across all channels.',
    author: 'Chioma Nwosu',
    role: 'Founder, Lagos Eats',
  },
]

export default function Testimonials() {
  return (
    <section className="px-6 py-20 bg-muted/20">
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">Testimonials</p>
        <h2 className="font-display text-4xl md:text-5xl font-black text-foreground mb-12 leading-none">What Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map(({ quote, author, role }) => (
            <div key={author} className="border border-border rounded-sm p-8">
              <p className="font-display text-5xl font-black leading-none mb-4 select-none" style={{ color: '#e07a5f' }}>&ldquo;</p>
              <p className="text-foreground leading-relaxed mb-6 text-[15px]">{quote}</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground text-sm">{author}</p>
                <p className="text-xs text-muted-foreground mt-0.5 tracking-wide">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}