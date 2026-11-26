import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ExternalLink,
  MapPin,
  Menu,
  Phone,
  Waves,
  Wifi,
  X,
} from "lucide-react";

const address = "5241 Olive Tree Ct, Bakersfield, CA 93308";
const phone = "(661) 392-9700";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const propertyId = "91091b5b-df60-447b-b2c7-b77120e1d875";
const today = new Date();
today.setHours(0, 0, 0, 0);
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const dateValue = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const bookingUrl = (from, to, guests) => {
  const params = new URLSearchParams({
    pc: "1273",
    property_id: propertyId,
    url: "https://bakersfieldinn.com/#/",
  });
  if (from && to) {
    params.set("from", from);
    params.set("to", to);
    params.set("guests", String(guests));
    params.set("skip_search", "true");
  }
  return `https://booking.hotelkeyapp.com/index.html#/search-reservation?${params}`;
};

const rooms = [
  {
    name: "Standard Queen",
    option: "Smoking & non-smoking",
    beds: "One queen bed",
    image: "/images/room-queen.jpg",
  },
  {
    name: "Standard Two Full",
    option: "Smoking & non-smoking",
    beds: "Two full beds",
    image: "/images/room-double.jpg",
  },
];
const places = [
  {
    name: "Meadows Field Airport",
    detail: "Arrivals & departures",
    query: "Meadows Field Airport Bakersfield",
  },
  {
    name: "Buck Owens’ Crystal Palace",
    detail: "Music & local culture",
    query: "Buck Owens Crystal Palace Bakersfield",
  },
  {
    name: "Kern River Parkway",
    detail: "Outside & open space",
    query: "Kern River Parkway Bakersfield",
  },
];
const faqs = [
  [
    "Where is Bakersfield Inn?",
    `The hotel lists its address as ${address}. Use the map below for directions.`,
  ],
  [
    "What room types are listed?",
    "The current hotel site lists Standard Queen and Standard Two Full rooms, each in smoking and non-smoking options. Check availability with the hotel’s booking service.",
  ],
  [
    "How do I confirm a reservation?",
    "Use Check availability to open the hotel’s current booking service. Only that service or the hotel can confirm a reservation.",
  ],
];

function SectionTitle({ kicker, children }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{kicker}</span>
      <h2>{children}</h2>
    </div>
  );
}

function BookingBar() {
  const [from, setFrom] = useState(dateValue(today));
  const [to, setTo] = useState(dateValue(tomorrow));
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!from || !to || to <= from) {
      setError("Choose a check-out date after check-in.");
      return;
    }
    setError("");
    window.open(bookingUrl(from, to, guests), "_blank", "noopener,noreferrer");
  }
  return (
    <form className="booking-bar" onSubmit={submit}>
      <label>
        <span>
          <CalendarDays size={14} /> Check in
        </span>
        <input
          aria-label="Check-in date"
          type="date"
          min={dateValue(today)}
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          required
        />
      </label>
      <label>
        <span>
          <CalendarDays size={14} /> Check out
        </span>
        <input
          aria-label="Check-out date"
          type="date"
          min={from}
          value={to}
          onChange={(e) => setTo(e.target.value)}
          required
        />
      </label>
      <label>
        <span>Guests</span>
        <select
          aria-label="Number of guests"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
        >
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">
        Check availability <ArrowUpRight size={18} />
      </button>
      {error && (
        <p className="booking-error" role="alert">
          {error}
        </p>
      )}
      <p className="booking-note">
        Opens the hotel’s current booking service. Rates and availability are
        confirmed there.
      </p>
    </form>
  );
}

