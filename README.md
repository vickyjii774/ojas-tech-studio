# Ojas Tech Studio

Full-stack Ojas Tech Studio website with a Next.js frontend and an Express API.

## Stack

- Frontend: Next.js, React, TypeScript and Tailwind CSS
- Backend: Node.js and Express
- Storage: local JSON file at backend/data/db.json — no PostgreSQL, pgAdmin or database server required
- Authentication: JWT with bcrypt password hashing
- Optional services: Cloudinary image uploads and Resend inquiry notifications

## Local setup

1. Install Node.js 20 or newer.
2. From the repository root, run: npm install
3. Copy backend/.env.example to backend/.env.
4. Set a long random JWT_SECRET and an ADMIN_PASSWORD of at least 12 characters in backend/.env.
5. Run npm run db:seed to create the JSON store, admin account and starter services.
6. Run npm run dev to start the frontend and backend.

Frontend: http://localhost:3000
API: http://localhost:5000

## JSON storage

The API creates backend/data/db.json automatically. It stores admin users, services, projects, testimonials, insights, inquiries and site settings. DATA_DIR can point to another writable directory.

Back up this file regularly. JSON storage is suitable for local development and small deployments with a persistent writable disk and a single backend instance. It is not shared across multiple server instances and may be lost on hosting platforms with ephemeral filesystems. For production, configure a persistent disk or migrate to a managed database.

## Optional integrations

Configure Cloudinary variables to enable image uploads. Configure Resend variables to send inquiry notification emails. The site and API can run without either integration.

## Scripts

- npm run dev — run frontend and backend
- npm run dev:frontend — run frontend only
- npm run dev:backend — run API only
- npm run db:seed — initialize JSON data and create/update the admin account
- npm run build — build frontend
