import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

export default function CTABanner() {
  return (
    <section id="contact" className="bg-dark-primary px-4 sm:px-8 lg:px-16 py-20 lg:py-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.2] text-white">
              Secure Your New Address
              <br />
              <span className="text-gold italic">at Pristina Township</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-text-muted-dark max-w-md">
              Connect with us today and inquire about your future residence inside the township.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a
                href="https://www.messenger.com/t/817172248645118"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1.5px] font-semibold px-8 py-4 transition-all duration-300 hover:bg-gold-hover"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
                </svg>
                Message Us on Messenger
              </a>
              <a
                href="tel:09778444204"
                className="inline-flex items-center justify-center gap-2 border border-dark-border text-text-muted-dark text-[11px] uppercase tracking-[1px] font-medium px-8 py-4 transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                Call Us
              </a>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <Image
                src="/images/developer-badge.png"
                alt="Cebu Landmasters"
                width={80}
                height={56}
                className="object-contain"
              />
              <div>
                <div className="text-xs text-text-muted-dark">Developed by</div>
                <div className="text-sm font-medium text-white">Cebu Landmasters, Inc.</div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-[500px] overflow-hidden ">
              <Image
                src="/images/promo-3.webp"
                alt="North Grove Promotion"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/60 to-transparent" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
