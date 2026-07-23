'use client'

import { useState } from 'react'
import Image from 'next/image'
import ScrollReveal from './ScrollReveal'
import ImageLightbox from './ImageLightbox'

const amenities = [
  { label: 'Premier Clubhouse', src: '/other-images/premier-amenities-clubhouse.png' },
  { label: 'Lap Pool', src: '/other-images/premier-amenities-lap-pool.png' },
  { label: 'Kids\' Play Area', src: '/other-images/premier-amenities-kids-play-area.png' },
  { label: 'Meditation & Yoga Room', src: '/other-images/premier-amenities-meditation-yoga-room.png' },
  { label: 'Roof Deck Area', src: '/other-images/premier-amenities-roof-deck-area.png' },
  { label: 'Lumina Lobby', src: '/other-images/lumina-lobby.png' },
  { label: 'Lumina Lounge', src: '/other-images/lumina-lounge.png' },
  { label: 'Lumina Game Room', src: '/other-images/lumina-gameroom.png' },
  { label: 'Lumina Gym', src: '/other-images/lumina-gym.png' },
  { label: 'Terra Lounge', src: '/other-images/terra-lounge.png' },
  { label: 'Terra Lobby', src: '/other-images/terra-lobby.png' },
  { label: 'Terra Gym', src: '/other-images/terra-gym.png' },
]

export default function AmenitiesGallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  return (
    <section id="amenities" className="bg-brand-olive px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <div className="text-white/70 text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Complete Amenities
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-white">
              Thoughtfully Designed for Living
            </h2>
            <p className="mt-4 text-sm text-text-muted-dark max-w-xl mx-auto">
              Clubhouse, swimming pools, fitness gym, game room, kids&apos; play area, yoga and meditation spaces, sky gardens, and multipurpose decks.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {amenities.map((item, i) => (
            <ScrollReveal key={`${item.label}-${i}`} delay={(i % 4) * 80}>
              <div className="group relative aspect-video overflow-hidden bg-dark-card border border-dark-border cursor-pointer"
                onClick={() => setLightbox({ src: item.src, alt: item.label })}>
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="text-xs font-medium text-white">{item.label}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {lightbox && (
        <ImageLightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
      )}
    </section>
  )
}