export default function AppNext() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [signupPreview, setSignupPreview] = useState(false);
  return (
    <>
      <div className="concept-strip">
        Website design concept · Photos are illustrative, pending hotel approval
      </div>
      <header className="site-header">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">BI.</span>
          <span>
            Bakersfield
            <br />
            Inn
          </span>
        </a>
        <nav
          className={menuOpen ? "main-nav open" : "main-nav"}
          aria-label="Main navigation"
        >
          {[
            ["The rooms", "#rooms"],
            ["The stay", "#stay"],
            ["Explore Bakersfield", "#location"],
            ["Good to know", "#questions"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="tel:+16613929700">
            <Phone size={15} /> {phone}
          </a>
          <a className="header-cta" href="#availability">
            Plan your stay <ArrowUpRight size={16} />
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <section className="hero" id="top">
          <div className="hero-overlay" />
          <div className="wrap hero-inner">
            <span className="eyebrow light">
              Bakersfield, California · Off Highway 99
            </span>
            <h1>
              Rest comes
              <br />
              <em>easy here.</em>
            </h1>
            <p>
              An easy place to pause between where you’ve been and where you’re
              going. Find your room, get your bearings, and make Bakersfield
              yours.
            </p>
            <div className="hero-actions">
              <a className="light-button" href="#rooms">
                Explore the rooms <ArrowRight size={18} />
              </a>
              <a href="#location">Get to know the area ↓</a>
            </div>
          </div>
          <div className="wrap hero-foot">
            <span>35° N / 119° W</span>
            <span>Photography: design concept</span>
            <span>Scroll to explore ↓</span>
          </div>
        </section>
        <section className="wrap availability" id="availability">
          <SectionTitle kicker="Your next stop starts here">
            Make room
            <br />
            <em>for the journey.</em>
          </SectionTitle>
          <BookingBar />
        </section>
        <section className="story" id="stay">
          <div className="wrap story-grid">
            <div>
              <SectionTitle kicker="The Bakersfield Inn">
                A softer landing
                <br />
                on the <em>open road.</em>
              </SectionTitle>
              <p>
                Right off Olive Drive, Bakersfield Inn keeps the essentials
                close: a place to settle in, Wi-Fi to stay connected, and an
                outdoor pool when it’s time to slow down.
              </p>
              <p>
                Whether you’re arriving from Meadows Field or passing through
                the valley, start with the practical details and make the rest
                of the trip your own.
              </p>
              <a className="text-link" href="#location">
                See what’s nearby <ArrowUpRight size={17} />
              </a>
            </div>
            <figure className="story-image">
              <img
                src="/images/pool-courtyard.jpg"
                alt="Illustrative hotel courtyard and outdoor pool concept"
                loading="lazy"
              />
              <figcaption>
                01 / A feeling of arrival <span>Concept imagery</span>
              </figcaption>
              <div className="story-seal">
                A place
                <br />
                to pause <span>✳</span>
              </div>
            </figure>
          </div>
        </section>
        <section className="rooms" id="rooms">
          <div className="wrap">
            <div className="heading-row">
              <SectionTitle kicker="The rooms">
                Find your kind
                <br />
                of <em>comfortable.</em>
              </SectionTitle>
              <p>
                Choose a queen or two-full-bed room. Smoking and non-smoking
                options are listed for both. Find current availability and room
                details with the hotel’s booking service.
              </p>
            </div>
            <div className="room-grid">
              {rooms.map((room, i) => (
                <article
                  className="room-card"
                  key={`${room.name}-${room.option}`}
                >
                  <div className="room-photo">
                    <img
                      src={room.image}
                      alt={`Illustrative ${room.name.toLowerCase()} room concept`}
                      loading="lazy"
                    />
                    <span>0{i + 1} / 02</span>
                  </div>
                  <div className="room-info">
                    <div>
                      <small>{room.option}</small>
                      <h3>{room.name}</h3>
                      <p>{room.beds}</p>
                    </div>
                    <a
                      href={bookingUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Check ${room.name}, ${room.option} availability on HotelKey`}
                    >
                      <ArrowUpRight size={21} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="room-disclaimer">
              Images show the proposed visual direction. Actual room photos,
              features, and policies require hotel approval.
            </p>
          </div>
        </section>
        <section className="essentials">
          <div className="wrap essentials-grid">
            <SectionTitle kicker="Simple things, well placed">
              The essentials,
              <br />
              <em>within reach.</em>
            </SectionTitle>
            <div className="essential">
              <Wifi size={27} />
              <h3>Stay connected</h3>
              <p>Complimentary Wi-Fi keeps you connected on the road.</p>
            </div>
            <div className="essential">
              <Waves size={27} />
              <h3>Take a breather</h3>
              <p>An outdoor pool for a refreshing pause.</p>
            </div>
            <div className="essential">
              <MapPin size={27} />
              <h3>Know where you are</h3>
              <p>Find the hotel, directions, and nearby places below.</p>
            </div>
          </div>
        </section>
        <section className="location" id="location">
          <div className="wrap">
            <div className="heading-row">
              <SectionTitle kicker="Find your way">
                At the center
                <br />
                of <em>your route.</em>
              </SectionTitle>
              <div className="address">
                <MapPin size={19} />
                <strong>{address}</strong>
                <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                  Get directions <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="map-layout">
              <div className="map-frame">
                <svg
                  className="area-map"
                  viewBox="0 0 800 525"
                  preserveAspectRatio="xMidYMid slice"
                  role="img"
                  aria-label="Illustrated area guide showing Bakersfield Inn near Highway 99 and Olive Drive, Meadows Field Airport to the north, and the Kern River to the south. Not to scale."
                >
                  <rect width="800" height="525" fill="#e4e9df" />
                  <path
                    d="M0 75H800M0 155H800M0 350H800M0 470H800M130 0V525M280 0V525M620 0V525M740 0V525"
                    stroke="#f5f4e9"
                    strokeWidth="18"
                  />
                  <path
                    d="M0 248C190 242 350 250 800 242"
                    stroke="#cbbca8"
                    strokeWidth="35"
                  />
                  <path
                    d="M0 248C190 242 350 250 800 242"
                    stroke="#f8f5eb"
                    strokeWidth="25"
                  />
                  <path
                    d="M465 -20C430 150 514 290 480 550"
                    stroke="#d2bc86"
                    strokeWidth="48"
                  />
                  <path
                    d="M465 -20C430 150 514 290 480 550"
                    stroke="#f8e8b7"
                    strokeWidth="33"
                  />
                  <path
                    d="M-30 442C155 410 280 492 440 445S690 460 830 420"
                    fill="none"
                    stroke="#a9cbd2"
                    strokeWidth="34"
                  />
                  <text x="517" y="128" className="map-road">
                    HIGHWAY 99
                  </text>
                  <text x="67" y="232" className="map-road">
                    OLIVE DRIVE
                  </text>
                  <text x="60" y="472" className="map-water">
                    KERN RIVER
                  </text>
                  <circle cx="270" cy="95" r="7" fill="#aa7150" />
                  <text x="285" y="100" className="map-place">
                    MEADOWS FIELD
                  </text>
                  <circle cx="562" cy="360" r="7" fill="#aa7150" />
                  <text x="577" y="365" className="map-place">
                    CRYSTAL PALACE
                  </text>
                  <circle
                    cx="548"
                    cy="275"
                    r="21"
                    fill="#c2724f"
                    stroke="#fff"
                    strokeWidth="5"
                  />
                  <text x="535" y="280" className="map-hotel">
                    BI
                  </text>
                  <text x="28" y="42" className="map-compass">
                    N ↑
                  </text>
                  <text x="210" y="510" className="map-scale">
                    AREA GUIDE · NOT TO SCALE
                  </text>
                </svg>
                <div className="map-label">
                  <span>BI.</span>
                  <div>
                    <strong>Find us on Olive Tree Court</strong>
                    <small>Bakersfield, California</small>
                  </div>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open map"
                  >
                    <ExternalLink size={17} />
                  </a>
                </div>
              </div>
              <div className="nearby">
                <span className="eyebrow">Beyond your doorstep</span>
                <h3>
                  See more
                  <br />
                  of Bakersfield.
                </h3>
                <p>
                  Places to explore near the hotel. Open a live map for current
                  directions and travel times.
                </p>
                <div className="nearby-list">
                  {places.map((place, i) => (
                    <a
                      key={place.name}
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>0{i + 1}</span>
                      <span>
                        <strong>{place.name}</strong>
                        <small>{place.detail}</small>
                      </span>
                      <ArrowUpRight size={17} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="questions" id="questions">
          <div className="wrap faq-grid">
            <div>
              <SectionTitle kicker="Good to know">
                A few answers
                <br />
                <em>before you go.</em>
              </SectionTitle>
              <p>
                For current rates, room features, accessibility needs, and hotel
                policies, confirm directly with the property or its booking
                service.
              </p>
              <a className="text-link" href="tel:+16613929700">
                Call {phone} <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a], i) => (
                <div className="faq-item" key={q}>
                  <button
                    type="button"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {q}
                    <ChevronDown
                      size={19}
                      className={openFaq === i ? "turn" : ""}
                    />
                  </button>
                  {openFaq === i && <p>{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="signup-preview" id="updates">
          <div className="wrap signup-grid">
            <div>
              <span className="eyebrow">A little more Bakersfield</span>
              <h2>
                Good things
                <br />
                <em>on the horizon.</em>
              </h2>
              <p>
                A future home for hotel updates, local recommendations, and
                occasional offers.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSignupPreview(true);
              }}
            >
              <div className="signup-fields">
                <label>
                  Your name
                  <input
                    type="text"
                    name="name"
                    placeholder="First name"
                    autoComplete="given-name"
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>
              <label className="signup-consent">
                <input type="checkbox" required />{" "}
                <span>I’d like to receive hotel news and offers by email.</span>
              </label>
              <button type="submit">
                Preview signup <ArrowUpRight size={17} />
              </button>
              <p className="signup-note">
                Design preview only. Nothing entered here is stored or sent.
              </p>
              {signupPreview && (
                <p className="signup-result" role="status">
                  Preview complete. No contact information was saved.
                </p>
              )}
            </form>
          </div>
        </section>
        <section className="closing">
          <div className="wrap">
            <span className="eyebrow">Bakersfield Inn · California</span>
            <h2>
              Stay a while.
              <br />
              <em>Go everywhere.</em>
            </h2>
            <p>All roads lead somewhere. Make this stop a good one.</p>
            <div>
              <a className="dark-button" href="#availability">
                Check availability <ArrowUpRight size={18} />
              </a>
              <a href="tel:+16613929700">
                Or call {phone} <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <a className="footer-brand" href="#top">
            Bakersfield <em>Inn.</em>
          </a>
          <div>
            <small>Find us</small>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              {address} <ArrowUpRight size={14} />
            </a>
          </div>
          <div>
            <small>Talk to us</small>
            <a href="tel:+16613929700">
              {phone} <ArrowUpRight size={14} />
            </a>
          </div>
          <div>
            <small>Explore</small>
            <a href="#rooms">Rooms</a>
            <a href="#location">Location</a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} Bakersfield Inn website concept
          </span>
          <span>
            Illustrative imagery and design proposal. Hotel details require
            owner confirmation.
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
