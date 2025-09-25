# Architecture Overview

- `backend` (Node/TS, Express): Auth, onboarding (KYC + itinerary + contacts), digital ID issuance (blockchain stub + QR), alerts, Swagger docs.
- `ai-service` (FastAPI): Tourist Safety Score, anomaly/route deviation.
- `web` (React/Vite): Dashboard with safety score, panic CTA, map with overlays, i18n.
- `mobile` (React Native minimal skeleton): Panic CTA, simple score.

Data: MongoDB stores users, digital IDs, alerts. Blockchain layer records digital ID issuance Tx (stubbed; replace with Hyperledger/Ethereum SDK).
