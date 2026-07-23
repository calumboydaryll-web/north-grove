'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import ImageLightbox from '@/components/ImageLightbox'

const luminaImages = [
  { src: '/other-images/lumina-lobby.png', alt: 'Lumina Lobby' },
  { src: '/other-images/lumina-lobby-entrance.png', alt: 'Lumina Lobby Entrance' },
  { src: '/other-images/lumina-lounge.png', alt: 'Lumina Lounge' },
  { src: '/other-images/lumina-gym.png', alt: 'Lumina Gym' },
  { src: '/other-images/lumina-gameroom.png', alt: 'Lumina Game Room' },
  { src: '/other-images/lumina-hallway.png', alt: 'Lumina Hallway' },
  { src: '/other-images/lumina-zen-garden.png', alt: 'Lumina Zen Garden' },
  { src: '/other-images/lumina-unit-1.png', alt: 'Lumina Studio Unit' },
  { src: '/other-images/lumina-unit-2.png', alt: 'Lumina Unit Interior' },
  { src: '/other-images/lumina-unit-3.png', alt: 'Lumina 1-Bedroom Unit' },
  { src: '/other-images/lumina-unit-4.png', alt: 'Lumina Living Space' },
]

const terraImages = [
  { src: '/other-images/terra-lobby.png', alt: 'Terra Lobby' },
  { src: '/other-images/terra-lobby-entrance.png', alt: 'Terra Lobby Entrance' },
  { src: '/other-images/terra-lounge.png', alt: 'Terra Lounge' },
  { src: '/other-images/terra-gym.png', alt: 'Terra Gym' },
  { src: '/other-images/terra-hallway.png', alt: 'Terra Hallway' },
  { src: '/other-images/terra-pocket-garden.png', alt: 'Terra Pocket Garden' },
]

const lumina = {
  title: 'Lumina Tower',
  subtitle: 'Tower 1',
  desc: 'Expansive green space, lower floor density and exclusive premier garden amenities. Design takes inspiration from the light coastal palette and the sweeping forms that are created when light meets waters.',
  specs: [
    { label: 'GFA', value: '19,393.87 sqm' },
    { label: 'Floors', value: '12' },
    { label: 'Units', value: '386' },
    { label: 'Parking', value: '87' },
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
    { label: 'GFA', value: '23,147.24 sqm' },
    { label: 'Floors', value: '16' },
    { label: 'Units', value: '643' },
    { label: 'Parking', value: '100' },
  ],
  units: [
    { name: 'Studio', area: '22.75–25.38 sqm', price: '₱3.5M', monthly: '₱5.9K/mo' },
  ],
}

export default function TowersPage() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  return (
    <>
      <section className="bg-dark-primary min-h-screen pt-28 pb-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-text-muted-dark hover:text-gold text-xs uppercase tracking-[1.5px] font-medium transition-colors duration-300 mb-8"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <ScrollReveal>
            <div className="text-center mb-14">
              <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
                North Grove at Pristina Town
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-white">
                Explore Our Towers
              </h1>
              <p className="mt-4 text-sm text-text-muted-dark max-w-xl mx-auto">
                Two distinctive towers, each with its own character and design philosophy.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-20">
            <section>
              <ScrollReveal>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-1 h-8 bg-gold" />
                  <div>
                    <div className="text-gold text-[10px] uppercase tracking-[2px] font-medium">{lumina.subtitle}</div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-white">{lumina.title}</h2>
                  </div>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {luminaImages.map((img, i) => (
                  <ScrollReveal key={img.src} delay={(i % 4) * 80}>
                    <div
                      className="group relative aspect-video overflow-hidden bg-dark-card border border-dark-border cursor-pointer"
                      onClick={() => setLightbox(img)}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        quality={90}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-2.5">
                        <div className="text-[10px] font-medium text-white">{img.alt}</div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={100}>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <p className="text-sm leading-relaxed text-text-muted-dark">{lumina.desc}</p>
                    <div className="grid grid-cols-4 gap-4 mt-6">
                      {lumina.specs.map(spec => (
                        <div key={spec.label} className="text-center p-4 bg-dark-card border border-dark-border">
                          <div className="font-serif text-lg text-gold">{spec.value}</div>
                          <div className="text-[10px] uppercase tracking-[1px] text-text-muted-dark mt-1">{spec.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="text-gold text-[10px] uppercase tracking-[2px] font-medium mb-2">Unit Options</div>
                    {lumina.units.map(unit => (
                      <div key={unit.name} className="flex items-center justify-between p-4 bg-dark-card border border-dark-border">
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
                </div>
              </ScrollReveal>
            </section>

            <section>
              <ScrollReveal>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-1 h-8 bg-gold" />
                  <div>
                    <div className="text-gold text-[10px] uppercase tracking-[2px] font-medium">{terra.subtitle}</div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-white">{terra.title}</h2>
                  </div>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {terraImages.map((img, i) => (
                  <ScrollReveal key={img.src} delay={(i % 3) * 80}>
                    <div
                      className="group relative aspect-video overflow-hidden bg-dark-card border border-dark-border cursor-pointer"
                      onClick={() => setLightbox(img)}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        quality={90}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-2.5">
                        <div className="text-[10px] font-medium text-white">{img.alt}</div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={100}>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <p className="text-sm leading-relaxed text-text-muted-dark">{terra.desc}</p>
                    <div className="grid grid-cols-4 gap-4 mt-6">
                      {terra.specs.map(spec => (
                        <div key={spec.label} className="text-center p-4 bg-dark-card border border-dark-border">
                          <div className="font-serif text-lg text-gold">{spec.value}</div>
                          <div className="text-[10px] uppercase tracking-[1px] text-text-muted-dark mt-1">{spec.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="text-gold text-[10px] uppercase tracking-[2px] font-medium mb-2">Unit Options</div>
                    {terra.units.map(unit => (
                      <div key={unit.name} className="flex items-center justify-between p-4 bg-dark-card border border-dark-border">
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
                </div>
              </ScrollReveal>
            </section>
          </div>

          <ScrollReveal delay={200}>
            <div className="mt-16 text-center">
              <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-4">
                Interested?
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.messenger.com/t/817172248645118"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1.5px] font-semibold px-8 py-[14px] transition-all duration-300 hover:bg-gold-hover"
                >
                  Message Us on Messenger
                </a>
                <a
                  href="https://wa.me/639778444204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-gold text-gold text-[11px] uppercase tracking-[1px] font-medium px-8 py-[14px] transition-all duration-300 hover:bg-gold hover:text-[#0E1217]"
                >
                  WhatsApp
                </a>
                <a
                  href="viber://chat?number=%2B639778444204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-gold text-gold text-[11px] uppercase tracking-[1px] font-medium px-8 py-[14px] transition-all duration-300 hover:bg-gold hover:text-[#0E1217]"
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
                  Call Us
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {lightbox && (
        <ImageLightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
      )}
    </>
  )
}
