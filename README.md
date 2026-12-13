# Ojas Tech Studio

The Ojas Tech Studio website is a full-stack digital studio website with a Next.js frontend, an Express API, and an administrator dashboard for managing website content and customer enquiries.

## Features

- Frontend: Next.js, React, TypeScript and Tailwind CSS
- Backend: Nest
- Storage: local JSON file at backend/data/db.json — no PostgreSQL, pgAdmin or database server required
- Authentication: JWT with bcrypt password hashing
- Optional services: Cloudinary image uploads and Resend inquiry notifications
### Public website
- Responsive pages for the studio, services, selected work, team, insights and contact.
- Homepage content such as services and featured projects is loaded from the API.
- Contact form submissions are stored as enquiries.
- Website details, contact information, social links and selected homepage artwork labels can be managed through the admin dashboard.

### Admin dashboard
- Secure administrator sign-in using JWT authentication.
- Manage services, projects, testimonials, blog/insight articles, team members and site settings.
- Review enquiries and update their status: New, Contacted, In Progress or Closed.
- Open an enquiry, read its details and send a reply email from the dashboard.
- Review the sent-email history and see the total email count on the dashboard.
- Upload website images through Cloudinary when configured.

### Email
- Resend is used for enquiry notification emails and replies sent from the admin dashboard.
- Successful sends are recorded in the JSON store and shown in the Sent Emails section.
- Email delivery requires a valid Resend API key and a verified sender address.

## Technology stack

| Area | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion and icons | Framer Motion, Lucide React |
| Backend API | Node.js, Express |
| Validation | Zod |
| Admin authentication | JSON Web Tokens (JWT), bcryptjs |
| Content storage | JSON file storage |
| Image hosting | Cloudinary (optional) |
| Email | Resend (optional) |
| Frontend hosting | Vercel or another Node.js-compatible host |
| Backend hosting | Render or another Node.js-compatible host |

## Repository structure

```text
ojas-tech-studio/
├── frontend/                 # Next.js website and admin dashboard
│   └── src/
│       ├── app/              # Public pages and /admin
│       ├── components/       # Shared UI components
│       └── lib/              # API client and helpers
├── backend/                  # Express API
│   ├── src/
│   │   ├── routes/           # Auth, public, admin and upload routes
│   │   ├── middleware/       # Authentication middleware
│   │   └── db.js             # JSON data store
│   ├── data/                 # Runtime JSON data (created automatically)
│   └── .env.example
└── package.json              # npm workspaces and root scripts
```

## Requirements

- Node.js 20 or newer
- npm

## Local development

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/vickyjii774/ojas-tech-studio.git
   cd ojas-tech-studio
   ```

2. Install dependencies from the repository root:

   ```bash
   npm install
   ```

3. Create the backend environment file:

   - macOS/Linux: `cp backend/.env.example backend/.env`
   - Windows PowerShell: `Copy-Item backend/.env.example backend/.env`

4. Update the values in `backend/.env`. Use a long, private random value for `JWT_SECRET` and set a secure administrator password.

5. Start the frontend and backend together:

   ```bash
   npm run dev
   ```

Local addresses:

- Website: http://localhost:3000
- API health check: http://localhost:5000/api/health
- Admin dashboard: http://localhost:3000/admin

You can also run each workspace separately:

```bash
npm run dev:frontend
npm run dev:backend
```

## Environment variables

### Backend — `backend/.env`

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | API port. Defaults to `5000`. |
| `FRONTEND_URL` | Yes for deployed use | Allowed frontend origin(s). Multiple origins can be comma-separated. |
| `JWT_SECRET` | Yes | Private secret used to sign administrator tokens. |
| `JWT_EXPIRES_IN` | No | Token lifetime. Defaults to `1d`. |
| `ADMIN_NAME` | Seed setup | Initial administrator display name. |
| `ADMIN_EMAIL` | Seed setup | Initial administrator email. |
| `ADMIN_PASSWORD` | Seed setup | Initial administrator password. Use a strong password. |
| `DATA_DIR` | No | Writable directory for `db.json`. Defaults to `backend/data`. |
| `RESEND_API_KEY` | For email | Resend API key for notifications and admin replies. |
| `CONTACT_TO_EMAIL` | For notifications | Destination for new enquiry notifications and reply-to address for admin replies. |
| `CONTACT_FROM_EMAIL` | For email | Verified sender address configured in Resend. |
| `CLOUDINARY_CLOUD_NAME` | For uploads | Cloudinary cloud name. |
| `CLOUDINARY_API_KEY` | For uploads | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | For uploads | Cloudinary API secret. |

### Frontend — hosting environment

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes in production | Full backend API base URL, including `/api`, for example `https://your-api.example.com/api`. |

