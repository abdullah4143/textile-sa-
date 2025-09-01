import Link from 'next/link'
import { ArrowRight, Zap, Grid3X3, Droplets, CheckCircle } from 'lucide-react'
import { PROCESS_STEPS } from '../../lib/constants'

const iconMap = {
  'yarn': Zap,
  'weaving': Grid3X3,
  'dyeing': Droplets,
  'stitching': CheckCircle,
}

export default function ProcessRibbon() {
  return (
    <section className="py-16 bg-gradient-to-r from-brand-primary to-brand-primary/90 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-repeat" 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 30c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12 12-5.373 12-12zM24 30c0 3.314 2.686 6 6 6s6-2.686 6-6-2.686-6-6-6-6 2.686-6 6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               backgroundSize: '60px 60px'
             }} 
        />
      </div>

      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Our Manufacturing Process
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            From raw materials to finished products, our streamlined process ensures quality at every step
          </p>
        </div>

        <div className="animate-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {PROCESS_STEPS.map((step, index) => {
            const IconComponent = iconMap[step.icon as keyof typeof iconMap] || CheckCircle
            
            return (
              <div key={index} className="animate-card hover-lift relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                  <div className="w-12 h-12 bg-brand-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="w-8 h-8 bg-brand-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-sm">
                    {step.step}
                  </div>
                  <h3 className="text-white font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {/* Connector Arrow */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-brand-secondary">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="animate-cta text-center">
          <Link href="/process">
            <button className="btn-secondary hover-scale">
              Learn More About Our Process
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}