# Ojas Tech Studio — Design workspace

The current website design and page implementation live in `src/`, with shared UI in `src/components/` and styles in `src/app/globals.css`. This is a runnable copy of the main Next.js frontend, kept here as the design workspace.

## Run the current design

From the repository root:

```bash
npm run dev --prefix design
```

Open `http://localhost:3001`. The design app uses the shared dependencies installed at the repository root and reads the same `NEXT_PUBLIC_API_URL` setting as the main frontend. Without an available API, pages that load remote content use their built-in fallbacks.

## Static previews

The `.html` files in this folder are the earlier standalone design exploration. The current Next.js design is the source of truth while this workspace is in use.
