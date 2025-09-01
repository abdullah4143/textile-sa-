import { Globe, Users, Truck, Award } from 'lucide-react'
import { COMPANY_STATS } from '../../lib/constants'
import SectionHeading from '../SectionHeading'

const globalStats = [
  {
    icon: Globe,
    number: '50+',
    label: 'Countries Served',
    description: 'Worldwide distribution network',
  },
  {
    icon: Users,
    number: '1000+',
    label: 'Happy Clients',
    description: 'Satisfied customers globally',
  },
  {
    icon: Truck,
    number: '99%',
    label: 'On-Time Delivery',
    description: 'Reliable shipping worldwide',
  },
  {
    icon: Award,
    number: '15+',
    label: 'Industry Awards',
    description: 'Recognition for excellence',
  },
]

const regions = [
  {
    name: 'North America',
    countries: ['USA', 'Canada', 'Mexico'],
    highlight: 'Our largest export market',
  },
  {
    name: 'Europe',
    countries: ['UK', 'Germany', 'France', 'Italy'],
    highlight: 'Premium quality focus',
  },
  {
    name: 'Asia Pacific',
    countries: ['Australia', 'Japan', 'Singapore'],
    highlight: 'Growing partnerships',
  },
  {
    name: 'Middle East',
    countries: ['UAE', 'Saudi Arabia', 'Qatar'],
    highlight: 'Regional expansion',
  },
]

export default function GlobalReach() {
  return (
    <section className="section-background py-20">
      <div className="section-container">
        <SectionHeading
          title="Global Reach"
          subtitle="Connecting Continents Through Quality"
          description="From our manufacturing base in Pakistan, we deliver premium textiles to customers worldwide, building lasting partnerships across continents."
          centered={true}
        />

        {/* Global Statistics */}
        <div className="animate-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 mb-16">
          {globalStats.map((stat, index) => {
            const IconComponent = stat.icon
            
            return (
              <div key={index} className="animate-card hover-lift card text-center group">
                <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-primary/20 transition-colors duration-300">
                  <IconComponent className="w-8 h-8 text-brand-primary" />
                </div>
                <div className="text-3xl font-bold text-brand-primary mb-2">
                  {stat.number}
                </div>
                <h3 className="text-subheading font-semibold mb-2">
                  {stat.label}
                </h3>
                <p className="text-caption text-sm">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Regional Presence */}
        <div className="animate-section">
          <h3 className="text-2xl font-bold text-center text-text-primary mb-12">
            Our Regional Presence
          </h3>
          
          <div className="animate-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regions.map((region, index) => (
              <div key={index} className="animate-card hover-lift bg-white rounded-2xl p-6 border border-neutral-200 group">
                <h4 className="text-lg font-semibold text-brand-primary mb-3 group-hover:text-brand-secondary transition-colors duration-300">
                  {region.name}
                </h4>
                <ul className="text-sm text-text-secondary mb-3 space-y-1">
                  {region.countries.map((country, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-brand-secondary rounded-full mr-2" />
                      {country}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-caption italic">
                  {region.highlight}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* World Map Visual (Simplified) */}
        <div className="animate-section mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-200">
            <div className="w-full h-64 bg-gradient-to-r from-brand-primary/5 to-brand-secondary/5 rounded-xl flex items-center justify-center border border-neutral-100">
              <div className="text-center">
                <Globe className="w-16 h-16 text-brand-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-text-primary mb-2">
                  Worldwide Distribution Network
                </h4>
                <p className="text-text-secondary">
                  Serving customers across 6 continents with reliable logistics and support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}