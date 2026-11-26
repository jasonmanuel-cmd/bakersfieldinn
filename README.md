# Bakersfield Inn website concept

Front-end design proposal for Bakersfield Inn at 5241 Olive Tree Ct, Bakersfield, CA 93308.

## What works now

- Responsive editorial home page with room, amenities, area guide, and FAQ sections.
- Date and guest selector opens the hotel's existing HotelKey booking service in a new tab. The site itself never confirms a reservation.
- Illustrated area guide with links to live maps and directions.
- Email signup design preview. The form stores and sends no data.

## Before hotel launch

- Obtain permission to use the property name, approve all copy, and replace illustrative images with approved real photos.
- Confirm room inventory, amenities, policies, accessibility features, rates, and contact information with hotel management.
- Test the HotelKey booking handoff with the hotel and confirm who owns the integration.
- Connect the signup UI to an approved CRM and publish the hotel's privacy notice before collecting information.

## Run locally

```bash
npm ci
npm run dev
```

Build with `npm run build`.

The active page is `src/AppNext.jsx` and its styles are in `src/next.css`. The earlier prototype remains in `src/App.jsx` and `src/components/` for reference but is not imported by the active page.
