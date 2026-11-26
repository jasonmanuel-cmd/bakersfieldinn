import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroBooking from './components/HeroBooking'
import DirectAdvantage from './components/DirectAdvantage'
import RoomsSection from './components/RoomsSection'
import AmenitiesBento from './components/AmenitiesBento'
import NeighborhoodExplorer from './components/NeighborhoodExplorer'
import ReviewsAndFaq from './components/ReviewsAndFaq'
import Footer from './components/Footer'
import RoomDetailModal from './components/RoomDetailModal'
import BookingModal from './components/BookingModal'
import ConciergeWidget from './components/ConciergeWidget'
import { ROOMS } from './data/hotelData'
import { getDefaultDates } from './utils/dates'

export default function App() {
  const defaults = getDefaultDates()

  const [stay, setStay] = useState({
    checkIn: defaults.checkIn,
    checkOut: defaults.checkOut,
    adults: 2,
    kids: 0,
    pets: 0,
    adaOnly: false,
  })

  const [activeFilter, setActiveFilter] = useState('all')
  const [inspectRoom, setInspectRoom] = useState(null)
  const [bookingRoom, setBookingRoom] = useState(null)
  const [promoCopied, setPromoCopied] = useState(false)

  const [a11y, setA11y] = useState({
    largeText: false,
    highContrast: false,
    reducedMotion: false,
  })

  // Apply native accessibility classes to <html>
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('a11y-large-text', a11y.largeText)
    root.classList.toggle('a11y-high-contrast', a11y.highContrast)
    root.classList.toggle('a11y-reduced-motion', a11y.reducedMotion)
  }, [a11y])

  // Prevent background scroll when a modal is open
  useEffect(() => {
    if (inspectRoom || bookingRoom) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [inspectRoom, bookingRoom])

  const handleSearchRooms = () => {
    if (stay.adaOnly) {
      setActiveFilter('accessible')
    }
    const el = document.getElementById('rooms')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleQuickBook = () => {
    const defaultRoom = stay.adaOnly
      ? ROOMS.find((r) => r.accessible) || ROOMS[0]
      : stay.adults + stay.kids > 2
      ? ROOMS.find((r) => r.category === 'double') || ROOMS[1]
      : ROOMS[0]
    setBookingRoom(defaultRoom)
  }

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText('DIRECT10')
    setPromoCopied(true)
    setTimeout(() => setPromoCopied(false), 2400)
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#181512]">
      <Navbar
        onOpenQuickBook={handleQuickBook}
        a11y={a11y}
        setA11y={setA11y}
      />

      <main>
        <HeroBooking
          stay={stay}
          setStay={setStay}
          onSearchRooms={handleSearchRooms}
        />

        <DirectAdvantage
          stay={stay}
          onCopyPromo={handleCopyPromo}
          promoCopied={promoCopied}
        />

        <RoomsSection
          stay={stay}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          onInspectRoom={(room) => setInspectRoom(room)}
          onBookRoom={(room) => setBookingRoom(room)}
        />

        <AmenitiesBento />

        <NeighborhoodExplorer />

        <ReviewsAndFaq onOpenQuickBook={handleQuickBook} />
      </main>

      <Footer onOpenQuickBook={handleQuickBook} />

      {/* Modals */}
      <RoomDetailModal
        room={inspectRoom}
        stay={stay}
        onClose={() => setInspectRoom(null)}
        onBook={(room) => setBookingRoom(room)}
      />

      <BookingModal
        room={bookingRoom}
        stay={stay}
        onClose={() => setBookingRoom(null)}
      />

      {/* 2027 Floating Concierge */}
      <ConciergeWidget onOpenQuickBook={handleQuickBook} />
    </div>
  )
}
