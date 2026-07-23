'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const testimonials = [
  {
    quote: 'Secure your investment at the early stages of this promising township. As new developments rise, property values are expected to appreciate significantly.',
    author: 'Capital Appreciation',
    role: 'Investment Growth',
    src: '/images/gallery-4.webp',
  },
  {
    quote: 'Developed by Cebu Landmasters, Inc., a multi-awarded Number 1 developer in the Visayas and Mindanao. Trust in a legacy of excellence.',
    author: 'Reliable Developer',
    role: 'Cebu Landmasters, Inc.',
    src: '/images/gallery-5.webp',
  },
  {
    quote: 'Experience the ease of city living with a retail podium, including a supermarket and fresh, exciting retail spaces designed for your daily needs.',
    author: 'Urban Convenience',
    role: 'City Living',
    src: '/images/gallery-6.webp',
  },
  {
    quote: 'Live in harmony with lush, natural surroundings. Lumina and Terra offer a serene and refreshing escape from the busy city.',
    author: 'Nature Inspired Living',
    role: 'Sustainable Design',
    src: '/images/gallery-7.webp',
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
      {testimonials.map((testimonial, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === active ? 'opacity-20' : 'opacity-0'
          }`}
        >
          <Image
            src={testimonial.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}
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
                className="relative flex items-center justify-center w-6 h-6"
              >
                <span className={`absolute w-3.5 h-3.5 transition-all duration-500 ${
                  i === active ? 'bg-gold w-6' : 'bg-dark-border'
                }`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
