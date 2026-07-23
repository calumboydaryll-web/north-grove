import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

const locations = [
  { dist: '1.3 km', name: 'Cebu International School' },
  { dist: '1.5 km', name: 'Tabor Hills' },
  { dist: '1.5 km', name: 'Maria Montessori International School' },
  { dist: '1.6 km', name: 'Robinsons Supermarket & Talamban Time Square' },
  { dist: '1.70 km', name: 'Cebu North General Hospital' },
  { dist: '1.71 km', name: 'San Isidro Parish Church' },
  { dist: '2.5 km', name: 'Gaisano grand Talamban' },
  { dist: '2.9 km', name: 'Sacred Heart Ateneo De Cebu' },
  { dist: '3.3 km', name: "D' Family Park" },
  { dist: '3.6 km', name: 'University of San Carlos - Talamban Campus' },
]

export default function Process() {
  return (
    <section id="location" className="bg-brand-warm px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal>
            <div className="text-text-light text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Location
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[38px] leading-[1.2] text-text-light mb-5">
              Access to Key Locations
            </h2>
            <p className="text-sm leading-relaxed text-text-muted-light mb-8">
              <strong>North Grove</strong> is integrated within the prestigious Pristina Town, an emerging township development located in a prime address that aims to build distinctive high-quality communities offering lasting value.
            </p>

            <div className="space-y-2.5">
              {locations.map(loc => (
                <div key={loc.name} className="flex items-baseline gap-3 text-sm">
                  <span className="text-gold font-semibold text-xs whitespace-nowrap min-w-[52px]">{loc.dist}</span>
                  <span className="text-text-muted-light">{loc.name}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-[700px] overflow-hidden">
              <Image
                src="/images/location-map.jpg"
                alt="North Grove at Pristina Town Location Map"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
