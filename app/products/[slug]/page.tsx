import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Star, CheckCircle, Truck, Shield, Award } from 'lucide-react'
import SectionHeading from '../../../components/SectionHeading'
import { PRODUCT_CATEGORIES } from '../../../lib/constants'
import { PRODUCT_DETAILS, STOCK_IMAGES } from '../../../lib/images'

interface ProductCategoryPageProps {
  params: {
    slug: string
  }
}

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((category) => ({
    slug: category.id,
  }))
}

export function generateMetadata({ params }: ProductCategoryPageProps): Metadata {
  const category = PRODUCT_CATEGORIES.find(cat => cat.id === params.slug)
  
  if (!category) {
    return {
      title: 'Product Category Not Found | Textiles S.A',
    }
  }

  return {
    title: `${category.name} | Premium Quality Textiles | Textiles S.A`,
    description: `${category.description}. High-quality ${category.name.toLowerCase()} manufactured by Textiles S.A in Pakistan.`,
  }
}

export default function ProductCategoryPage({ params }: ProductCategoryPageProps) {
  const category = PRODUCT_CATEGORIES.find(cat => cat.id === params.slug)
  
  if (!category) {
    notFound()
  }

  const categoryProducts = PRODUCT_DETAILS.filter(product => product.category === category.id)
  
  const features = [
    {
      icon: CheckCircle,
      title: 'Quality Guaranteed',
      description: 'Every product meets international quality standards'
    },
    {
      icon: Truck,
      title: 'Global Shipping',
      description: 'Reliable delivery to over 50 countries worldwide'
    },
    {
      icon: Shield,
      title: 'Certified Safe',
      description: 'OEKO-TEX and GOTS certified materials'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized excellence in textile manufacturing'
    }
  ]

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <section className="py-6 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/products" className="text-gray-500 hover:text-gray-700">Products</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{category.name}</span>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section 
        className="relative py-24 lg:py-32 bg-cover bg-center"
        style={{
          backgroundImage: `url(${STOCK_IMAGES[category.image.replace('.jpg', '') as keyof typeof STOCK_IMAGES] || STOCK_IMAGES.hero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              href="/products"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to All Products
            </Link>
            
            <h1 className="font-playfair font-bold text-5xl lg:text-6xl text-white mb-6">
              {category.name}
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8">
              {category.description}
            </p>
            
            <Link
              href="/contact"
              className="bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={`Our ${category.name}`}
            subtitle="Premium Quality"
            description="Discover our complete range of products in this category, each crafted with precision and attention to detail."
            centered
          />
          
          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {categoryProducts.map((product) => (
                <div key={product.id} className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-yellow-300 hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-yellow-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Premium
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {product.name}
                      </h3>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {product.description}
                    </p>
                    
                    <div className="mb-4">
                      <div className="text-lg font-bold text-yellow-600 mb-3">
                        {product.price}
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-semibold text-gray-700">Specifications:</span>
                          <ul className="mt-1 space-y-1">
                            {product.specifications.slice(0, 2).map((spec, index) => (
                              <li key={index} className="flex items-center text-gray-600">
                                <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mr-2"></span>
                                {spec}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <span className="font-semibold text-gray-700">Available Colors: </span>
                          <span className="text-gray-600">{product.colors.slice(0, 3).join(', ')}</span>
                          {product.colors.length > 3 && (
                            <span className="text-gray-500"> +{product.colors.length - 3} more</span>
                          )}
                        </div>
                        
                        <div>
                          <span className="font-semibold text-gray-700">Sizes: </span>
                          <span className="text-gray-600">{product.sizes.slice(0, 3).join(', ')}</span>
                          {product.sizes.length > 3 && (
                            <span className="text-gray-500"> +{product.sizes.length - 3} more</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link
                        href="/contact"
                        className="flex-1 bg-yellow-600 text-white text-center py-3 px-4 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
                      >
                        Get Quote
                      </Link>
                      <Link
                        href="/contact"
                        className="flex-1 border-2 border-yellow-600 text-yellow-600 text-center py-3 px-4 rounded-lg font-semibold hover:bg-yellow-600 hover:text-white transition-colors"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg mb-8">
                Specific products for this category are being updated. 
                Please contact us for detailed product information.
              </p>
              <Link
                href="/contact"
                className="bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
              >
                Contact for Product Details
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Product Features */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Choose Our Products"
            subtitle="Premium Features"
            description="Every product in our range comes with these premium features and guarantees"
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-yellow-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Category Applications */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                title="Applications & Uses"
                subtitle="Versatile Solutions"
                description={`Our ${category.name.toLowerCase()} are perfect for various applications and industries.`}
              />
              
              <div className="mt-8 space-y-4">
                {category.products.map((product, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-4 h-4 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{product}</h4>
                      <p className="text-gray-600 text-sm">High-quality manufacturing with attention to detail</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
                >
                  Discuss Your Requirements
                  <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src={STOCK_IMAGES.factory}
                alt={`${category.name} manufacturing`}
                className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-white mb-6">
            Ready to Order {category.name}?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your requirements, get pricing information, 
            and place your order for premium quality {category.name.toLowerCase()}.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
            >
              Get Custom Quote
            </Link>
            <Link
              href="/products"
              className="border-2 border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 hover:text-white transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}