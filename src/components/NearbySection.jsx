import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { directionsUrl, hotelPoint, nearbyPlaces } from '../data/nearbyPlaces'

export default function NearbySection() {
  const [selectedId, setSelectedId] = useState('hodels')
  const mapNode = useRef(null)
  const mapInstance = useRef(null)
  const markers = useRef({})
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    const node = mapNode.current
    if (!node || !('IntersectionObserver' in window)) return
    let cancelled = false
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || mapInstance.current) return
      observer.disconnect()
      const { default: L } = await import('leaflet')
      if (cancelled || !node.isConnected) return
      const map = L.map(node, { scrollWheelZoom: false, zoomControl: false })
      mapInstance.current = map
      L.control.zoom({ position: 'bottomright' }).addTo(map)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      }).addTo(map)
      const icon = (label, kind) => L.divIcon({
        className: `nearby-pin ${kind}`,
        html: `<span>${label}</span>`,
        iconSize: kind === 'hotel' ? [48, 48] : [36, 36],
        iconAnchor: kind === 'hotel' ? [24, 24] : [18, 18],
      })
      L.marker([hotelPoint.lat, hotelPoint.lon], { icon: icon('BI', 'hotel'), title: hotelPoint.name }).addTo(map)
      nearbyPlaces.forEach((place, index) => {
        markers.current[place.id] = L.marker([place.lat, place.lon], {
          icon: icon(String(index + 1), place.type.toLowerCase()),
          title: place.name,
          keyboard: true,
        }).bindTooltip(place.name, { direction: 'top' }).on('click', () => setSelectedId(place.id)).addTo(map)
      })
      map.fitBounds(L.latLngBounds([[35.41172, -119.0609687], [35.4149453, -119.0525016]]), { padding: [45, 45], maxZoom: 16 })
      setMapReady(true)
    }, { rootMargin: '250px' })
    observer.observe(node)
    return () => {
      cancelled = true
      observer.disconnect()
      mapInstance.current?.remove()
      mapInstance.current = null
      markers.current = {}
    }
  }, [])

  function selectPlace(place) {
    setSelectedId(place.id)
    const marker = markers.current[place.id]
    if (marker && mapInstance.current) {
      mapInstance.current.panTo([place.lat, place.lon], { animate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches })
      marker.openTooltip()
    }
  }

  return <>
    <section className="location section-pad" id="location" aria-labelledby="location-heading">
      <div className="location-copy">
        <div className="eyebrow light"><span/> THE NEIGHBORHOOD</div>
        <h2 id="location-heading">A useful stop,<br/><em>well placed.</em></h2>
        <p>Food and essentials near the address listed for this property. Select a place to find it on the map. Check the business directly for current hours.</p>
        <div className="address-block"><MapPin size={24} aria-hidden="true"/><div><strong>5241 Olive Tree Ct</strong><span>Bakersfield, CA 93308</span><small>Property name and address require owner approval.</small></div></div>
        <a className="button button-outline" href={directionsUrl('5241 Olive Tree Ct, Bakersfield, CA 93308')} target="_blank" rel="noopener noreferrer">Directions to property <ArrowUpRight size={17} aria-hidden="true"/></a>
      </div>
      <div className="map-shell">
        <div ref={mapNode} className="real-map" role="region" aria-label="Map of the property and four nearby food and store locations"/>
        {!mapReady && <div className="map-loading">Loading neighborhood map…</div>}
        <div className="map-key"><span><b className="key-hotel"/> Property</span><span><b className="key-food"/> Food</span><span><b className="key-store"/> Stores</span></div>
      </div>
    </section>
    <section className="neighborhood section-pad" aria-labelledby="nearby-heading">
      <div className="section-heading"><div><div className="eyebrow"><span/> AROUND THE CORNER</div><h2 id="nearby-heading">Eat. Stock up.<br/><em>Keep moving.</em></h2></div><p>Locations were checked against current business listings. Pins mark the listed address, not an estimated travel time.</p></div>
      <div className="nearby-grid">{nearbyPlaces.map((place, index) => <article className={selectedId === place.id ? 'place-card selected' : 'place-card'} key={place.id}>
        <button className="place-select" type="button" onClick={() => selectPlace(place)} aria-label={`0${index + 1} / ${place.type.toUpperCase()} — show ${place.name} on map`} aria-pressed={selectedId === place.id}>
          <img className="place-photo" src={place.photo} alt={`${place.name} illustrative business image. ${place.photoNote}.`} loading="lazy" width="600" height="400"/>
          <span className="place-index">0{index + 1} / {place.type.toUpperCase()}</span>
        </button>
        <div className="place-body"><div className="place-brand"><img src={place.logo} alt={`${place.name} logo`} loading="lazy" width="90" height="60"/><span>{place.type}</span></div><h3>{place.name}</h3><p>{place.detail}</p><address>{place.address}</address><small>{place.photoNote}</small><div className="place-actions"><a href={place.website} target="_blank" rel="noopener noreferrer">Business site ↗</a><a href={directionsUrl(place.address)} target="_blank" rel="noopener noreferrer">Directions ↗</a></div></div>
      </article>)}</div>
      <p className="media-note">Business names and logos identify the nearby places. Images are used for this local preview; usage rights and storefront accuracy require review before publication.</p>
    </section>
  </>
}
