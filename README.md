# MediSlot Clinic Appointment Booking System

**Course:** ITUE301 — Advanced Web Development Frameworks (Set B)  
**Tech Stack:** React (Vite) + Express.js + MongoDB (Mongoose), `jsonwebtoken`, `bcrypt`, `node-cache`, Node.js `events`

---

## Project Structure

- `/backend` — Express.js REST API, Mongoose schemas, custom middleware pipeline, `node-cache`, and `EventEmitter` background reminder listener
- `/frontend` — React (Vite) single-page application with React Router, `AuthContext`, lazy-loaded `DoctorPanel`, and appointment management UI
- `.env.example` — Environment variables template

---

## MongoDB Setup Steps

1. Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017`) or provide a MongoDB Atlas connection string.
2. Copy `.env.example` values into `backend/.env` and `frontend/.env`:
   - `backend/.env`:
     ```env
     MONGO_URI=mongodb://127.0.0.1:27017/medislot
     JWT_SECRET=replace_with_a_strong_secret_key
     PORT=5000
     ```
   - `frontend/.env`:
     ```env
     VITE_API_URL=http://localhost:5000
     ```
3. Seed sample doctors (including 1 unavailable doctor) and starter accounts:
   ```bash
   cd backend
   npm install
   node seed.js
   ```
   Seeded test accounts:
   - Patient: `patient@medislot.com` / `patient123`
   - Doctor: `doctor@medislot.com` / `doctor123`

---

## How to Run the Application

### 1. Backend
```bash
cd backend
npm install
npm start
# or: node server.js
```
The Express server runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
The Vite dev server runs on `http://localhost:5173`.

---

## Task 2: Lazy Loading Performance Evidence

Measured using `npm run build` inside `/frontend` before and after converting `DoctorPanel` to `React.lazy(() => import('./pages/DoctorPanel'))` with `<Suspense>`:

| Build Stage | Main JS Bundle | Separate `DoctorPanel` Chunk |
| :--- | :--- | :--- |
| Before lazy loading (`9954301`) | `dist/assets/index-Bo7Yf2U6.js` — `266.98 kB` (gzip: `84.52 kB`) | None (bundled into main JS) |
| After lazy loading (`bd9fed2`) | `dist/assets/index-DjOz11HA.js` — `271.84 kB` (gzip: `85.84 kB`) | `dist/assets/DoctorPanel-D1WkGJDK.js` — `0.66 kB` (gzip: `0.42 kB`) |

---

## Task 3: Richardson Maturity Model Analysis

This API reaches **Level 2 (HTTP Verbs & Status Codes)** of the Richardson Maturity Model.  
Resources are separated into distinct URIs (`/api/v1/doctors`, `/api/v1/appointments`, `/api/v1/appointments/:id/cancel`) rather than a single RPC endpoint, and every route uses appropriate HTTP methods (`GET`, `POST`, `PATCH`) with semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing Level 3 HATEOAS hypermedia links.

---

## Task 5(b): `GET /api/v1/doctors` Cache Response-Time Evidence

Measured across 3 cache misses (`X-Cache: MISS`, served from MongoDB) and 3 cache hits (`X-Cache: HIT`, served from `node-cache` 60s TTL):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| :--- | :--- | :--- |
| 1 | `10.20` | `11.19` |
| 2 | `14.25` | `1.20` |
| 3 | `10.78` | `14.77` |
| **Average** | **`11.74 ms`** | **`9.05 ms`** |

Caching cuts the average response time from `11.74 ms` to `9.05 ms` (and drops warm hits as low as `1.20 ms`) by serving repeated doctor list reads directly from memory without querying MongoDB.

---

## Task 5(d): Horizontal Scaling Analysis (3 Instances Behind a Load Balancer)

Running 3 Express instances behind a load balancer breaks all three in-process mechanisms because stateless instances do not share memory:
1. **`node-cache`**: Cache invalidation (`cache.del()`) on Instance 1 leaves stale doctor availability in Instances 2 and 3; replace with a shared external cache such as **Redis**.
2. **`EventEmitter`**: Emitting `appointment-booked` on Instance 1 only runs in that process and loses pending reminders on crash; replace with a durable distributed queue/broker such as **Redis Pub/Sub, BullMQ, or RabbitMQ**.
3. **Slot-clash check**: Two concurrent requests on different instances can both pass `Appointment.findOne()` before either inserts (race condition); enforce atomicity at the database layer using a **MongoDB partial unique compound index** on `{ doctorId: 1, date: 1, timeSlot: 1 }` where `status: { $ne: 'cancelled' }` (or a distributed lock), keeping all API instances truly stateless.
