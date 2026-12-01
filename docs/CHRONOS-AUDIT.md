# Project Chronos — Bakersfield Inn preview

Audit date: 2026-11-26 (America/Los_Angeles). Research window: 2025-11-26 through 2026-11-26. Scope: supplied local folder and cited public sources. No production deployment or live booking test.

## System map

`index.html` → Vite 6.4.6 → React 19.1 → `src/App.jsx` → local images in `public/images`. CSS is in `src/index.css`; Lucide provides icons, and Leaflet renders the map after it enters the viewport. The folder has no `.git` history. The supplied GitHub repository has a reachable HEAD, but parity with this folder has not been established. No API, database, authentication, payment service, CRM, CMS, or analytics integration was found in the local source. Hosting, DNS, deployment settings, security headers, and production differences remain unverified.

Rollback checkpoint: a pre-edit archive was created locally outside this repository.

## Findings and repairs

| Priority | Location and evidence | Root cause | Repair | Expected impact and verification |
| --- | --- | --- | --- | --- |
| P0 | Former `BookingModal.jsx` asked for name, email, and phone, then displayed a confirmation and QR without a reservation API. | Demo state was presented as a real transaction. | Removed checkout, personal-data inputs, mock confirmation, and QR; replaced with explicit preview status. | Prevents false bookings and guest-data collection. Verify rendered UI and network activity. |
| P1 | Former `hotelData.js` contained rates, promotions, reviews, fees, accessibility specifications, and policies without property approval. | Prototype data was treated as factual. | Removed the data file and all dependent components; new copy marks unverified information. | Reduces misleading claims. Verify rendered text and source search. |
| P1 | Prior title, description, and footer called this the official direct booking experience. | Preview and production states were mixed. | Set preview title, description, and `noindex,nofollow`; disclosed working name. | Prevents the preview from claiming to be an approved booking site. Confirm response HTML. |
| P1 | No approved official booking destination was provided. | Missing business authorization. | No booking link is active. | Avoids routing users to an unapproved channel. Owner must supply the destination. |
| P2 | Prototype images have no documented provenance or property confirmation. | Asset origin is unknown. | Kept four existing visuals as illustrative, with on-page labels and descriptive alt text. | Preserves a reviewable design while avoiding a photo authenticity claim. Replace before launch. |
| P2 | No automated accessibility or field performance measurements existed. | No test harness or production traffic. | Added semantic landmarks, visible focus, a skip link, native FAQ disclosure, filter pressed states, and reduced-motion handling. | Improves basic access; manual assistive-technology and field testing remain. |

Baseline `npm run build` initially failed because dependencies were absent. After `npm ci`, the production build passed. `npm audit --omit=dev --audit-level=moderate` found 0 vulnerabilities on 2026-11-26. This does not assess hosting configuration or runtime security.

Browser checks on 2026-11-26: the local page rendered at desktop and 390px mobile viewports; the room filter reduced the visible list to the selected room type; the mobile menu opened and exposed four links. At the mobile viewport, document width was 375px against a 390px viewport, so no horizontal overflow was observed. The rendered document had zero forms. These are local checks, not production or assistive-technology certification.

## Property evidence and launch gate

