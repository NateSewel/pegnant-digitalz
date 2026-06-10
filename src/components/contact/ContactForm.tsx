'use client'

import { useState } from 'react'
import { z } from 'zod/v4'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type FormData = z.infer<typeof schema>
type Errors = Partial<Record<keyof FormData, string>>

const services = [
  'Web Design & Development',
  'Brand Identity',
  'SEO',
  'Social Media Management',
  'E-Commerce',
  'Digital Strategy',
  'Other',
]

export default function ContactForm() {
  const [data, setData] = useState<FormData>({ name: '', email: '', service: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setData((d) => ({ ...d, [field]: e.target.value }))
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = schema.safeParse(data)
    if (!result.success) {
      const errs: Errors = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormData
        if (!errs[key]) errs[key] = issue.message
      }
      setErrors(errs)
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="border border-primary/30 rounded-sm p-8 text-center">
        <p className="font-display text-2xl font-black text-foreground mb-2">Message Sent!</p>
        <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
      </div>
    )
  }

  const field = 'w-full bg-background border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors'
  const label = 'block text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground mb-1.5'
  const err = 'text-xs text-destructive mt-1'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={label}>Full Name</label>
        <input className={field} placeholder="Your name" value={data.name} onChange={set('name')} />
        {errors.name && <p className={err}>{errors.name}</p>}
      </div>
      <div>
        <label className={label}>Email Address</label>
        <input type="email" className={field} placeholder="you@example.com" value={data.email} onChange={set('email')} />
        {errors.email && <p className={err}>{errors.email}</p>}
      </div>
      <div>
        <label className={label}>Service Needed</label>
        <select className={field} value={data.service} onChange={set('service')}>
          <option value="">Select a service...</option>
          {services.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.service && <p className={err}>{errors.service}</p>}
      </div>
      <div>
        <label className={label}>Message</label>
        <textarea className={`${field} min-h-[130px] resize-none`} placeholder="Tell us about your project..." value={data.message} onChange={set('message')} />
        {errors.message && <p className={err}>{errors.message}</p>}
      </div>
      {status === 'error' && (
        <p className="text-sm text-destructive">Something went wrong. Please try again or reach us on WhatsApp.</p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-primary text-primary-foreground py-3.5 text-sm font-bold tracking-wide rounded-sm hover:opacity-90 transition-opacity disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}