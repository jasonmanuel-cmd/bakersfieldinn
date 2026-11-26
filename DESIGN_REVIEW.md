# Bakersfield Inn concept — design review

Reviewed November 26, 2026, at desktop and 390 px mobile width.

## Senior design assessment

The current concept has a coherent visual system: strong editorial type, warm hospitality colors, a clear mobile hierarchy, concise room presentation, and a location section that answers where the property is. It is ready for a hotel pitch as a **design concept**, not for an unlabeled public hotel launch.

## Issues found and fixed in this pass

1. The previous prototype generated a reservation confirmation entirely in the browser. The active page now sends availability requests to the hotel's current HotelKey booking flow and never claims to confirm a stay.
2. The previous page displayed unverified prices, discounts, policies, room details, and testimonials. The active page removes those claims and uses details visible on the current hotel site.
3. A third-party map embed rendered blank during review. The active page uses a reliable illustrated area guide, labels it as not to scale, and links to live directions.
4. Four room cards repeated two conceptual photos. The active page presents two room categories and notes the smoking and non-smoking options.
5. The original concept had no visible future lead capture. The active page includes an opt-in signup interaction clearly marked as a no-storage preview.

## Competitor's critique — remaining gaps

1. **Authenticity is the largest weakness.** The concept images resemble a higher-end renovated property and are not verified photos of this hotel. A competitor with current real photos could win trust even with a weaker layout. Replace every conceptual image with approved professional property photos before presenting the page as the hotel's official site.
2. **The map is an orientation graphic.** It gives visitors nearby context and working live-map links, but the illustration is not a route-planning map. A production site should use an approved, working map service with accurate property and landmark coordinates.
3. **Conversion proof is intentionally absent.** No verified reviews, current rates, cancellation terms, or room specifications were available from the hotel. Those details can help a competitor convert travelers faster once supplied and approved.
4. **The reservation experience changes domains.** HotelKey handles real availability, but the visual handoff is abrupt. Validate the query parameters, room selection, mobile flow, and final confirmation with hotel management.
5. **The marketing loop is only a demonstration.** The signup form sends and stores nothing. It needs an approved CRM, privacy notice, and functioning subscription management before collecting real contacts.

## Release boundary

This preview is suitable for an internal pitch. The current public Vercel production deployment was not changed by this pass.
