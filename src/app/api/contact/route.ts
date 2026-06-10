import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod/v4'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  service: z.string().min(1),
  message: z.string().min(20),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = schema.parse(body)

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ success: false, message: 'Email service not configured.' }, { status: 500 })
    }

    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    await resend.emails.send({
      from: 'Pegnant Digitalz <noreply@pegnantdigitalz.com>',
      to: ['hello@pegnantdigitalz.com'],
      replyTo: data.email,
      subject: `New enquiry: ${data.service} — from ${data.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Service:</strong> ${data.service}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message.replace(/\n/g, '<br>')}</p>
      `,
    })

    return NextResponse.json({ success: true, message: 'Message sent.' })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, message: 'Invalid form data.' }, { status: 400 })
    }
    return NextResponse.json({ success: false, message: 'Server error.' }, { status: 500 })
  }
}