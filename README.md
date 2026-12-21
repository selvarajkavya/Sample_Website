# DIGI ENG & CONS PTE LTD — Static Websites

A responsive, multi-page static company website built with Astro and Tailwind CSS. It has no backend and no database.

## Requirements
- Node.js 20.3.0 or newer (recommended: current Node.js LTS)
- npm
- Git (optional, for GitHub deployment)

## Run locally
1. Extract this project folder.
2. Open a terminal in the `digi-website` folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed in the terminal (usually http://localhost:4321).

## Build for production
Run `npm run build`. Astro creates the static website in the `dist/` folder.

To preview the production build locally, run `npm run preview`.

## Pages
- `/` — Home
- `/about` — About us
- `/fall-protection-systems` — Fall protection systems
- `/electrical-works` — Electrical works
- `/land-surveying` — Land surveying
- `/why-choose-us` — Why choose us
- `/contact` — Contact us

## Before publishing
1. Replace the text-based logo if the company supplies an official logo.
2. Replace stock photography with client-approved company photos where available. Stock photos are illustrative and must not be represented as the company's own projects.
3. Replace contact placeholders on the Contact page with verified company contact information.
4. Ask the client to verify service descriptions, qualifications, licences and capabilities. Do not publish services the company does not actually provide.
5. Check image licensing and keep records of the selected image sources.

## Deploy to Cloudflare Pages
1. Push this project to a GitHub repository.
2. In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository and production branch (usually `main`).
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Deploy. Cloudflare will provide a preview/live `pages.dev` URL.
7. In the Pages project, open Custom domains and add the client's domain. Follow the DNS instructions shown by Cloudflare.

The client should own the domain and preferably the Cloudflare account. Do not transfer domain ownership to the developer.
