export default function Footer() {
  return (
    <footer className="bg-footer-bg px-4 sm:px-8 lg:px-16 pt-20 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 pb-12 border-b border-footer-border">
          <div>
            <h2 className="font-serif text-4xl text-white leading-tight">
              Let&apos;s Build Something<br />Extraordinary
            </h2>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-[2px] font-semibold mb-5">Get In Touch</h4>
            <div className="flex flex-col gap-3 text-xs text-text-muted-dark">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gold shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="tel:09778444204" className="hover:text-gold transition-colors">09778444204</a>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                Brgy. Bacayan, Talamban, Cebu City
              </div>
            </div>
          </div>

          <div>
            <div className="mb-4">
              <div className="text-white font-bold text-lg tracking-[3px] uppercase leading-none">NORTH GROVE</div>
              <div className="text-text-muted-dark text-[10px] tracking-[2px] uppercase leading-tight">PREMIER TOWNSHIP</div>
            </div>
            <p className="text-xs text-text-muted-dark leading-relaxed max-w-xs">
              We design and build thoughtful spaces that elevate how people live, work, and connect.
            </p>

          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6">
          <div className="text-[11px] text-text-muted-light">
            &copy; 2024 NORTH GROVE. All rights reserved.
          </div>
          <div className="flex gap-6 text-[11px] text-text-muted-light">
            <a href="#contact" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
