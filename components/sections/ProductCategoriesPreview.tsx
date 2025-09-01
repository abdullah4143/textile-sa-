import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { STOCK_IMAGES } from '../../lib/images'

const featuredCategories = [
  {
    id: 'bedding',
    name: 'Premium Bedding',
    description: 'Luxury bed sheets, duvet covers, and pillowcases',
    image: STOCK_IMAGES.bedding,
    href: '/products'
  },
  {
    id: 'curtains',
    name: 'Window Treatments',
    description: 'Elegant curtains and drapes for every space',
    image: STOCK_IMAGES.curtains,
    href: '/products'
  },
  {
    id: 'towels',
    name: 'Terry Towels',
    description: 'Plush bath and beach towels in premium cotton',
    image: STOCK_IMAGES.towels,
    href: '/products'
  },
  {
    id: 'institutional',
    name: 'Hotel Collection',
    description: 'Commercial-grade linens for hospitality',
    image: STOCK_IMAGES.hotel,
    href: '/products'
  }
]

export default function ProductCategoriesPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block">
            <div className="w-12 h-1 bg-brand-secondary rounded-full mx-auto mb-4"></div>
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-primary font-playfair mb-4">
              Our Collections
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our premium textile categories, each crafted with uncompromising quality
            </p>
          </div>
        </div>

        {/* Product Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredCategories.map((category, index) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group block animate-fade-in-stagger-${index + 1}`}
            >
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group-hover:scale-105">
                {/* Image */}
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-brand-primary mb-2 group-hover:text-brand-secondary transition-colors duration-300">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {category.description}
                  </p>
                  
                  {/* View More Link */}
                  <div className="flex items-center text-brand-secondary font-medium text-sm group-hover:translate-x-1 transition-transform duration-300">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Products CTA */}
        <div className="text-center mt-16 animate-fade-in-up">
          <Link
            href="/products"
            className="inline-flex items-center text-brand-primary hover:text-brand-secondary font-semibold text-lg transition-colors duration-300"
          >
            View All Products
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}
