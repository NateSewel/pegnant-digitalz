import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP ?? '2348000000000'
  return (
    <Link
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white rounded-full p-3.5 shadow-xl hover:scale-105 transition-transform"
    >
      <MessageCircle size={24} />
    </Link>
  )
}