# Ojas Tech Studio — Full-stack platform

This repository is an npm-workspaces monorepo.

- frontend/: Next.js, React, TypeScript and Tailwind CSS.
- backend/: Node.js, Express, Prisma and PostgreSQL.

## Requirements
- Node.js 20+
- PostgreSQL 15+
- npm 10+

## Local setup
1. Copy the root .env.example into backend/.env and set DATABASE_URL, JWT_SECRET and a strong ADMIN_PASSWORD.
2. Create frontend/.env.local with NEXT_PUBLIC_API_URL=http://localhost:5000/api.
3. Run npm install from the repository root.
4. Run npm run db:generate.
5. Run npm run db:migrate.
6. Run npm run db:seed.
7. Run npm run dev to start frontend and backend together.

Frontend: http://localhost:3000
Backend health: http://localhost:5000/api/health
Admin CMS: http://localhost:3000/admin

## Dynamic website
Published services, featured projects and published insights are loaded from PostgreSQL through the Express API. Contact enquiries are saved to PostgreSQL. The admin area supports authentication, dashboard counts, JSON-based create/update/delete content management, and enquiry review.

## API
- POST /api/auth/login
- GET /api/public/home
- GET /api/public/services
- GET /api/public/projects
- GET /api/public/insights
- POST /api/public/inquiries
- GET /api/admin/dashboard
- GET/POST /api/admin/:resource
- PATCH/DELETE /api/admin/:resource/:id
- PATCH /api/admin/inquiries/:id/status
- POST /api/admin/upload

Resources: services, projects, insights, testimonials, inquiries, settings.

## Images and email
Cloudinary upload requires CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET. Contact enquiries are saved even if email delivery is not configured. Set Resend credentials to enable email notifications.

## Deployment
Deploy frontend and backend as separate services. Set NEXT_PUBLIC_API_URL in Vercel to the backend public API base ending in /api. Set FRONTEND_URL in the backend environment to the frontend origin. Configure DATABASE_URL, JWT_SECRET, ADMIN_PASSWORD and optional Cloudinary/Resend credentials on the backend. Never commit secrets.
