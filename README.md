# Ojas Tech Studio

Premium, responsive website for Ojas Tech Studio, built with Next.js, React, TypeScript and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production checks

```bash
npm run lint
npm run build
```

## Contact form setup

The contact form uses the Resend email API.

1. Create a Resend account and verify a domain you control.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`.
4. Use a verified sender address for `CONTACT_FROM_EMAIL`.
5. Add the same variables in your Vercel project settings before deployment.

Without these variables the API returns a service-not-configured response; enquiries are not silently treated as sent.

## Notes

- The portfolio entries are labelled as concepts. Replace them with real, approved projects before representing them as completed client work.
- Update the canonical domain in `src/app/layout.tsx` once the official domain is confirmed.
- The website does not need a database for this initial marketing-site release.
