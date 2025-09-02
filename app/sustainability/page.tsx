import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Leaf, Recycle, Droplets, Sun, Users, Globe } from 'lucide-react'
import SectionHeading from '../../components/SectionHeading'
import AnimationWrapper from '../../components/AnimationWrapper'
import { STOCK_IMAGES } from '../../lib/images'

export const metadata: Metadata = {
  title: 'Sustainability | Textiles S.A - Eco-Friendly Textile Manufacturing',
  description: 'Discover our commitment to sustainable textile manufacturing through eco-friendly processes, renewable energy, and responsible sourcing practices.',
}

const sustainabilityInitiatives = [
  {
    icon: Leaf,
    title: 'Organic Materials',
    description: 'We source GOTS-certified organic cotton and sustainable fibers from verified suppliers.',
    stats: '80% Organic Materials',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Droplets,
    title: 'Water Conservation',
    description: 'Advanced water recycling systems reduce consumption by 60% compared to industry standards.',
    stats: '60% Water Savings',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: Sun,
    title: 'Renewable Energy',
    description: 'Solar panels and wind energy power 70% of our manufacturing operations.',
    stats: '70% Clean Energy',
    color: 'bg-yellow-100 text-yellow-600'
  },
  {
    icon: Recycle,
    title: 'Waste Reduction',
    description: 'Zero-waste-to-landfill policy with 95% of production waste recycled or repurposed.',
    stats: '95% Waste Recycled',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    icon: Users,
    title: 'Fair Labor',
    description: 'Ethical working conditions and fair wages for all employees across our supply chain.',
    stats: '500+ Fair Jobs',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    icon: Globe,
    title: 'Carbon Neutral',
    description: 'Committed to achieving carbon neutrality by 2030 through comprehensive emission reduction.',
    stats: '2030 Target',
    color: 'bg-teal-100 text-teal-600'
  }
]

const certifications = [
  {
    name: 'GOTS Certified',
    description: 'Global Organic Textile Standard for organic fiber products',
    logo: 'gots-logo'
  },
  {
    name: 'OEKO-TEX Standard 100',
    description: 'Tested for harmful substances and certified safe',
    logo: 'oeko-tex-logo'
  },
  {
    name: 'BCI Better Cotton',
    description: 'Promoting better standards in cotton farming',
    logo: 'bci-logo'
  },
  {
    name: 'ISO 14001',
    description: 'Environmental Management System certification',
    logo: 'iso-logo'
  }
]

export default function SustainabilityPage() {
  return (
    <AnimationWrapper>
      <div className="pt-20 overflow-hidden">
        {/* Hero Section */}
        <section 
          className="animate-hero relative py-24 lg:py-32 bg-cover bg-center"
          style={{
            backgroundImage: `url(${STOCK_IMAGES.sustainability})`,
          }}
        >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair font-bold text-5xl lg:text-6xl xl:text-7xl text-white mb-6">
            Sustainability
          </h1>
          <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
            Building a Better Tomorrow Through Responsible Manufacturing
          </p>
          <Link
            href="#initiatives"
            className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
          >
            Explore Our Initiatives
          </Link>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading
              title="Our Sustainability Mission"
              subtitle="Commitment to the Planet"
              description="We believe in creating beautiful textiles while preserving our planet for future generations. Our comprehensive sustainability program addresses every aspect of our operations."
              centered
            />
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-green-50 p-8 rounded-2xl">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Environmental</h3>
                <p className="text-gray-600">Minimizing our environmental impact through sustainable practices and clean technologies.</p>
              </div>
              
              <div className="bg-blue-50 p-8 rounded-2xl">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Social</h3>
                <p className="text-gray-600">Ensuring fair labor practices and supporting our communities throughout our supply chain.</p>
              </div>
              
              <div className="bg-purple-50 p-8 rounded-2xl">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Economic</h3>
                <p className="text-gray-600">Creating long-term value while maintaining sustainable business practices and profitability.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Initiatives */}
      <section id="initiatives" className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Green Initiatives"
            subtitle="Taking Action"
            description="Comprehensive sustainability programs that make a real difference"
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {sustainabilityInitiatives.map((initiative, index) => {
              const IconComponent = initiative.icon
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className={`w-16 h-16 ${initiative.color} rounded-xl flex items-center justify-center mb-6`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {initiative.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {initiative.description}
                  </p>
                  
                  <div className="text-2xl font-bold text-green-600">
                    {initiative.stats}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                title="Sustainable Manufacturing Process"
                subtitle="How We Do It"
                description="Every step of our manufacturing process is designed with sustainability in mind, from raw material sourcing to final product delivery."
              />
              
              <div className="mt-8 space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Responsible Sourcing</h4>
                    <p className="text-gray-600 text-sm">Partnering with certified suppliers who share our commitment to environmental and social responsibility.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Clean Production</h4>
                    <p className="text-gray-600 text-sm">Using renewable energy, water recycling systems, and eco-friendly dyes and chemicals.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Waste Minimization</h4>
                    <p className="text-gray-600 text-sm">Implementing circular economy principles to minimize waste and maximize resource efficiency.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 font-semibold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Sustainable Packaging</h4>
                    <p className="text-gray-600 text-sm">Using biodegradable and recyclable packaging materials for all our products.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src={STOCK_IMAGES.organic}
                alt="Sustainable manufacturing process"
                className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Certifications"
            subtitle="Verified Excellence"
            description="Third-party certifications that validate our commitment to sustainability and quality"
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-gray-600">{cert.name.charAt(0)}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{cert.name}</h3>
                <p className="text-gray-600 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals and Timeline */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="2030 Sustainability Goals"
            subtitle="Our Roadmap"
            description="Ambitious targets that guide our journey toward a more sustainable future"
            centered
          />
          
          <div className="max-w-4xl mx-auto mt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-green-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-green-600 mb-4">2025 Targets</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">100% renewable energy</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">50% reduction in water usage</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">Zero waste to landfill</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-blue-600 mb-4">2030 Vision</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">Carbon neutral operations</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">Circular supply chain</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">100% sustainable materials</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-green-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-white mb-6">
            Join Our Sustainable Journey
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Partner with us to create beautiful textiles while making a positive 
            impact on our planet and communities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Partner With Us
            </Link>
            <Link
              href="/products"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-600 transition-colors"
            >
              Sustainable Products
            </Link>
          </div>
        </div>
      </section>
      </div>
    </AnimationWrapper>
  )
}