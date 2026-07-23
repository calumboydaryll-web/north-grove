'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

const photos = [
  { src: '/images/gallery-4.webp', alt: 'North Grove at Pristina Town' },
  { src: '/images/gallery-1.webp', alt: 'Development Overview' },
  { src: '/images/img-8575.webp', alt: 'North Grove View' },
  { src: '/images/gallery-2.webp', alt: 'Community Living' },
  { src: '/images/img-8576.webp', alt: 'Property Landscape' },
  { src: '/images/gallery-5.webp', alt: 'Modern Living' },
  { src: '/images/img-8577.webp', alt: 'Surroundings' },
  { src: '/images/gallery-7.webp', alt: 'Evening Views' },
  { src: '/images/gallery-3.webp', alt: 'Architecture' },
  { src: '/images/img-8578.webp', alt: 'Street View' },
  { src: '/images/gallery-6.webp', alt: 'Interior Spaces' },
  { src: '/images/img-8579.webp', alt: 'Development Progress' },
  { src: '/images/clubhouse.png', alt: 'Clubhouse Amenity' },
  { src: '/images/img-8582.webp', alt: 'Landscape Design' },
  { src: '/images/img-8583.webp', alt: 'Community Spaces' },
]

const layout: { cols: number; indices: number[] }[] = [
  { cols: 1, indices: [0] },
  { cols: 3, indices: [1, 2, 3] },
  { cols: 3, indices: [4, 5, 6] },
  { cols: 2, indices: [7, 8] },
  { cols: 3, indices: [9, 10, 11] },
  { cols: 3, indices: [12, 13, 14] },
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
                row.cols === 1
                  ? 'grid-cols-1'
                  : row.cols === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-2 sm:grid-cols-3'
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
                        isHero ? 'aspect-[21/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={
                          isHero
                            ? '100vw'
                            : '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw'
                        }
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="absolute inset-0 ring-0 ring-inset transition-all duration-500 group-hover:ring-1 group-hover:ring-gold/40" />

                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="w-8 h-[1.5px] bg-gold/80 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100" />
                        <div className="text-xs sm:text-sm font-medium text-white tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                          {photo.alt}
                        </div>
                      </div>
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
