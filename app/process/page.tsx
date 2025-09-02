'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap, Grid3X3, Droplets, CheckCircle } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import AnimationWrapper from '../../components/AnimationWrapper'
import { PROCESS_STEPS } from '../../lib/constants'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

export default function ProcessPage() {
  const processRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!processRef.current) return

    // Animate process items on scroll
    const processItems = processRef.current.querySelectorAll('.process-item')
    const connectorDots = processRef.current.querySelectorAll('.timeline-connector-dot')
    
    processItems.forEach((item, index) => {
      gsap.fromTo(item, 
        {
          opacity: 0,
          y: 30,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top bottom-=100",
            end: "bottom center",
            toggleActions: "play none none reverse"
          }
        }
      )
      
      // Animate connector dots
      if (connectorDots[index]) {
        gsap.fromTo(connectorDots[index],
          {
            opacity: 0,
            scale: 0
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            delay: 0.2,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: item,
              start: "top bottom-=50",
              end: "bottom center",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <AnimationWrapper>
      <div className="min-h-screen overflow-hidden">
        {/* Simple Hero Section */}
        <section className="animate-hero py-16 lg:py-24 bg-gradient-to-br from-brand-cream-50 to-brand-cream-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="animate-hero-headline font-playfair font-bold text-4xl lg:text-5xl xl:text-6xl text-brand-navy-900 mb-6">
            Our Manufacturing Process
          </h1>
          <p className="animate-hero-tagline text-brand-slate-600 text-lg lg:text-xl max-w-3xl mx-auto">
            From premium raw materials to finished excellence
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 lg:py-32 bg-white" ref={processRef}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Excellence in Every Step"
            subtitle="Our proven manufacturing process ensures consistent quality"
            centered
          />
          
          <div className="max-w-6xl mx-auto mt-20 relative">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-brand-slate-300 hidden lg:block"></div>
            
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.id} className="relative mb-20 last:mb-0">
                <div className="process-item flex items-center justify-center">
                  {/* Icon on Left */}
                  <div className="flex-1 flex justify-end pr-12 lg:pr-16">
                    <div className="w-20 h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-brand-gold-400 to-brand-gold-600 rounded-2xl flex items-center justify-center shadow-lg">
                      {step.id === 'yarn' && (
                        <svg className="w-10 h-10 lg:w-12 lg:h-12 text-brand-navy-900" fill="currentColor" stroke="none" viewBox="0 0 24 24">
                          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      )}
                      {step.id === 'weaving' && (
                        <svg className="w-10 h-10 lg:w-12 lg:h-12 text-brand-navy-900" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6v12M12 6v12M18 6v12" />
                        </svg>
                      )}
                      {step.id === 'dyeing' && (
                        <svg className="w-10 h-10 lg:w-12 lg:h-12 text-brand-navy-900" fill="currentColor" stroke="none" viewBox="0 0 24 24">
                          <path d="M12 2L8 6v4.5C8 13.9 9.6 15.5 12 15.5s4-1.6 4-4.5V6l-4-4zm2 8.5c0 1.1-.9 2-2 2s-2-.9-2-2V7h4v3.5z"/>
                          <path d="M6 16c0 3.3 2.7 6 6 6s6-2.7 6-6h-2c0 2.2-1.8 4-4 4s-4-1.8-4-4H6z"/>
                          <circle cx="12" cy="19" r="1"/>
                        </svg>
                      )}
                      {step.id === 'stitching' && (
                        <svg className="w-10 h-10 lg:w-12 lg:h-12 text-brand-navy-900" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Central Circle */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-600 rounded-full border-2 border-white shadow-md z-10 timeline-connector-dot opacity-0 hidden lg:block"></div>

                  {/* Content on Right */}
                  <div className="flex-1 pl-12 lg:pl-16">
                    <div className="max-w-lg">
                      <h3 className="font-playfair font-bold text-2xl lg:text-3xl text-brand-navy-900 mb-4">
                        {step.title}
                      </h3>
                      <p className="text-brand-slate-600 w-[240px] text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 lg:py-24 bg-brand-cream-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading
              title="Quality at Every Step"
              subtitle="Our commitment to excellence"
              centered
            />
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-8 rounded-2xl shadow-premium border-2 border-brand-gold-100 hover:border-brand-gold-300 transition-all duration-300 group">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-gold-400 to-brand-gold-600 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8" />
                </div>
                <h4 className="font-playfair font-semibold text-xl text-brand-navy-900 mb-3">
                  ISO Certified
                </h4>
                <p className="text-brand-slate-600 leading-relaxed">
                  All processes comply with international quality standards and certifications
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-premium border-2 border-brand-gold-100 hover:border-brand-gold-300 transition-all duration-300 group">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-gold-400 to-brand-gold-600 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Grid3X3 className="w-8 h-8" />
                </div>
                <h4 className="font-playfair font-semibold text-xl text-brand-navy-900 mb-3">
                  Real-time Testing
                </h4>
                <p className="text-brand-slate-600 leading-relaxed">
                  Continuous quality checks and testing throughout the entire production cycle
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-premium border-2 border-brand-gold-100 hover:border-brand-gold-300 transition-all duration-300 group">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-gold-400 to-brand-gold-600 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-playfair font-semibold text-xl text-brand-navy-900 mb-3">
                  Zero Defects
                </h4>
                <p className="text-brand-slate-600 leading-relaxed">
                  Rigorous final inspection and quality control ensures perfect products
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-brand-navy-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-brand-cream-50 mb-6">
            Experience Our Quality Process
          </h2>
          <p className="text-brand-cream-50/80 text-lg mb-8 max-w-2xl mx-auto">
            Visit our factory to see our manufacturing process firsthand and understand
            why global brands trust Textiles S.A for their textile needs.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 ring-1 ring-grey-100  text-yellow-600 font-semibold rounded-xl transition-all duration-300  text-lg"
          >
            Schedule a Visit
          </a>
        </div>
      </section>
      </div>
    </AnimationWrapper>
  )
}