Do not commit `.env` files, API keys, JWT secrets or administrator passwords to Git.

## JSON data storage

The backend creates `backend/data/db.json` automatically when it first runs. The store contains:

- Administrator users
- Services
- Projects
- Testimonials
- Insights/articles
- Inquiries and their reply history
- Team members
- Site settings
- Outbound email records

Set `DATA_DIR` to a persistent writable directory in production. Back up the JSON file regularly. This storage approach is intended for a single backend instance with persistent disk storage; it is not shared between multiple instances. Deployments using ephemeral filesystems can lose stored content when the service restarts or is redeployed.

## Email setup

1. Create and verify a sending domain/address in Resend.
2. Add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to the backend environment.
3. Set `CONTACT_TO_EMAIL` to the inbox that should receive enquiry notifications and serve as the reply-to address.
4. Set the public website's contact email in **Admin → Site Settings**.
5. Redeploy/restart the backend after changing environment variables.

When configured, new contact enquiries can trigger an email notification. Administrators can open **Admin → Inquiries**, select **View & reply**, compose a subject and message, and send a reply to the person who submitted the enquiry. Successful sends are recorded under **Admin → Sent Emails**.

If the email provider is not configured, the admin reply action returns a configuration error and no sent record is created.

## Image upload setup

To enable image uploads from the admin dashboard, configure all three Cloudinary variables in the backend environment:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Uploads accept JPEG, PNG, WEBP and GIF images up to 5 MB. Without Cloudinary configuration, the dashboard can still use externally hosted image URLs where the relevant content field supports them.

## Useful scripts

Run these commands from the repository root:

| Command | Description |
|---|---|
| `npm install` | Install workspace dependencies |
| `npm run dev` | Start frontend and backend together |
| `npm run dev:frontend` | Start only the Next.js frontend |
| `npm run dev:backend` | Start only the backend API |
| `npm run build` | Build the frontend |
| `npm run db:seed` | Run the backend data/admin seed script |

## Deployment notes

### Frontend
- Deploy the `frontend` workspace using a Next.js-compatible host.
- Set `NEXT_PUBLIC_API_URL` to the deployed backend URL ending in `/api`.
- Redeploy the frontend after changing public environment variables.

### Backend
- Deploy the `backend` workspace using a Node.js-compatible host.
- Set `FRONTEND_URL` to the deployed website origin.
- Configure `JWT_SECRET` and the required integration variables.
- Set `DATA_DIR` to a persistent disk mount path.
- Ensure the hosting start command matches the backend entry point and deployment configuration.

After deployment, check the API health endpoint at `/api/health`, sign in at `/admin`, and submit a test enquiry. Test email delivery separately after configuring Resend.

## Security reminders

- Use a unique, strong `JWT_SECRET` and administrator password.
- Keep backend secrets in the hosting provider's environment settings.
- Never expose Resend or Cloudinary secrets through `NEXT_PUBLIC_*` variables.
- Admin API routes require a valid bearer token.
- Back up the production JSON data file before significant changes.
