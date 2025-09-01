import Link from 'next/link'
import { ArrowRight, Phone, Mail } from 'lucide-react'
import { CONTACT_INFO, COMPANY_INFO } from '../../lib/constants'

export default function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary/90 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/30 rounded-full" />
        <div className="absolute bottom-10 right-10 w-24 h-24 border border-brand-secondary/50 rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-brand-secondary/20 rounded-full blur-xl" />
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/90 mb-4 leading-relaxed">
            Join {COMPANY_INFO.experience} years of textile excellence
          </p>
          <p className="text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            From concept to delivery, we provide end-to-end textile solutions. 
            Contact our experts today for personalized quotes and consultation.
          </p>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
            <a 
              href={`tel:${CONTACT_INFO.phone.main}`}
              className="hover-lift bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center group transition-all duration-300 hover:bg-white/20"
            >
              <Phone className="w-8 h-8 text-brand-secondary mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Call Us Now</h3>
              <p className="text-white/80 text-sm">{CONTACT_INFO.phone.main}</p>
            </a>
            
            <a 
              href={`mailto:${CONTACT_INFO.email.main}`}
              className="hover-lift bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center group transition-all duration-300 hover:bg-white/20"
            >
              <Mail className="w-8 h-8 text-brand-secondary mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Email Us</h3>
              <p className="text-white/80 text-sm">{CONTACT_INFO.email.main}</p>
            </a>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <button className="btn-secondary hover-scale group">
                Get Free Quote
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            
            <Link href="/products">
              <button className="btn-outline-white hover-scale group">
                Browse Products
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold text-brand-secondary mb-2">{COMPANY_INFO.experience}</div>
                <div className="text-white/80 text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-brand-secondary mb-2">{COMPANY_INFO.employees}</div>
                <div className="text-white/80 text-sm">Expert Team</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-brand-secondary mb-2">50+</div>
                <div className="text-white/80 text-sm">Countries Served</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}