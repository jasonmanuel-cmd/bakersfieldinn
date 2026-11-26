import React, { useState, useRef, useEffect } from 'react'
import { MessageSquare, X, Send, Sparkles, ArrowUpRight } from 'lucide-react'
import { PROPERTY_INFO } from '../data/hotelData'

const QUICK_PROMPTS = [
  'Are pets really free?',
  'How close to Meadows Field Airport?',
  'Do you have truck parking?',
  'Tell me about ADA accessible rooms',
  'What is the promo code?',
]

function getConciergeReply(input) {
  const q = input.toLowerCase()

  if (q.includes('pet') || q.includes('dog') || q.includes('cat')) {
    return 'Yes! Up to 2 pets stay completely free per room at Bakersfield Inn—no nightly pet fee, and service animals are always welcome. Our exterior walk-up doors make morning walks super easy!'
  }
  if (q.includes('airport') || q.includes('bfl') || q.includes('meadows') || q.includes('flight')) {
    return 'Meadows Field Airport (BFL) is just a 5-minute drive via Olive Drive & Airport Drive. Our 24-hour front desk can even set an early wake-up call and has complimentary morning coffee waiting.'
  }
  if (q.includes('truck') || q.includes('rv') || q.includes('bus') || q.includes('park')) {
    return 'Standard guest self-parking is 100% free right outside your room. We also offer dedicated oversized parking on-site for commercial trucks, trailers, buses, and RVs—just select the Oversized Parking option when booking or call (661) 392-9700.'
  }
  if (q.includes('ada') || q.includes('access') || q.includes('wheelchair') || q.includes('handicap')) {
    return 'We have 6 ground-floor ADA Accessible rooms (both Queen and Two Full options) with step-free paths from accessible van parking, grab bars, assistive listening devices, and an ADA hydraulic hoist at our outdoor pool.'
  }
  if (q.includes('promo') || q.includes('code') || q.includes('discount') || q.includes('cheap') || q.includes('rate') || q.includes('price')) {
    return 'Booking direct here guarantees our lowest fare—starting at $49/night for Standard Queen and $58/night for Two Full Beds with $0 resort fees. Use code DIRECT10 (10% off) or AIRPORT (12% off) during checkout!'
  }
  if (q.includes('check') || q.includes('late') || q.includes('hour') || q.includes('time')) {
    return 'Check-in runs from 3:00 PM all the way until 3:00 AM with our staffed 24-hour front desk—perfect for late Highway 99 drives or midnight flights. Check-out is 11:00 AM.'
  }
  if (q.includes('pool') || q.includes('swim')) {
    return 'Our sunlit outdoor courtyard pool is open year-round with travertine lounge seating and an ADA pool hoist on site.'
  }
  if (q.includes('smok')) {
    return 'We offer clearly separated Non-Smoking rooms (majority of our 108 rooms) as well as dedicated Smoking-Permitted Queen and Two Full rooms in a designated exterior wing.'
  }
  if (q.includes('address') || q.includes('where') || q.includes('direction') || q.includes('99')) {
    return `We are located at ${PROPERTY_INFO.fullAddress}, right off CA State Route 99 at the Olive Drive exit. Need live directions or help from our front desk? Call ${PROPERTY_INFO.phone} anytime.`
  }
  return `Happy to help! Bakersfield Inn (${PROPERTY_INFO.fullAddress}) offers modernized rooms from $49/night, free Wi-Fi, free parking, an outdoor pool, free pet stays, and 24/7 front desk service. Ask me about pets, Meadows Field Airport, truck parking, ADA rooms, or tap Book Direct below!`
}

export default function ConciergeWidget({ onOpenQuickBook }) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I’m Olive, your 24/7 Bakersfield Inn concierge. Ask me anything about direct rates, free pet stays, Meadows Field Airport, ADA rooms, or late SR-99 check-in.',
    },
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const reply = getConciergeReply(trimmed)
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply },
    ])
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div
          className="w-[345px] sm:w-[380px] max-w-[calc(100vw-2rem)] rounded-3xl bg-[#FBF9F5] border border-[#DDD1BE] shadow-2xl overflow-hidden flex flex-col"
          role="dialog"
          aria-label="Olive 24/7 Concierge"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-[#181512] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#C85A32] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold leading-tight">Olive · Inn Concierge</div>
                <div className="font-mono text-[10px] text-emerald-300 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Instant Local &amp; Booking Help
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer"
              aria-label="Close concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="p-4 h-72 overflow-y-auto space-y-3 bg-[#F7F3EC]/60">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#181512] text-white rounded-br-sm'
                      : 'bg-white border border-[#E5DDD0] text-[#26211C] rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 py-2.5 border-t border-[#EBE3D5] bg-white flex items-center gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="px-3 py-1 rounded-full bg-[#F7F3EC] hover:bg-[#EBE3D5] border border-[#E5DDD0] text-[11px] text-[#3D352E] whitespace-nowrap transition cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="p-3 bg-white border-t border-[#EBE3D5] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about rooms, pets, BFL..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-[#F7F3EC] text-xs text-[#181512] focus:outline-none focus:ring-1 focus:ring-[#C85A32]"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#181512] hover:bg-[#C85A32] text-white transition cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Direct Booking Footer */}
          <div className="px-4 py-2.5 bg-[#F7F3EC] border-t border-[#E5DDD0] flex items-center justify-between text-[11px]">
            <span className="text-[#6B6156]">Ready to lock in $49/nt?</span>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onOpenQuickBook()
              }}
              className="inline-flex items-center gap-1 font-semibold text-[#C85A32] hover:underline cursor-pointer"
            >
              Book Direct <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-[#181512] hover:bg-[#C85A32] text-white shadow-2xl shadow-black/30 border border-white/15 transition-all cursor-pointer"
          aria-label="Open Olive 24/7 Concierge"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <MessageSquare className="w-4 h-4" />
          <span className="text-xs font-semibold tracking-wide">Ask Olive · 24/7</span>
        </button>
      )}
    </div>
  )
}
