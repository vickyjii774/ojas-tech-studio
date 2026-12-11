# Ojas Tech Studio — Backend

The backend provides the API used by the Ojas Tech Studio website and admin dashboard. The target application runtime is **NestJS with TypeScript**, using Nest's Express HTTP adapter. The existing API route handlers and JSON storage are retained as a compatibility layer during the migration so existing frontend URLs and stored content continue to work.

> **Migration note:** NestJS owns application startup and the root module. Existing Express routers under `src/routes/` and middleware under `src/middleware/` are currently mounted by the Nest root module as legacy route handlers. This is a staged migration, not a claim that every handler has already been rewritten as a native Nest controller/provider. New backend features should be implemented as Nest modules, controllers and injectable providers; migrate legacy routes incrementally without changing the public API contract.

## 1. Requirements

- Node.js 20 or newer.
- npm.
- A configured `.env` file.
- Optional external services: Cloudinary for image uploads and Resend for enquiry notification emails.

## 2. Install and run

Run commands from the repository root:

```bash
npm install
npm run dev:backend
```

The API listens on **http://localhost:5000** by default.

Run only the backend from its folder:

```bash
cd backend
npm install
npm run start:dev
```

### Backend scripts

| Command | Purpose |
|---|---|
| `npm run dev:backend` (root) | Start backend in development watch mode |
| `npm run start:dev` (backend) | Start NestJS with file watching |
| `npm run build --workspace backend` (root) | Compile the TypeScript Nest application |
| `npm run start:prod --workspace backend` (root) | Start the compiled production application |
| `npm run db:seed` (backend) | Seed the admin account, starter services and initial demo portfolio |
| `npm run db:seed --workspace backend` (root) | Run the backend seed script from the repository root |

Production build and start:

```bash
npm run build --workspace backend
npm run start:prod --workspace backend
```

The root-level `npm run dev` starts both frontend and backend together. `npm run dev:frontend` and `npm run dev:backend` start one workspace at a time.

## 3. Environment variables

Copy `.env.example` to `.env` inside `backend/` and set real values:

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

| Variable | Description |
|---|---|
| `PORT` | HTTP port; defaults to 5000 |
| `FRONTEND_URL` | Comma-separated allowed frontend origin(s) for CORS |
| `JWT_SECRET` | Secret used to sign and verify admin JWTs; use a long random value |
| `JWT_EXPIRES_IN` | Token lifetime; defaults to `1d` |
| `ADMIN_NAME` | Seeded administrator display name |
| `ADMIN_EMAIL` | Seeded administrator email |
| `ADMIN_PASSWORD` | Seeded administrator password; minimum 12 characters |
| `DATA_DIR` | Optional persistent directory for `db.json`; defaults to `backend/data` |
| `RESEND_API_KEY` | Optional Resend API key for enquiry notifications |
| `CONTACT_TO_EMAIL` | Recipient for enquiry notification emails |
| `CONTACT_FROM_EMAIL` | Verified sender address used by Resend |
| `CLOUDINARY_*` | Cloudinary credentials required for admin image uploads |

Do not commit `.env`, production secrets or real administrator credentials.

## 4. Seed the initial data

Set `ADMIN_PASSWORD` in the backend environment, then run:

```bash
cd backend
npm run db:seed
```

The seed script creates or updates the administrator account, adds any missing starter services and inserts the initial three demo portfolio projects once. The demo seed marker prevents deleted demo projects from being re-created by later seed runs. Running the seed again updates the admin password to the value currently configured in the environment.

The JSON database is stored at `backend/data/db.json` by default. If deploying with an ephemeral filesystem, configure `DATA_DIR` to a persistent mounted disk path or use a managed database before relying on it for production content.

## 5. Architecture and folders

```text
backend/
├── src/
│   ├── main.ts              # NestJS bootstrap and HTTP configuration
│   ├── app.module.ts        # Root Nest module and legacy route mounting
│   ├── routes/
│   │   ├── auth.js          # Legacy admin login endpoint
│   │   ├── public.js        # Public content and contact enquiry endpoints
│   │   ├── admin.js         # Protected admin CRUD endpoints
│   │   └── upload.js        # Protected Cloudinary image upload endpoint
│   ├── middleware/
│   │   └── auth.js          # Legacy JWT Bearer-token middleware
│   └── db.js                # JSON-file persistence helpers
├── prisma/
│   └── seed.js              # Initial administrator/content seed script
├── data/
│   └── db.json              # Runtime JSON data (created automatically)
├── .env.example             # Environment variable template
└── package.json             # Backend scripts and dependencies
```

### NestJS application entry points

