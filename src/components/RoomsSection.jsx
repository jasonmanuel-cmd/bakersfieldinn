import React from 'react'
import {
  BedDouble,
  Users,
  Maximize2,
  Accessibility,
  Wind,
  Flame,
  Check,
  ArrowUpRight,
  Eye,
  Sparkles,
} from 'lucide-react'
import { ROOMS } from '../data/hotelData'
import { diffNights, formatShortDate } from '../utils/dates'

const FILTERS = [
  { id: 'all', label: 'All Rooms (6)' },
  { id: 'non-smoking', label: 'Non-Smoking' },
  { id: 'smoking', label: 'Smoking' },
  { id: 'accessible', label: 'ADA Accessible' },
  { id: 'queen', label: '1 Queen Bed' },
  { id: 'double', label: '2 Full Beds' },
]

export default function RoomsSection({
  stay,
  activeFilter,
  setActiveFilter,
  onInspectRoom,
  onBookRoom,
}) {
  const nights = diffNights(stay.checkIn, stay.checkOut)
  const totalGuests = stay.adults + stay.kids

  const filteredRooms = ROOMS.filter((room) => {
    if (stay.adaOnly && !room.accessible) return false
    if (activeFilter === 'non-smoking') return !room.smoking
    if (activeFilter === 'smoking') return room.smoking
    if (activeFilter === 'accessible') return room.accessible
    if (activeFilter === 'queen') return room.category === 'queen'
    if (activeFilter === 'double') return room.category === 'double'
    return true
  })

  return (
    <section id="rooms" className="py-20 sm:py-28 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] mb-3">
              108 Modernized Guest Rooms · Exterior Walk-Up Access
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#181512] leading-[1.02] tracking-tight">
              Choose your room, <span className="italic">your way.</span>
            </h2>
            <p className="mt-4 text-base text-[#5C5349] leading-relaxed">
              Every room features individual A/C, free high-speed Wi-Fi, crisp linens, and free
              walk-up parking. Clearly separated non-smoking, smoking, and ground-floor ADA wings.
            </p>
          </div>

          {/* Active Stay Context Pill */}
          <div className="inline-flex flex-col sm:items-end gap-1 px-4 py-3 rounded-2xl bg-[#F7F3EC] border border-[#E5DDD0] shrink-0">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#7C7165]">
              Live Direct Pricing For
            </span>
            <span className="text-sm font-semibold text-[#181512]">
              {formatShortDate(stay.checkIn)} – {formatShortDate(stay.checkOut)} · {nights}{' '}
              {nights === 1 ? 'Night' : 'Nights'} · {totalGuests}{' '}
              {totalGuests === 1 ? 'Guest' : 'Guests'}
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-[#E5DDD0]">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#181512] text-white shadow-sm'
                    : 'bg-white border border-[#DDD1BE] text-[#3D352E] hover:border-[#181512]'
                }`}
              >
                {f.label}
              </button>
            )
          })}

          {stay.adaOnly && (
            <span className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E9EFEA] text-[#4A5D4E] text-xs font-mono font-medium">
              <Accessibility className="w-3.5 h-3.5" />
              Hero ADA Filter Active
            </span>
          )}
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <div className="rounded-3xl bg-[#F7F3EC] border border-[#DDD1BE] p-12 text-center">
            <p className="font-serif text-2xl text-[#181512] mb-2">
              No rooms match both active filters.
            </p>
            <p className="text-sm text-[#5C5349] mb-5">
              All ADA Accessible rooms are non-smoking. Reset your filter to view all available rooms.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="px-5 py-2.5 rounded-full bg-[#181512] text-white text-sm font-medium cursor-pointer"
            >
              Show All Matching Rooms
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredRooms.map((room) => {
              const subtotal = room.directRate * nights
              const savings = (room.otaRate - room.directRate) * nights
              const fitsGuests = totalGuests <= room.maxGuests

              return (
                <article
                  key={room.id}
                  className="contrast-card group flex flex-col rounded-3xl bg-white border border-[#E5DDD0] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#181512]/8 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden bg-[#EBE3D5]">
                    <img
                      src={room.image}
                      alt={`${room.name} ${room.variant} at Bakersfield Inn`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/55 via-transparent to-transparent" />

                    {/* Top Left Badges */}
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#181512]/80 backdrop-blur-md text-white text-[11px] font-mono">
                        {room.accessible ? (
                          <Accessibility className="w-3 h-3 text-[#A5D6B0]" />
                        ) : room.smoking ? (
                          <Flame className="w-3 h-3 text-[#F3C5AE]" />
                        ) : (
                          <Wind className="w-3 h-3 text-[#A5D6B0]" />
                        )}
                        {room.shortTag}
                      </span>
                    </div>

                    {/* Top Right Savings Pill */}
                    <div className="absolute top-3.5 right-3.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C85A32] text-white text-[11px] font-mono font-semibold shadow">
                        <Sparkles className="w-3 h-3" />
                        Save ${savings}
                      </span>
                    </div>

                    {/* Bottom Floor Label */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white/95 text-xs font-mono">
                      <span>{room.floor}</span>
                      <span>{room.sqft} sq ft</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex-1 flex flex-col p-6">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <h3 className="font-serif text-2xl sm:text-[26px] text-[#181512] leading-tight">
                          {room.name}
                        </h3>
                        <div className="text-xs font-mono uppercase tracking-wider text-[#6B6156] mt-0.5">
                          {room.variant}
                        </div>
                      </div>
                    </div>

                    {/* Quick Spec Pills */}
                    <div className="flex flex-wrap items-center gap-3 py-3 my-2 border-y border-[#F0E9DC] text-xs text-[#4A423A]">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-[#C85A32]" />
                        {room.beds}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#4A5D4E]" />
                        Up to {room.maxGuests}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#8C8073]" />
                        {room.sqft} ft²
                      </span>
                    </div>

                    <p className="text-sm text-[#5C5349] leading-relaxed mb-4 line-clamp-2">
                      {room.description}
                    </p>

                    {/* Top 3 Highlights */}
                    <ul className="space-y-1.5 mb-5">
                      {room.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-[#3D352E]">
                          <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {!fitsGuests && (
                      <div className="mb-4 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                        Max {room.maxGuests} guests for this room — consider our Two Full room for{' '}
                        {totalGuests} guests.
                      </div>
                    )}

                    {/* Price & Actions Footer */}
                    <div className="mt-auto pt-4 border-t border-[#F0E9DC] flex items-end justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-2xl font-bold text-[#181512]">
                            ${room.directRate}
                          </span>
                          <span className="text-xs text-[#7C7165]">/ night</span>
                          <span className="font-mono text-xs text-[#A39889] line-through">
                            ${room.otaRate}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-[#4A5D4E] mt-0.5">
                          ${subtotal} for {nights} {nights === 1 ? 'night' : 'nights'} + tax · $0 fees
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onInspectRoom(room)}
                          className="p-2.5 rounded-xl border border-[#DDD1BE] hover:border-[#181512] text-[#3D352E] transition cursor-pointer"
                          aria-label={`Inspect ${room.name} ${room.variant}`}
                          title="Room details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookRoom(room)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181512] hover:bg-[#C85A32] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>Reserve</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
