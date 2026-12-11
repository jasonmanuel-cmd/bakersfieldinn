# Bakersfield Inn website concept

Front-end design proposal for Bakersfield Inn at 5241 Olive Tree Ct, Bakersfield, CA 93308.

## What works now

- Responsive editorial home page with room, amenities, area guide, and FAQ sections.
- Date and guest selector opens the hotel's existing HotelKey booking service in a new tab. The site itself never confirms a reservation.
- The availability and room links use the same HotelKey booking route and property ID as the current hotel site. Each room option passes the same room name (`rn`) as the old site. The hosted checkout still requires confirmation by HotelKey and the hotel.
- Exterior, pool, and room photos are copied from the current public hotel site for this concept. Owner approval and current-property verification are needed before official use.
- Illustrated area guide with links to live maps and directions.
- Email signup design preview. The form stores and sends no data.

## Before hotel launch

- Obtain permission to use the property name and photos, approve all copy, and confirm the photos still represent the property.
- Confirm room inventory, amenities, policies, accessibility features, rates, and contact information with hotel management.
- Test the HotelKey booking handoff with the hotel and confirm who owns the integration.
- Connect the signup UI to an approved CRM and publish the hotel's privacy notice before collecting information.

## Run locally

```bash
npm ci
npm run dev
```

Build with `npm run build`.

The active page is `src/AppNext.jsx` and its styles are in `src/next.css`. The earlier neighborhood-map preview remains in `src/App.jsx` and `src/components/` for reference but is not imported by the active page. Its audit is in [docs/CHRONOS-AUDIT.md](docs/CHRONOS-AUDIT.md). The preview stays `noindex,nofollow` until the hotel approves a public launch.
