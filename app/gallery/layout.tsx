import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gallery | Textiles S.A - Product Showcase',
  description: 'Explore our gallery of premium textiles, home linens, terry towels, and institutional products.',
}

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}