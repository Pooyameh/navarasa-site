import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CONTACTS = [
  {
    role: 'Suma',
    phone: '9511844705',
    label: 'tel:+919511844705',
  },
  {
    role: 'Mini',
    phone: '9823128915',
    label: 'tel:+919823128915',
  },
]

const INFO_ROWS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    label: 'Address',
    value: 'Shree Krishna Temple, Ambadi Building',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    label: 'Opening Date',
    value: '17th August 2025',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: 'Suma: 9511844705  ·  Mini: 9823128915',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const cardRef    = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: cardRef.current, start: 'top 82%' },
      }
    )
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#100408] py-28 lg:py-36 overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            #C9A842 0px, #C9A842 1px,
            transparent 1px, transparent 50px
          )`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14">

        {/* Section header */}
        <div className="mb-20 text-center">
          <p
            className="text-[#C9A842] text-[10px] tracking-[0.45em] uppercase mb-5"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Find Us
          </p>
          <h2
            className="text-[#FAF3E0]"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              fontWeight: 600,
              lineHeight: 1.1,
            }}
          >
            Come Meet Us
            <br />
            <em className="text-[#C9A842] not-italic">In Person</em>
          </h2>
        </div>

        {/* Two-column layout */}
        <div
          ref={cardRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 border border-[#C9A842]/15"
          style={{ opacity: 0 }}
        >

          {/* Left — Contact info */}
          <div className="p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-[#C9A842]/15">
            <h3
              className="text-[#FAF3E0] mb-10"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.75rem',
                fontWeight: 600,
              }}
            >
              Get in Touch
            </h3>

            {/* Info rows */}
            <div className="space-y-8 mb-12">
              {INFO_ROWS.map((row) => (
                <div key={row.label} className="flex items-start gap-5">
                  <div className="mt-0.5 text-[#C9A842] flex-shrink-0">
                    {row.icon}
                  </div>
                  <div>
                    <p
                      className="text-[#FAF3E0]/35 text-[10px] tracking-[0.3em] uppercase mb-1"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {row.label}
                    </p>
                    <p
                      className="text-[#FAF3E0]/80 text-sm leading-relaxed"
                      style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                    >
                      {row.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Call buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {CONTACTS.map((c) => (
                <a
                  key={c.role}
                  href={c.label}
                  className="flex-1 flex items-center justify-center gap-3 px-6 py-4 border border-[#C9A842]/40 text-[#C9A842] hover:bg-[#C9A842] hover:text-[#1C0810] transition-all duration-300 cursor-pointer group"
                >
                  <svg
                    width="15" height="15"
                    viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.8"
                    strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true"
                    className="flex-shrink-0"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  <div className="text-left">
                    <p
                      className="text-[10px] tracking-[0.25em] uppercase opacity-70"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      Call {c.role}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {c.phone}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Visual / Opening announcement */}
          <div className="relative overflow-hidden min-h-[400px]">
            <img
              src="/d2d98aac-f83d-48ec-b61c-a46565c80efe.jpeg"
              alt="Navarasa — Dance Costumes"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, #1C0810 0%, transparent 60%)',
              }}
            />

            {/* Announcement card */}
            <div className="relative z-10 p-10 lg:p-14 h-full flex flex-col justify-end">
              <div className="border border-[#C9A842]/25 p-8 bg-[#1C0810]/70 backdrop-blur-sm">
                <p
                  className="text-[#C9A842] text-[10px] tracking-[0.4em] uppercase mb-4"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Grand Opening
                </p>
                <p
                  className="text-[#FAF3E0] leading-tight mb-4"
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '2.2rem',
                    fontWeight: 600,
                  }}
                >
                  17th August<br />2025
                </p>
                <p
                  className="text-[#FAF3E0]/55 text-sm leading-relaxed"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  Join us at Shree Krishna Temple, Ambadi Building for our grand launch celebration.
                  Explore our full collection of dance costumes, temple jewellery, and the exclusive
                  Onam Collection.
                </p>
                <div className="mt-6 w-10 h-px bg-[#C9A842]/50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
