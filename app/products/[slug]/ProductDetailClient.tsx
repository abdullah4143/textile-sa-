'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Check, Star, ShoppingCart, Heart, Share2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { PRODUCT_CATEGORIES, PRODUCT_DETAILS } from '../../../lib/constants'
import Button from '../../../components/Button'

interface ProductDetailClientProps {
  params: {
    slug: string
  }
}

export default function ProductDetailClient({ params }: ProductDetailClientProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)

  // Find the product details or use default
  const productDetails = PRODUCT_DETAILS[params.slug as keyof typeof PRODUCT_DETAILS] || PRODUCT_DETAILS['home-textiles']
  const productCategory = PRODUCT_CATEGORIES.find(cat => cat.id === params.slug) || PRODUCT_CATEGORIES[0]

  // Get related products (exclude current product)
  const relatedProducts = PRODUCT_CATEGORIES.filter(cat => cat.id !== params.slug).slice(0, 3)

  return (
    <div className="min-h-screen section-background">
      {/* Back Navigation */}
      <div className="section-white py-6 border-b border-border-light">
        <div className="section-container">
          <Link 
            href="/products" 
            className="inline-flex items-center text-body hover:text-brand-primary transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Products
          </Link>
        </div>
      </div>

      <div className="section-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-lg shadow-lg overflow-hidden">
              <Image
                src={productDetails.images[selectedImageIndex]}
                alt={productDetails.title}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Image Thumbnails */}
            <div className="flex gap-2">
              {productDetails.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    selectedImageIndex === index 
                      ? 'border-brand-primary shadow-md' 
                      : 'border-border-light hover:border-border-medium'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${productDetails.title} ${index + 1}`}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-caption uppercase tracking-wide">
                  {productCategory.name}
                </span>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-caption ml-1">(4.9)</span>
                </div>
              </div>
              
              <h1 className="text-heading text-4xl mb-4">
                {productDetails.title}
              </h1>
              
              <p className="text-body text-lg leading-relaxed">
                {productDetails.description}
              </p>
            </div>

            {/* Price */}
            <div className="py-4 border-y border-border-light">
              <div className="flex items-baseline gap-2">
                <span className="text-heading text-3xl">
                  ${productDetails.price.from}
                </span>
                <span className="text-caption">- ${productDetails.price.to}</span>
                <span className="text-caption">per piece</span>
              </div>
              <p className="text-caption mt-1">
                *Pricing varies based on quantity and specifications
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="text-subheading text-xl mb-4">Key Features</h3>
              <ul className="space-y-2">
                {productDetails.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
                    <span className="text-body">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <Button variant="primary" className="flex-1">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Request Quote
              </Button>
              
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-3 rounded-2xl border-2 transition-all duration-300 ${
                  isWishlisted 
                    ? 'border-brand-secondary bg-brand-secondary text-white' 
                    : 'border-border-medium hover:border-brand-secondary'
                }`}
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              
              <button className="p-3 rounded-2xl border-2 border-border-medium hover:border-brand-primary transition-all duration-300">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Contact Info */}
            <div className="bg-brand-primary p-6 rounded-lg text-white">
              <h4 className="text-subheading text-lg mb-2">Need Custom Specifications?</h4>
              <p className="text-sm mb-4 opacity-90">
                Contact our product specialists for custom designs, bulk pricing, and technical specifications.
              </p>
              <Button variant="secondary" size="sm">
                Contact Sales Team
              </Button>
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="card">
            <h3 className="text-subheading text-2xl mb-6">Specifications</h3>
            <div className="space-y-4">
              {Object.entries(productDetails.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between items-start py-2 border-b border-border-light last:border-0">
                  <span className="text-caption font-medium">{key}:</span>
                  <span className="text-body text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-subheading text-2xl mb-6">Why Choose This Product?</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-state-success mt-0.5 flex-shrink-0" />
                <span className="text-body">International quality standards</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-state-success mt-0.5 flex-shrink-0" />
                <span className="text-body">Sustainable manufacturing process</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-state-success mt-0.5 flex-shrink-0" />
                <span className="text-body">Competitive pricing for bulk orders</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-state-success mt-0.5 flex-shrink-0" />
                <span className="text-body">Fast turnaround time</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-state-success mt-0.5 flex-shrink-0" />
                <span className="text-body">24/7 customer support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Related Products */}
        <section>
          <h2 className="text-heading text-3xl text-center mb-12">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="card hover-lift">
                <div className="aspect-square bg-gray-200 rounded-lg mb-4 overflow-hidden">
                  <Image
                    src={`/images/products/${product.image}`}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-subheading text-xl mb-2">{product.name}</h3>
                <p className="text-body text-sm mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-caption">{product.products.length} Products</span>
                  <Button variant="outline-primary" size="sm">
                    View Details
                  </Button>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
