import Image from 'next/image'
import StatsBar from './StatsBar'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col scroll-mt-0">
      <div className="absolute inset-0 z-0">
        <Image
          src="/gallery/gallery-4.webp"
          alt="Life at Pristina Town"
          fill
  sizes="100vw"
  className="object-cover object-center"
  priority
  quality={95}
  style={{ objectPosition: '65% center' }}
        />
      </div>

      <div className="absolute inset-0 z-10 bg-gradient-to-r from-dark-primary via-dark-primary/70 to-dark-primary/50" />

      <div className="relative z-20 flex flex-col flex-1 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto w-full pt-24 pb-20 sm:pb-40">
        <div className="flex flex-1 items-center">
          <div className="max-w-[540px]">
            <div className="flex items-start gap-6">
              <div className="flex flex-col items-center gap-1.5 pt-1">
                <span className="w-2 h-2 bg-gold" />
                <span className="w-px flex-1 min-h-[180px] border-l border-dashed border-gold/40" />
                <span className="w-2 h-2 bg-gold" />
              </div>
              <div>
                <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-4">
                  Cebu&apos;s Premier Township
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.15] text-white font-normal">
                  The Emerging{' '}
                  <span className="text-gold italic">Premier</span>
                  <br />
                  Township in Cebu City
                </h1>
                <p className="mt-6 text-[15px] leading-relaxed text-text-muted-dark max-w-lg" style={{ lineHeight: '1.6' }}>
                  Fully integrated. Designed with sustainability, smart design features and the highest standard of livability.
                </p>
                <div className="flex flex-wrap gap-3 mt-9" style={{ marginTop: '36px' }}>
                  <a
                    href="https://www.messenger.com/t/817172248645118"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1.5px] font-semibold px-8 py-[17px] transition-all duration-300 hover:bg-gold-hover"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
                    </svg>
                    Message Us on Messenger
                  </a>
                  <a
                    href="tel:09778444204"
                    className="inline-flex items-center gap-2 border border-white/20 text-text-muted-dark text-[11px] uppercase tracking-[1.5px] font-medium px-8 py-[17px] transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    Call Us
                  </a>
                  <a
                    href="https://wa.me/639778444204"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 text-text-muted-dark text-[11px] uppercase tracking-[1.5px] font-medium px-8 py-[17px] transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp
                  </a>
                  <a
                    href="viber://chat?number=%2B639778444204"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 text-text-muted-dark text-[11px] uppercase tracking-[1.5px] font-medium px-8 py-[17px] transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.398.002C5.322.002.025 5.208 0 11.198c-.013 2.82 1.09 5.473 3.05 7.467l-.002 4.582 4.192-2.313a11.662 11.662 0 004.13.764c6.004 0 11.368-5.1 11.38-11.219.002-5.96-4.977-10.666-11.352-10.477z" />
                    </svg>
                    Viber
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StatsBar />
    </section>
  )
}
