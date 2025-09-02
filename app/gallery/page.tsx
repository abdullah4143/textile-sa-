'use client'

import { useState } from 'react'
import { Metadata } from 'next'
import Image from 'next/image'
import { X } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import AnimationWrapper from '../../components/AnimationWrapper'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../lib/images'

// Note: This would be dynamic in a real app with proper metadata handling
const metadata: Metadata = {
  title: 'Gallery | Textiles S.A - Showcasing Our Manufacturing Excellence',
  description: 'Explore our gallery showcasing premium textile products, modern manufacturing facilities, and quality control processes at Textiles S.A.',
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const filteredItems = selectedCategory === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory)

  const openModal = (imageUrl: string) => {
    setSelectedImage(imageUrl)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'unset'
  }

  return (
    <AnimationWrapper>
      <div className="pt-20 overflow-hidden">
        {/* Hero Section */}
        <section className="animate-hero py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="animate-hero-headline font-playfair font-bold text-4xl lg:text-5xl xl:text-6xl text-gray-900 mb-6">
              Our Gallery
            </h1>
            <p className="animate-hero-tagline text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Take a visual journey through our manufacturing excellence, 
              premium products, and state-of-the-art facilities.
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="animate-section py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Visual Showcase"
              subtitle="Our Work"
              description="Discover the quality and craftsmanship that goes into every product we create."
              centered
            />

            {/* Category Filter */}
            <div className="animate-fade-in-up flex flex-wrap justify-center gap-4 mt-12 mb-16">
              {GALLERY_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`hover-scale px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-yellow-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  className="animate-fade-in-scroll group hover-lift relative aspect-square bg-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
                  onClick={() => openModal(item.image)}
                >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end">
                  <div className="w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-semibold text-lg mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            
            <img
              src={selectedImage}
              alt="Gallery image"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}

        {/* Stats Section */}
        <section className="animate-section py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="animate-fade-in-stagger-1 text-center">
                <div className="text-4xl font-bold text-yellow-600 mb-2">500+</div>
                <div className="text-gray-600">Products Manufactured</div>
              </div>
              <div className="animate-fade-in-stagger-2 text-center">
                <div className="text-4xl font-bold text-yellow-600 mb-2">50+</div>
                <div className="text-gray-600">Countries Served</div>
              </div>
              <div className="animate-fade-in-stagger-3 text-center">
                <div className="text-4xl font-bold text-yellow-600 mb-2">35+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="animate-fade-in-stagger-4 text-center">
                <div className="text-4xl font-bold text-yellow-600 mb-2">1M+</div>
                <div className="text-gray-600">Units Produced</div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="animate-section py-16 lg:py-24 bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="animate-fade-in-up font-playfair font-bold text-4xl lg:text-5xl text-white mb-6">
              Ready to See More?
            </h2>
            <p className="animate-fade-in-up text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Visit our facility to see our manufacturing process firsthand 
              and discuss your custom requirements with our team.
            </p>
            
            <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="hover-scale bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
              >
                Schedule a Visit
              </a>
              <a
                href="/products"
                className="hover-scale border-2 border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 hover:text-white transition-colors"
              >
                View Products
              </a>
            </div>
        </div>
      </section>
      </div>
    </AnimationWrapper>
  )
}