The prototype used 5241 Olive Tree Ct and (661) 392-9700. A [2026 property investment listing](https://listingsprod.blob.core.windows.net/ourlistings-usa/ed2c5555-e180-4463-86ed-65ed94f08862/4ae53322-5c2c-47e3-8f50-0158e64ae70b) identifies that address as a Motel 6 Airport property; a [Google Hotels listing](https://www.google.com/travel/hotels/entity/ChgIw8Ozk4bt6I4WGgwvZy8xaGM0OGI4dmgQAQ) uses the Bakersfield Inn name and the same phone. These listings do not establish current owner approval. The address is labeled provisional in the preview. The phone, rates, amenity specifics, reviews, promotions, and checkout remain absent.

Before public launch, obtain property sign-off on brand and address; approved photos and rights; room inventory and accessibility details; current policies and rates; and the exact official booking URL. Test an actual reservation handoff. Remove `noindex` only when the site is ready to be indexed.

## Audience and conversion

The design serves airport travelers, road travelers, families, and guests with access needs. Each can scan room concepts and reach booking status in one step. Future production measures, subject to analytics consent and an approved booking link, are room-view-to-booking-click rate, booking handoff completion, and mobile navigation task success. No conversion lift is claimed.

## Competitive opportunity matrix

| Example | Observed pattern | Opportunity |
| --- | --- | --- |
| [Fairfield Bakersfield North/Airport](https://www.marriott.com/en-us/hotels/bflna-fairfield-inn-and-suites-bakersfield-north-airport/overview/) | Clear amenities, policies, accessibility information, and live rate entry. | Give travelers equally clear facts once verified, with a shorter mobile path to rooms. |
| [Hampton Bakersfield North-Airport](https://www.hilton.com/en/hotels/bkraphx-hampton-suites-bakersfield-north-airport/) | Branded hotel detail and booking journey. | Build trust through verified property-specific information. |
| Aspirational product selectors | Progressive choice and visible status. | Keep room filtering simple, instant, and accessible. |

## Design directions considered

| Direction | Audience fit | Strength | Risk | Decision |
| --- | --- | --- | --- | --- |
| A. Premium evolution | High | Clear editorial hierarchy and restrained palette | Low | Selected. |
| B. Future immersion | Medium | Strong visual storytelling | Motion and image weight may slow mobile use | Rejected. |
| C. Industry disruption | Low | Distinctive presentation | Can obscure practical booking facts | Rejected. |

The design uses an editorial hero, large type, room filter, an interactive neighborhood map, and native FAQ disclosures. Motion is limited to minor hover feedback and map panning; reduced-motion preference disables animated map panning. Address text and directions links remain available if map tiles fail.

## Rolling 365-day innovation review

| Candidate | Recent change and source | Support and readiness | License, security, performance, accessibility | Decision |
| --- | --- | --- | --- | --- |
| CSS scroll-triggered animations | [Chrome announcement, 2025-12-12](https://developer.chrome.com/blog/scroll-triggered-animations) describes Chrome 145 adoption in 2026. | Emerging; browser support varies. | Browser feature, no dependency; motion needs a static fallback and reduced-motion support. | Rejected: no customer task requires it. |
| New CSS UI patterns | [Chrome I/O 2026 overview](https://developer.chrome.com/blog/new-in-web-ui-io26) covers recent capabilities. | Individual features vary in support. | Native features avoid library cost but need compatibility testing. | Rejected pending a specific use case. |
| Core Web Vitals thresholds | [web.dev methodology](https://web.dev/articles/defining-core-web-vitals-thresholds) is an established foundation, not a new invention. | Mature. | No license or runtime overhead. | Kept as a measurement target, not counted as new technology. |

Leaflet 1.9.4 was added for the specific customer task of locating nearby food and stores. It is a mature library retained as an architectural foundation under the adoption policy, not a claimed 365-day innovation. Existing React and Vite were retained. The research window does not justify motion, AI chat, WebGPU, or a new frontend framework without demonstrated traveler benefit.

## Remaining verification

- Keyboard and screen reader testing.
- Real-user LCP, INP, and CLS after an approved production launch; Lighthouse lab results are recorded below.
- Image provenance, approved copy, current brand, booking URL, DNS, hosting, and security headers.
- Route and link testing in the actual deployment environment.

No production deployment was performed.

## Neighborhood map and media — 2026-11-26

The previous diagram used a generic road line and could not show real places. It was replaced with a Leaflet map using OpenStreetMap tiles, a property marker, two food markers, and two store markers. Coordinates and business details are held in `src/data/nearbyPlaces.js`. The map loads only when near the viewport; text cards and directions links remain available without it. OpenStreetMap attribution is visible on the map. [OSM tile policy](https://operations.osmfoundation.org/policies/tiles/) requires proper attribution and appropriate usage; a production traffic plan should choose a provider with an SLA if necessary.

| Place | Address source | Coordinate source | Photo and logo source |
| --- | --- | --- | --- |
| Property point | [Public property listing](https://listingsprod.blob.core.windows.net/ourlistings-usa/ed2c5555-e180-4463-86ed-65ed94f08862/4ae53322-5c2c-47e3-8f50-0158e64ae70b) | [OpenStreetMap motel relation](https://www.openstreetmap.org/relation/6066538), 35.4149453, -119.0608567 | Existing prototype photo, unverified |
| Hodel's Country Dining | [Official site](https://hodels.com/), 5917 Knudsen Dr | OpenStreetMap search result, 35.4131282, -119.0591420 | [Official site](https://hodels.com/) photo and logo |
| Tacos La Villa | [Official locations](https://tacoslavilla.toast.site/locations), 5646 State Rd | OpenStreetMap search result, 35.4130802, -119.0525016 | [Brand menu photo](https://lavillatacos.com/menu/tacos-la-villa-oswell-street-2621-oswell-st-101/group_e2e26c48-a8ae-4d89-8ce5-0ebc5dd57344/item-1_8b2ab916-403d-4d5f-9c8a-e0d2fcc71b5f) and [logo on DoorDash](https://www.doordash.com/store/tacos-la-villa-mexican-grill-bakersfield-1218072/); neither establishes rights for publication |
| 7-Eleven | [Official location](https://www.7-eleven.com/locations/ca/bakersfield/5203-olive-dr.-32257), 5203 Olive Dr | [OpenChargeMap-derived location record](https://spotcharge.io/s/CA-200310), 35.41172, -119.058436 | [Official location page](https://www.7-eleven.com/locations/ca/bakersfield/5203-olive-dr.-32257) brand photo and logo; photo is not verified as this storefront |
| Dollar Tree | [Official location](https://locations.dollartree.com/ca/bakersfield/5360-olive-drive-suite-b), 5360 Olive Dr Suite B | OpenStreetMap search result, 35.4133061, -119.0609687 | [Official location page](https://locations.dollartree.com/ca/bakersfield/5360-olive-drive-suite-b) brand photo and logo; storefront photo needs confirmation |

The property point differs materially from the prototype's old coordinate. No drive times, business ratings, or opening hours are displayed because they change. All images and logos are local copies for this preview; obtain permission or approved replacements before public launch.

## Search, answer, and AI discovery readiness

The built homepage now prerenders its visible text in `dist/index.html`, so room, neighborhood, and FAQ answers are readable without JavaScript. It has one H1, descriptive H2/H3 headings, a revised description, basic Open Graph tags, internal anchors, and crawlable external business links. Two direct answers about nearby food and stores were added. This supports conventional SEO and answer extraction without inventing property facts.

The preview intentionally remains `noindex,nofollow`. It cannot be ranked or appear in AI search while unindexed. Google's [AI feature guidance](https://developers.google.com/search/docs/appearance/ai-features) says ordinary SEO foundations apply and no special AI markup is required; eligibility and rankings are not guaranteed. A canonical URL, sitemap, Hotel/LocalBusiness schema, social image URL, Search Console verification, and Business Profile updates require the approved brand and production domain. Structured data must match visible verified facts. Do not publish fabricated rates, reviews, policies, or hotel photos to fill these fields.

### Local measurement and remaining performance work

Lighthouse mobile runs against `http://127.0.0.1:4174/` on 2026-11-26 are saved in `reports/`. After fixing contrast, accessible control names, the missing favicon, and the invalid robots response, accessibility and best-practices scores were 100 each. The valid `robots.txt` allows crawlers to read the page-level `noindex` directive; it does not authorize indexing. SEO scored 66 because indexability is deliberately blocked. The earlier 58 score included the invalid robots response.

The original external font request introduced a 3.0-second render-blocking delay in one run. Fonts are now self-hosted, with the Open Font License files in `public/fonts/`; the image preload has `fetchpriority="high"`. A repeat Lighthouse run showed FCP 1.0 seconds, Speed Index 1.3 seconds, TBT 120 ms, and CLS 0.038. Its simulated LCP was 5.7 seconds and performance score 78; another self-hosted run scored 72. An earlier run scored 95 with LCP 2.6 seconds. The variance means the 2.5-second LCP target is not demonstrated. The LCP element is the hero image, and Lighthouse flagged oversized images and unused JavaScript. Approved, resized room and hero photography and deployment-level cache settings are the next optimization opportunities. No field INP or LCP data exists. Automated scores do not establish WCAG conformance or search rankings.

The local preview includes a valid `robots.txt`, a favicon, semantic headings, direct FAQ answers, local business references, and prerendered text. A production sitemap, canonical URL, and verified Hotel structured data must be generated only after the owner confirms the entity and domain. Security headers are deployment settings and could not be tested here. `npm audit --omit=dev --audit-level=moderate` found zero vulnerabilities in installed production dependencies on 2026-11-26.

### Remaining work that requires external facts or access

1. Property owner approval: current name, address, booking destination, rooms, amenities, accessibility, policies, images, logo, and media rights.
2. Hosting and domain access: canonical URL, redirects, HTTPS, headers, sitemap, robots policy, and Search Console.
3. Real booking test: approved destination, live availability, completed handoff, and receipt from the actual booking system.
4. Field data after launch: Search Console, Core Web Vitals, search queries, booking handoff metrics, and accessibility feedback.
