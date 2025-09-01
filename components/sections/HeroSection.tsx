import Link from 'next/link'
import { ArrowRight, Play, Shield, Award, Globe } from 'lucide-react'
import { STOCK_IMAGES } from '../../lib/images'
import { COMPANY_INFO, COMPANY_STATS } from '../../lib/constants'
import Button from '../Button'

export default function HeroSection() {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${STOCK_IMAGES.hero})`,
      }}
    >
      {/* Overlay */}
      <div 
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(27, 54, 93, 0.7)' }}
      ></div>

      {/* Content */}
      <div className="relative z-10 section-container text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-secondary/20 border border-brand-secondary/30 mb-8 animate-fade-in-up">
            <Award className="w-4 h-4" />
            <span className="text-sm font-medium">ISO 9001:2015 Certified Manufacturer</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading mb-6 animate-fade-in-up">
            <span className="block">{COMPANY_INFO.name}</span>
            <span className="block text-brand-secondary text-3xl md:text-4xl lg:text-5xl mt-4 font-normal">
              {COMPANY_INFO.tagline}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl mb-12 leading-relaxed max-w-3xl mx-auto opacity-90 animate-fade-in-up">
            Premium textile manufacturer and exporter serving global markets since {COMPANY_INFO.founded}. 
            Quality, sustainability, and excellence in every thread.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up">
            <Button variant="secondary" size="lg" className="group">
              Explore Our Products
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button variant="outline-secondary" size="lg" className="group">
              <Play className="w-5 h-5 mr-2" />
              Watch Our Story
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-fade-in-up">
            {COMPANY_STATS.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-brand-secondary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base font-medium mb-1">
                  {stat.label}
                </div>
                <div className="text-xs md:text-sm opacity-75">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Features */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="section-container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-black/20 backdrop-blur-sm">
              <Shield className="w-6 h-6 text-brand-secondary flex-shrink-0" />
              <div className="text-white">
                <div className="font-semibold text-sm">Premium Quality</div>
                <div className="text-xs opacity-75">International Standards</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-black/20 backdrop-blur-sm">
              <Globe className="w-6 h-6 text-brand-secondary flex-shrink-0" />
              <div className="text-white">
                <div className="font-semibold text-sm">Global Reach</div>
                <div className="text-xs opacity-75">50+ Countries Served</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-black/20 backdrop-blur-sm">
              <Award className="w-6 h-6 text-brand-secondary flex-shrink-0" />
              <div className="text-white">
                <div className="font-semibold text-sm">Trusted Partner</div>
                <div className="text-xs opacity-75">25+ Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
