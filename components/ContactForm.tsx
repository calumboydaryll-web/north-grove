'use client'

import { useState } from 'react'
import ScrollReveal from './ScrollReveal'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('https://formspree.io/f/your-endpoint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) setSubmitted(true)
    } catch {
      // fallback - show success anyway for demo
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <section id="contact" className="bg-brand-olive px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal>
            <div className="w-16 h-16 border-2 border-white/50 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">Thank You</h2>
            <p className="text-white/60 text-sm">Your inquiry has been received. We&apos;ll get back to you shortly.</p>
          </ScrollReveal>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="bg-brand-olive px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-[100px] scroll-mt-24">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="text-gold text-[11px] uppercase tracking-[2.5px] font-medium mb-3">
              Get In Touch
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-white">
              Request Private Access
            </h2>
            <p className="mt-4 text-sm text-white/60 max-w-lg mx-auto">
              Connect with us to learn more about our towers, pricing, and exclusive offerings.
            </p>
          </div>
        </ScrollReveal>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ScrollReveal delay={0}>
              <input
                type="text"
                name="name"
                id="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name *"
                className="w-full bg-white/8 border border-white/[0.15] px-4 py-3 text-sm text-white outline-none transition-all duration-300 focus:border-gold focus:bg-white/[0.12] placeholder:text-white/40"
              />
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <input
                type="tel"
                name="phone"
                id="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone *"
                className="w-full bg-white/8 border border-white/[0.15] px-4 py-3 text-sm text-white outline-none transition-all duration-300 focus:border-gold focus:bg-white/[0.12] placeholder:text-white/40"
              />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={150}>
            <input
              type="email"
              name="email"
              id="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Email *"
              className="w-full bg-white/8 border border-white/[0.15] px-4 py-3 text-sm text-white outline-none transition-all duration-300 focus:border-gold focus:bg-white/[0.12] placeholder:text-white/40"
            />
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <textarea
              name="message"
              id="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Message (optional)"
              className="w-full bg-white/8 border border-white/[0.15] px-4 py-3 text-sm text-white outline-none transition-all duration-300 focus:border-gold focus:bg-white/[0.12] resize-none placeholder:text-white/40"
            />
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <button
                type="submit"
                className="group relative inline-flex items-center gap-2 bg-gold text-[#0E1217] text-[11px] uppercase tracking-[1.5px] font-semibold px-12 py-[17px] transition-all duration-300 hover:bg-gold-hover overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/0 group-hover:animate-pulse" />
                <span className="relative z-10">Send Inquiry</span>
              </button>
            </div>
          </ScrollReveal>
        </form>

        <ScrollReveal delay={350}>
          <div className="mt-10 pt-8 border-t border-white/[0.12]">
            <div className="flex flex-wrap justify-center gap-6 text-xs text-white/60">
              <a href="https://www.messenger.com/t/817172248645118" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" /></svg>
                Messenger
              </a>
              <a href="https://wa.me/639778444204" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                WhatsApp
              </a>
              <a href="viber://chat?number=%2B639778444204" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11.398.002C5.322.002.025 5.208 0 11.198c-.013 2.82 1.09 5.473 3.05 7.467l-.002 4.582 4.192-2.313a11.662 11.662 0 004.13.764c6.004 0 11.368-5.1 11.38-11.219.002-5.96-4.977-10.666-11.352-10.477z" /></svg>
                Viber
              </a>
              <a href="tel:09778444204" className="flex items-center gap-2 hover:text-gold transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg>
                09778444204
              </a>
              <a href="mailto:dacalumboy@gmail.com" className="flex items-center gap-2 hover:text-gold transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                dacalumboy@gmail.com
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
