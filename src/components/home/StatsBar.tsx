const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '100%', label: 'On-Time Delivery' },
]

export default function StatsBar() {
  return (
    <section className="border-y border-border py-10 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ value, label }) => (
          <div key={label} className="text-center md:text-left">
            <p className="font-display text-4xl md:text-5xl font-black text-primary leading-none mb-1">{value}</p>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}