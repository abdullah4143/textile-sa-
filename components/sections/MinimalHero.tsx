'use client'

import { ChevronDown } from 'lucide-react'
import Button from '../Button'

export default function MinimalHero() {
  const scrollToInquiry = () => {
    const inquirySection = document.getElementById('inquiry-form')
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Soft Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/5 via-white to-brand-secondary/5" />
      
      {/* Content Container */}
      <div className="relative z-10 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
            
            {/* Left Side - Content */}
            <div className="space-y-8 lg:pr-8">
              {/* Brand Name */}
              <div className="animate-hero-headline">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-primary font-playfair leading-tight">
                  Textiles S.A
                </h1>
                <div className="w-16 h-1 bg-brand-secondary mt-4 rounded-full"></div>
              </div>

              {/* Tagline */}
              <div className="animate-hero-tagline">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-brand-secondary leading-relaxed">
                  Threads You Can Count On Since 1998
                </h2>
              </div>

              {/* Description */}
              <div className="animate-hero-subtitle">
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                  Premium textile manufacturer and exporter serving global markets with 
                  uncompromising quality and sustainable practices.
                </p>
              </div>

              {/* CTA Button */}
              <div className="animate-hero-cta pt-4">
                <Button 
                  variant="primary" 
                  onClick={scrollToInquiry}
                  className="text-lg px-8 py-4 hover:scale-105 transition-all duration-300 hover:shadow-lg"
                >
                  Start Your Journey
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="animate-hero-stats pt-8">
                <div className="flex items-center space-x-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-primary">25+</div>
                    <div className="text-sm text-gray-600">Years</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-primary">50+</div>
                    <div className="text-sm text-gray-600">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-primary">1000+</div>
                    <div className="text-sm text-gray-600">Clients</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Visual Elements */}
            <div className="relative animate-hero-visual">
              {/* Gradient Card */}
              <div className="relative">
                <div className="bg-gradient-to-br from-brand-primary to-brand-primary/80 rounded-3xl p-12 shadow-2xl">
                  <div className="text-white space-y-6">
                    <div className="w-16 h-16 bg-brand-secondary rounded-2xl flex items-center justify-center mb-6">
                      <span className="text-white font-bold text-2xl">T</span>
                    </div>
                    
                    <h3 className="text-2xl font-semibold mb-4">
                      Quality Excellence
                    </h3>
                    
                    <p className="text-white/90 leading-relaxed">
                      Every thread tells a story of craftsmanship, sustainability, 
                      and dedication to excellence that spans over two decades.
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                        <div className="text-brand-secondary font-bold text-lg">ISO</div>
                        <div className="text-sm text-white/80">Certified</div>
                      </div>
                      <div className="text-center p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                        <div className="text-brand-secondary font-bold text-lg">100%</div>
                        <div className="text-sm text-white/80">Cotton</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-brand-secondary rounded-full opacity-60"></div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-brand-secondary/30 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-hero-scroll">
          <div 
            onClick={scrollToInquiry}
            className="flex flex-col items-center text-gray-400 hover:text-brand-primary transition-colors cursor-pointer"
          >
            <span className="text-sm mb-2 font-medium">Discover More</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
