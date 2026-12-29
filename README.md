# The Curious Brain Toolkit

Astro website based on the approved calm design, with a responsive catalogue and supporting pages. Static HTML output, plain
CSS and a small browser script for the desktop navigation. No React, Svelte, database or server adapter.

## Development

Requires Node.js 22.12+ (Netlify is configured for Node 24).

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

## Structure

- `src/pages/`: Home, Resources, three resource categories, a downloadable school-morning guide,
  Our Approach, About, Contact, policy drafts and 404.
- `src/layouts/BaseLayout.astro`: shared document metadata, header and footer.
- `src/components/`: reusable navigation, framework and resource cards.
- `src/data/resources.ts`: Etsy listings and category definitions.
- `src/data/site.ts`: navigation, branding text and external destinations.
- `src/styles/global.css`: responsive plain CSS with self-hosted Nunito headings.
- `src/styles/inner-pages.css`: catalogue grids and shared inner-page layouts.
- `public/`: optimised brand artwork and product preview images.
- `netlify.toml`: build settings, headers and a commented redirect example.

The dynamic category route generates static pages at build time; it does not
require a production server.

## Content and reference assets

The catalogue groups resources by topic, using responsive product grids and a wider
layout for the single problem-solving toolkit. Category pages include conversation
guidance; About, Our Approach, Contact, policy pages and the 404 share the same calm
visual system. School enquiry links lead to a checklist and an email link on Contact.
The hero has five separate paper assets, a staggered
CSS entrance and a small scroll-driven fan effect. Scroll animation progressively
enhances browsers supporting CSS view timelines; other browsers keep the static
composition and entrance. Reduced-motion preferences disable the paper animations. Product purchase links go to their actual Etsy listings.
Resources includes a free printables section with direct PDF downloads. Instagram and TikTok are linked.
School enquiries use `hello@thecuriousbraintoolkit.co.uk`. Set up and test the mailbox before launch. Order support is on Etsy.

`assets/brand/` and `output/website-mockups/` are ignored local references. Production
artwork lives in `public/images/` and is included in deployments. See
[asset sources](docs/asset-sources.md) for provenance. Generated mockups are references,
not product covers.

## School morning guide

Only the school morning guide requires newsletter signup. Its consent dialog
in `src/components/PrintableSignup.astro` posts to [Kit form 10401491](https://app.kit.com/forms/designers/10401491/edit).
This is a public form ID. No API key is required. Keep the PDF source in
`assets/free-resources/` outside the published site. Replace it in Kit under
Settings → Confirmation email → Download when updating the guide. Keep
confirmation enabled and auto-confirm off. Recipients can share the file link.

Before launch, verify the sender and test delivery with a new email address.
Check that the old school guide URL returns 404 and that all three other
PDFs in `public/downloads/` remain directly accessible.

## Deployment

Connect this repository to Netlify. The committed configuration builds with
`npm run build` and publishes `dist/`. No adapter is needed for static output.
No deployment has been created by this setup.

Before launch, confirm the approved biography, original product artwork, contact details,
school licensing and policy copy; set the real domain in Astro configuration
and add a sitemap. Remove the temporary `noindex, nofollow` meta in BaseLayout and
update `public/robots.txt` once the site is ready for indexing.
