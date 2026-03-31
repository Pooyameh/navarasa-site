import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef   = useRef(null)
  const imgRef    = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    // Parallax on the main dancer image
    gsap.to(imgRef.current, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    // Overlay darkens slightly on scroll
    gsap.to(overlayRef.current, {
      opacity: 0.85,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-end overflow-hidden bg-[#1C0810]"
    >
      {/* Background dancer image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src="/d2d98aac-f83d-48ec-b61c-a46565c80efe.jpeg"
          alt="Bharatanatyam dancer in full costume and jewellery"
          className="absolute inset-0 w-full h-full object-cover object-top scale-105"
        />
        {/* Gradient overlays */}
        <div
          ref={overlayRef}
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, #1C0810 0%, #1C0810cc 40%, transparent 70%), linear-gradient(to top, #1C0810 0%, #1C081088 35%, transparent 70%)',
            opacity: 0.75,
          }}
        />
      </div>

      {/* Decorative vertical text */}
      <div
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4"
        aria-hidden="true"
      >
        <div className="w-px h-16 bg-[#C9A842]/40" />
        <p
          className="text-[#C9A842]/50 text-[10px] tracking-[0.35em] uppercase"
          style={{ writingMode: 'vertical-rl', fontFamily: 'DM Sans, sans-serif' }}
        >
          Est. 2025
        </p>
        <div className="w-px h-16 bg-[#C9A842]/40" />
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 pb-24 pt-32">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#C9A842] text-[11px] tracking-[0.4em] uppercase mb-6"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Dance Costumes &amp; Ethnic Jewellery
          </motion.p>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#FAF3E0] leading-[1.05] mb-8"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(3.2rem, 8vw, 6.5rem)',
              fontWeight: 600,
            }}
          >
            Where Tradition
            <br />
            <em className="text-[#C9A842] not-italic">Adorns</em> the Stage
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="text-[#FAF3E0]/65 text-[15px] leading-relaxed max-w-md mb-10"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
          >
            Bharatanatyam &amp; Mohiniyattam costumes for rent, authentic temple jewellery
            sets, and an exquisite Onam collection — all under one roof.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#services"
              onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-8 py-4 bg-[#C9A842] text-[#1C0810] text-[11px] tracking-[0.3em] uppercase font-semibold hover:bg-[#E8D48A] transition-colors duration-300 cursor-pointer"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Explore Services
            </a>
            <a
              href="#gallery"
              onClick={(e) => { e.preventDefault(); document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-8 py-4 border border-[#FAF3E0]/30 text-[#FAF3E0]/80 text-[11px] tracking-[0.3em] uppercase hover:border-[#C9A842]/60 hover:text-[#C9A842] transition-all duration-300 cursor-pointer"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              View Collection
            </a>
          </motion.div>

          {/* Opening info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-14 flex items-center gap-5"
          >
            <div className="w-8 h-px bg-[#C9A842]/50" />
            <p
              className="text-[#FAF3E0]/45 text-[11px] tracking-[0.25em] uppercase"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Opening 17th August 2025 &nbsp;·&nbsp; Shree Krishna Temple, Ambadi Building
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-10 right-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-[#C9A842]/80 to-transparent"
        />
        <p
          className="text-[#C9A842]/50 text-[9px] tracking-[0.4em] uppercase"
          style={{ fontFamily: 'DM Sans, sans-serif', writingMode: 'vertical-rl' }}
        >
          Scroll
        </p>
      </motion.div>
    </section>
  )
}
