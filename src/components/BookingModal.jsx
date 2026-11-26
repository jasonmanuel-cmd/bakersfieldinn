import React, { useState, useMemo } from 'react'
import {
  X,
  Check,
  ShieldCheck,
  Sparkles,
  Calendar,
  Users,
  PawPrint,
  Car,
  Accessibility,
  Clock,
  ArrowRight,
  ArrowLeft,
  Copy,
  Printer,
  Tag,
} from 'lucide-react'
import { PROPERTY_INFO, PROMO_CODES, ROOMS } from '../data/hotelData'
import { diffNights, formatFullDate } from '../utils/dates'

export default function BookingModal({ room, stay, onClose }) {
  const [selectedRoomId, setSelectedRoomId] = useState(room?.id || ROOMS[0].id)
  const [step, setStep] = useState(1) // 1 = Rate & Prefs, 2 = Guest Details, 3 = Confirmed Pass
  const [ratePlan, setRatePlan] = useState('flexible') // 'flexible' | 'saver'
  const [promoInput, setPromoInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState(null)
  const [promoError, setPromoError] = useState('')

  const [prefs, setPrefs] = useState({
    bringingPet: stay.pets > 0,
    groundFloor: room?.accessible || false,
    lateArrival: false,
    truckParking: false,
    adaKit: room?.accessible || false,
  })

  const [guest, setGuest] = useState({
    fullName: '',
    email: '',
    phone: '',
    arrivalWindow: '3:00 PM – 6:00 PM',
    notes: '',
  })
  const [formError, setFormError] = useState('')
  const [copiedCode, setCopiedCode] = useState(false)

  const confirmationCode = useMemo(() => {
    const rand = Math.floor(1000 + Math.random() * 9000)
    return `BKI-2027-${rand}`
  }, [])

  if (!room) return null

  const activeRoom = ROOMS.find((r) => r.id === selectedRoomId) || room
  const nights = diffNights(stay.checkIn, stay.checkOut)
  const baseNightly =
    ratePlan === 'saver' ? Math.round(activeRoom.directRate * 0.9) : activeRoom.directRate
  const rawSubtotal = baseNightly * nights
  const promoDiscount = appliedPromo ? Math.round(rawSubtotal * appliedPromo.discount) : 0
  const discountedSubtotal = rawSubtotal - promoDiscount
  const taxes = Math.round(discountedSubtotal * PROPERTY_INFO.taxRate)
  const grandTotal = discountedSubtotal + taxes
  const otaTotal = Math.round(activeRoom.otaRate * nights * (1 + PROPERTY_INFO.taxRate)) + 12
  const totalSaved = Math.max(0, otaTotal - grandTotal)

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase()
    if (!code) return
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] })
      setPromoError('')
    } else {
      setPromoError('Try DIRECT10, AIRPORT, or SR99')
    }
  }

  const handleConfirmBooking = (e) => {
    e.preventDefault()
    if (!guest.fullName.trim() || !guest.email.trim() || !guest.phone.trim()) {
      setFormError('Please fill in your name, email, and mobile number for instant confirmation.')
      return
    }
    setFormError('')
    setStep(3)
  }

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(confirmationCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#181512]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Direct room reservation"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FBF9F5] border border-[#DDD1BE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E5DDD0]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C85A32]">
              Direct Reservation · BakersfieldInn.com
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#181512] leading-tight">
              {step === 1 && 'Customize your direct stay'}
              {step === 2 && 'Guest details & arrival'}
              {step === 3 && 'Your room is confirmed'}
            </h3>
          </div>

          {/* Stepper Indicator */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px]">
              {[1, 2, 3].map((s) => (
                <span
                  key={s}
                  className={`px-2.5 py-1 rounded-full ${
                    step === s
                      ? 'bg-[#181512] text-white'
                      : step > s
                      ? 'bg-[#E9EFEA] text-[#4A5D4E]'
                      : 'bg-[#EBE3D5] text-[#8C8073]'
                  }`}
                >
                  {s === 1 ? '1. Stay' : s === 2 ? '2. Details' : '3. Pass'}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-[#DDD1BE] hover:bg-white flex items-center justify-center cursor-pointer"
              aria-label="Close booking window"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {step < 3 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Left Column: Interactive Form Steps */}
              <div className="lg:col-span-7 space-y-6">
                {step === 1 && (
                  <>
                    {/* Room Switcher */}
                    <div>
                      <label
                        htmlFor="room-select"
                        className="block font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-2"
                      >
                        Selected Room
                      </label>
                      <select
                        id="room-select"
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-[#DDD1BE] text-sm font-semibold text-[#181512] focus:border-[#C85A32] focus:outline-none"
                      >
                        {ROOMS.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name} ({r.variant}) — ${r.directRate}/night
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Rate Plan Selection */}
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-2.5">
                        Choose Direct Rate Plan
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setRatePlan('flexible')}
                          className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                            ratePlan === 'flexible'
                              ? 'border-[#C85A32] bg-white ring-2 ring-[#C85A32]/15'
                              : 'border-[#E5DDD0] bg-white/70 hover:border-[#C8BFB2]'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-semibold text-[#181512]">
                              Direct Flexible
                            </span>
                            <span className="font-mono text-sm font-bold text-[#181512]">
                              ${activeRoom.directRate}/nt
                            </span>
                          </div>
                          <p className="text-xs text-[#5C5349]">
                            Free cancellation up to 24 hours before check-in. Pay at check-in.
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setRatePlan('saver')}
                          className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                            ratePlan === 'saver'
                              ? 'border-[#C85A32] bg-white ring-2 ring-[#C85A32]/15'
                              : 'border-[#E5DDD0] bg-white/70 hover:border-[#C8BFB2]'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-semibold text-[#181512]">
                              Direct Saver (-10%)
                            </span>
                            <span className="font-mono text-sm font-bold text-[#C85A32]">
                              ${Math.round(activeRoom.directRate * 0.9)}/nt
                            </span>
                          </div>
                          <p className="text-xs text-[#5C5349]">
                            Our lowest possible Bakersfield fare. Instant room lock-in.
                          </p>
                        </button>
                      </div>
                    </div>

                    {/* Complimentary Stay Preferences */}
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-2.5">
                        Complimentary Direct Requests ($0)
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {[
                          {
                            key: 'bringingPet',
                            label: 'Bringing Pet(s) — Free',
                            icon: PawPrint,
                          },
                          {
                            key: 'groundFloor',
                            label: 'Ground-Floor Priority',
                            icon: Accessibility,
                          },
                          {
                            key: 'lateArrival',
                            label: 'Late Check-In (After 10 PM)',
                            icon: Clock,
                          },
                          {
                            key: 'truckParking',
                            label: 'Truck / RV Oversized Space',
                            icon: Car,
                          },
                        ].map((opt) => {
                          const Icon = opt.icon
                          const active = prefs[opt.key]
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() =>
                                setPrefs((p) => ({ ...p, [opt.key]: !p[opt.key] }))
                              }
                              className={`flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl border text-xs font-medium transition cursor-pointer ${
                                active
                                  ? 'border-[#4A5D4E] bg-[#E9EFEA] text-[#181512]'
                                  : 'border-[#E5DDD0] bg-white text-[#4A423A] hover:border-[#C8BFB2]'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <Icon className="w-3.5 h-3.5 text-[#4A5D4E]" />
                                {opt.label}
                              </span>
                              {active && <Check className="w-3.5 h-3.5 text-[#4A5D4E]" />}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Promo Code */}
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-2">
                        Direct Promo Code (Optional)
                      </div>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-4 h-4 text-[#8C8073] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="Try DIRECT10 or AIRPORT"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#DDD1BE] text-sm font-mono uppercase focus:border-[#C85A32] focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="px-4 py-2.5 rounded-xl bg-[#181512] text-white text-xs font-semibold hover:bg-[#C85A32] transition cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {promoError && (
                        <p className="text-xs text-[#C85A32] mt-1.5 font-mono">{promoError}</p>
                      )}
                      {appliedPromo && (
                        <p className="text-xs text-[#4A5D4E] mt-1.5 font-mono font-medium">
                          Applied {appliedPromo.code}: {appliedPromo.label} (-${promoDiscount})
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full py-3.5 px-6 rounded-2xl bg-[#181512] hover:bg-[#C85A32] text-white text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                      <span>Continue to Guest Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {step === 2 && (
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={guest.fullName}
                        onChange={(e) => setGuest({ ...guest, fullName: e.target.value })}
                        placeholder="Alex Rivera"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#DDD1BE] text-sm focus:border-[#C85A32] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={guest.email}
                          onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                          placeholder="alex@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#DDD1BE] text-sm focus:border-[#C85A32] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-1.5">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={guest.phone}
                          onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                          placeholder="(661) 555-0192"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#DDD1BE] text-sm focus:border-[#C85A32] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-1.5">
                        Estimated Arrival Window (24/7 Desk Open)
                      </label>
                      <select
                        value={guest.arrivalWindow}
                        onChange={(e) => setGuest({ ...guest, arrivalWindow: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#DDD1BE] text-sm focus:border-[#C85A32] focus:outline-none"
                      >
                        <option>3:00 PM – 6:00 PM</option>
                        <option>6:00 PM – 9:00 PM</option>
                        <option>9:00 PM – Midnight</option>
                        <option>Midnight – 3:00 AM (Late Flight / SR-99)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-widest text-[#7C7165] mb-1.5">
                        Special Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={guest.notes}
                        onChange={(e) => setGuest({ ...guest, notes: e.target.value })}
                        placeholder="E.g. Early airport wake-up call, traveling with a small dog..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#DDD1BE] text-sm focus:border-[#C85A32] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
                        {formError}
                      </div>
                    )}

                    <div className="p-3.5 rounded-2xl bg-[#E9EFEA] border border-[#C9D8CC] text-xs text-[#2E3D31] flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#4A5D4E] shrink-0" />
                      <span>
                        No prepayment charged today in this preview — pay directly at the Bakersfield
                        Inn front desk upon arrival.
                      </span>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-5 py-3.5 rounded-2xl border border-[#DDD1BE] hover:bg-white text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3.5 px-6 rounded-2xl bg-[#C85A32] hover:bg-[#AD4924] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#C85A32]/25 transition cursor-pointer"
                      >
                        <span>Confirm Direct Reservation</span>
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: Live Summary Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-white border border-[#E5DDD0] overflow-hidden sticky top-24">
                  <div className="h-36 relative">
                    <img
                      src={activeRoom.image}
                      alt={activeRoom.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/70 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <div className="font-serif text-2xl leading-none">{activeRoom.name}</div>
                      <div className="font-mono text-[11px] text-white/80 mt-0.5">
                        {activeRoom.variant} · {activeRoom.beds}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="space-y-2 pb-4 border-b border-[#F0E9DC] text-xs">
                      <div className="flex items-center justify-between text-[#3D352E]">
                        <span className="inline-flex items-center gap-1.5 text-[#7C7165]">
                          <Calendar className="w-3.5 h-3.5" /> Check-In
                        </span>
                        <span className="font-medium">{formatFullDate(stay.checkIn)}</span>
                      </div>
                      <div className="flex items-center justify-between text-[#3D352E]">
                        <span className="inline-flex items-center gap-1.5 text-[#7C7165]">
                          <Calendar className="w-3.5 h-3.5" /> Check-Out
                        </span>
                        <span className="font-medium">{formatFullDate(stay.checkOut)}</span>
                      </div>
                      <div className="flex items-center justify-between text-[#3D352E]">
                        <span className="inline-flex items-center gap-1.5 text-[#7C7165]">
                          <Users className="w-3.5 h-3.5" /> Party
                        </span>
                        <span className="font-medium">
                          {stay.adults} Adult{stay.adults > 1 ? 's' : ''}
                          {stay.kids > 0 ? `, ${stay.kids} Kid${stay.kids > 1 ? 's' : ''}` : ''}
                          {prefs.bringingPet ? ' · Pet Friendly ($0)' : ''}
                        </span>
                      </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between text-[#3D352E]">
                        <span>
                          ${baseNightly} × {nights} {nights === 1 ? 'night' : 'nights'}
                        </span>
                        <span className="font-mono">${rawSubtotal}</span>
                      </div>
                      {promoDiscount > 0 && (
                        <div className="flex justify-between text-[#4A5D4E] font-medium">
                          <span>Promo ({appliedPromo.code})</span>
                          <span className="font-mono">-${promoDiscount}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-[#3D352E]">
                        <span>Kern County Tax (12%)</span>
                        <span className="font-mono">${taxes}</span>
                      </div>
                      <div className="flex justify-between text-[#4A5D4E] font-medium">
                        <span>Resort, Wi-Fi, Parking &amp; Pet Fees</span>
                        <span className="font-mono">$0</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E5DDD0] flex items-baseline justify-between">
                      <span className="font-semibold text-sm text-[#181512]">Estimated Total</span>
                      <span className="font-mono text-2xl font-bold text-[#181512]">
                        ${grandTotal}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#C85A32]/10 border border-[#C85A32]/25 text-xs text-[#8C3718] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 shrink-0 text-[#C85A32]" />
                      <span>
                        You save <strong>${totalSaved}</strong> compared to major third-party
                        booking sites.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Step 3: 2027 Digital Express Check-In Pass */
            <div className="max-w-2xl mx-auto">
              <div className="rounded-3xl bg-[#181512] text-[#F7F3EC] p-6 sm:p-8 shadow-2xl border border-[#2F2924]">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/15">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[11px] mb-3">
                      <Check className="w-3.5 h-3.5" />
                      DIRECT STAY CONFIRMED
                    </div>
                    <h4 className="font-serif text-3xl sm:text-4xl leading-none mb-1.5">
                      See you in Bakersfield, {guest.fullName.split(' ')[0]}!
                    </h4>
                    <p className="text-xs sm:text-sm text-white/70">
                      Show this express pass at our 24/7 front desk ({PROPERTY_INFO.fullAddress}).
                    </p>
                  </div>

                  {/* Stylized Express QR Graphic */}
                  <div className="bg-white p-2.5 rounded-2xl shrink-0">
                    <svg width="76" height="76" viewBox="0 0 21 21" aria-label="Express Check-In QR">
                      <rect width="21" height="21" fill="#ffffff" />
                      <path
                        fill="#181512"
                        d="M1,1 h7 v7 h-7 z M2,2 v5 h5 v-5 z M3,3 h3 v3 h-3 z M13,1 h7 v7 h-7 z M14,2 v5 h5 v-5 z M15,3 h3 v3 h-3 z M1,13 h7 v7 h-7 z M2,14 v5 h5 v-5 z M3,15 h3 v3 h-3 z M10,2 h1 v2 h-1 z M10,6 h2 v2 h-2 z M9,9 h3 v3 h-3 z M14,10 h2 v2 h-2 z M18,10 h2 v1 h-2 z M10,14 h3 v2 h-3 z M15,14 h2 v4 h-2 z M18,15 h2 v4 h-2 z M11,18 h3 v2 h-3 z"
                      />
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-b border-white/15 text-xs">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                      Confirmation #
                    </div>
                    <div className="font-mono text-base font-bold text-[#F3C5AE] mt-1">
                      {confirmationCode}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                      Room Type
                    </div>
                    <div className="font-semibold text-sm mt-1">{activeRoom.name}</div>
                    <div className="text-white/65 text-[11px]">{activeRoom.variant}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                      Total Due at Desk
                    </div>
                    <div className="font-mono text-base font-bold mt-1">${grandTotal}</div>
                    <div className="text-emerald-300 text-[11px]">Saved ${totalSaved} direct</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                      Check-In
                    </div>
                    <div className="font-medium mt-1">{formatFullDate(stay.checkIn)}</div>
                    <div className="text-white/65 text-[11px]">{guest.arrivalWindow}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                      Check-Out
                    </div>
                    <div className="font-medium mt-1">{formatFullDate(stay.checkOut)}</div>
                    <div className="text-white/65 text-[11px]">By 11:00 AM</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                      24/7 Front Desk
                    </div>
                    <div className="font-mono mt-1">{PROPERTY_INFO.phone}</div>
                    <div className="text-white/65 text-[11px]">Olive Drive Exit · SR-99</div>
                  </div>
                </div>

                <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono cursor-pointer"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedCode ? 'Copied Code' : 'Copy Code'}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print Pass
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#AD4924] text-white text-xs font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
