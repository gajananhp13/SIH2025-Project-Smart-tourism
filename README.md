# Smart Tourist Safety Monitoring & Incident Response (Prototype)

A blockchain + AI powered system to enhance tourist safety, featuring secure digital onboarding, AI-driven safety scoring and anomaly detection, geo-fencing alerts, panic assistance, and an authority dashboard.

Note: This is a software-only prototype (IoT wearables/sensors excluded).

## Highlights
- Digital Tourist ID generation with KYC, QR code, time-limited validity, and blockchain-registered transaction (stubbed).
- AI service computes Tourist Safety Score and detects route deviations/anomalies.
- Geo-fencing alerts (enter/exit restricted/high-risk areas) and Panic button flow (share real-time location to authorities/contacts).
- Multilingual UI (web), accessibility-focused design patterns.
- Authority dashboard APIs: verify digital ID, review alerts, E-FIR generation (stub).

## Monorepo Structure
```
SIH/
  backend/                Node.js + TypeScript (Express, MongoDB)
    src/
      controllers/        Route handlers (auth, onboarding, digitalId, alerts, authority)
      routes/             API route definitions and Swagger docs route
      models/             Mongoose models: User, DigitalId, Alert
      middleware/         JWT auth middleware
      services/           Blockchain service stub
      index.ts            Express app bootstrap
    scripts/              Seed scripts (e.g. seedAuthority)
    package.json          Build/start scripts and dependencies
    tsconfig.json         TypeScript config
    README.md             Backend usage

  ai-service/             Python FastAPI service (AI/ML stubs)
    app/main.py           Endpoints: /health, /score, /anomaly
    requirements.txt      Python deps
    README.md             AI service usage

  web/                    React + Vite (TypeScript) web frontend
    src/App.tsx           Dashboard (score, panic, map), i18n
    src/main.tsx          Router + React Query provider
    src/i18n.ts           English/Hindi translations
    vite.config.ts        Vite config
    package.json          Frontend scripts

  mobile/                 React Native (landing page prototype)
    App.tsx               Renders landing page
    src/components/       Reusable UI widgets (SafetyScore, FeatureCard)
    src/screens/Landing.tsx  Landing page with hero, features, widgets

  docs/
    API.md                API reference (routes summary)
    ARCHITECTURE.md       High-level system architecture

  README.md               This file
```

## Core Features (Prototype Scope)
- Digital Onboarding + KYC
  - Fields: passport/aadhaar (text fields for prototype), nationality, DoB, itinerary, emergency contacts
  - Stored securely in MongoDB; password hashed (bcrypt)
- Digital Tourist ID
  - Time-limited token; QR code for verification
  - Blockchain registration stub (replace with Hyperledger Fabric/Ethereum implementation)
- Safety Score
  - AI service combines zone risk and location patterns to compute a score (0–1)
- Anomaly/Route Deviation
  - Haversine-based distance to itinerary points; flags deviation beyond threshold
- Geo-fencing Alerts
  - Client app posts alerts for enter/exit high-risk geofences
- Panic Button
  - Creates alert with location; intended for authority + contacts notification
- Multilingual & Accessibility
  - i18n in web; safe color contrasts; large tap targets in mobile
- Authority Dashboard APIs
  - Verify QR-based digital ID; list recent alerts; generate E-FIR token (stub)

## Backend (Node.js + TypeScript)
- Tech: Express, Mongoose, Zod, JWT, bcrypt, Swagger, QRCode
- Key Endpoints (see `docs/API.md` and Swagger at /api/docs):
  - Auth: POST /api/auth/register, POST /api/auth/login
  - Onboarding: POST /api/onboarding
  - Digital ID: POST /api/digital-id/issue, GET /api/digital-id/me
  - Alerts: POST /api/alerts, GET /api/alerts/me
  - Authority: POST /api/authority/verify, GET /api/authority/alerts, POST /api/authority/efir

Environment (.env in `backend/`):
```
MONGO_URI=mongodb://localhost:27017/sih_safety
JWT_SECRET=change_me
BASE_URL=http://localhost:4000
PORT=4000
```

Scripts (PowerShell friendly – run separately):
```
# In backend/
npm run build
npm start
# Dev with watch
npm run dev
# Seed authority user
npm run seed:authority
```

## AI Service (FastAPI)
- Endpoints:
  - GET /health
  - POST /score { user_id, locations[], zone_risk? } -> { score, reasons[] }
  - POST /anomaly { user_id, itinerary_points[], current, max_distance_m } -> { deviated, distance_m }

Run:
```
cd ai-service
python -m venv .venv
. .venv/Scripts/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 5001
```

## Web App (React + Vite)
- Features: Safety Score display, panic CTA, Leaflet map, language switch
- Run:
```
cd web
npm i
npm run dev
# Open http://localhost:5173
```

## Mobile (React Native Landing Page)
- Components:
  - `SafetyScore` widget with dynamic example and press feedback
  - `FeatureCard` with icon/title/description
  - `Landing` screen with hero, features, live preview mocks, language selector, footer
- To preview quickly, we can convert to Expo (optional). Ask to “setup Expo” and I’ll add config to run with `npx expo start`.

## Security & Compliance (Prototype)
- Password hashing (bcrypt), JWT auth middleware
- PII stored in MongoDB (demo only) – ensure secure storage and encryption in production
- CORS + Helmet for basic hardening
- Replace blockchain stub with production-grade SDK and private key management (Vault/HSM)

## Replacing the Blockchain Stub
- Option A: Ethereum (ethers.js)
  - Install ethers, set `BLOCKCHAIN_RPC` + `BLOCKCHAIN_PRIVATE_KEY`
  - Implement a smart contract or use a minimal registry and record tx hash on issuance
- Option B: Hyperledger Fabric
  - Use Fabric SDK to submit a transaction to a chaincode that writes the KYC hash/ID

## Development Notes
- PowerShell tip: avoid `&&`; run commands on separate lines.
- Swagger docs available at `/api/docs` after backend starts.
- Update translations in `web/src/i18n.ts`.
- Add your Map access tokens/tiles if needed.

## Roadmap / Next Steps
- Real blockchain integration (Hyperledger/Ethereum)
- Authority web dashboard UI with heatmaps and verification tools
- Push notifications for alerts
- Device-native permissions (location, SOS), offline-first data sync
