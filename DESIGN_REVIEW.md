# Bakersfield Inn concept — design review

Reviewed November 26, 2026, at desktop and 390 px mobile width.

## Senior design assessment

The current concept has a coherent visual system: strong editorial type, warm hospitality colors, a clear mobile hierarchy, concise room presentation, and a location section that answers where the property is. It is ready for a hotel pitch as a **design concept**, not for an unlabeled public hotel launch.

## Issues found and fixed in this pass

1. The previous prototype generated a reservation confirmation entirely in the browser. The active page now sends availability requests to the hotel's current HotelKey booking flow and never claims to confirm a stay.
2. The previous page displayed unverified prices, discounts, policies, room details, and testimonials. The active page removes those claims and uses details visible on the current hotel site.
3. A third-party map embed rendered blank during review. The active page uses a reliable illustrated area guide, labels it as not to scale, and links to live directions.
4. Four room cards repeated two conceptual photos. The active page presents two room categories with photos from the current hotel site and direct links for each smoking and non-smoking option.
5. The original concept had no visible future lead capture. The active page includes an opt-in signup interaction clearly marked as a no-storage preview.

## Competitor's critique — remaining gaps

1. **Authenticity still needs owner confirmation.** The active design now uses photos served by the hotel's current public website, but no hotel representative has confirmed their rights or whether the images reflect the property today. A competitor with current, approved photography could still win trust. Confirm these images before presenting the page as official.
2. **The map is an orientation graphic.** It gives visitors nearby context and working live-map links, but the illustration is not a route-planning map. A production site should use an approved, working map service with accurate property and landmark coordinates.
3. **Conversion proof is intentionally absent.** No verified reviews, current rates, cancellation terms, or room specifications were available from the hotel. Those details can help a competitor convert travelers faster once supplied and approved.
4. **The reservation experience changes domains.** The corrected link matches the current site's HotelKey booking route and includes selected dates and guest count. Room option links also pass the exact room name used by the old site. HotelKey showed a loading screen in the automated browser, so search results, room selection, and final confirmation remain unverified. Keep the visible phone fallback and test checkout with hotel management.
5. **The marketing loop is only a demonstration.** The signup form sends and stores nothing. It needs an approved CRM, privacy notice, and functioning subscription management before collecting real contacts.

## Release boundary

This preview is suitable for an internal pitch. The current public Vercel production deployment was not changed by this pass.
