const steps = [
  { num: '01', title: 'Discovery', desc: 'We learn your business, goals, and audience before touching a single pixel.' },
  { num: '02', title: 'Strategy', desc: 'A tailored digital plan fully aligned to your objectives and budget.' },
  { num: '03', title: 'Design', desc: 'Precise, on-brand designs that convert visitors into customers.' },
  { num: '04', title: 'Build', desc: 'Clean, fast, and scalable code on modern production-grade stacks.' },
  { num: '05', title: 'Launch', desc: 'Thorough testing and a smooth, coordinated launch day experience.' },
  { num: '06', title: 'Grow', desc: 'Ongoing analytics, optimisation, and iteration to keep improving.' },
]

export default function ProcessSteps() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3">How We Work</p>
        <h2 className="font-display text-4xl md:text-5xl font-black text-foreground mb-12 leading-none">Our Process</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden">
          {steps.map(({ num, title, desc }) => (
            <div key={num} className="bg-background p-7 relative overflow-hidden">
              <p className="font-display text-8xl font-black absolute top-2 right-3 leading-none select-none pointer-events-none opacity-[0.06] text-primary">{num}</p>
              <p className="text-[11px] font-black text-primary mb-2 tracking-[0.18em]">{num}</p>
              <h3 className="font-semibold text-foreground mb-2 text-[15px]">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}