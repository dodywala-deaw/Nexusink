# Nexus Ink — Seminyak, Bali

Vibrant, futuristic, mobile-fast tattoo studio website built with React, Vite, and Tailwind CSS. Designed as a **100% free static site** with zero paid backend or API keys required, ready to push to GitHub and deploy directly on Cloudflare Pages.

## Features
- **Direct DM Booking System**: Generates a structured booking brief and sends it straight via **WhatsApp** (pre-filled), **Instagram DM** (auto-copied + direct link), and **Facebook DM** (auto-copied + direct link).
- **Bilingual Interface**: English (`EN`) and Indonesian (`ID`) with automatic browser/localStorage persistence.
- **Google Reviews Section**: Rating summary and filterable traveler testimonials with direct Google Maps review links.
- **Instant Customer Support Widget**: Lightweight offline-friendly chat drawer covering pricing, hygiene, walk-ins, and travel aftercare, with one-tap WhatsApp / Instagram / Facebook handoff.
- **SEO & Speed Optimized**: Complete OpenGraph, Twitter Cards, `hreflang`, `Schema.org` `TattooParlor` + `FAQPage` JSON-LD, lazy-loaded images, `sitemap.xml`, `robots.txt`, and Cloudflare `_redirects`.

## Customize Your Studio Info
Update your real WhatsApp number, Instagram handle, Facebook page ID, and Seminyak address in one file:
`src/config/studio.ts`

## Deploy Free to GitHub & Cloudflare Pages
1. Push this repository to GitHub.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository with:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**. Cloudflare serves it globally on HTTPS for free.

Developed by [DEAW](https://deawdigital.com).
