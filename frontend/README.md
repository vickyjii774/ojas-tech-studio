# Ojas Tech Studio — Frontend

The frontend is the public website and content-management interface for Ojas Tech Studio. It is built with **Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 4, and Framer Motion**.

## 1. Requirements

- Node.js 20 or newer (use the same Node version as the backend).
- npm.
- The Ojas backend running locally or a deployed API URL.

## 2. Install and run

Run commands from the repository root unless a command says otherwise.

```bash
npm install
npm run dev:frontend
```

The frontend runs at **http://localhost:3000**.

To run only the frontend from its own folder:

```bash
cd frontend
npm install
npm run dev
```

### Frontend commands

| Command | Purpose |
|---|---|
| `npm run dev:frontend` (root) | Start the Next.js development server |
| `npm run build --workspace frontend` (root) | Create an optimised production build |
| `npm run start --workspace frontend` (root) | Serve the production build |
| `npm run lint --workspace frontend` (root) | Run the TypeScript type check (`tsc --noEmit`) |

Build and start:

```bash
npm run build --workspace frontend
npm run start --workspace frontend
```

## 3. Environment configuration

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Set `NEXT_PUBLIC_API_URL` to the deployed backend API base URL in production. It must include the `/api` prefix. Restart Next.js after changing environment variables.

The API client is in `src/lib/api.ts`. It adds JSON headers, disables fetch caching for API calls, parses JSON responses and raises an error for non-success HTTP responses.

## 4. Folder and file guide

```text
frontend/
├── public/                  # Static assets (images, icons, fonts)
├── src/
│   ├── app/
│   │   ├── page.tsx         # Homepage
│   │   ├── about/page.tsx   # About the studio and principles
│   │   ├── services/page.tsx# Services, service finder and FAQs
│   │   ├── work/page.tsx    # Portfolio / published projects
│   │   ├── insights/        # Insights listing and article routes
│   │   ├── contact/page.tsx # Contact form and contact information
│   │   ├── admin/page.tsx   # Admin login and content dashboard
│   │   ├── privacy/         # Privacy page
│   │   ├── terms/           # Terms page
│   │   ├── accessibility/   # Accessibility page
│   │   ├── layout.tsx       # Root layout, shared site shell and metadata
│   │   └── globals.css      # Global styles and responsive component styles
│   ├── components/
│   │   ├── Header.tsx       # Desktop/mobile navigation and service menu
│   │   ├── Footer.tsx       # Site footer and navigation links
│   │   ├── Container.tsx    # Shared content-width wrapper
│   │   ├── SectionHeading.tsx # Reusable section heading
│   │   ├── Motion.tsx       # Motion/animation helpers
│   │   └── Preloader.tsx    # Initial loading presentation
│   └── lib/
│       └── api.ts           # Shared backend API client
├── package.json
└── tsconfig.json
```

## 5. Main pages and what they do

- **Home — `src/app/page.tsx`:** Studio introduction, hero and homepage content. The homepage currently contains some hardcoded presentation content; do not assume every text block is controlled by the CMS.
- **About — `src/app/about/page.tsx`:** Studio story, point of view and guiding principles. Copy and principle cards are currently defined in this page.
- **Services — `src/app/services/page.tsx`:** Service descriptions, service finder and FAQ content. Much of this page is currently hardcoded in the page component.
- **Our Work — `src/app/work/page.tsx`:** Loads published portfolio projects from the public projects API and presents project cards.
- **Insights — `src/app/insights/`:** Insights/article route area; article content is supplied by the backend public API where connected.
- **Contact — `src/app/contact/page.tsx`:** Contact form. It submits name, email, service and message to `POST /api/public/inquiries`.
- **Admin — `src/app/admin/page.tsx`:** Protected content-management interface. The token is stored in browser local storage and sent as a Bearer token for admin requests.

## 6. Shared components

- `Header.tsx`: brand logo, Services dropdown, Our Work/About/Contact links, mobile navigation and contact CTA.
- `Footer.tsx`: studio summary, quick links, email and Instagram links, legal links and back-to-top control.
- `Container.tsx`: consistent page content width.
- `SectionHeading.tsx`: reusable section heading pattern.
- `Motion.tsx` and `Preloader.tsx`: motion and initial-load presentation.

## 7. Admin dashboard

The admin interface is in `src/app/admin/page.tsx`. Its main areas are:

- Overview: counts for services, projects, insights, inquiries and testimonials.
- Services: create, edit, publish and delete service records.
- Projects: create, edit, publish, feature and delete portfolio records; project cover images are stored as URLs.
- Testimonials: manage testimonial records.
- Insights / Blog: manage article records.
- Inquiries: review incoming contact requests and update their status.
- Site settings: manage key/value settings records.

The dashboard uses the shared API client and protected `/api/admin` endpoints. A successful login returns a JWT. The frontend stores it under `ojas_admin_token` and sends it in the `Authorization: Bearer ...` header.

**CMS coverage note:** the admin API has CRUD support for its listed content collections, but not every visual section of the public website is currently data-driven. In particular, parts of the homepage, About page, Services page, header and footer still contain content directly in frontend source files. Editing a settings record does not automatically change those hardcoded sections.

## 8. Styling and design

- Global styles, layout, responsive breakpoints, page-specific design and admin styles are maintained in `src/app/globals.css`.
- Tailwind CSS 4 is configured through the frontend build tooling; the site also uses a substantial set of named Ojas CSS classes for its editorial layouts and components.
- Framer Motion is available for motion effects.
- Ojas visual identity uses a deep blue-led palette, including deep blue `#253895`, primary blue `#405BD0`, bright blue `#8195FF` and pale blue `#DCE6FF`.

## 9. Frontend ↔ backend integration

The frontend API helper uses `NEXT_PUBLIC_API_URL`. Important API paths include:

| Feature | API path |
|---|---|
| Admin login | `POST /api/auth/login` |
| Homepage content | `GET /api/public/home` |
| Services | `GET /api/public/services` |
| Projects | `GET /api/public/projects` |
| Insights | `GET /api/public/insights` |
| Article detail | `GET /api/public/insights/:slug` |
| Contact form | `POST /api/public/inquiries` |
| Admin overview | `GET /api/admin/dashboard` |
| Admin collections | `/api/admin/:resource` |

Admin requests require the JWT Bearer token.

## 10. Troubleshooting

- **Failed to fetch:** make sure the backend is running, the API URL is correct and the backend CORS allowlist includes the frontend origin.
- **401 / session expired:** sign in again. The admin token may have expired or the backend JWT secret may have changed.
- **API returns 404:** confirm the API base URL includes `/api` and the requested route is implemented.
- **Changes do not appear:** check that the record is published, refresh the page and confirm the frontend is reading from the API rather than a hardcoded section.
- **Production build fails:** run `npm run lint --workspace frontend` and `npm run build --workspace frontend` from the repository root and inspect the first TypeScript/build error.

## 11. Deployment

Deploy the Next.js frontend to a platform that supports Next.js (the project has previously been configured for Vercel). Configure `NEXT_PUBLIC_API_URL` to the public backend URL and configure the backend CORS origin to the deployed frontend domain. Build with:

```bash
npm run build --workspace frontend
```

Keep secrets out of `NEXT_PUBLIC_*` variables; values with that prefix are exposed to browser code.
