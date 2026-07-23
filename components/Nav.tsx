'use client'

import { useEffect, useState } from 'react'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Location', href: '#location' },
  { label: 'Pricing', href: '#units' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('Home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const ids = links.map(l => l.href.slice(1))
      for (const id of ids.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 200) {
          setActive(links.find(l => l.href === `#${id}`)?.label || 'Home')
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-dark-primary/95 backdrop-blur-lg shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 sm:px-8 lg:px-16 py-6 max-w-7xl mx-auto">
          <div>
            <div className="text-white font-bold text-lg tracking-[3px] uppercase leading-none">NORTH GROVE</div>
            <div className="text-text-muted-dark text-[10px] tracking-[2px] uppercase leading-tight">PREMIER TOWNSHIP</div>
          </div>

        <div className="hidden lg:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`relative text-xs uppercase tracking-[1.5px] font-medium transition-colors duration-300 ${
                active === link.label ? 'text-gold' : 'text-text-muted-dark hover:text-white'
              }`}
            >
              {link.label}
              {active === link.label && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-0.5 bg-gold" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-5 py-[10px] border border-gold text-white text-[11px] uppercase tracking-[1px] font-medium transition-all duration-300 hover:bg-gold hover:text-[#0E1217]"
            style={{ borderWidth: '1.5px' }}
          >
            Get A Quote
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center border border-dark-border text-text-muted-dark"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <><path d="M18 6L6 18" /><path d="M6 6l12 12" /></>
              ) : (
                <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col gap-4 px-4 sm:px-8 lg:px-16 pb-6 pt-2 bg-dark-card/95 backdrop-blur-lg border-t border-dark-border">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => { setActive(link.label); setMenuOpen(false) }}
              className={`text-sm uppercase tracking-[1.5px] font-medium transition-colors ${
                active === link.label ? 'text-gold' : 'text-text-muted-dark'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="inline-flex items-center justify-center px-5 py-3 border border-gold text-gold text-xs uppercase tracking-[1px] font-medium">
            Get A Quote
          </a>
        </div>
      </div>
    </nav>
  )
}
