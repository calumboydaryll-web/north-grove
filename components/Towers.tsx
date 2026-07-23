'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import ScrollReveal from './ScrollReveal'
import ImageLightbox from './ImageLightbox'

interface CounterProps {
  end: number
  suffix?: string
  duration?: number
}

function Counter({ end, suffix = '', duration = 80 }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          observer.unobserve(el)
          const increment = Math.ceil(end / (1000 / duration))
          const interval = setInterval(() => {
            setCount(prev => {
              const next = prev + increment
              if (next >= end) {
                clearInterval(interval)
                return end
              }
              return next
            })
          }, duration)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const lumina = {
  title: 'Lumina Tower',
  subtitle: 'Tower 1',
  desc: 'Expansive green space, lower floor density and exclusive premier garden amenities. Design takes inspiration from the light coastal palette and the sweeping forms that are created when light meets waters.',
  specs: [
    { label: 'GFA', value: 19393.87, suffix: ' sqm', decimals: true },
    { label: 'Floors', value: 12, suffix: '' },
    { label: 'Units', value: 386, suffix: '' },
    { label: 'Parking', value: 87, suffix: '' },
  ],
  units: [
    { name: 'Studio', area: '24.00 sqm', price: '₱5.5M', monthly: '₱9.1K/mo' },
    { name: '1-Bedroom', area: '32.51–35.14 sqm', price: '₱7M', monthly: '₱11.5K/mo' },
  ],
}

const terra = {
  title: 'Terra Tower',
  subtitle: 'Tower 2',
  desc: 'Has a vibrant and active vibe. Design is influenced from the tone of the forest, protected landscapes and replicates the natural rigid forms of the abundant natures-capes.',
  specs: [
    { label: 'GFA', value: 23147.24, suffix: ' sqm', decimals: true },
    { label: 'Floors', value: 16, suffix: '' },
    { label: 'Units', value: 643, suffix: '' },
    { label: 'Parking', value: 100, suffix: '' },
  ],
  units: [
    { name: 'Studio', area: '22.75–25.38 sqm', price: '₱3.5M', monthly: '₱5.9K/mo' },
  ],
}

function TowerCard({ tower, index, onImageClick }: { tower: typeof lumina; index: number; onImageClick: () => void }) {
  return (
    <ScrollReveal delay={index * 200}>
      <div className="group bg-dark-card border border-dark-border overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 h-full flex flex-col">
        <div className="relative aspect-video overflow-hidden shrink-0 cursor-pointer" onClick={onImageClick}>
          <Image
            src="/other-images/north-grove.png"
            alt={tower.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition: index === 0 ? '25% center' : '75% center' }}
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/90 via-dark-primary/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="text-gold text-[10px] uppercase tracking-[2px] font-medium mb-1">{tower.subtitle}</div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white">{tower.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col flex-1">
          <p className="text-xs leading-relaxed text-text-muted-dark">{tower.desc}</p>

          <div className="grid grid-cols-4 gap-4 mt-6">
            {tower.specs.map(spec => (
              <div key={spec.label} className="text-center">
                <div className="font-serif text-lg sm:text-xl text-gold">
                  <Counter end={spec.value} suffix={spec.suffix} />
                </div>
                <div className="text-[10px] uppercase tracking-[1px] text-text-muted-dark mt-1">{spec.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-3 mt-6 border-t border-dark-border">
            {tower.units.map(unit => (
              <div key={unit.name} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-white">{unit.name}</div>
                  <div className="text-[11px] text-text-muted-dark">{unit.area}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gold">{unit.price}</div>
                  <div className="text-[11px] text-text-muted-dark">{unit.monthly}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6 space-y-3">
            <div className="flex flex-wrap gap-2">
              <a
                href="https://www.messenger.com/t/817172248645118"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-gold text-[#0E1217] text-[10px] uppercase tracking-[1px] font-semibold px-4 py-[10px] transition-all duration-300 hover:bg-gold-hover"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
                </svg>
                Messenger
              </a>
              <a
                href="https://wa.me/639778444204"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-dark-border text-text-muted-dark text-[10px] uppercase tracking-[1px] font-medium px-4 py-[10px] transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <a
                href="viber://chat?number=%2B639778444204"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-dark-border text-text-muted-dark text-[10px] uppercase tracking-[1px] font-medium px-4 py-[10px] transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.398.002C5.322.002.025 5.208 0 11.198c-.013 2.82 1.09 5.473 3.05 7.467l-.002 4.582 4.192-2.313a11.662 11.662 0 004.13.764c6.004 0 11.368-5.1 11.38-11.219.002-5.96-4.977-10.666-11.352-10.477z" />
                </svg>
                Viber
              </a>
              <a
                href="tel:09778444204"
                className="inline-flex items-center gap-1.5 border border-dark-border text-text-muted-dark text-[10px] uppercase tracking-[1px] font-medium px-4 py-[10px] transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                Call
              </a>
            </div>

            <a
              href="/towers"
              className="inline-flex items-center justify-center w-full gap-2 border border-gold text-gold text-[11px] uppercase tracking-[1.5px] font-semibold px-5 py-[12px] transition-all duration-300 hover:bg-gold hover:text-[#0E1217]"
            >
              Learn More About {tower.title.split(' ')[0]} Tower
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function Towers() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  return (
    <section id="towers" className="bg-brand-warm px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-text-light text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Two Towers
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-text-light">
              Towers at North Grove
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-text-muted-light">
              Two distinctive towers, each with its own character and design philosophy — find the one that speaks to you.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <TowerCard tower={lumina} index={0} onImageClick={() => setLightbox({ src: '/other-images/north-grove.png', alt: 'Lumina Tower' })} />
          <TowerCard tower={terra} index={1} onImageClick={() => setLightbox({ src: '/other-images/north-grove.png', alt: 'Terra Tower' })} />
        </div>
      </div>

      {lightbox && (
        <ImageLightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
      )}
    </section>
  )
}
