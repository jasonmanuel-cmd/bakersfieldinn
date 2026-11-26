import React from 'react'
import { MapPin, Phone, Mail, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { PROPERTY_INFO } from '../data/hotelData'

export default function Footer({ onOpenQuickBook }) {
  return (
    <footer className="bg-[#161310] text-[#F7F3EC] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Big Editorial Footer CTA */}
        <div className="pb-14 mb-14 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E88D67] mb-3">
              Bakersfield Inn · Direct Hospitality
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              Your cleanest, easiest stop on <span className="italic text-[#F3C5AE]">Highway 99.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenQuickBook}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C85A32] hover:bg-[#AD4924] text-white text-sm font-semibold transition cursor-pointer"
            >
              <span>Reserve Direct from $49</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={PROPERTY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-mono transition"
            >
              <Phone className="w-4 h-4 text-[#F3C5AE]" />
              {PROPERTY_INFO.phone}
            </a>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F7F3EC] text-[#161310] flex items-center justify-center font-serif text-xl">
                BI
              </div>
              <div>
                <div className="font-serif text-2xl leading-none">Bakersfield Inn</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 mt-1">
                  San Joaquin Valley · California
                </div>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed max-w-md">
              Independently positioned off California SR-99 at Olive Drive, just 5 minutes from
              Meadows Field Airport (BFL). Outdoor pool, free Wi-Fi, free parking, and pet-friendly
              hospitality around the clock.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A8C9AE]">
              <ShieldCheck className="w-4 h-4" />
              Official Direct-Booking Experience · 2027 Edition
            </div>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-3">
              Property Contact
            </div>
            <a
              href={PROPERTY_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2.5 text-white/80 hover:text-white transition"
            >
              <MapPin className="w-4 h-4 text-[#E88D67] mt-0.5 shrink-0" />
              <span>
                {PROPERTY_INFO.address}
                <br />
                {PROPERTY_INFO.cityStateZip}
              </span>
            </a>
            <a
              href={PROPERTY_INFO.phoneHref}
              className="flex items-center gap-2.5 text-white/80 hover:text-white font-mono text-xs transition"
            >
              <Phone className="w-4 h-4 text-[#E88D67] shrink-0" />
              {PROPERTY_INFO.phone} (24-Hour Front Desk)
            </a>
            <a
              href={`mailto:${PROPERTY_INFO.email}`}
              className="flex items-center gap-2.5 text-white/80 hover:text-white text-xs transition"
            >
              <Mail className="w-4 h-4 text-[#E88D67] shrink-0" />
              {PROPERTY_INFO.email}
            </a>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-3">
              Explore
            </div>
            {[
              { label: 'Guest Rooms & Rates', href: '#rooms' },
              { label: 'Direct Booking Perks', href: '#direct-perks' },
              { label: 'Pool & Amenities', href: '#amenities' },
              { label: 'Airport & SR-99 Map', href: '#location' },
              { label: 'Policies & FAQ', href: '#faq' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-white/75 hover:text-[#F3C5AE] transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45 font-mono">
          <span>© 2027 Bakersfield Inn · {PROPERTY_INFO.fullAddress}</span>
          <span>{PROPERTY_INFO.coordinates} · Lowest Direct Fare Guaranteed</span>
        </div>
      </div>
    </footer>
  )
}
