# FutureMinds AI — Cinematic Website

Premium landing page for **FutureMinds AI** (AI Future Kids — Agra).

## Two versions

### 1. Standalone (ready now — open in browser)

```
standalone/index.html
```

- Pure HTML + Tailwind CDN + CSS/JS scroll animations
- No install required
- Open the file directly in any browser or serve with any static host

```bash
# optional local server
cd standalone && python3 -m http.server 8080
# then open http://localhost:8080
```

### 2. Next.js + Framer Motion (production version)

Full source in `src/app/`:

- Next.js 15 + Tailwind CSS v4
- Framer Motion (scroll reveals, hero parallax, staggered cards)
- Lucide icons
- Same content & design language as the standalone

```bash
cd futureminds-ai
npm install
npm run dev
```

> Note: full `npm install` needs a machine with ≥4 GB RAM. The sandbox here is constrained, so use the standalone for instant preview.

## Brand

- **Name:** FutureMinds AI  
- **Tagline:** Don't just teach your child to use technology. Teach them to create with it.  
- **Location:** Agra · Personalized home classes  
- **CTA:** Free 60-minute AI Discovery Class  

## Sections

Hero · Why FutureMinds · 4 Age Levels · 6-Month Projects · How it Works · Pricing (₹3,499 / ₹4,999 / ₹1,999) · Booking form · Footer

## Deploy

- Standalone → any static host (Netlify, Vercel static, GitHub Pages, Cloudflare Pages)
- Next.js → Vercel (recommended)

Wire the form to WhatsApp / Google Form / your backend when ready.
