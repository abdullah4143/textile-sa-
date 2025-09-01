import { COMPANY_INFO, WHY_CHOOSE_US } from '../../lib/constants'
import Button from '../Button'
import SectionHeading from '../SectionHeading'

export default function AboutPreview() {
  return (
    <section className="section-white py-20">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <SectionHeading 
              title="About Textiles S.A" 
              subtitle="Crafting Excellence Since 1998"
              centered={false}
            />
            
            <p className="text-body text-lg leading-relaxed">
              Since {COMPANY_INFO.founded}, we have been weaving trust and quality into every thread,
              building lasting relationships with customers worldwide. Located in Faisalabad, Pakistan,
              we have grown from a small operation to a globally recognized manufacturer.
            </p>
            
            <p className="text-body leading-relaxed">
              {COMPANY_INFO.description}
            </p>
            
            {/* Key Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6">
              {WHY_CHOOSE_US.slice(0, 4).map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-brand-primary mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-subheading text-sm font-semibold mb-1">
                      {item.title}
                    </h4>
                    <p className="text-caption text-sm">
                      {item.description.substring(0, 60)}...
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex gap-4">
              <Button variant="primary">
                Learn More About Us
              </Button>
              <Button variant="outline-primary">
                View Our Process
              </Button>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square bg-brand-background rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">T</span>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-heading text-2xl text-brand-primary font-bold">
                        {COMPANY_INFO.experience}
                      </div>
                      <div className="text-caption">Years Experience</div>
                    </div>
                    <div>
                      <div className="text-heading text-2xl text-brand-primary font-bold">
                        {COMPANY_INFO.employees}
                      </div>
                      <div className="text-caption">Team Members</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-heading text-2xl text-brand-primary font-bold">50+</div>
                    <div className="text-caption">Countries Served</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-secondary rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-brand-primary rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
