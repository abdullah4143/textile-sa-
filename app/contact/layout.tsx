import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | Textiles S.A - Get in Touch',
  description: 'Contact Textiles S.A for inquiries about home textiles, terry towels, and institutional linens. Get quotes and expert consultation.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}