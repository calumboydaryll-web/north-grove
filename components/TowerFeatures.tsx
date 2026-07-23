'use client'

import { useState } from 'react'
import ScrollReveal from './ScrollReveal'

interface Feature {
  key: string
  text: string
  icon: string
}

const terraFeatures: Feature[] = [
  { key: 'painted-walls', text: 'Painted Walls, Partition and Ceiling', icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
  { key: 'ceramic-floor', text: 'Ceramic Tiles Flooring', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z' },
  { key: 'non-slip-tb', text: 'Ceramic non-slip floor tiles for T&B and Balcony', icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
  { key: 'tb-fixtures', text: 'Complete T&B Fixtures with Shower Heater power provision only', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
  { key: 'casement-windows', text: 'Standard Size Casement Windows', icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { key: 'kitchen-cabinets', text: 'Kitchen Base Cabinets only with Granite Countertop', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { key: 'exhaust', text: 'Provision for Kitchen Exhaust', icon: 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z' },
  { key: 'fire-smoke', text: 'Fire Smoke Detector and Suppression System', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z' },
  { key: 'ac-outlet', text: 'Air conditioning opening and outlet only', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
  { key: 'internet-ready', text: 'Telephone, Internet ready and CATV', icon: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0' },
]

const luminaFeatures: Feature[] = [
  { key: 'painted-walls', text: 'Painted Walls, Partition and Ceiling', icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
  { key: 'vinyl-floor', text: 'Vinyl Plank Flooring (1 BR Unit – Bedroom Area)', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
  { key: 'homo-tiles', text: 'Homogeneous Tiles (Kitchen | Dining | Living)', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z' },
  { key: 'non-slip-tb', text: 'Non-slip Ceramic Tiles (T&B Balcony)', icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
  { key: 'tb-fixtures', text: 'Complete T&B Fixtures with Shower Heater power provision only', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
  { key: 'kitchen-cabinets', text: 'Kitchen Base Cabinets only with Granite Countertop', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { key: 'exhaust', text: 'Provision for Kitchen Exhaust', icon: 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z' },
  { key: 'fire-smoke', text: 'Fire Smoke Detector and Suppression System', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z' },
  { key: 'hybrid-ac', text: 'Hybrid (window/split) ACCU provisions', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
  { key: 'internet-ready', text: 'Telephone, Internet ready and CATV', icon: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0' },
  { key: 'full-height-window', text: 'Full height window', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' },
]

const matchPairs: Record<string, string> = {
  'painted-walls': 'painted-walls',
  'non-slip-tb': 'non-slip-tb',
  'tb-fixtures': 'tb-fixtures',
  'kitchen-cabinets': 'kitchen-cabinets',
  'exhaust': 'exhaust',
  'fire-smoke': 'fire-smoke',
  'internet-ready': 'internet-ready',
}

function FeatureCard({
  feature,
  isHovered,
  isMatched,
  onHover,
  onLeave,
}: {
  feature: Feature
  isHovered: boolean
  isMatched: boolean
  onHover: () => void
  onLeave: () => void
}) {
  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`flex items-start gap-3 px-4 py-3 border transition-all duration-300 cursor-default ${
        isHovered
          ? 'border-gold/60 bg-dark-card'
          : isMatched
          ? 'border-gold/20 bg-dark-card/80'
          : 'border-dark-border bg-dark-card'
      }`}
    >
      <svg
        className={`w-4 h-4 shrink-0 mt-0.5 transition-colors duration-300 ${
          isHovered ? 'text-gold' : isMatched ? 'text-gold/70' : 'text-text-muted-dark'
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={feature.icon} />
      </svg>
      <span
        className={`text-xs leading-relaxed transition-colors duration-300 ${
          isHovered ? 'text-white' : isMatched ? 'text-white/80' : 'text-text-muted-dark'
        }`}
      >
        {feature.text}
      </span>
    </div>
  )
}

export default function TowerFeatures() {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null)

  return (
    <section className="bg-dark-primary px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Unit Features
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[38px] leading-[1.2] text-white">
              Designed for Modern Living
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-text-muted-dark">
              Every detail thoughtfully considered. Hover any feature to see matching amenities across both towers.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <ScrollReveal>
            <div>
              <h3 className="font-serif text-lg text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-gold" />
                Terra Tower
                <span className="text-xs text-text-muted-dark font-normal">(10 features)</span>
              </h3>
              <div className="space-y-2">
                {terraFeatures.map(f => (
                  <FeatureCard
                    key={f.key}
                    feature={f}
                    isHovered={hoveredKey === f.key}
                    isMatched={hoveredKey !== null && matchPairs[f.key] === hoveredKey && hoveredKey !== f.key}
                    onHover={() => setHoveredKey(f.key)}
                    onLeave={() => setHoveredKey(null)}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div>
              <h3 className="font-serif text-lg text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-gold" />
                Lumina Tower
                <span className="text-xs text-text-muted-dark font-normal">(11 features)</span>
              </h3>
              <div className="space-y-2">
                {luminaFeatures.map(f => (
                  <FeatureCard
                    key={f.key}
                    feature={f}
                    isHovered={hoveredKey === f.key}
                    isMatched={hoveredKey !== null && matchPairs[f.key] === hoveredKey && hoveredKey !== f.key}
                    onHover={() => setHoveredKey(f.key)}
                    onLeave={() => setHoveredKey(null)}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center mt-14">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1.5px] font-semibold px-10 py-[17px] transition-all duration-300 hover:bg-gold-hover"
            >
              Find Your Perfect Unit
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
