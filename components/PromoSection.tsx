import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

export default function PromoSection() {
  return (
    <section className="bg-brand-warm px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <div className="text-text-light text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Promo
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-text-light">
              Sundown Socials
            </h2>
            <p className="mt-4 text-sm text-text-muted-light max-w-xl mx-auto">
              Exclusive offers and events at Pristina Town. Don&apos;t miss out on this limited opportunity.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[1, 2, 3].map(i => (
            <ScrollReveal key={i} delay={(i - 1) * 150}>
              <div className="relative aspect-[3/4] overflow-hidden group">
                <Image
                  src={`/images/promo-${i}.webp`}
                  alt={`Promo ${i}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-text-light text-text-light text-[11px] uppercase tracking-[1px] font-medium px-7 py-[14px] transition-all duration-300 hover:bg-text-light hover:text-white"
            >
              Inquire About Promo
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
