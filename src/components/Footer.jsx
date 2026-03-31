export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0A0205] border-t border-[#C9A842]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-14">

          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-px h-7 bg-[#C9A842]" />
              <span
                className="text-[#C9A842] tracking-[0.2em] text-xl"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600 }}
              >
                NAVARASA
              </span>
            </div>
            <p
              className="text-[#FAF3E0]/40 text-sm leading-relaxed max-w-[220px]"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
            >
              Dance Costumes &amp; Ethnic Jewellery — where tradition adorns the stage.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-6 h-px bg-[#C9A842]/40" />
              <p
                className="text-[#FAF3E0]/25 text-[10px] tracking-[0.3em] uppercase"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Est. 2025
              </p>
            </div>
          </div>

          {/* Nav column */}
          <div>
            <p
              className="text-[#C9A842] text-[10px] tracking-[0.35em] uppercase mb-6"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Navigate
            </p>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {[
                  { label: 'Home',       href: '#home' },
                  { label: 'Services',   href: '#services' },
                  { label: 'Collection', href: '#gallery' },
                  { label: 'Contact',    href: '#contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-[#FAF3E0]/45 text-sm hover:text-[#C9A842] transition-colors duration-300 cursor-pointer text-left"
                      style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact column */}
          <div>
            <p
              className="text-[#C9A842] text-[10px] tracking-[0.35em] uppercase mb-6"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Contact
            </p>
            <ul className="space-y-4">
              <li>
                <p
                  className="text-[#FAF3E0]/30 text-[10px] tracking-[0.25em] uppercase mb-1"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Suma
                </p>
                <a
                  href="tel:+919511844705"
                  className="text-[#FAF3E0]/60 text-sm hover:text-[#C9A842] transition-colors duration-300 cursor-pointer"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  9511844705
                </a>
              </li>
              <li>
                <p
                  className="text-[#FAF3E0]/30 text-[10px] tracking-[0.25em] uppercase mb-1"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Mini
                </p>
                <a
                  href="tel:+919823128915"
                  className="text-[#FAF3E0]/60 text-sm hover:text-[#C9A842] transition-colors duration-300 cursor-pointer"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  9823128915
                </a>
              </li>
              <li className="pt-2">
                <p
                  className="text-[#FAF3E0]/30 text-[10px] tracking-[0.25em] uppercase mb-1"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Location
                </p>
                <p
                  className="text-[#FAF3E0]/60 text-sm leading-relaxed"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  Shree Krishna Temple<br />Ambadi Building
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-[#C9A842]/10 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-[#FAF3E0]/20 text-[11px] tracking-[0.2em]"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            &copy; {year} Navarasa Dance Costumes. All rights reserved.
          </p>
          <p
            className="text-[#FAF3E0]/15 text-[10px] tracking-[0.2em] uppercase"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Bharatanatyam &nbsp;·&nbsp; Mohiniyattam &nbsp;·&nbsp; Temple Jewellery
          </p>
        </div>
      </div>
    </footer>
  )
}
