import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { PRODUCT_CATEGORIES } from '../../lib/constants'
import { STOCK_IMAGES } from '../../lib/images'
import SectionHeading from '../SectionHeading'
import Button from '../Button'

// Map product categories to stock images
const categoryImages = {
  'home-textiles': STOCK_IMAGES.bedding,
  'terry-towels': STOCK_IMAGES.towels,
  'institutional': STOCK_IMAGES.hotel,
  'fabrics': STOCK_IMAGES.fabric1,
  'garments': STOCK_IMAGES.polo
} as const

export default function FeaturedCollections() {
  // Select first 3 categories as featured for now
  const featuredProducts = PRODUCT_CATEGORIES.slice(0, 3)

  return (
    <section className="section-background py-16 lg:py-24">
      <div className="section-container">
        <SectionHeading 
          title="Our Featured Collections"
          subtitle="Premium Quality Textiles"
          description="Discover our most popular product categories, each crafted with attention to detail and uncompromising quality standards."
          centered={true}
          className="mb-16"
        />

        <div className="animate-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product, index) => (
            <div 
              key={product.id}
              className={`animate-card hover-lift card ${index === 1 ? 'card-featured' : ''}`}
            >
              <div className="aspect-square bg-gray-200 rounded-lg mb-6 overflow-hidden">
                <Image
                  src={categoryImages[product.id as keyof typeof categoryImages]}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-subheading text-xl mb-2">
                    {product.name}
                  </h3>
                  <p className="text-body text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="text-caption font-medium">
                    Popular Products:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.products.slice(0, 3).map((item, idx) => (
                      <span 
                        key={idx}
                        className="text-xs px-3 py-1 rounded-full border border-border-light bg-brand-white"
                      >
                        {item}
                      </span>
                    ))}
                    {product.products.length > 3 && (
                      <span className="text-xs px-3 py-1 rounded-full bg-brand-primary text-white">
                        +{product.products.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="pt-2">
                  <Link 
                    href={`/products/${product.id}`}
                    className="inline-flex items-center text-brand-primary hover:text-brand-secondary font-medium transition-colors duration-300"
                  >
                    Explore Collection
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-brand-primary rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-heading text-2xl lg:text-3xl mb-4">
              Need Custom Solutions?
            </h3>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              We specialize in custom manufacturing and private label services. 
              Let us help you create the perfect textile solution for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary">
                Request Custom Quote
              </Button>
              <Button variant="outline-secondary">
                View All Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
