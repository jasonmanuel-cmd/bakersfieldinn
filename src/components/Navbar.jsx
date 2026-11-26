import React, { useState, useEffect } from 'react'
import {
  Phone,
  Accessibility,
  Menu,
  X,
  Sun,
  Type,
  Sparkles,
  Check,
  ArrowUpRight,
} from 'lucide-react'
import { PROPERTY_INFO } from '../data/hotelData'

export default function Navbar({
  onOpenQuickBook,
  a11y,
  setA11y,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [a11yOpen, setA11yOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Rooms', href: '#rooms' },
    { label: 'Direct Perks', href: '#direct-perks' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Location', href: '#location' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-[#F7F3EC]/92 backdrop-blur-xl border-b border-[#DDD1BE]/80 shadow-sm'
          : 'py-4 bg-gradient-to-b from-[#181512]/70 via-[#181512]/30 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Monogram & Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Bakersfield Inn Home"
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
              scrolled
                ? 'bg-[#181512] text-[#F7F3EC] border-[#181512]'
                : 'bg-[#F7F3EC]/15 text-white border-white/30 backdrop-blur-md group-hover:bg-white group-hover:text-[#181512]'
            }`}
          >
            <span className="font-serif text-xl tracking-tight leading-none">BI</span>
          </div>
          <div className="leading-tight">
            <div
              className={`font-serif text-2xl tracking-tight transition-colors ${
                scrolled ? 'text-[#181512]' : 'text-white'
              }`}
            >
              Bakersfield Inn
            </div>
            <div
              className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                scrolled ? 'text-[#6B6156]' : 'text-white/75'
              }`}
            >
              SR-99 · Meadows Field
            </div>
          </div>
        </a>

        {/* Center Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium tracking-wide transition-colors ${
                scrolled
                  ? 'text-[#3D352E] hover:text-[#C85A32]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Native Accessibility Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setA11yOpen((o) => !o)}
              aria-expanded={a11yOpen}
              aria-label="Accessibility settings"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                scrolled
                  ? 'border-[#DDD1BE] text-[#3D352E] hover:border-[#181512] bg-white/70'
                  : 'border-white/25 text-white hover:bg-white/15 bg-white/10 backdrop-blur-md'
              }`}
            >
              <Accessibility className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Accessibility</span>
            </button>

            {a11yOpen && (
              <div
                className="absolute right-0 mt-2.5 w-72 rounded-2xl bg-white border border-[#DDD1BE] shadow-2xl p-4 text-[#181512] z-50"
                role="dialog"
                aria-label="Accessibility controls"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#6B6156]">
                    Display &amp; Access
                  </span>
                  <button
                    type="button"
                    onClick={() => setA11yOpen(false)}
                    className="p-1 rounded-lg hover:bg-[#F7F3EC] cursor-pointer"
                    aria-label="Close accessibility menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setA11y((s) => ({ ...s, largeText: !s.largeText }))}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left text-sm transition cursor-pointer ${
                      a11y.largeText
                        ? 'border-[#C85A32] bg-[#C85A32]/8 text-[#181512] font-medium'
                        : 'border-[#EBE3D5] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Type className="w-4 h-4 text-[#C85A32]" />
                      Larger Text
                    </span>
                    {a11y.largeText && <Check className="w-4 h-4 text-[#C85A32]" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setA11y((s) => ({ ...s, highContrast: !s.highContrast }))}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left text-sm transition cursor-pointer ${
                      a11y.highContrast
                        ? 'border-[#C85A32] bg-[#C85A32]/8 text-[#181512] font-medium'
                        : 'border-[#EBE3D5] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Sun className="w-4 h-4 text-[#C85A32]" />
                      High Contrast
                    </span>
                    {a11y.highContrast && <Check className="w-4 h-4 text-[#C85A32]" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setA11y((s) => ({ ...s, reducedMotion: !s.reducedMotion }))}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left text-sm transition cursor-pointer ${
                      a11y.reducedMotion
                        ? 'border-[#C85A32] bg-[#C85A32]/8 text-[#181512] font-medium'
                        : 'border-[#EBE3D5] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#C85A32]" />
                      Reduce Motion
                    </span>
                    {a11y.reducedMotion && <Check className="w-4 h-4 text-[#C85A32]" />}
                  </button>
                </div>

                <p className="mt-3 pt-3 border-t border-[#EBE3D5] text-xs text-[#6B6156] leading-relaxed">
                  Need an ADA ground-floor room or pool hoist details? Call our 24/7 desk at{' '}
                  <a href={PROPERTY_INFO.phoneHref} className="underline text-[#181512] font-medium">
                    {PROPERTY_INFO.phone}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>

          <a
            href={PROPERTY_INFO.phoneHref}
            className={`hidden md:inline-flex items-center gap-1.5 text-xs font-mono tracking-tight px-3 py-2 rounded-full transition-colors ${
              scrolled
                ? 'text-[#3D352E] hover:text-[#181512]'
                : 'text-white/90 hover:text-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            {PROPERTY_INFO.phone}
          </a>

          <button
            type="button"
            onClick={onOpenQuickBook}
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#C85A32] hover:bg-[#AD4924] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-[#C85A32]/25 transition-all cursor-pointer"
          >
            <span>Book Direct</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`lg:hidden p-2 rounded-full border transition cursor-pointer ${
              scrolled
                ? 'border-[#DDD1BE] text-[#181512] bg-white'
                : 'border-white/25 text-white bg-white/10 backdrop-blur-md'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 mx-4 rounded-2xl bg-[#FBF9F5] border border-[#DDD1BE] shadow-2xl p-5 space-y-4">
          <div className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-medium text-[#181512] hover:bg-[#EBE3D5]/60 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[#EBE3D5] flex items-center justify-between">
            <a
              href={PROPERTY_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-mono text-[#3D352E]"
            >
              <Phone className="w-4 h-4 text-[#C85A32]" />
              {PROPERTY_INFO.phone}
            </a>
            <span className="text-xs font-mono text-[#4A5D4E]">24/7 Front Desk</span>
          </div>
        </div>
      )}
    </header>
  )
}
