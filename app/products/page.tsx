import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import AnimationWrapper from '../../components/AnimationWrapper'
import { PRODUCT_CATEGORIES } from '../../lib/constants'
import { STOCK_IMAGES, PRODUCT_DETAILS } from '../../lib/images'

export const metadata: Metadata = {
  title: 'Premium Textile Products | Textiles S.A - Home Textiles, Towels & Fabrics',
  description: 'Explore our comprehensive range of premium textile products including home textiles, terry towels, institutional linens, fabrics, and custom garments.',
}

export default function ProductsPage() {
  return (
    <AnimationWrapper>
      <div className="pt-20 overflow-hidden">
        {/* Hero Section */}
        <section className="animate-hero py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="animate-hero-headline font-playfair font-bold text-4xl lg:text-5xl xl:text-6xl text-gray-900 mb-6">
              Our Products
            </h1>
            <p className="animate-hero-tagline text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover our comprehensive range of premium textile products, 
              crafted with precision and designed for excellence.
            </p>
            
            <div className="animate-hero-cta flex flex-wrap justify-center gap-4">
              <Link
                href="#categories"
                className="hover-scale bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
              >
                Browse Categories
              </Link>
              <Link
                href="/contact"
                className="hover-scale border-2 border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-600 hover:text-white transition-colors"
              >
                Request Quote
              </Link>
            </div>
          </div>
        </section>

        {/* Product Categories */}
        <section id="categories" className="animate-section py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Product Categories"
              subtitle="Our Specialties"
              description="We specialize in manufacturing high-quality textiles across multiple categories, serving diverse industries and applications."
              centered
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {PRODUCT_CATEGORIES.map((category, index) => (
                <div key={category.id} className={`animate-fade-in-stagger-${Math.min(index + 1, 4)} group hover-lift bg-white border-2 border-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-yellow-300 transition-all duration-300`}>
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={STOCK_IMAGES[category.image.replace('.jpg', '') as keyof typeof STOCK_IMAGES] || STOCK_IMAGES.hero}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {category.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Products Include:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {category.products.slice(0, 3).map((product, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mr-2"></span>
                          {product}
                        </li>
                      ))}
                      {category.products.length > 3 && (
                        <li className="text-gray-500">
                          +{category.products.length - 3} more
                        </li>
                      )}
                    </ul>
                  </div>
                  
                  <Link
                    href={`/products/${category.id}`}
                    className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors group"
                  >
                    View Products
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        </section>
        
        {/* Quality Assurance */}
        <section className="animate-section py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-left">
                <SectionHeading
                  title="Quality You Can Trust"
                  subtitle="Our Promise"
                  description="Every product we manufacture undergoes rigorous quality control processes to ensure it meets international standards."
                />
                
                <div className="mt-8 space-y-6">
                  <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-yellow-600 font-semibold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">ISO Certified Manufacturing</h4>
                    <p className="text-gray-600 text-sm">All our processes comply with ISO 9001:2015 quality management standards.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-yellow-600 font-semibold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">OEKO-TEX Standard 100</h4>
                    <p className="text-gray-600 text-sm">Our textiles are tested for harmful substances and certified safe.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-yellow-600 font-semibold text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Global Organic Textile Standard</h4>
                    <p className="text-gray-600 text-sm">GOTS certification for organic fiber products and social criteria.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Link
                  href="/process"
                  className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors"
                >
                  Learn About Our Process
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>

            <div className="animate-fade-in-right relative">
              <img
                src={STOCK_IMAGES.factoryFloor}
                alt="Quality control process"
                className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

        {/* CTA Section */}
        <section className="animate-section py-16 lg:py-24 bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="animate-fade-in-up font-playfair font-bold text-4xl lg:text-5xl text-white mb-6">
              Need Custom Products?
            </h2>
            <p className="animate-fade-in-up text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              We specialize in custom manufacturing. Whether you need specific designs, 
              colors, or specifications, we can bring your vision to life.
            </p>
            
            <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="hover-scale bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
              >
                Request Custom Quote
              </Link>
              <Link
                href="/gallery"
                className="hover-scale border-2 border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 hover:text-white transition-colors"
              >
                View Our Gallery
              </Link>
            </div>
        </div>
      </section>
      </div>
    </AnimationWrapper>
  )
}