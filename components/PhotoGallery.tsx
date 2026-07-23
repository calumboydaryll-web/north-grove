'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

const photos = [
  { src: '/gallery/Picture1.webp', alt: 'Tower Perspective' },
  { src: '/gallery/Picture2.webp', alt: 'Unit Interior View' },
  { src: '/gallery/Picture3.webp', alt: 'Living Space Design' },
  { src: '/gallery/Picture4.webp', alt: 'Building Exterior' },
  { src: '/gallery/Picture5.webp', alt: 'Community Lifestyle' },
]

const layout: { cols: number; indices: number[] }[] = [
  { cols: 1, indices: [0] },
  { cols: 2, indices: [1, 2] },
  { cols: 2, indices: [3, 4] },
]

export default function PhotoGallery() {
  const [selected, setSelected] = useState<number | null>(null)

  const open = useCallback((i: number) => setSelected(i), [])
  const close = useCallback(() => setSelected(null), [])

  const prev = useCallback(() => {
    setSelected((s) => (s !== null ? (s - 1 + photos.length) % photos.length : null))
  }, [])

  const next = useCallback(() => {
    setSelected((s) => (s !== null ? (s + 1) % photos.length : null))
  }, [])

  useEffect(() => {
    if (selected === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [selected, close, prev, next])

  return (
    <section className="bg-dark-primary px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Gallery
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-white">
              Life at Pristina Town
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-4 sm:space-y-5">
          {layout.map((row, ri) => (
            <div
              key={ri}
              className={`grid gap-4 sm:gap-5 ${
                row.cols === 1 ? 'grid-cols-1' : 'grid-cols-2'
              }`}
            >
              {row.indices.map((pi, ii) => {
                const photo = photos[pi]
                const isHero = row.cols === 1
                return (
                  <ScrollReveal key={pi} delay={(ri * 3 + ii) * 60}>
                    <div
                      onClick={() => open(pi)}
                      className={`group relative overflow-hidden cursor-pointer bg-dark-card border border-dark-border/60 ${
                        isHero ? 'aspect-video' : 'aspect-video'
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={isHero ? '100vw' : '50vw'}
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                        quality={90}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>
                  </ScrollReveal>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={close}
        >
          <button
            onClick={(e) => { e.stopPropagation(); close() }}
            className="absolute top-6 right-6 z-10 w-11 h-11 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18" /><path d="M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white/50 hover:text-gold transition-colors"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white/50 hover:text-gold transition-colors"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="relative w-full h-full max-w-5xl max-h-[85vh] mx-4 sm:mx-8" onClick={(e) => e.stopPropagation()}>
            <Image
              src={photos[selected].src}
              alt={photos[selected].alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
              quality={95}
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-wide">
            {selected + 1} / {photos.length}
          </div>
        </div>
      )}
    </section>
  )
}
