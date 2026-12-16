# Space Missions — v0.2

A cross-platform Expo / React Native starter for iOS, Android and web.

## Requirements
- Node.js LTS
- npm
- Expo Go for quick testing on iOS / Android (or native build tooling)

## Run
```bash
npm install
npx expo start
```

For web:
```bash
npm run web
```

Scan the QR code with Expo Go to open the app on a phone.

## Current prototype
- Premium dark visual identity
- Chronological mission list
- Search and category filters
- Individual mission dossiers
- Overview, launch vehicle, payload and flight profile sections
- Responsive web layout

## Important data note
The included records are seed data for development, not a fully verified operational catalogue. Some technical values are approximate or incomplete and must be checked against mission press kits, agency fact sheets and launch-vehicle documentation before public release. The Sputnik 1 second-stage propellant field is deliberately flagged for verification.

## Next development milestones
1. Replace seed data with a normalized database (missions, agencies, launch vehicles, spacecraft, engines, events and sources).
2. Add source records and a verification workflow for every technical fact.
3. Integrate NASA Image and Video Library search for mission photography.
4. Add a backend/API and scheduled launch-date updates.
5. Add accounts, favourites and notifications if required.
