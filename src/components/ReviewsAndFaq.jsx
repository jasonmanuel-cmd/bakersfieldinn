import React, { useState } from 'react'
import { Star, ChevronDown, Clock, PawPrint, ShieldCheck, Phone } from 'lucide-react'
import { REVIEWS, FAQS, PROPERTY_INFO } from '../data/hotelData'

export default function ReviewsAndFaq({ onOpenQuickBook }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#F7F3EC] border-t border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Guest Stories */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] mb-3">
                Traveler Notes · Highway 99 &amp; Meadows Field
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#181512] leading-tight">
                Trusted by flyers, families &amp; <span className="italic">road-trippers.</span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E5DDD0] text-xs font-mono text-[#3D352E]">
              <Star className="w-3.5 h-3.5 fill-[#C85A32] text-[#C85A32]" />
              <span>1,700+ Verified Stays · Olive Drive</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.map((rev) => (
              <figure
                key={rev.id}
                className="contrast-card rounded-3xl bg-white border border-[#E5DDD0] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C85A32] text-[#C85A32]" />
                    ))}
                  </div>
                  <blockquote className="text-sm sm:text-base text-[#26211C] leading-relaxed mb-6">
                    “{rev.quote}”
                  </blockquote>
                </div>
                <figcaption className="pt-4 border-t border-[#F0E9DC] flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[#181512]">{rev.guest}</div>
                    <div className="text-[#7C7165]">{rev.tripType}</div>
                  </div>
                  <span className="font-mono text-[11px] text-[#8C8073]">{rev.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Policies & FAQ Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Policy Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] mb-3">
              Clear Policies · Zero Fine Print
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#181512] leading-[1.05] mb-4">
              Questions before you <span className="italic">roll in?</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5C5349] leading-relaxed mb-6">
              Everything you should know about late check-ins, free pet stays, ADA accessibility,
              and booking directly on BakersfieldInn.com.
            </p>

            {/* Quick Policy Facts Card */}
            <div className="contrast-card rounded-3xl bg-[#181512] text-[#F7F3EC] p-6 space-y-4">
              <div className="flex items-center justify-between text-sm pb-3 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-white/75">
                  <Clock className="w-4 h-4 text-[#F3C5AE]" /> Check-In
                </span>
                <span className="font-mono font-medium">{PROPERTY_INFO.checkIn}</span>
              </div>
              <div className="flex items-center justify-between text-sm pb-3 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-white/75">
                  <Clock className="w-4 h-4 text-[#F3C5AE]" /> Check-Out
                </span>
                <span className="font-mono font-medium">{PROPERTY_INFO.checkOut}</span>
              </div>
              <div className="flex items-center justify-between text-sm pb-3 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-white/75">
                  <PawPrint className="w-4 h-4 text-[#F3C5AE]" /> Pets Allowed
                </span>
                <span className="font-mono font-medium text-[#A8C9AE]">Up to 2 · Free</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 text-white/75">
                  <ShieldCheck className="w-4 h-4 text-[#F3C5AE]" /> Kids 17 &amp; Under
                </span>
                <span className="font-mono font-medium text-[#A8C9AE]">Stay Free</span>
              </div>

              <div className="pt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onOpenQuickBook}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#C85A32] hover:bg-[#AD4924] text-white text-xs font-semibold transition cursor-pointer"
                >
                  Book Direct Now
                </button>
                <a
                  href={PROPERTY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-mono transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Desk
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div
                  key={item.q}
                  className={`contrast-card rounded-2xl border transition-all ${
                    isOpen
                      ? 'bg-white border-[#C85A32]/50 shadow-sm'
                      : 'bg-[#FBF9F5] border-[#E5DDD0] hover:border-[#C8BFB2]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#181512]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C85A32] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-sm text-[#5C5349] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
