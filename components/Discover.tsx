import ScrollReveal from './ScrollReveal'

export default function Discover() {
  return (
    <section id="about" className="bg-brand-olive px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-white/70 text-[11px] uppercase tracking-[2.5px] font-medium mb-4">
              Discover Pristina Town
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-white mb-6">
              Cebu&apos;s Next Prime Urban Destination
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-text-muted-dark max-w-2xl mx-auto">
              Pristina Town is a master-planned township in Brgy. Bacayan, near Talamban, Cebu City, thoughtfully designed to offer a balanced lifestyle of convenience, nature, and growth. This emerging community combines residential, commercial, and lifestyle spaces with wide open areas, future developments, and essential establishments nearby — including schools, hospitals, and shopping centers.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
