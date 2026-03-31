import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  {
    id: 1,
    src: '/a9a679f1-429f-4ac0-9a7d-6210b8f1c0d3.jpeg',
    alt: 'Long gold necklace with pendant and matching earrings',
    label: 'Long Necklace Set',
    category: 'Necklace',
    span: 'row-span-2',
  },
  {
    id: 2,
    src: '/b9ce1b2e-aee6-4501-afec-19d4570568ca.jpeg',
    alt: 'Layered black stone necklace set with earrings on display',
    label: 'Layered Statement Set',
    category: 'Set',
    span: '',
  },
  {
    id: 3,
    src: '/48264d08-6737-4c74-be79-b66deeef9264.jpeg',
    alt: 'Gold jhumka earrings with pearl drops in a brass bowl',
    label: 'Gold Jhumkas',
    category: 'Earrings',
    span: '',
  },
  {
    id: 4,
    src: '/6e5ba85c-a5a6-4a4b-aad1-e069f470ea80.jpeg',
    alt: 'Antique gold jhumka earrings beside flowers',
    label: 'Antique Jhumkas',
    category: 'Earrings',
    span: '',
  },
  {
    id: 5,
    src: '/c0428909-7991-45ce-98f7-d616fdfc4e6d.jpeg',
    alt: 'Gold beaded necklace with large pendant and matching earrings',
    label: 'Temple Necklace Set',
    category: 'Necklace',
    span: '',
  },
  {
    id: 6,
    src: '/d749f8ae-c4ee-44cf-9bdc-d14072c1c3fe.jpeg',
    alt: 'Vintage pendant necklace with pink and green stone earrings',
    label: 'Vintage Pendant',
    category: 'Set',
    span: '',
  },
  {
    id: 7,
    src: '/f07009a2-e25a-4de8-a72c-324ff2026490.jpeg',
    alt: 'Green emerald-tone layered necklace set',
    label: 'Emerald Necklace Set',
    category: 'Necklace',
    span: '',
  },
  {
    id: 8,
    src: '/06e2b7cd-797b-478e-8a36-c765889c5821.jpeg',
    alt: 'Delicate gold necklace with ruby, emerald and pearl drops',
    label: 'Delicate Drop Necklace',
    category: 'Necklace',
    span: '',
  },
  {
    id: 9,
    src: '/0469037f-5d3d-4d85-88e7-27f5e5fff99a 2.jpeg',
    alt: 'Pink-stone pendant necklace with matching earrings',
    label: 'Pink Stone Pendant Set',
    category: 'Set',
    span: '',
  },
]

function LightboxModal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-2xl max-h-[90vh] w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.alt}
          className="w-full h-full object-contain max-h-[80vh]"
        />
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p
              className="text-[#FAF3E0] text-lg"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600 }}
            >
              {item.label}
            </p>
            <p
              className="text-[#C9A842] text-[10px] tracking-[0.3em] uppercase mt-0.5"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              {item.category}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-[#FAF3E0]/50 hover:text-[#C9A842] transition-colors text-[11px] tracking-[0.25em] uppercase cursor-pointer"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
            aria-label="Close lightbox"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)
  const headingRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      }
    )
  }, [])

  return (
    <section
      id="gallery"
      className="bg-[#0D0308] py-28 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        {/* Header */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p
              className="text-[#C9A842] text-[10px] tracking-[0.45em] uppercase mb-5"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Our Collection
            </p>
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
              Crafted for the
              <br />
              <em className="text-[#C9A842] not-italic">Discerning Eye</em>
            </h2>
          </div>

          <p
            className="text-[#FAF3E0]/40 text-sm leading-relaxed max-w-xs lg:text-right"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
          >
            Click any piece to view it in detail.
            Each creation is a celebration of India's living classical traditions.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[200px]">
          {ITEMS.map((item, i) => (
            <GalleryItem
              key={item.id}
              item={item}
              index={i}
              onClick={() => setActive(item)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <LightboxModal item={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}

function GalleryItem({ item, index, onClick }) {
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 25 },
      {
        opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%' },
        delay: (index % 4) * 0.08,
      }
    )
  }, [index])

  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`group relative overflow-hidden bg-[#1C0810] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A842] ${item.span}`}
      style={{ opacity: 0 }}
      aria-label={`View ${item.label}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-[#1C0810]/0 group-hover:bg-[#1C0810]/55 transition-all duration-400 flex items-end p-4">
        <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <p
            className="text-[#C9A842] text-[9px] tracking-[0.3em] uppercase mb-1"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            {item.category}
          </p>
          <p
            className="text-[#FAF3E0] text-base leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600 }}
          >
            {item.label}
          </p>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#C9A842]/0 group-hover:border-[#C9A842]/60 transition-all duration-300" />
    </button>
  )
}
