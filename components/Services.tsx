import ScrollReveal from './ScrollReveal'

const services = [
  {
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    title: 'Residences',
    desc: 'Two distinctive towers—LUMINA (Tower 1) and TERRA (Tower 2)—with sustainable features, smart design innovations, and the highest standards of comfort.',
  },
  {
    icon: 'M21 21V7a2 2 0 00-2-2H5a2 2 0 00-2 2v14m18 0H3m18 0h2M3 21H1m16-14v10M8 7v10m4-10v10',
    title: 'Commercial',
    desc: 'Podium Type Retail Area with an expansive 1,800 sqm Supermarket Area and 1,908 sqm potential space for fresh concepts.',
  },
  {
    icon: 'M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
    title: 'Institutional',
    desc: 'Educational institutions integrated within the community, providing convenient access to quality learning opportunities close to home.',
  },
  {
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    title: 'Transport Hub',
    desc: 'A dedicated transport hub with convenient access to public transportation, making daily commutes and travel around Cebu City more efficient.',
  },
  {
    icon: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5',
    title: 'Parks',
    desc: 'Generous green spaces with pocket parks throughout the township and preserved native trees for a refreshing, sustainable environment.',
  },
  {
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Complete Amenities',
    desc: 'Clubhouse, swimming pools, fitness gym, game room, kids\' play area, yoga and meditation spaces, sky gardens, and multipurpose decks.',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-dark-primary px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Township Components
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[38px] leading-[1.2] text-white">
              Pristina Town Components
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-text-muted-dark">
              A master-planned community with thoughtfully integrated residential, commercial, and lifestyle spaces.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={(i % 3) * 100}>
              <div className="group bg-dark-card border border-dark-border px-5 py-8 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 h-full flex flex-col items-center">
                <svg className="w-8 h-8 text-gold mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={service.icon} />
                </svg>
                <h3 className="font-serif text-lg text-white mb-2">{service.title}</h3>
                <p className="text-xs leading-relaxed text-text-muted-dark">{service.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
