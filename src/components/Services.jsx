import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    number: '01',
    title: 'Bharatanatyam Costumes',
    subtitle: 'For Rent',
    description:
      'Perfectly tailored and stage-ready classical dance outfits for all ages and performances. Designed for the rigour of the stage.',
    tag: 'Rent',
    image: '/d2d98aac-f83d-48ec-b61c-a46565c80efe.jpeg',
    imageAlt: 'Bharatanatyam dancer in full costume',
    accent: '#C9A842',
  },
  {
    number: '02',
    title: 'Mohiniyattam Costumes',
    subtitle: 'For Rent',
    description:
      'Flowing, graceful outfits that capture the lyrical essence of Mohiniyattam — the dance of the enchantress.',
    tag: 'Rent',
    image: '/d2d98aac-f83d-48ec-b61c-a46565c80efe.jpeg',
    imageAlt: 'Mohiniyattam costume on display',
    accent: '#C9A842',
  },
  {
    number: '03',
    title: 'Temple Jewellery Sets',
    subtitle: 'Rent & Sale',
    description:
      'Authentic Bharatanatyam and Mohiniyattam jewellery sets — headpieces, necklaces, waist belts, anklets — available for rent and sale.',
    tag: 'Rent & Sale',
    image: '/b9ce1b2e-aee6-4501-afec-19d4570568ca.jpeg',
    imageAlt: 'Temple jewellery necklace set with earrings',
    accent: '#C9A842',
  },
  {
    number: '04',
    title: 'Onam Collection',
    subtitle: 'Indian Traditional Jewellery',
    description:
      'Explore a stunning collection of antique, ethnic & festive jewellery perfect for Onam, weddings, and gifting.',
    tag: 'For Sale',
    image: '/a9a679f1-429f-4ac0-9a7d-6210b8f1c0d3.jpeg',
    imageAlt: 'Indian traditional necklace and earring set',
    accent: '#C9A842',
  },
]

function ServiceCard({ service, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
        },
        delay: index * 0.12,
      }
    )
  }, [index])

  return (
    <div
      ref={cardRef}
      className="group relative flex flex-col overflow-hidden border border-[#C9A842]/15 bg-[#1C0810] hover:border-[#C9A842]/45 transition-all duration-500 cursor-default"
      style={{ opacity: 0 }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C0810] via-[#1C0810]/30 to-transparent" />

        {/* Tag badge */}
        <span
          className="absolute top-4 right-4 px-3 py-1 text-[9px] tracking-[0.3em] uppercase text-[#1C0810] bg-[#C9A842] font-semibold"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          {service.tag}
        </span>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-1">
        {/* Number */}
        <p
          className="text-[#C9A842]/30 text-[10px] tracking-[0.35em] uppercase mb-4"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
          aria-hidden="true"
        >
          {service.number}
        </p>

        <h3
          className="text-[#FAF3E0] leading-tight mb-1"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.55rem',
            fontWeight: 600,
          }}
        >
          {service.title}
        </h3>

        <p
          className="text-[#C9A842] text-[11px] tracking-[0.25em] uppercase mb-5"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          {service.subtitle}
        </p>

        <p
          className="text-[#FAF3E0]/55 text-sm leading-relaxed flex-1"
          style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
        >
          {service.description}
        </p>

        {/* Bottom line accent */}
        <div className="mt-8 w-8 h-px bg-[#C9A842]/40 group-hover:w-16 transition-all duration-500" />
      </div>
    </div>
  )
}

export default function Services() {
  const headingRef = useRef(null)
  const lineRef    = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      }
    )
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1, duration: 1.2, ease: 'power3.out', transformOrigin: 'left',
        scrollTrigger: { trigger: lineRef.current, start: 'top 85%' },
      }
    )
  }, [])

  return (
    <section
      id="services"
      className="bg-[#100408] py-28 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        {/* Section header */}
        <div className="mb-20">
          <p
            className="text-[#C9A842] text-[10px] tracking-[0.45em] uppercase mb-5"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            What We Offer
          </p>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              ref={headingRef}
              className="text-[#FAF3E0] leading-tight"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                fontWeight: 600,
                opacity: 0,
              }}
            >
              Costumes, Jewellery
              <br />
              <em className="text-[#C9A842] not-italic">&amp; Accessories</em>
            </h2>

            <p
              className="text-[#FAF3E0]/45 text-sm leading-relaxed max-w-xs lg:text-right"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
            >
              Everything a classical dancer needs — from first practice to the grandest stage.
            </p>
          </div>

          <div
            ref={lineRef}
            className="mt-10 w-full h-px bg-[#C9A842]/20 origin-left"
            style={{ scaleX: 0 }}
          />
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.number} service={s} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-16 flex items-center gap-5">
          <div className="w-8 h-px bg-[#C9A842]/40" />
          <p
            className="text-[#FAF3E0]/35 text-[11px] tracking-[0.25em] uppercase"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            All ages welcome &nbsp;·&nbsp; Stage-ready outfits &nbsp;·&nbsp; Authentic craftsmanship
          </p>
        </div>
      </div>
    </section>
  )
}
