# Ojas Tech Studio — Backend

The backend is a **NestJS application written in TypeScript**, running on Node.js. API routes are implemented as NestJS controllers, with JSON-file persistence provided through an injectable storage service. The Next.js frontend API contract remains under the `/api` prefix.

## Requirements

- Node.js 20+
- npm
- Backend environment variables configured in `.env`

## Install and run

From the repository root:

```bash
npm install
npm run dev:backend
```

Backend-only:

```bash
cd backend
npm install
npm run start:dev
```

The API listens on `http://localhost:5000` by default. Health check: `GET /api/health`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run start:dev` | Run NestJS in watch mode |
| `npm run build` | Compile the NestJS TypeScript application |
| `npm run start:prod` | Run compiled NestJS application |
| `npm run db:seed` | Seed admin and starter content |

## Environment

Copy `.env.example` to `.env` in the backend directory:

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1d
ADMIN_NAME=Ojas Admin
ADMIN_EMAIL=admin@ojastechstudio.com
ADMIN_PASSWORD=ChangeThisPassword123!
DATA_DIR=
RESEND_API_KEY=
CONTACT_TO_EMAIL=hello@ojastechstudio.com
CONTACT_FROM_EMAIL=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Keep real credentials out of Git. Set a strong unique JWT secret in production.

## Architecture

```text
backend/src/
├── main.ts                       # NestJS bootstrap, CORS and security headers
├── app.module.ts                 # Root module and controller registration
├── auth/
│   ├── auth.controller.ts        # Admin login
│   └── auth.guard.ts              # JWT authentication guard
├── public/
│   └── public.controller.ts      # Public content and inquiry endpoints
├── admin/
│   └── admin.controller.ts       # Protected dashboard, CRUD and email replies
├── upload/
│   └── upload.controller.ts      # Protected Cloudinary image upload
└── storage/
    └── storage.service.ts        # Injectable JSON storage service
```

NestJS controllers own HTTP routing. Services/providers own reusable application functionality. The old `src/routes` and `src/middleware` JavaScript files are legacy and are no longer mounted by the NestJS bootstrap.

## API routes

All endpoints are prefixed with `/api`.

### Health
- `GET /api/health`

### Authentication
- `POST /api/auth/login` — validates admin credentials and returns a JWT.

Login JSON: `{"email":"admin@ojastechstudio.com","password":"your-password"}`.

### Public
- `GET /api/public/settings`
- `GET /api/public/team`
- `GET /api/public/home`
- `GET /api/public/services`
- `GET /api/public/projects`
- `GET /api/public/insights`
- `GET /api/public/insights/:slug`
- `POST /api/public/inquiries`

### Admin

All admin endpoints require `Authorization: Bearer <JWT>`.

- `GET /api/admin/dashboard`
- `GET /api/admin/:resource`
- `POST /api/admin/:resource`
- `PATCH /api/admin/:resource/:id`
- `DELETE /api/admin/:resource/:id`
- `PATCH /api/admin/inquiries/:id/status`
- `POST /api/admin/inquiries/:id/reply`

Supported resources: `services`, `projects`, `testimonials`, `insights`, `inquiries`, `emails`, `team`, and `settings`. Inquiry and outbound-email records cannot be created/deleted through generic CRUD.

### Upload
- `POST /api/admin/upload` — authenticated multipart upload; file field is `image`; JPEG, PNG, WebP and GIF up to 5 MB; Cloudinary credentials required.

## Storage and integrations

The current injectable `StorageService` persists data to `backend/data/db.json` by default. Set `DATA_DIR` to a persistent directory in deployment. JSON-file storage is intended for a single backend instance; it is not a substitute for a transactional multi-instance database.

Resend is used for inquiry notifications and admin replies when `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are configured. Cloudinary is used for image uploads when its credentials are configured.

## Frontend connection

Set the frontend `NEXT_PUBLIC_API_URL` to the backend URL ending in `/api`, such as `http://localhost:5000/api`. Set `FRONTEND_URL` to the frontend origin for CORS.

## Deployment

1. Configure Node.js 20+ and all required environment variables.
2. Configure persistent storage for `DATA_DIR`.
3. Build with `npm run build --workspace backend`.
4. Start with `npm run start:prod --workspace backend`.
5. Verify `GET /api/health`, admin login, public content, inquiries, admin CRUD and uploads.

The backend source has been migrated to native NestJS controllers and an injectable storage provider. Run the backend build and API smoke tests in the deployment environment before promoting the branch to production.
