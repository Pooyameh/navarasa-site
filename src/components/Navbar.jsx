import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'Services',   href: '#services' },
  { label: 'Collection', href: '#gallery' },
  { label: 'Contact',    href: '#contact' },
]

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (e, href) => {
    e.preventDefault()
    scrollTo(href)
    setMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#1C0810]/95 backdrop-blur-md shadow-xl shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-14 flex items-center justify-between h-20">

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLink(e, '#home')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-px h-7 bg-[#C9A842]" />
          <span
            className="text-[#C9A842] tracking-[0.2em] font-semibold text-xl leading-none"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            NAVARASA
          </span>
          <div className="w-px h-7 bg-[#C9A842]/40" />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              className="relative text-[11px] tracking-[0.22em] text-[#FAF3E0]/70 hover:text-[#C9A842] transition-colors duration-300 uppercase cursor-pointer group"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C9A842] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          <a
            href="#contact"
            onClick={(e) => handleLink(e, '#contact')}
            className="px-6 py-2.5 border border-[#C9A842]/70 text-[#C9A842] text-[11px] tracking-[0.22em] uppercase cursor-pointer hover:bg-[#C9A842] hover:text-[#1C0810] transition-all duration-300"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
          >
            Visit Us
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-px bg-[#C9A842] transition-all duration-300 origin-center ${
              menuOpen ? 'rotate-45 translate-y-[6px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#C9A842] transition-all duration-300 ${
              menuOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#C9A842] transition-all duration-300 origin-center ${
              menuOpen ? '-rotate-45 -translate-y-[6px]' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#1C0810]/98 backdrop-blur-md border-t border-[#C9A842]/20"
          >
            <div className="px-6 py-4 flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={(e) => handleLink(e, link.href)}
                  className="py-4 text-[#FAF3E0]/80 hover:text-[#C9A842] transition-colors border-b border-white/10 uppercase tracking-[0.2em] text-xs cursor-pointer"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleLink(e, '#contact')}
                className="mt-5 py-3 text-center border border-[#C9A842]/60 text-[#C9A842] uppercase tracking-[0.2em] text-xs hover:bg-[#C9A842]/10 transition-colors cursor-pointer"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Visit Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
