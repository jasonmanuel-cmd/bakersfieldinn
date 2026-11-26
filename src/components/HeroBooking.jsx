import React, { useState, useRef, useEffect } from 'react'
import {
  Calendar,
  Users,
  Accessibility,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Plane,
  MapPin,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'
import {
  formatShortDate,
  diffNights,
  getMonthGrid,
  isSameDay,
  isBetween,
  startOfDay,
  addDays,
} from '../utils/dates'

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function HeroBooking({
  stay,
  setStay,
  onSearchRooms,
}) {
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [guestsOpen, setGuestsOpen] = useState(false)
  const [selectingEnd, setSelectingEnd] = useState(false)
  const [viewMonth, setViewMonth] = useState({ year: 2026, month: 10 }) // Nov 2026
  const barRef = useRef(null)

  const today = new Date(2026, 10, 25)
  const nights = diffNights(stay.checkIn, stay.checkOut)

  useEffect(() => {
    const handleOutside = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setCalendarOpen(false)
        setGuestsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const handleDateClick = (date) => {
    if (startOfDay(date) < startOfDay(today)) return

    if (!selectingEnd || startOfDay(date) <= startOfDay(stay.checkIn)) {
      setStay((prev) => ({
        ...prev,
        checkIn: date,
        checkOut: addDays(date, 1),
      }))
      setSelectingEnd(true)
    } else {
      setStay((prev) => ({
        ...prev,
        checkOut: date,
      }))
      setSelectingEnd(false)
      setCalendarOpen(false)
    }
  }

  const nextMonthObj =
    viewMonth.month === 11
      ? { year: viewMonth.year + 1, month: 0 }
      : { year: viewMonth.year, month: viewMonth.month + 1 }

  const shiftMonths = (delta) => {
    const d = new Date(viewMonth.year, viewMonth.month + delta, 1)
    if (d < new Date(2026, 10, 1)) return
    setViewMonth({ year: d.getFullYear(), month: d.getMonth() })
  }

  const renderMonth = ({ year, month }) => {
    const cells = getMonthGrid(year, month)
    const label = new Date(year, month, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })

    return (
      <div className="w-full">
        <div className="text-center font-semibold text-sm text-[#181512] mb-3">{label}</div>
        <div className="grid grid-cols-7 gap-1 mb-1.5">
          {DAY_LABELS.map((d) => (
            <div key={d} className="text-center text-[11px] font-mono text-[#7C7165] py-1">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((date, idx) => {
            if (!date) return <div key={`empty-${idx}`} />
            const isPast = startOfDay(date) < startOfDay(today)
            const isStart = isSameDay(date, stay.checkIn)
            const isEnd = isSameDay(date, stay.checkOut)
            const inRange = isBetween(date, stay.checkIn, stay.checkOut)

            return (
              <button
                key={date.toISOString()}
                type="button"
                disabled={isPast}
                onClick={() => handleDateClick(date)}
                className={`h-9 rounded-lg text-xs font-medium transition-all ${
                  isPast
                    ? 'text-[#C8BFB2] cursor-not-allowed'
                    : isStart || isEnd
                    ? 'bg-[#C85A32] text-white font-semibold shadow-sm cursor-pointer'
                    : inRange
                    ? 'bg-[#C85A32]/15 text-[#181512] cursor-pointer'
                    : 'text-[#181512] hover:bg-[#EBE3D5] cursor-pointer'
                }`}
              >
                {date.getDate()}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <section
      id="top"
      className="relative min-h-[94vh] flex flex-col justify-end pt-28 pb-10 sm:pb-14 overflow-visible"
    >
      {/* Architectural Background Photography */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-exterior.jpg"
          alt="Bakersfield Inn exterior walkways, olive trees, and turquoise courtyard pool at golden hour"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161310] via-[#161310]/45 to-[#161310]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#161310]/70 via-transparent to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Live Location & Status Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-white text-xs font-mono tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-live-dot" />
            24/7 EXPRESS CHECK-IN OPEN
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            <MapPin className="w-3.5 h-3.5 text-[#E88D67]" />
            SR-99 · OLIVE DRIVE EXIT
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            <Plane className="w-3.5 h-3.5 text-[#E88D67]" />
            5 MIN TO MEADOWS FIELD (BFL)
          </span>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-3xl mb-10 sm:mb-12 animate-fade-up">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.98] tracking-tight mb-5">
            Golden-hour comfort along California’s{' '}
            <span className="italic text-[#F3C5AE]">Main Street.</span>
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed font-light">
            Modernized guest rooms, a sun-drenched outdoor pool, free Wi-Fi, and effortless walk-up
            parking in the southern San Joaquin Valley—book directly here for our guaranteed lowest
            nightly fare with zero hidden fees.
          </p>
        </div>

        {/* Floating 2027 Direct-Booking Bar */}
        <div
          ref={barRef}
          className="relative bg-[#FBF9F5]/97 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-2xl shadow-black/40 p-3 sm:p-4"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch">
            {/* Check-in / Check-out Trigger */}
            <div className="lg:col-span-5 relative">
              <button
                type="button"
                onClick={() => {
                  setCalendarOpen((o) => !o)
                  setGuestsOpen(false)
                }}
                className={`w-full h-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border text-left transition cursor-pointer ${
                  calendarOpen
                    ? 'border-[#C85A32] bg-white ring-2 ring-[#C85A32]/15'
                    : 'border-[#E5DDD0] bg-white hover:border-[#C8BFB2]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F3EC] flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-[#C85A32]" />
                  </div>
                  <div className="flex items-center gap-4 min-w-0">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#7C7165]">
                        Check-In
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-[#181512]">
                        {formatShortDate(stay.checkIn)}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B7AA98] shrink-0" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#7C7165]">
                        Check-Out
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-[#181512]">
                        {formatShortDate(stay.checkOut)}
                      </div>
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F7F3EC] font-mono text-[11px] font-medium text-[#3D352E] shrink-0">
                  {nights} {nights === 1 ? 'night' : 'nights'}
                </span>
              </button>

              {/* Calendar Popover */}
              {calendarOpen && (
                <div className="absolute left-0 bottom-full mb-3 sm:bottom-auto sm:top-full sm:mt-3 w-full sm:w-[600px] max-w-[92vw] bg-white rounded-3xl border border-[#DDD1BE] shadow-2xl p-5 z-50">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EBE3D5]">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-[#C85A32]">
                        {selectingEnd ? 'Select Check-Out Date' : 'Select Check-In Date'}
                      </div>
                      <div className="text-sm text-[#5C5349] mt-0.5">
                        {formatShortDate(stay.checkIn)} — {formatShortDate(stay.checkOut)} ({nights}{' '}
                        {nights === 1 ? 'night' : 'nights'})
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => shiftMonths(-1)}
                        className="p-2 rounded-full border border-[#E5DDD0] hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => shiftMonths(1)}
                        className="p-2 rounded-full border border-[#E5DDD0] hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Next month"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {renderMonth(viewMonth)}
                    <div className="hidden sm:block">{renderMonth(nextMonthObj)}</div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EBE3D5] flex items-center justify-between text-xs text-[#6B6156]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#4A5D4E]" />
                      Free cancellation on Direct Flexible rates
                    </span>
                    <button
                      type="button"
                      onClick={() => setCalendarOpen(false)}
                      className="px-3.5 py-1.5 rounded-full bg-[#181512] text-white font-medium cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Guests & Pets Selector */}
            <div className="lg:col-span-3 relative">
              <button
                type="button"
                onClick={() => {
                  setGuestsOpen((o) => !o)
                  setCalendarOpen(false)
                }}
                className={`w-full h-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border text-left transition cursor-pointer ${
                  guestsOpen
                    ? 'border-[#C85A32] bg-white ring-2 ring-[#C85A32]/15'
                    : 'border-[#E5DDD0] bg-white hover:border-[#C8BFB2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F3EC] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-[#4A5D4E]" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#7C7165]">
                      Guests &amp; Pets
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-[#181512]">
                      {stay.adults} {stay.adults === 1 ? 'Adult' : 'Adults'}
                      {stay.kids > 0 ? `, ${stay.kids} ${stay.kids === 1 ? 'Kid' : 'Kids'}` : ''}
                      {stay.pets > 0 ? ` · ${stay.pets} Pet${stay.pets > 1 ? 's' : ''}` : ''}
                    </div>
                  </div>
                </div>
              </button>

              {guestsOpen && (
                <div className="absolute left-0 top-full mt-3 w-full sm:w-80 bg-white rounded-3xl border border-[#DDD1BE] shadow-2xl p-5 z-50 space-y-4">
                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-[#181512]">Adults</div>
                      <div className="text-xs text-[#7C7165]">Ages 18+</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setStay((s) => ({ ...s, adults: Math.max(1, s.adults - 1) }))
                        }
                        className="w-8 h-8 rounded-full border border-[#DDD1BE] flex items-center justify-center hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Decrease adults"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center font-mono text-sm font-semibold">
                        {stay.adults}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setStay((s) => ({ ...s, adults: Math.min(4, s.adults + 1) }))
                        }
                        className="w-8 h-8 rounded-full border border-[#DDD1BE] flex items-center justify-center hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Increase adults"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Kids */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-[#181512]">Kids (17 &amp; Under)</div>
                      <div className="text-xs text-[#4A5D4E] font-medium">Stay completely free</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStay((s) => ({ ...s, kids: Math.max(0, s.kids - 1) }))}
                        className="w-8 h-8 rounded-full border border-[#DDD1BE] flex items-center justify-center hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Decrease kids"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center font-mono text-sm font-semibold">
                        {stay.kids}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStay((s) => ({ ...s, kids: Math.min(3, s.kids + 1) }))}
                        className="w-8 h-8 rounded-full border border-[#DDD1BE] flex items-center justify-center hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Increase kids"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Pets */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#EBE3D5]">
                    <div>
                      <div className="text-sm font-semibold text-[#181512]">Pets</div>
                      <div className="text-xs text-[#4A5D4E] font-medium">Up to 2 pets stay free</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStay((s) => ({ ...s, pets: Math.max(0, s.pets - 1) }))}
                        className="w-8 h-8 rounded-full border border-[#DDD1BE] flex items-center justify-center hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Decrease pets"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center font-mono text-sm font-semibold">
                        {stay.pets}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStay((s) => ({ ...s, pets: Math.min(2, s.pets + 1) }))}
                        className="w-8 h-8 rounded-full border border-[#DDD1BE] flex items-center justify-center hover:bg-[#F7F3EC] cursor-pointer"
                        aria-label="Increase pets"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGuestsOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-[#181512] text-white text-xs font-semibold cursor-pointer"
                  >
                    Apply Guests
                  </button>
                </div>
              )}
            </div>

            {/* ADA Toggle */}
            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={() => setStay((s) => ({ ...s, adaOnly: !s.adaOnly }))}
                aria-pressed={stay.adaOnly}
                className={`w-full h-full flex items-center justify-center lg:justify-start gap-2.5 px-4 py-3.5 rounded-2xl border text-left transition cursor-pointer ${
                  stay.adaOnly
                    ? 'border-[#4A5D4E] bg-[#E9EFEA] text-[#181512]'
                    : 'border-[#E5DDD0] bg-white text-[#5C5349] hover:border-[#C8BFB2]'
                }`}
              >
                <Accessibility
                  className={`w-5 h-5 shrink-0 ${
                    stay.adaOnly ? 'text-[#4A5D4E]' : 'text-[#8C8073]'
                  }`}
                />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#7C7165]">
                    Filter
                  </div>
                  <div className="text-xs font-semibold text-[#181512]">
                    {stay.adaOnly ? 'ADA Rooms On' : 'Accessible'}
                  </div>
                </div>
              </button>
            </div>

            {/* Primary CTA */}
            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={onSearchRooms}
                className="w-full h-full min-h-[58px] px-5 py-3.5 rounded-2xl bg-[#181512] hover:bg-[#C85A32] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg cursor-pointer"
              >
                <span>Check Rates</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Direct Booking Trust Micro-bar */}
          <div className="mt-3 pt-2.5 px-2 border-t border-[#EBE3D5] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6156]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#181512]">
                <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                Direct rates from <span className="font-mono font-semibold">$49/night</span>
              </span>
              <span>$0 Resort Fees</span>
              <span>Free Self-Parking</span>
              <span>Up to 2 Pets Free</span>
            </div>
            <span className="font-mono text-[11px] text-[#4A5D4E] font-medium">
              Use code DIRECT10 for 10% off direct stays
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
