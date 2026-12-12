<<<<<<< HEAD
# WTFusion website

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lucide.

## Run
Needs Node 20.9 or newer.

    npm install
    cp .env.example .env.local    # add your email (SMTP) details
    npm run dev                   # http://localhost:3000
    npm run build && npm start    # production

Host it somewhere that runs Node (for example Vercel, or your own server). The contact form
needs a server, so a static-only host will not work. Set the same variables there.

## Contact form
Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM and CONTACT_TO. Until they are set
the form tells visitors the message was not sent. After deploying, send yourself a test enquiry.
The built-in rate limit is per server instance; add host-level protection if spam gets through.

## Edit content
| What | File |
|---|---|
| Address, email, phone, hours, map, social links, brand copy, story and timeline | src/data/site.ts |
| Products | src/data/products.ts |
| Recipes | src/data/recipes.ts |
| Categories | src/data/categories.ts |
| Logo (temporary wordmark) | src/components/Logo.tsx and src/app/icon.svg |

Empty values show a dashed "to be supplied" label on the site.

**New product:** add an entry to products.ts, a pack photo in public/images/pack, and a recipe.
**New recipe:** add an entry to recipes.ts and photos in public/images/recipes
(`slug.jpg`, plus `slug-1.jpg` to `slug-3.jpg` for the steps).
Pages, filters and the sitemap pick them up on the next build or deploy. No page code changes.

## Before launch
- [ ] Replace all artwork in public/images and public/video/hero.mp4 (all of it is computer-drawn placeholder art).
      Keep the same file names, or update the paths. images/scenes/hero-poster.jpg is the video fallback.
- [ ] Confirm the product list. The ten products are a sample range.
- [ ] Supply ingredients, allergens, pack sizes, storage, shelf life and manufacturing details.
- [ ] Review all copy, including flavour notes on pure spices and the "Why WTFusion" blocks.
- [ ] Kitchen-test each recipe with the real masala and adjust quantities and times.
- [ ] Remove the "(placeholder)" wording from image alt text and captions once real photos are in.
- [ ] Have the privacy policy reviewed, then remove the draft label (src/app/privacy/page.tsx).
- [ ] Set NEXT_PUBLIC_SITE_URL to your domain.

`scripts/` holds the Python that drew the placeholders; the website does not need it.
=======
# WTFusion
>>>>>>> bf51b3915f83e95479524b5e96cc0a67d7ee391c
