import React from 'react'
import {
  X,
  BedDouble,
  Users,
  Maximize2,
  Check,
  Accessibility,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'
import { diffNights, formatShortDate } from '../utils/dates'
import { PROPERTY_INFO } from '../data/hotelData'

export default function RoomDetailModal({ room, stay, onClose, onBook }) {
  if (!room) return null

  const nights = diffNights(stay.checkIn, stay.checkOut)
  const roomSubtotal = room.directRate * nights
  const estTax = Math.round(roomSubtotal * PROPERTY_INFO.taxRate)
  const total = roomSubtotal + estTax

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181512]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${room.name} details`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FBF9F5] border border-[#DDD1BE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-72">
          <img
            src={room.image}
            alt={`${room.name} ${room.variant}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/70 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#181512] flex items-center justify-center shadow-lg cursor-pointer"
            aria-label="Close room details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="font-mono text-xs uppercase tracking-widest text-[#F3C5AE] mb-1">
              {room.variant} · {room.floor}
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl leading-none">{room.name}</h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Specs */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DDD0]">
              <BedDouble className="w-4 h-4 text-[#C85A32] mb-1.5" />
              <div className="text-xs text-[#7C7165]">Bedding</div>
              <div className="text-sm font-semibold text-[#181512]">{room.beds}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DDD0]">
              <Users className="w-4 h-4 text-[#4A5D4E] mb-1.5" />
              <div className="text-xs text-[#7C7165]">Capacity</div>
              <div className="text-sm font-semibold text-[#181512]">Up to {room.maxGuests} Guests</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DDD0]">
              <Maximize2 className="w-4 h-4 text-[#8C8073] mb-1.5" />
              <div className="text-xs text-[#7C7165]">Room Size</div>
              <div className="text-sm font-semibold text-[#181512]">{room.sqft} sq ft</div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#3D352E] leading-relaxed">{room.description}</p>

          {/* Amenities List */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#7C7165] mb-3">
              Included in Every Stay
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-2.5 text-sm text-[#181512] bg-white px-3.5 py-2.5 rounded-xl border border-[#EBE3D5]"
                >
                  <Check className="w-4 h-4 text-[#4A5D4E] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ADA Section if Applicable */}
          {room.adaFeatures.length > 0 && (
            <div className="p-5 rounded-2xl bg-[#E9EFEA] border border-[#C9D8CC]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#181512] mb-2.5">
                <Accessibility className="w-4 h-4 text-[#4A5D4E]" />
                ADA Mobility &amp; Hearing Specifications
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#314034]">
                {room.adaFeatures.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Transparent Pricing Footer */}
          <div className="p-5 rounded-2xl bg-[#181512] text-[#F7F3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#F3C5AE]">
                Direct Estimate · {formatShortDate(stay.checkIn)} – {formatShortDate(stay.checkOut)}
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-mono text-2xl font-bold">${total}</span>
                <span className="text-xs text-white/70">
                  total (${room.directRate} × {nights} {nights === 1 ? 'night' : 'nights'} + ${estTax}{' '}
                  est. tax · $0 fees)
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] text-[#A8C9AE] mt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Best Direct Rate Guarantee · Free Cancellation Available
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose()
                onBook(room)
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C85A32] hover:bg-[#AD4924] text-white text-sm font-semibold transition cursor-pointer shrink-0"
            >
              <span>Reserve Direct</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
