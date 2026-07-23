export default function FloatingMessenger() {
  return (
    <a
      href="https://www.messenger.com/t/817172248645118"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-28 sm:bottom-20 right-4 sm:right-6 z-40 group"
    >
      <div className="relative w-14 h-14 bg-gold flex items-center justify-center transition-transform duration-300 hover:scale-105">
        <span className="absolute inset-0 animate-ping bg-gold/50" style={{ animationDuration: '3s' }} />
        <span className="absolute inset-0 bg-gold" />
        <svg className="relative z-10 w-6 h-6 text-[#0E1217]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
        </svg>
      </div>
    </a>
  )
}
