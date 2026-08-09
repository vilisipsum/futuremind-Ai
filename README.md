# FutureMinds AI — Cinematic Website & Mentorship Platform

Premium landing page and mentorship platform for **FutureMinds AI** (Premier 1-on-1 AI & Technology Mentorship for Kids in Agra).

## Framework & Tech Stack

- **Framework:** Next.js 15.5.23 App Router
- **UI & React:** React 19 & Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations:** Framer Motion (scroll reveals, hero parallax, staggered cards)
- **Icons:** Lucide React (`lucide-react`)
- **Utilities:** `clsx`, `tailwind-merge`

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Production build
npm run build
```

## Centralized Configuration

All core brand information, contact details, target age ranges, primary localities in Agra, and security parameters are centralized in `src/lib/config.ts`:

- `SITE_CONFIG`: Contains site name (`FutureMinds AI`), city (`Agra`), admin email (`asifahmed959@gmail.com`), display phone (`+91 70178 13285`), WhatsApp concierge number (`917017813285`), tagline, target age ranges (`8–17`), instructor passcode, and primary localities in Agra (Civil Lines, Dayalbagh, Fatehabad Road, Kamla Nagar, Khandari, Sanjay Place, Shastripuram, Tajganj, Sikandra).

## SEO & Structured Data Suite

The application features a complete Next.js 15 App Router SEO and Schema.org structured data implementation:

1. **Dynamic Sitemap (`src/app/sitemap.ts`):**  
   Generates `/sitemap.xml` dynamically with proper canonical routes, priority levels, and change frequencies.

2. **Dynamic Robots File (`src/app/robots.ts`):**  
   Generates `/robots.txt` dynamically, providing indexing instructions for search engines and linking directly to `/sitemap.xml`.

3. **Root Layout Metadata (`src/app/layout.tsx`):**  
   Configures `metadataBase` (`https://futuremindsai.com`), title templates (`%s | FutureMinds AI`), detailed descriptions, target keywords, canonical tags, icons, OpenGraph metadata (social previews), Twitter Cards (`summary_large_image`), and GoogleBot directives.

4. **Schema.org JSON-LD Structured Data:**  
   Generated in `src/lib/jsonld.ts` and rendered into the SSR HTML via the `<JsonLd />` Server Component (`src/components/JsonLd.tsx`). Supported schemas include:
   - `LocalBusiness` & `EducationalOrganization`: Geo-coordinates for Agra, operating hours, served localities, and contact information.
   - `Course`: Detailed course schemas for all 4 mentorship levels (Digital Explorers, AI Creators, Young AI Engineers, Future Innovators).
   - `FAQPage`: Rich snippet FAQs addressing in-home mentorship, hardware requirements, scheduling flexibility, and discovery class details.

## Brand & Offerings

- **Name:** FutureMinds AI  
- **Tagline:** Don't just teach your child to use technology. Teach them to create with it.  
- **Location:** Agra · Personalized 1-on-1 in-home classes  
- **CTA:** Free 60-minute AI Discovery Class  

## Key Sections

- **Hero & Value Proposition:** Parent reassurance, child empowerment messaging, and interactive age-selector.
- **Why FutureMinds:** 1-on-1 mentorship vs passive online tutorials.
- **4 Age Levels:** Customized curricula for Ages 8–10, 11–13, 14–16, and 16–18.
- **6-Month Projects:** Capstone projects including interactive storybooks, AI chatbots, computer vision controllers, and full-stack AI SaaS.
- **How It Works & Pricing:** Clear tier breakdowns and transparent pricing.
- **Interactive Booking Form:** Locality-based booking with instant concierge notification.

## Deployment

- Optimized for **Vercel** or any Node.js / Next.js compatible hosting environment.
