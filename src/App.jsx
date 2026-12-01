import { useState } from 'react'
import { ArrowRight, Menu, X, ShieldCheck } from 'lucide-react'
import NearbySection from './components/NearbySection'

const rooms = [
  { id: 'one', title: 'One bed', audience: 'SOLO / COUPLES', image: '/images/room-queen.jpg', description: 'A simple room option for one or two travelers. Exact bed size, features, and availability require property confirmation.' },
  { id: 'two', title: 'Two beds', audience: 'GROUPS / FAMILIES', image: '/images/room-double.jpg', description: 'An option to explore for travelers sharing a room. Occupancy and room details require property confirmation.' },
  { id: 'access', title: 'Accessible rooms', audience: 'ACCESS NEEDS', image: '/images/room-accessible.jpg', description: 'Contact the property to confirm the specific accessibility features needed for your stay.' },
]

const questions = [
  ['Can I reserve a room on this site?', 'No. This is a design preview. It does not show live availability, accept guest details, or create a reservation.'],
  ['Are the rates and room photos current?', 'No rates are shown. Images are prototype visuals and have not been verified with the property. Confirm rooms and prices through an approved booking channel.'],
  ['How do I ask about accessibility?', 'Ask the property about the exact room features you need before booking. Accessible room inventory and features have not been confirmed for this preview.'],
  ['Where can I eat near 5241 Olive Tree Ct?', 'Hodel’s Country Dining is listed at 5917 Knudsen Dr, and Tacos La Villa is listed at 5646 State Rd in Bakersfield. Check each business for current hours before visiting.'],
  ['Which stores are near the property?', '7-Eleven is listed at 5203 Olive Dr, and Dollar Tree is listed at 5360 Olive Dr Suite B in Bakersfield. Use the map above for directions.'],
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const visibleRooms = filter === 'all' ? rooms : rooms.filter(room => room.id === filter)
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="preview-strip">DESIGN PREVIEW <span>/</span> PROPERTY DETAILS PENDING APPROVAL</div>
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="BI. Bakersfield Inn working name, top of page"><span className="wordmark-mark">BI<span>.</span></span><span className="wordmark-name">BAKERSFIELD<br/>INN <small>WORKING NAME</small></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <a href="#rooms" onClick={() => setMenuOpen(false)}>Rooms</a>
        <a href="#location" onClick={() => setMenuOpen(false)}>Location</a>
        <a href="#questions" onClick={() => setMenuOpen(false)}>Questions</a>
        <a className="nav-cta" href="#booking" onClick={() => setMenuOpen(false)}>Booking status <ArrowRight size={16} aria-hidden="true"/></a>
      </nav>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-heading">
        <div className="hero-photo" role="img" aria-label="Concept image used in this hotel design preview"/>
        <div className="hero-content">
          <div className="eyebrow light"><span/> A STAY IN BAKERSFIELD, CALIFORNIA</div>
          <h1 id="hero-heading">Your next stop,<br/><em>made simple.</em></h1>
          <p>Explore a clearer way to find a room near Bakersfield’s airport corridor. This concept is ready for property details and an approved reservation link.</p>
          <div className="hero-actions"><a className="button button-light" href="#rooms">Explore rooms <ArrowRight size={18} aria-hidden="true"/></a><a className="text-link" href="#location">See the location ↗</a></div>
        </div>
        <div className="hero-side-label">IMAGE FROM PROTOTYPE · PROPERTY PHOTO UNVERIFIED</div>
        <div className="hero-counter"><b>01</b> / 03 &nbsp; THE STAY</div>
      </section>
      <div className="quick-facts" aria-label="Preview highlights"><span>01 <strong>Explore room types</strong></span><span>02 <strong>Find the property</strong></span><span>03 <strong>Confirm before booking</strong></span></div>
      <section className="intro section-pad" aria-labelledby="intro-heading">
        <div className="eyebrow"><span/> THE EXPERIENCE</div>
        <div><h2 id="intro-heading">A little more clarity.<br/><em>A lot less guesswork.</em></h2><p>Travel plans move quickly. See the room options, understand what still needs confirmation, and know exactly when you are leaving the preview for a real booking channel.</p></div>
      </section>
      <section className="rooms section-pad" id="rooms" aria-labelledby="rooms-heading">
        <div className="section-heading"><div><div className="eyebrow"><span/> STAY OPTIONS</div><h2 id="rooms-heading">Find your fit<span className="accent-dot">.</span></h2></div><p>Room categories below are for this concept. Details, photos, accessibility features, and availability need property approval.</p></div>
        <div className="filters" role="group" aria-label="Filter room concepts">{[['all','All rooms'],['one','One bed'],['two','Two beds'],['access','Accessible']].map(([id,label]) => <button key={id} type="button" className={filter === id ? 'filter active' : 'filter'} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}</div>
        <div className="room-list">{visibleRooms.map((room) => <article className="room-row" key={room.id}><div className="room-image-wrap"><img src={room.image} alt={`Illustrative ${room.title.toLowerCase()} room image from the prototype; actual property photo unverified`} loading="lazy" width="600" height="420"/><span>ILLUSTRATIVE IMAGE</span></div><div className="room-info"><span className="room-number">{room.audience}</span><h3>{room.title}</h3><p>{room.description}</p><a href="#booking">How to book <ArrowRight size={17} aria-hidden="true"/></a></div></article>)}</div>
      </section>
      <NearbySection/>
      <section className="faq section-pad" id="questions" aria-labelledby="faq-heading"><div><div className="eyebrow"><span/> GOOD TO KNOW</div><h2 id="faq-heading">The important<br/><em>details, up front.</em></h2></div><div className="faq-list">{questions.map(([question,answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
      <section className="booking section-pad" id="booking" aria-labelledby="booking-heading"><div className="eyebrow light"><span/> BEFORE YOU BOOK</div><h2 id="booking-heading">Ready for the real thing?<br/><em>We’re not there yet.</em></h2><p>This preview cannot reserve a room. The property must approve its current brand, room information, imagery, contact details, and official booking destination before a booking button can be enabled.</p><div className="booking-note" role="note"><ShieldCheck size={20} aria-hidden="true"/><span><strong>Preview only.</strong> Booking is unavailable here. No guest information is collected.</span></div><div className="booking-steps"><span><b>01</b> Confirm property details</span><span><b>02</b> Connect approved booking link</span><span><b>03</b> Test a real reservation handoff</span></div></section>
    </main>
    <footer className="site-footer"><div className="footer-top"><div className="wordmark"><span className="wordmark-mark">BI<span>.</span></span><span className="wordmark-name">BAKERSFIELD<br/>INN <small>WORKING NAME</small></span></div><p>Thoughtful stays start with clear information.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Bakersfield Inn concept. Brand pending approval.</span><a href="#top">Back to top ↑</a></div></footer>
  </>
}
