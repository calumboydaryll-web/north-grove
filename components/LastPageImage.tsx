import Image from 'next/image'

export default function LastPageImage() {
  return (
    <section className="relative w-full h-[50vh] sm:h-[60vh] lg:h-[70vh] overflow-hidden">
      <Image
        src="/images/last-page-image.jpg"
        alt="North Grove at Pristina Town"
        fill
        sizes="100vw"
        className="object-cover object-center"
        quality={95}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/60 via-transparent to-dark-primary/20" />
    </section>
  )
}
