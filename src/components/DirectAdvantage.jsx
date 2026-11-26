import React from 'react'
import { ShieldCheck, PawPrint, Ban, Clock, Car, BadgePercent } from 'lucide-react'
import { diffNights } from '../utils/dates'

export default function DirectAdvantage({ stay, onCopyPromo, promoCopied }) {
  const nights = diffNights(stay.checkIn, stay.checkOut)
  const avgSavingsPerNight = 14
  const totalEstimatedSavings = nights * avgSavingsPerNight

  const perks = [
    {
      icon: BadgePercent,
      title: 'Lowest Fare Guarantee',
      desc: 'Always $11–$15 less per night than Expedia, Booking.com, or third-party agencies.',
    },
    {
      icon: Ban,
      title: '$0 Hidden Resort Fees',
      desc: 'Transparent Kern County tax breakdown upfront—no surprise check-in surcharges.',
    },
    {
      icon: PawPrint,
      title: 'Pets & Kids Stay Free',
      desc: 'Bring up to 2 pets at $0/night, and kids 17 & under stay free with an adult.',
    },
    {
      icon: Clock,
      title: 'Late Check-In to 3:00 AM',
      desc: 'Arriving off Highway 99 or a late flight? Our 24-hour desk holds your room.',
    },
    {
      icon: Car,
      title: 'Walk-Up & Truck Parking',
      desc: 'Complimentary self-parking right outside your room, plus oversized rig space.',
    },
    {
      icon: ShieldCheck,
      title: 'Free Cancellation',
      desc: 'Plans changed on the road? Modify or cancel direct flexible bookings effortlessly.',
    },
  ]

  return (
    <section id="direct-perks" className="py-16 sm:py-20 bg-[#F7F3EC] border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Live Savings Banner */}
        <div className="rounded-3xl bg-[#181512] text-[#F7F3EC] p-6 sm:p-8 lg:p-10 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 overflow-hidden relative">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#C85A32]/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E88D67] mb-3">
              <span>Direct Booking Advantage</span>
              <span>·</span>
              <span>BakersfieldInn.com</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.06] tracking-tight">
              Skip the middleman. Save an estimated{' '}
              <span className="italic text-[#F3C5AE]">${totalEstimatedSavings}</span> on your{' '}
              {nights}-night stay.
            </h2>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="px-4 py-3 rounded-2xl bg-white/8 border border-white/15">
              <div className="font-mono text-[10px] uppercase tracking-widest text-white/60">
                Third-Party Sites
              </div>
              <div className="font-mono text-lg text-white/50 line-through">$62–$73 / night</div>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-[#C85A32]/20 border border-[#C85A32]/50">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#F3C5AE]">
                Direct Website Rate
              </div>
              <div className="font-mono text-lg font-semibold text-white">From $49 / night</div>
            </div>
            <button
              type="button"
              onClick={onCopyPromo}
              className="px-5 py-3.5 rounded-2xl bg-[#F7F3EC] hover:bg-white text-[#181512] text-xs font-mono font-semibold uppercase tracking-wider transition cursor-pointer"
            >
              {promoCopied ? 'Copied: DIRECT10 ✓' : 'Copy Code: DIRECT10'}
            </button>
          </div>
        </div>

        {/* 6 Direct Perks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {perks.map((perk) => {
            const Icon = perk.icon
            return (
              <div
                key={perk.title}
                className="contrast-card group rounded-2xl bg-[#FBF9F5] border border-[#E5DDD0] hover:border-[#C85A32]/50 p-5 sm:p-6 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F7F3EC] group-hover:bg-[#C85A32]/12 border border-[#E5DDD0] flex items-center justify-center mb-4 transition-colors">
                  <Icon className="w-5 h-5 text-[#C85A32]" />
                </div>
                <h3 className="font-semibold text-base text-[#181512] mb-1.5">{perk.title}</h3>
                <p className="text-sm text-[#5C5349] leading-relaxed">{perk.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
