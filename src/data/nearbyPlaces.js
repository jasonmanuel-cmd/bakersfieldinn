export const hotelPoint = { name: 'Property address (pending approval)', lat: 35.4149453, lon: -119.0608567 }

// Coordinates are map points, not travel-time estimates. See docs/CHRONOS-AUDIT.md.
export const nearbyPlaces = [
  {
    id: 'hodels',
    name: "Hodel's Country Dining",
    type: 'Food',
    detail: 'Local buffet and homestyle dining',
    address: '5917 Knudsen Dr, Bakersfield, CA 93308',
    lat: 35.4131282,
    lon: -119.0591420,
    logo: '/images/nearby/hodels-logo.png',
    photo: '/images/nearby/hodels-photo.jpg',
    photoNote: 'Photo from Hodel’s official website',
    website: 'https://hodels.com/',
  },
  {
    id: 'tacos',
    name: 'Tacos La Villa',
    type: 'Food',
    detail: 'Mexican grill and quick meals',
    address: '5646 State Rd, Bakersfield, CA 93308',
    lat: 35.4130802,
    lon: -119.0525016,
    logo: '/images/nearby/tacos-logo.jpg',
    photo: '/images/nearby/tacos-photo.png',
    photoNote: 'Brand menu photo; may not depict this location',
    website: 'https://tacoslavilla.toast.site/locations',
  },
  {
    id: '7eleven',
    name: '7-Eleven',
    type: 'Store',
    detail: 'Convenience store and fuel',
    address: '5203 Olive Dr, Bakersfield, CA 93308',
    lat: 35.41172,
    lon: -119.058436,
    logo: '/images/nearby/7eleven-logo.png',
    photo: '/images/nearby/7eleven-photo.jpg',
    photoNote: 'Brand photo; not this storefront',
    website: 'https://www.7-eleven.com/locations/ca/bakersfield/5203-olive-dr.-32257',
  },
  {
    id: 'dollartree',
    name: 'Dollar Tree',
    type: 'Store',
    detail: 'Everyday essentials',
    address: '5360 Olive Dr Suite B, Bakersfield, CA 93308',
    lat: 35.4133061,
    lon: -119.0609687,
    logo: '/images/nearby/dollartree-logo.png',
    photo: '/images/nearby/dollartree-photo.jpg',
    photoNote: 'Brand photo; confirm this storefront',
    website: 'https://locations.dollartree.com/ca/bakersfield/5360-olive-drive-suite-b',
  },
]

export function directionsUrl(address) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
}
