'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const testimonials = [
  {
    quote: 'Secure your investment at the early stages of this promising township. As new developments rise, property values are expected to appreciate significantly.',
    author: 'Capital Appreciation',
    role: 'Investment Growth',
    src: '/gallery/Picture1.webp',
  },
  {
    quote: 'Experience the ease of city living with a retail podium, including a supermarket and fresh, exciting retail spaces designed for your daily needs.',
    author: 'Urban Convenience',
    role: 'City Living',
    src: '/gallery/Picture3.webp',
  },
  {
    quote: 'Live in harmony with lush, natural surroundings. Lumina and Terra offer a serene and refreshing escape from the busy city.',
    author: 'Nature Inspired Living',
    role: 'Sustainable Design',
    src: '/gallery/Picture4.webp',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const t = testimonials[active]

  return (
    <section className="relative bg-dark-primary py-24 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 transition-opacity duration-1000">
        <Image
          src={t.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
          quality={95}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-dark-primary via-dark-primary/95 to-dark-primary/80" />

      <div className="relative z-10 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <svg className="w-10 h-10 text-gold/40 mx-auto mb-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
          </svg>

          <p className="font-serif text-xl lg:text-2xl leading-relaxed text-white/90 mb-8">
            &ldquo;{t.quote}&rdquo;
          </p>

          <div className="font-serif text-lg text-gold">{t.author}</div>
          <div className="text-xs text-text-muted-dark mt-1">{t.role}</div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="relative flex items-center justify-center w-11 h-11"
              >
                <span className={`absolute w-3.5 h-3.5 transition-all duration-500 ${
                  i === active ? 'bg-gold w-6' : 'bg-dark-border'
                }`} />
              </button>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-dark-border/50">
            <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-4">
              Ready to Choose Your Tower?
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://www.messenger.com/t/817172248645118"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1.5px] font-semibold px-8 py-[14px] transition-all duration-300 hover:bg-gold-hover"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
                </svg>
                Message Us on Messenger
              </a>
              <a
                href="https://wa.me/639778444204"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-dark-border text-text-muted-dark text-[11px] uppercase tracking-[1px] font-medium px-8 py-[14px] transition-all duration-300 hover:border-gold hover:text-gold"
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
                className="inline-flex items-center gap-2 border border-dark-border text-text-muted-dark text-[11px] uppercase tracking-[1px] font-medium px-8 py-[14px] transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.398.002C5.322.002.025 5.208 0 11.198c-.013 2.82 1.09 5.473 3.05 7.467l-.002 4.582 4.192-2.313a11.662 11.662 0 004.13.764c6.004 0 11.368-5.1 11.38-11.219.002-5.96-4.977-10.666-11.352-10.477z" />
                </svg>
                Viber
              </a>
              <a
                href="tel:09778444204"
                className="inline-flex items-center gap-2 border border-dark-border text-text-muted-dark text-[11px] uppercase tracking-[1px] font-medium px-8 py-[14px] transition-all duration-300 hover:border-gold hover:text-gold"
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
    </section>
  )
}
