import Image from 'next/image'
import { STOCK_IMAGES } from '../../lib/images'

const galleryImages = [
  {
    id: 1,
    src: STOCK_IMAGES.bedding,
    alt: 'Premium Bedding Collection',
    height: 'h-80'
  },
  {
    id: 2,
    src: STOCK_IMAGES.towels,
    alt: 'Luxury Terry Towels',
    height: 'h-96'
  },
  {
    id: 3,
    src: STOCK_IMAGES.curtains,
    alt: 'Elegant Curtains',
    height: 'h-72'
  },
  {
    id: 4,
    src: STOCK_IMAGES.factory,
    alt: 'Manufacturing Excellence',
    height: 'h-88'
  },
  {
    id: 5,
    src: STOCK_IMAGES.hotel,
    alt: 'Hotel Linen Collection',
    height: 'h-84'
  },
  {
    id: 6,
    src: STOCK_IMAGES.fabric1,
    alt: 'Premium Fabrics',
    height: 'h-76'
  },
  {
    id: 7,
    src: STOCK_IMAGES.cotton,
    alt: 'Organic Cotton',
    height: 'h-92'
  },
  {
    id: 8,
    src: STOCK_IMAGES.team,
    alt: 'Expert Craftsmanship',
    height: 'h-80'
  }
]

export default function MinimalGallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block">
            <div className="w-12 h-1 bg-brand-secondary rounded-full mx-auto mb-4"></div>
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-primary font-playfair mb-4">
              Quality in Every Detail
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A glimpse into our world of premium textiles and manufacturing excellence
            </p>
          </div>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`break-inside-avoid animate-fade-in-scroll group cursor-pointer`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
                <div className={`relative ${image.height} w-full`}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:brightness-110 transition-all duration-500"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {image.alt}
                      </h3>
                      <p className="text-white/80 text-sm">
                        Premium Quality Textiles
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery CTA */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="inline-flex flex-col items-center space-y-4">
            <p className="text-gray-600 text-lg">
              Ready to experience premium quality?
            </p>
            <div className="w-16 h-1 bg-brand-secondary rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
