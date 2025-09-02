import { Metadata } from 'next'
import MinimalHero from '../components/sections/MinimalHero'
import ShortAbout from '../components/sections/ShortAbout'
import ProductCategoriesPreview from '../components/sections/ProductCategoriesPreview'
import MinimalGallery from '../components/sections/MinimalGallery'
import InquiryForm from '../components/sections/InquiryForm'
import AnimationWrapper from '../components/AnimationWrapper'

export const metadata: Metadata = {
  title: 'Premium Home & Institutional Textiles Since 1998 | Textiles S.A',
  description: 'Leading exporter and manufacturer of premium home textiles, terry towels, bed linen, hotel textiles, and fabrics from Faisalabad, Pakistan.',
}

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <AnimationWrapper>
        {/* Hero Section - Gradient Background with Clean Headline */}
        <div className="animate-hero">
          <MinimalHero />
        </div>

        {/* About Section - Short Brand Statement */}
        <div className="animate-section">
          <ShortAbout />
        </div>

        {/* Product Categories Preview - 3-4 Items Only */}
        <div className="animate-section">
          <ProductCategoriesPreview />
        </div>

        {/* Image Gallery - Minimal & Appealing */}
        <div className="animate-section">
          <MinimalGallery />
        </div>
      </AnimationWrapper>

      {/* Inquiry Form - Main CTA (No Animation) */}
      <div className="no-animations">
        <InquiryForm />
      </div>
    </div>
  )
}
