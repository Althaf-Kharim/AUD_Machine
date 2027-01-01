# AUD Machine Website

Next.js (App Router, TypeScript strict, Tailwind CSS v4) marketing and curriculum site for **AUD Machine**. Before editing content or design, read [docs/AUD-MASTER-BRIEF.md](docs/AUD-MASTER-BRIEF.md).

## Local Development

```bash
cd aud-machine
npm install
npm run dev
```

Open `http://localhost:3000`.

To verify types, linting, and production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Swapping Real Photos

1. Save real, approved photos inside `public/images/photos/`.
2. Update the matching `src` entry in `lib/images.ts` from `null` to `"/images/photos/your-file.jpg"`.
3. Update the `alt` text on the hero or card if needed.

## Filling Launch Placeholders

Search the codebase for `PLACEHOLDER`, `XXXX`, `"#"`, or `src: null`. Most live values are centralized in `lib/site.ts`:

- `contact.email` — school enquiry email address
- `formAccessKey` — Web3Forms access key (from web3forms.com)
- `social` — live social profile URLs (links left as `"#"` are automatically hidden in the footer)
- `NEXT_PUBLIC_SITE_URL` — production domain (used for `metadataBase`, `sitemap.xml`, and `robots.txt`)

Copy `.env.example` to `.env.local` for local testing of `NEXT_PUBLIC_SITE_URL`.

## Deploying to Vercel

1. Import this repository in Vercel.
2. Set **Root Directory** to `aud-machine`.
3. Add **Environment Variable** `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`).
4. Deploy. Static routes, `sitemap.xml`, `robots.txt`, and `opengraph-image` are generated automatically during build.
