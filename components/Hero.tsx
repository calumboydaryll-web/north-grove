import Image from 'next/image'
import StatsBar from './StatsBar'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col scroll-mt-0">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gallery-4.webp"
          alt="Life at Pristina Town"
          fill
          sizes="100vw"
          className="object-cover object-center"
          preload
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
