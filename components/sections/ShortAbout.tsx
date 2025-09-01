import Image from 'next/image'
import { COMPANY_INFO } from '../../lib/constants'
import { STOCK_IMAGES } from '../../lib/images'

export default function ShortAbout() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in-left">
            <div className="space-y-6">
              <div className="inline-block">
                <div className="w-12 h-1 bg-brand-secondary rounded-full mb-4"></div>
                <h2 className="text-3xl lg:text-4xl font-bold text-brand-primary font-playfair leading-tight">
                  Crafting Excellence Since 1998
                </h2>
              </div>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                From our manufacturing base in Faisalabad, Pakistan, we have grown from a small 
                operation to a globally recognized manufacturer. Every thread we weave carries 
                our commitment to quality, sustainability, and building lasting partnerships 
                across continents.
              </p>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-primary">{COMPANY_INFO.experience}</div>
                  <div className="text-sm text-gray-600 font-medium">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-primary">50+</div>
                  <div className="text-sm text-gray-600 font-medium">Countries Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-primary">1000+</div>
                  <div className="text-sm text-gray-600 font-medium">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="animate-fade-in-right">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={STOCK_IMAGES.factory}
                  alt="Textiles S.A Manufacturing Facility"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-2xl border border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">T</span>
                  </div>
                  <div>
                    <div className="font-semibold text-brand-primary">ISO Certified</div>
                    <div className="text-sm text-gray-600">Quality Assured</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
