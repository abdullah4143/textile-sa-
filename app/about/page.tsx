import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, Users, Globe, Award } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import AnimationWrapper from '../../components/AnimationWrapper'
import { COMPANY_INFO, COMPANY_STATS, CORE_VALUES } from '../../lib/constants'
import { STOCK_IMAGES } from '../../lib/images'

export const metadata: Metadata = {
  title: 'About Us | Textiles S.A - Premium Textile Manufacturing Since 1985',
  description: 'Learn about Textiles S.A, a leading textile manufacturer from Pakistan with 35+ years of experience in premium quality fabrics and sustainable manufacturing.',
}

export default function AboutPage() {
  return (
    <AnimationWrapper>
      <div className="pt-20 overflow-hidden">
        {/* Hero Section */}
        <section 
          className="animate-hero relative py-24 lg:py-32 bg-cover bg-center"
          style={{
            backgroundImage: `url(${STOCK_IMAGES.aboutHero})`,
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="animate-hero-headline font-playfair font-bold text-5xl lg:text-6xl xl:text-7xl text-white mb-6">
              About Textiles S.A
            </h1>
            <p className="animate-hero-tagline text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto">
              {COMPANY_INFO.tagline}
            </p>
          </div>
        </section>

        {/* Company Overview */}
        <section className="animate-section py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <SectionHeading
                title="Our Story"
                subtitle="Excellence Since 1985"
                description="From humble beginnings to global recognition, our journey has been one of continuous growth, innovation, and unwavering commitment to quality."
              />
              
              <div className="mt-8 space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Founded in {COMPANY_INFO.founded} in {COMPANY_INFO.address}, Textiles S.A has grown from a small local operation 
                  to become one of Pakistan's most trusted textile manufacturers. Our commitment to quality, 
                  innovation, and sustainable practices has earned us recognition from customers worldwide.
                </p>
                
                <p className="text-gray-600 leading-relaxed">
                  With over {COMPANY_INFO.experience} years of experience and a team of {COMPANY_INFO.employees} skilled professionals, 
                  we continue to set new standards in textile manufacturing while maintaining our core values 
                  of integrity, excellence, and customer satisfaction.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="hover-scale inline-flex items-center bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
                >
                  Get in Touch
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="animate-fade-in-right relative">
              <div className="relative z-10">
                <img
                  src={STOCK_IMAGES.factory}
                  alt="Textiles S.A manufacturing facility"
                  className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-full h-full bg-yellow-100 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

        {/* Statistics */}
        <section className="animate-section py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Our Impact"
              subtitle="Numbers That Matter"
              description="Our achievements reflect our commitment to excellence and global reach"
              centered
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
              {COMPANY_STATS.map((stat, index) => (
                <div key={index} className={`animate-fade-in-stagger-${Math.min(index + 1, 4)} text-center`}>
                  <div className="hover-lift bg-white p-8 rounded-2xl shadow-lg">
                    <div className="text-4xl lg:text-5xl font-bold text-yellow-600 mb-3">
                      {stat.number}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {stat.label}
                    </h3>
                    <p className="text-gray-600">
                      {stat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Core Values */}
        <section className="animate-section py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Our Core Values"
              subtitle="What Drives Us"
              description="These fundamental principles guide every decision we make and every product we create"
              centered
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
              {CORE_VALUES.map((value, index) => {
                const IconComponent = value.icon === 'star' ? Award : 
                                     value.icon === 'eco' ? Globe : 
                                     value.icon === 'users' ? Users : Clock
                
                return (
                  <div key={index} className="animate-fade-in-up flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="animate-section py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-left relative">
                <img
                  src={STOCK_IMAGES.team}
                  alt="Textiles S.A team"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
                />
              </div>
              
              <div className="animate-fade-in-right">
                <SectionHeading
                  title="Our Team"
                  subtitle="People Behind Quality"
                  description="Our success is built on the expertise and dedication of our talented team members who bring passion and precision to every project."
                />
                
                <div className="mt-8 space-y-4">
                  <p className="text-gray-600 leading-relaxed">
                    Our team of over 500 professionals includes skilled craftsmen, experienced engineers, 
                    quality control specialists, and dedicated support staff. Together, we work towards 
                    a common goal of delivering exceptional products that exceed customer expectations.
                  </p>
                  
                  <p className="text-gray-600 leading-relaxed">
                    We invest heavily in training and development, ensuring our team stays current with 
                    the latest industry trends, technologies, and best practices in sustainable manufacturing.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="hover-lift text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-gray-900 mb-1">500+</div>
                    <div className="text-gray-600 text-sm">Team Members</div>
                  </div>
                  <div className="hover-lift text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-gray-900 mb-1">95%</div>
                    <div className="text-gray-600 text-sm">Employee Retention</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="animate-section py-16 lg:py-24 bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="animate-fade-in-up font-playfair font-bold text-4xl lg:text-5xl text-white mb-6">
              Ready to Work Together?
            </h2>
            <p className="animate-fade-in-up text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help bring your textile vision to life with our 
              expertise and commitment to quality.
            </p>
            
            <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="hover-scale bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
              >
                Contact Us Today
              </Link>
              <Link
                href="/products"
                className="hover-scale border-2 border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 hover:text-white transition-colors"
              >
                View Our Products
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AnimationWrapper>
  )
}