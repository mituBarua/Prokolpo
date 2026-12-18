# Prokolpo — Interior Design Studio website

Next.js 15 (App Router) site for Prokolpo, Chattogram. All pages are statically generated.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy (Cloudflare Workers — static)
The site is a static export (`output: 'export'` in `next.config.ts`); `next build` writes everything to `out/`,
which Cloudflare serves as static assets (config in `wrangler.jsonc`, cache headers in `public/_headers`).

- **Auto-deploy:** Cloudflare dashboard → Workers & Pages → `prokolpo-website` is connected to this GitHub repo;
  every push to `main` builds (`npm run build`) and deploys (`npx wrangler deploy`).
- **Manual deploy from your Mac:** `npx wrangler login` once, then `npm run deploy`.
- **Local preview of the Cloudflare build:** `npm run preview` → http://localhost:8787

## Where to edit
- **Projects / photos** → `lib/projects.json` (+ images in `public/projects/`). Each project gets its own page at `/projects/<id>` automatically.
- **Home-page featured 6** → `FEATURED` in `lib/projects.ts`
- **Phone, WhatsApp, address** → `lib/site.ts`
- **FAQ** (also used for Google FAQ rich results) → `lib/faq.ts`
- **3D scenes** → `lib/three/tunnel.js` (hero) and `lib/three/room.js` (3D room)

## SEO / GEO included
- Per-page titles, descriptions, canonical URLs, Open Graph & Twitter cards
- JSON-LD: LocalBusiness (HomeAndConstructionBusiness), FAQPage, CollectionPage, CreativeWork per project, BreadcrumbList
- `/sitemap.xml` (with image entries), `/robots.txt`, `/llms.txt` (summary for AI search engines)
- next/image (AVIF/WebP, responsive sizes), self-hosted fonts, lazy-loaded Three.js

## After going live
- Submit `https://<domain>/sitemap.xml` in Google Search Console.
- Create/claim the Google Business Profile with the **same** name, address and phone as `lib/site.ts`, and add the website link.
- Add the website link to the Facebook page.
