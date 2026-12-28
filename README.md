# Mind2Pixel Website

**We Build. We Manage. We Automate.**

The multi-page website of [Mind2Pixel](https://mind2pixel.in), a digital agency in Ahmedabad, India, offering website development, SEO (including AEO and GEO), social media management and marketing, and WhatsApp automation.

![Mind2Pixel logo and tagline](public/og.png)

## Features

- **Static and SEO-ready:** every page is exported as HTML with its own title, description, canonical URL and structured data, plus a sitemap and `robots.txt`.
- **Interactive:** scroll animations, 3D card hover, a cursor pixel trail, an SEO/AEO/GEO search demo and a WhatsApp chat demo.
- **Accessible motion:** animations respect the visitor's reduced-motion setting and can be turned off in the footer. Content stays readable without JavaScript.
- **Responsive:** layouts for phones, tablets and desktops.
- **Enquiry form:** sends through EmailJS, with WhatsApp as a fallback if sending fails.

## Tech stack

| Area | Used |
|---|---|
| Framework | Next.js 16 (App Router, static export), React 19 |
| Language | TypeScript |
| Styling and animation | CSS Modules and plain CSS, no animation library |
| Icons | Lucide |
| Forms | EmailJS |
| Hosting | Configured for Netlify |

## Getting started

You need Node.js 20.9 or later.

```bash
git clone https://github.com/Aarmil1234/mind2pixel.git
cd mind2pixel
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates the production site in `out/` |
| `npm run typecheck` | Checks the TypeScript types |

## Project structure

```text
public/            Images, portfolio screenshots and redirects
scripts/           Post-build step
src/
├── app/           Pages, global styles, sitemap and robots
├── components/
│   ├── layout/    Header, footer and WhatsApp button
│   ├── motion/    Animation controller, on/off switch and pixel trail
│   ├── sections/  Page sections such as heroes, FAQs and the contact form
│   ├── ui/        Small shared pieces
│   └── visuals/   Illustrations and interactive demos
├── content/       All website text and settings
└── lib/           SEO, analytics and motion helpers
```

## Editing content

| To change | Edit |
|---|---|
| Phone, email, social links, EmailJS IDs | `src/content/site.ts` |
| Homepage copy | `src/content/home.ts` |
| Services | `src/content/services.ts` |
| Portfolio | `src/content/projects.ts`, with screenshots in `public/work/` |
| Testimonials (hidden while empty) | `testimonials` in `src/content/home.ts` |
| Blog | Add a file in `src/content/posts/` and list it in `index.ts` |
| Old URL redirects | `public/_redirects` |

### Adding animation

- Add `data-reveal` to animate an element as it scrolls into view. Values: `rise`, `left`, `right`, `zoom`, or `stagger` on a parent to animate its children in turn.
- Add `data-pointer="tilt"` for the 3D hover effect.
- Shared effects are in `src/app/animations.css`. Effects for one section are in that section's CSS module.

## Configuration

**Enquiry form:** the service, template and public key IDs are in `src/content/site.ts`. The recipient is set in the EmailJS template's "To Email" field, not in this code. EmailJS public keys are meant to be visible in the browser; never commit the private key.

**Google Analytics 4 (optional):** set `NEXT_PUBLIC_GA_ID` before building. It turns on tracking for WhatsApp, phone, email and form events.

## Deployment

`netlify.toml` already holds the build settings, so on Netlify you only need to import this repository. On other static hosts, run `npm run build` and upload the `out/` folder. The redirects in `public/_redirects` use Netlify's format and may need setting up again elsewhere.

## Contact

[mind2pixel.in](https://mind2pixel.in) · [info@mind2pixel.in](mailto:info@mind2pixel.in)

© Mind2Pixel. All rights reserved.
