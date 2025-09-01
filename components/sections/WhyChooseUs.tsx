import { Shield, Clock, Leaf, Globe, Award, Users } from 'lucide-react'
import { WHY_CHOOSE_US } from '../../lib/constants'
import SectionHeading from '../SectionHeading'

const iconMap = {
  'shield-check': Shield,
  'clock': Clock,
  'leaf': Leaf,
  'globe': Globe,
  'lightbulb': Award,
  'heart': Users,
}

export default function WhyChooseUs() {
  return (
    <section className="section-white py-20">
      <div className="section-container">
        <SectionHeading
          title="Why Choose Textiles S.A"
          subtitle="Excellence in Every Thread"
          description="With decades of experience and unwavering commitment to quality, we deliver textile solutions that exceed expectations."
          centered={true}
        />

        <div className="animate-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {WHY_CHOOSE_US.map((item, index) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap] || Award
            
            return (
              <div key={index} className="animate-card hover-lift card text-center group">
                <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-primary/20 transition-colors duration-300">
                  <IconComponent className="w-8 h-8 text-brand-primary" />
                </div>
                <h3 className="text-subheading text-xl mb-4 group-hover:text-brand-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-body leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="animate-cta text-center mt-12">
          <div className="inline-flex gap-4">
            <button className="btn-primary hover-scale">
              Learn More About Us
            </button>
            <button className="btn-outline-primary hover-scale">
              View Our Process
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}