'use client'

import { useState } from 'react'
import Image from 'next/image'
import ScrollReveal from './ScrollReveal'
import ImageLightbox from './ImageLightbox'

export default function NorthGroveShowcase() {
  const [showLightbox, setShowLightbox] = useState(false)
  return (
    <section id="north-grove" className="bg-brand-warm px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal>
            <div className="text-text-light text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              North Grove
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-text-light mb-6">
              A Private Sanctuary in the Heart of the Township
            </h2>
            <p className="text-sm leading-relaxed text-text-muted-light mb-6">
              At the heart of the township is <strong>North Grove</strong> Residential Condominium. But more than a residence, North Grove is a private sanctuary. Here, every day is an invitation to embrace an elevated lifestyle distinguished by comfort, exclusivity, and value.
            </p>
            <ul className="space-y-3">
              {[
                { label: 'Two Distinctive Towers', desc: 'Lumina (Tower 1) and Terra (Tower 2)' },
                { label: 'Sustainable Features', desc: 'Smart design innovations for modern living' },
                { label: 'Highest Standards', desc: 'Uncompromising quality in every detail' },
              ].map(item => (
                <li key={item.label} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-text-light shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <div>
                    <div className="text-sm font-semibold text-text-light">{item.label}</div>
                    <div className="text-xs text-text-muted-light">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="https://www.messenger.com/t/817172248645118"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1.5px] font-semibold px-6 py-[12px] transition-all duration-300 hover:bg-gold-hover"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
                </svg>
                Messenger
              </a>
              <a
                href="https://wa.me/639778444204"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-text-light text-text-muted-light text-[11px] uppercase tracking-[1px] font-medium px-6 py-[12px] transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <a
                href="viber://chat?number=%2B639778444204"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-text-light text-text-muted-light text-[11px] uppercase tracking-[1px] font-medium px-6 py-[12px] transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.398.002C5.322.002.025 5.208 0 11.198c-.013 2.82 1.09 5.473 3.05 7.467l-.002 4.582 4.192-2.313a11.662 11.662 0 004.13.764c6.004 0 11.368-5.1 11.38-11.219.002-5.96-4.977-10.666-11.352-10.477z" />
                </svg>
                Viber
              </a>
              <a
                href="tel:09778444204"
                className="inline-flex items-center gap-2 border border-text-light text-text-muted-light text-[11px] uppercase tracking-[1px] font-medium px-6 py-[12px] transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                Call Us
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative aspect-video overflow-hidden cursor-pointer" onClick={() => setShowLightbox(true)}>
              <Image
                src="/other-images/north-grove.png"
                alt="North Grove at Pristina Town"
                fill
  sizes="(max-width: 1024px) 100vw, 50vw"
  className="object-cover"
  quality={95}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>

      {showLightbox && (
        <ImageLightbox
          src="/other-images/north-grove.png"
          alt="North Grove at Pristina Town"
          onClose={() => setShowLightbox(false)}
        />
      )}
    </section>
  )
}
