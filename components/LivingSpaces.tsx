import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

export default function LivingSpaces() {
  return (
    <section id="units" className="bg-brand-warm px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-text-light text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Units &amp; Pricing
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-text-light">
              Living Spaces
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-text-muted-light">
              Choose from smartly designed Studio and 1-Bedroom units, perfect for individuals, couples, or investors seeking comfort and convenience.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ScrollReveal>
            <div className="group relative overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/studio.webp"
                  alt="Studio Unit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/80 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="text-gold text-[10px] uppercase tracking-[2px] font-medium mb-1">North Grove at Pristina Town</div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white mb-1">Studio</h3>
                <p className="text-xs text-text-muted-dark mb-4">Studio Units Available</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.messenger.com/t/817172248645118"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1px] font-semibold px-5 py-3 transition-all duration-300 hover:bg-gold-hover"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
                    </svg>
                    Message Us on Messenger
                  </a>
                  <a
                    href="tel:09778444204"
                    className="inline-flex items-center gap-2 border border-dark-border text-text-muted-dark text-[11px] uppercase tracking-[1px] font-medium px-5 py-3 transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="group relative overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/one-bedroom.webp"
                  alt="1-Bedroom Merged Unit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/80 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="text-gold text-[10px] uppercase tracking-[2px] font-medium mb-1">North Grove at Pristina Town</div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white mb-1">1-Bedroom Merged Unit</h3>
                <p className="text-xs text-text-muted-dark mb-4">Combinable Units Available</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.messenger.com/t/817172248645118"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1px] font-semibold px-5 py-3 transition-all duration-300 hover:bg-gold-hover"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
                    </svg>
                    Message Us on Messenger
                  </a>
                  <a
                    href="tel:09778444204"
                    className="inline-flex items-center gap-2 border border-dark-border text-text-muted-dark text-[11px] uppercase tracking-[1px] font-medium px-5 py-3 transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
