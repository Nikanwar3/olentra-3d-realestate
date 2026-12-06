# Aurelia Heights

An interactive 3D site for a fictional luxury residential project — twin towers
("Aurelia Heights") on a landscaped site. Visitors orbit the building, pick a
floor, browse apartments, open a floor plan, take a 360° tour of two rooms, and
book a viewing through a real email sent from the backend.

Built as a take-home assignment. Project name, branding, unit mix and copy are
invented for the exercise.

## Stack

- **Frontend:** Next.js (App Router) + React Three Fiber / drei / Three.js, Tailwind CSS, Zustand for app state — `frontend/`
- **Backend:** Bun + Elysia, Nodemailer over SMTP — `backend/`

## Monorepo layout

```
olentra-3d-realestate/
  frontend/   Next.js app (the 3D experience)
  backend/    Bun + Elysia API (POST /api/contact sends the viewing-request email)
```

## Running locally

### 1. Backend

```bash
cd backend
bun install
cp .env.example .env     # fill in SMTP_USER / SMTP_APP_PASSWORD, see below
bun run dev               # http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local   # NEXT_PUBLIC_API_URL=http://localhost:4000
npm run dev                         # http://localhost:3000
```

Open `http://localhost:3000`. With the backend not running (or SMTP not
configured), every other feature still works — only the contact form's send
step will show an error.

## Environment variables

### `backend/.env`

| Variable | Description |
|---|---|
| `PORT` | Port the Elysia server listens on (default `4000`) |
| `ALLOWED_ORIGIN` | CORS origin allowed to call the API (set to your deployed frontend URL in production) |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | SMTP connection details |
| `SMTP_USER` | The sending mailbox address |
| `SMTP_APP_PASSWORD` | An **app password** for that mailbox (e.g. [Gmail app passwords](https://myaccount.google.com/apppasswords) — requires 2FA enabled on the Google account) |
| `NOTIFY_EMAIL` | Where viewing-request notifications are sent (defaults to `SMTP_USER`) |
| `SEND_CONFIRMATION` | `true` to also send the visitor an automatic confirmation email |.

No secrets are committed — only `.env.example` is tracked; `.env` is gitignored.

### `frontend/.env.local`

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the backend (e.g. `http://localhost:4000` locally, your Render/Railway/Fly URL in production) |

## The experience, step by step

1. **3D hero** — twin towers on a landscaped site, orbit/zoom via drag and scroll, top menu (About / Contact) and a "Book a viewing" CTA.
2. **Floor picker** — hover or click a floor directly on the building, or pick one from the side list; the chosen floor lights up and shows its name.
3. **Floor view** — a top-down 3D layout of that floor's apartments; hover/tap a unit for a quick card (type, area, beds, baths, balconies, availability).
4. **Apartment plan** — an SVG floor plan with labelled rooms and key numbers, plus "360° room tour" and "Book a viewing".
5. **360° room tour** — drag to look around a panoramic room; tabs switch between rooms (Living + Kitchen, Primary Bedroom, and Bathroom for larger units).
6. **Book a viewing** — a modal form (name, email, phone, preferred date, message) available from anywhere in the experience; submits to the Elysia backend, which sends a real email over SMTP.

Nice-to-haves implemented: a Day / Sunset / Night lighting switch (changes sun position, sky, and adds stars at night), a loading screen (drei's `<Loader />`), and an automatic confirmation email to the visitor (opt-in via `SEND_CONFIRMATION`).

## Assets

No external 3D models, photos, or HDRIs are used. Everything is generated in code:

- **Building, site, and landscaping** are primitive Three.js geometry (boxes, cones, cylinders, planes) — no imported models, so there's nothing to license.
- **360° room panoramas** are procedurally painted at runtime onto a `<canvas>` (see `frontend/lib/panorama-textures.ts`) and mapped onto a sphere as an equirectangular texture. This was a deliberate choice over sourcing real 360° photos: it keeps the deployed app fully self-contained (no external asset hosting, no attribution/licence tracking, no broken links if a free-asset host changes its URLs) while still delivering a genuinely interactive, drag-to-look-around panorama per room. To swap in real photography instead, replace `getRoomPanorama()` with a texture loader (`useLoader(THREE.TextureLoader, url)`) pointed at an equirectangular JPG — e.g. a CC0 interior HDRI from [Poly Haven](https://polyhaven.com/hdris), converted to JPG.
- **UI icons/typography** use system fonts and Unicode glyphs only.

## Deployment

- **Frontend (Vercel):** import `frontend/` as the project root, set `NEXT_PUBLIC_API_URL` to your deployed backend URL.
- **Backend (Render / Railway / Fly.io):** deploy `backend/` as a Bun service (`bun install && bun run start`), set the SMTP and `ALLOWED_ORIGIN` env vars from the table above (`ALLOWED_ORIGIN` should be your Vercel URL).

## Known limitations / what's next

- The 360° rooms are procedurally generated textures, not real photography (see **Assets** above for the rationale and how to swap them in).
- Floor/apartment data (`frontend/lib/building-data.ts`) is generated in-memory, not backed by a database — fine for a single fictional building, would need a real data layer for multiple projects.
- No automated tests yet (manual end-to-end verification was done for every step of the flow, including the email-send failure path).