- `src/main.ts`: creates the Nest application, configures security headers, CORS, JSON request size, request logging and starts listening on the configured port.
- `src/app.module.ts`: root module. It registers the health endpoint and mounts the existing route handlers at their established API prefixes.
- `src/routes/`: current API behaviour. These are Express routers mounted by Nest for compatibility while the migration proceeds.
- `src/middleware/auth.js`: checks the Bearer token and verifies it using the configured JWT secret.
- `src/db.js`: reads and writes the JSON store. Writes are queued and saved through a temporary file before rename to reduce partial-write risk.
- `prisma/seed.js`: despite the folder name, this is a Node seed script for the JSON store; the current implementation does not use Prisma or a PostgreSQL database.

## 6. API reference

All routes are prefixed with `/api`.

### Health

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check; returns service status and storage type |

### Authentication

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | No | Validate admin credentials and return JWT plus basic user details |

Login body:

```json
{ "email": "admin@ojastechstudio.com", "password": "your-admin-password" }
```

Protected endpoints expect:

```http
Authorization: Bearer <JWT>
```

### Public content

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/public/home` | Published services and featured published projects |
| GET | `/api/public/services` | Published services ordered by display order |
| GET | `/api/public/projects` | Published portfolio projects |
| GET | `/api/public/insights` | Published articles |
| GET | `/api/public/insights/:slug` | One published article |
| POST | `/api/public/inquiries` | Validate and save a contact enquiry; optionally send an email |

Contact enquiry body fields: `name`, `email`, `service`, `message`. Validation limits are applied by the route schema.

### Admin

All admin routes require a valid JWT.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/admin/dashboard` | Counts for services, projects, insights, inquiries and testimonials |
| GET | `/api/admin/:resource` | List a supported collection |
| POST | `/api/admin/:resource` | Create a record (not available for inquiries) |
| PATCH | `/api/admin/:resource/:id` | Update a record |
| DELETE | `/api/admin/:resource/:id` | Delete a record (inquiries cannot be deleted) |
| PATCH | `/api/admin/inquiries/:id/status` | Change inquiry status |

Supported resources: `services`, `projects`, `testimonials`, `insights`, `inquiries`, `settings` (stored as `siteSettings`).

Inquiry statuses: `NEW`, `CONTACTED`, `IN_PROGRESS`, `CLOSED`.

### Image upload

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/admin/upload` | Yes | Upload one image using multipart field name `image` to Cloudinary |

Accepted formats: JPEG, PNG, WebP and GIF. Maximum file size: 5 MB. Cloudinary credentials are required.

## 7. Data model

The JSON store contains these top-level collections:

- `adminUsers`: administrator identity, role and bcrypt password hash.
- `services`: service title, slug, description, tags, order and publication status.
- `projects`: portfolio metadata, category, description, cover image URL, project URL, published/featured flags and optional demo marker.
- `testimonials`: client name, role, quote, avatar and publication status.
- `insights`: article title, slug, excerpt, content, cover image, author and publication status.
- `inquiries`: contact form submissions and workflow status.
- `siteSettings`: key/value settings grouped by section.

The store is a JSON file, not a relational database. Back it up regularly. Avoid running multiple independent backend instances against the same JSON file because this storage layer is intended for a single application process and does not provide database transactions or multi-instance coordination.

## 8. Security and operational notes

- Admin passwords are hashed with bcrypt before storage.
- Admin routes and uploads require a JWT Bearer token.
- Login and public routes have rate limits.
- Helmet security headers and CORS configuration are enabled.
- Request body size is limited.
- Contact fields are validated before storage.
- Cloudinary and Resend integrations are optional and require credentials.
- Use a strong unique `JWT_SECRET` in every deployed environment.
- Keep the JSON data directory on persistent storage and make regular backups.

## 9. Frontend connection

Set the frontend `NEXT_PUBLIC_API_URL` to the backend base URL ending in `/api`, for example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Set backend `FRONTEND_URL` to the frontend origin. For local development that is usually `http://localhost:3000`.

## 10. Deployment checklist

1. Set a supported Node.js version (20+).
2. Configure all required environment variables.
3. Set a strong JWT secret and administrator password.
4. Configure persistent storage for `DATA_DIR`.
5. Configure Cloudinary and Resend only if those features are needed.
6. Set `FRONTEND_URL` to the deployed frontend origin.
7. Build with `npm run build --workspace backend`.
8. Start with `npm run start:prod --workspace backend`.
9. Check `GET /api/health`.
10. Confirm login, public content, contact submission and admin CRUD against the deployed service.

## 11. Known migration and implementation boundaries

- NestJS is the application host and root module; the established API handlers are mounted as legacy Express routers to preserve current frontend compatibility.
- The next backend migration step is to move each legacy router into native NestJS controllers and injectable services, then remove the Express route files.
- JSON-file persistence is still in use. A future database migration should include a schema, data migration and backup/rollback plan.
- The seed script is named under `prisma/` for historical reasons but currently does not invoke Prisma.
- The frontend contains some hardcoded page sections; the existence of a `siteSettings` collection does not mean every page section is editable in the admin dashboard.
