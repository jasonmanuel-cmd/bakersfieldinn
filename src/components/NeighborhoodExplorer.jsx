import React, { useState } from 'react'
import { MapPin, Navigation, Clock, Plane, Compass, ExternalLink, Copy, Check } from 'lucide-react'
import { LOCAL_SPOTS, PROPERTY_INFO } from '../data/hotelData'

const CATEGORIES = ['All', 'Airport & Transit', 'Music & Culture', 'Outdoors & Sports', 'Local Dining']

export default function NeighborhoodExplorer() {
  const [selectedSpot, setSelectedSpot] = useState(LOCAL_SPOTS[0])
  const [category, setCategory] = useState('All')
  const [copiedAddress, setCopiedAddress] = useState(false)

  const visibleSpots =
    category === 'All'
      ? LOCAL_SPOTS
      : LOCAL_SPOTS.filter((spot) => spot.category === category)

  const innPos = { x: 46, y: 38 }

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(PROPERTY_INFO.fullAddress)
    setCopiedAddress(true)
    setTimeout(() => setCopiedAddress(false), 2200)
  }

  return (
    <section id="location" className="py-20 sm:py-28 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] mb-3">
              5241 Olive Tree Ct · Off SR-99 at Olive Drive
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#181512] leading-[1.03] tracking-tight">
              Five minutes to your gate. <span className="italic">Minutes to everything Bakersfield.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#DDD1BE] hover:border-[#181512] text-xs font-mono text-[#181512] transition cursor-pointer"
            >
              {copiedAddress ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#4A5D4E]" />
                  Address Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#C85A32]" />
                  {PROPERTY_INFO.fullAddress}
                </>
              )}
            </button>
            <a
              href={PROPERTY_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#181512] hover:bg-[#C85A32] text-white text-xs font-semibold transition"
            >
              <Navigation className="w-3.5 h-3.5" />
              Get Directions
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat)
                const next =
                  cat === 'All'
                    ? LOCAL_SPOTS[0]
                    : LOCAL_SPOTS.find((s) => s.category === cat) || LOCAL_SPOTS[0]
                setSelectedSpot(next)
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                category === cat
                  ? 'bg-[#C85A32] text-white'
                  : 'bg-[#F7F3EC] border border-[#E5DDD0] text-[#4A423A] hover:border-[#181512]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Split: Custom Stylized Map + Spot List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Custom Architectural Vector Map */}
          <div className="lg:col-span-7 relative rounded-3xl bg-[#1A1714] border border-[#2F2924] overflow-hidden p-5 sm:p-6 flex flex-col justify-between min-h-[430px]">
            <div className="flex items-center justify-between text-xs font-mono text-white/65 z-10">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#E88D67]" />
                SAN JOAQUIN VALLEY · NORTHWEST BAKERSFIELD
              </span>
              <span>{PROPERTY_INFO.coordinates}</span>
            </div>

            {/* SVG Architectural Map Canvas */}
            <div className="relative w-full h-[300px] sm:h-[340px] my-3">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full"
                role="img"
                aria-label="Stylized map of Bakersfield Inn near SR-99, Olive Drive, and Meadows Field Airport"
              >
                {/* Subtle topographic grid */}
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="0.3"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />

                {/* Kern River Ribbon */}
                <path
                  d="M 0 74 Q 24 68, 42 62 T 88 54 L 100 50"
                  fill="none"
                  stroke="#3E6B6B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <text x="12" y="77" fill="#77AFAF" fontSize="2.5" fontFamily="monospace" opacity="0.8">
                  KERN RIVER
                </text>

                {/* Highway SR-99 Spine */}
                <path
                  d="M 38 0 L 49 38 L 57 100"
                  fill="none"
                  stroke="#E88D67"
                  strokeWidth="1.6"
                  strokeDasharray="0"
                  opacity="0.65"
                />
                <text x="35" y="12" fill="#F3C5AE" fontSize="2.7" fontFamily="monospace">
                  CA SR-99
                </text>

                {/* Olive Drive East-West */}
                <path
                  d="M 6 38 L 88 38"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1"
                />
                <text x="8" y="36" fill="rgba(255,255,255,0.45)" fontSize="2.4" fontFamily="monospace">
                  OLIVE DR
                </text>

                {/* Airport Drive */}
                <path
                  d="M 50 38 L 64 20 L 76 8"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="0.9"
                />

                {/* Active Route Line from Bakersfield Inn to Selected Spot */}
                <line
                  x1={innPos.x}
                  y1={innPos.y}
                  x2={selectedSpot.mapPos.x}
                  y2={selectedSpot.mapPos.y}
                  stroke="#F3C5AE"
                  strokeWidth="0.9"
                  strokeDasharray="1.8 1.5"
                />
              </svg>

              {/* Interactive Pin: Bakersfield Inn */}
              <div
                style={{ left: `${innPos.x}%`, top: `${innPos.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <div className="relative flex flex-col items-center">
                  <span className="px-2.5 py-1 rounded-full bg-[#C85A32] text-white text-[10px] font-mono font-semibold shadow-lg whitespace-nowrap mb-1 border border-white/30">
                    ★ BAKERSFIELD INN
                  </span>
                  <span className="w-4 h-4 rounded-full bg-[#C85A32] ring-4 ring-[#C85A32]/35 border-2 border-white" />
                </div>
              </div>

              {/* Interactive Pins: Local Landmarks */}
              {visibleSpots.map((spot) => {
                const isSelected = spot.id === selectedSpot.id
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedSpot(spot)}
                    style={{ left: `${spot.mapPos.x}%`, top: `${spot.mapPos.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all cursor-pointer ${
                      isSelected ? 'z-30 scale-110' : 'z-10 opacity-85 hover:opacity-100'
                    }`}
                    aria-label={`Select ${spot.name}`}
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                          isSelected
                            ? 'bg-white border-[#C85A32] ring-4 ring-white/25'
                            : 'bg-[#2C2620] border-white/70 hover:bg-white'
                        }`}
                      />
                      <span
                        className={`mt-1 px-2 py-0.5 rounded-md text-[10px] font-mono whitespace-nowrap transition ${
                          isSelected
                            ? 'bg-white text-[#181512] font-semibold shadow-md'
                            : 'bg-[#181512]/80 text-white/80'
                        }`}
                      >
                        {spot.id === 'bfl' ? 'BFL Airport' : spot.name.split(' ')[0]}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Selected Spot Spotlight Card inside Map */}
            <div className="relative z-10 rounded-2xl bg-white/8 backdrop-blur-md border border-white/15 p-4 sm:p-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  {selectedSpot.id === 'bfl' ? (
                    <Plane className="w-4 h-4 text-[#F3C5AE]" />
                  ) : (
                    <MapPin className="w-4 h-4 text-[#F3C5AE]" />
                  )}
                  <h3 className="font-serif text-2xl leading-none">{selectedSpot.name}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C85A32]/25 text-[#F3C5AE] font-mono text-[11px]">
                  <Clock className="w-3 h-3" />
                  {selectedSpot.driveTime} · {selectedSpot.distance}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-2">
                {selectedSpot.description}
              </p>
              <p className="text-xs font-mono text-[#A8C9AE]">
                Local Tip: {selectedSpot.tip}
              </p>
            </div>
          </div>

          {/* Right: Clickable Destination List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {visibleSpots.map((spot) => {
              const active = spot.id === selectedSpot.id
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedSpot(spot)}
                  className={`contrast-card w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#181512] text-white border-[#181512] shadow-lg'
                      : 'bg-white text-[#181512] border-[#E5DDD0] hover:border-[#C85A32]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div
                        className={`font-mono text-[10px] uppercase tracking-widest mb-0.5 ${
                          active ? 'text-[#F3C5AE]' : 'text-[#7C7165]'
                        }`}
                      >
                        {spot.category}
                      </div>
                      <div className="font-semibold text-sm sm:text-base">{spot.name}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div
                        className={`font-mono text-xs font-semibold ${
                          active ? 'text-white' : 'text-[#C85A32]'
                        }`}
                      >
                        {spot.driveTime}
                      </div>
                      <div
                        className={`font-mono text-[11px] ${
                          active ? 'text-white/65' : 'text-[#7C7165]'
                        }`}
                      >
                        {spot.distance}
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
