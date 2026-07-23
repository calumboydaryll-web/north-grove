import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

export default function NorthGroveShowcase() {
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

          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/hero-original.jpg"
                alt="North Grove at Pristina Town"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
