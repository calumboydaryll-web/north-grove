'use client'

import { useRef, useState } from 'react'

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [showPause, setShowPause] = useState(false)

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section className="relative w-full bg-dark-primary">
      <div
        className="relative w-full min-h-[50vh] sm:min-h-[70vh] overflow-hidden cursor-pointer group"
        onClick={toggle}
        onMouseEnter={() => playing && setShowPause(true)}
        onMouseLeave={() => setShowPause(false)}
      >
        <video
          ref={videoRef}
          src="/video/video.mp4"
          poster="/images/video-poster.jpg"
          preload="metadata"
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          onEnded={() => setPlaying(false)}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/70 via-transparent to-dark-primary/20 pointer-events-none" />

        <div className="absolute inset-0 bg-gradient-to-b from-dark-primary/30 via-transparent to-dark-primary/60 pointer-events-none" />

        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/20 transition-opacity duration-300">
            <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center border-2 border-white/80 text-white/80 transition-all duration-300 group-hover:border-gold group-hover:text-gold group-hover:scale-105">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 ml-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {playing && showPause && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/10 transition-opacity duration-300">
            <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center border-2 border-white/80 text-white/80 transition-all duration-300 group-hover:border-gold group-hover:text-gold">
              <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            </div>
          </div>
        )}

        <div className="absolute bottom-8 left-0 right-0 z-10 text-center px-4 pointer-events-none">
          <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-2">
            North Grove at Pristina Town
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white">
            A New Standard of Urban Living
          </h2>
        </div>
      </div>
    </section>
  )
}
