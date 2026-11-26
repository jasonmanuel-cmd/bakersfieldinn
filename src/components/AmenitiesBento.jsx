import React from 'react'
import {
  Wifi,
  Waves,
  Car,
  PawPrint,
  Clock,
  Coffee,
  Shirt,
  Accessibility,
} from 'lucide-react'

export default function AmenitiesBento() {
  return (
    <section id="amenities" className="py-20 sm:py-28 bg-[#F7F3EC] border-y border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] mb-3">
            Property Experience · Designed for California Road &amp; Air Travel
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#181512] leading-[1.03] tracking-tight">
            Everything you need, <span className="italic">nothing inflated.</span>
          </h2>
        </div>

        {/* 2027 Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Feature Card 1: Sparkling Outdoor Pool (Large Photographic Card) */}
          <div className="md:col-span-7 relative rounded-3xl overflow-hidden min-h-[360px] sm:min-h-[420px] flex flex-col justify-end p-7 sm:p-8 group">
            <img
              src="/images/pool-courtyard.jpg"
              alt="Bakersfield Inn sparkling outdoor swimming pool with lounge chairs and olive trees"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161310]/85 via-[#161310]/30 to-transparent" />
            <div className="relative z-10 max-w-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono mb-3">
                <Waves className="w-3.5 h-3.5 text-[#87D6D6]" />
                YEAR-ROUND OUTDOOR POOL · ADA HOIST ON SITE
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-white leading-tight mb-2">
                Cool off under the San Joaquin sun.
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                Unwind after Highway 99 miles beside our sunlit courtyard pool with travertine
                lounging deck, shaded umbrellas, and an ADA-compliant pool lift.
              </p>
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="md:col-span-5 grid grid-cols-1 gap-5">
            {/* Pet-Friendly Card */}
            <div className="contrast-card rounded-3xl bg-[#181512] text-[#F7F3EC] p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 rounded-2xl bg-[#C85A32]/20 border border-[#C85A32]/40 flex items-center justify-center">
                  <PawPrint className="w-5 h-5 text-[#F3C5AE]" />
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/10 text-[#F3C5AE]">
                  $0 PET FEE
                </span>
              </div>
              <div>
                <h3 className="font-serif text-3xl leading-tight mb-2">
                  Pets travel free here.
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Bring up to two four-legged travel companions per room at zero extra cost. Easy
                  exterior walk-up doors make morning strolls effortless.
                </p>
              </div>
            </div>

            {/* Free Wi-Fi & 24/7 Desk Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="contrast-card rounded-3xl bg-white border border-[#E5DDD0] p-6 flex flex-col justify-between">
                <Wifi className="w-6 h-6 text-[#C85A32] mb-4" />
                <div>
                  <h3 className="font-semibold text-base text-[#181512] mb-1">Free High-Speed Wi-Fi</h3>
                  <p className="text-xs text-[#5C5349] leading-relaxed">
                    Reliable coverage across all 108 guest rooms &amp; poolside for remote work and
                    streaming.
                  </p>
                </div>
              </div>

              <div className="contrast-card rounded-3xl bg-white border border-[#E5DDD0] p-6 flex flex-col justify-between">
                <Clock className="w-6 h-6 text-[#4A5D4E] mb-4" />
                <div>
                  <h3 className="font-semibold text-base text-[#181512] mb-1">24-Hour Front Desk</h3>
                  <p className="text-xs text-[#5C5349] leading-relaxed">
                    Friendly bilingual staff on site around the clock. Check in anytime until 3:00 AM.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row 4 Compact Editorial Cards */}
          <div className="md:col-span-4 contrast-card rounded-3xl bg-white border border-[#E5DDD0] p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#F7F3EC] border border-[#E5DDD0] flex items-center justify-center shrink-0">
              <Car className="w-5 h-5 text-[#C85A32]" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-[#181512] mb-1">
                Free Parking &amp; Truck Access
              </h3>
              <p className="text-sm text-[#5C5349] leading-relaxed">
                Park steps from your exterior room door for free. Oversized commercial truck, RV, and
                bus spaces available on property.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 contrast-card rounded-3xl bg-white border border-[#E5DDD0] p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#F7F3EC] border border-[#E5DDD0] flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5 text-[#C85A32]" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-[#181512] mb-1">
                Free Morning Coffee &amp; Laundry
              </h3>
              <p className="text-sm text-[#5C5349] leading-relaxed">
                Start early flights with complimentary lobby coffee, plus convenient on-site guest
                coin laundry &amp; vending machines.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 contrast-card rounded-3xl bg-[#E9EFEA] border border-[#C9D8CC] p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-white border border-[#C9D8CC] flex items-center justify-center shrink-0">
              <Accessibility className="w-5 h-5 text-[#4A5D4E]" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-[#181512] mb-1">
                Thoughtful ADA Access
              </h3>
              <p className="text-sm text-[#3D4B40] leading-relaxed">
                6 accessible ground-floor rooms, step-free entrance paths, van parking, assistive
                listening devices &amp; pool hoist.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
