'use client'

export default function CalendlyEmbed() {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL
  if (!url) return null
  return (
    <div className="rounded-sm overflow-hidden border border-border">
      <iframe
        src={url}
        width="100%"
        height="700"
        frameBorder="0"
        title="Schedule a call with Pegnant Digitalz"
      />
    </div>
  )
}