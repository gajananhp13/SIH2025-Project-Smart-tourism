# API Reference (Prototype)

Base URL: `http://localhost:4000/api`

- Auth
  - POST `/auth/register` { email, password, name }
  - POST `/auth/login` { email, password } -> { token }
  - POST `/auth/demo` { role?: 'tourist' | 'authority' } -> { token, user } (requires `DEMO_MODE=true`)
  - POST `/auth/logout` -> { message }

- Onboarding
  - POST `/onboarding` (Bearer) { emergencyContacts[], itinerary[], kyc{} }

- Digital ID
  - POST `/digital-id/issue` (Bearer) -> { id, qr, expiresAt, tx }
  - GET `/digital-id/me` (Bearer) -> active digital ID QR and metadata

Demo Login Examples

Tourist (Demo):

```json
POST /auth/demo
{ "role": "tourist" }
→ 200 { "token":"<JWT>", "user": { "id":"...","email":"tourist.demo@example.com","name":"Tourist Demo","role":"tourist" } }
```

Authority (Demo):

```json
POST /auth/demo
{ "role": "authority" }
→ 200 { "token":"<JWT>", "user": { "id":"...","email":"authority.demo@example.com","name":"Authority Demo","role":"authority" } }
```

- Alerts
  - POST `/alerts` (Bearer) { type, location?, meta? }
  - GET `/alerts/me` (Bearer)

- Docs
  - GET `/docs` -> Swagger UI

AI Service Base: `http://localhost:5001`
- GET `/health`
- POST `/score` { user_id, locations[], zone_risk } -> { score, reasons[] }
- POST `/anomaly` { user_id, itinerary_points[], current, max_distance_m } -> { deviated, distance_m }
