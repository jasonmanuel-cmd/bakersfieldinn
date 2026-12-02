# Bakersfield Inn design preview

This is a local concept, not a functioning hotel reservation site. It collects no guest details and does not create bookings. Property name, imagery, room facts, and the booking destination require property approval.

## Run locally

```bash
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Build with `npm run build`.

The system map, evidence ledger, research notes, and launch requirements are in [docs/CHRONOS-AUDIT.md](docs/CHRONOS-AUDIT.md). A pre-edit rollback archive is retained locally outside this repository.

The neighborhood map loads OpenStreetMap tiles when scrolled into view. Business photography and logos are present for local review; they require rights review before publishing. The build prerenders page text for readers and crawlers, while this preview remains `noindex,nofollow` until the property approves a production launch.
