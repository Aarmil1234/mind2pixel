# Mind2Pixel website

Next.js static export. `npm install`, then `npm run dev` to work locally or `npm run build` to create the `out/` folder.

| To change | Edit |
|---|---|
| Phone, email, social links, EmailJS IDs | `src/content/site.ts` |
| Homepage and service copy | `src/content/home.ts`, `src/content/services.ts` |
| Portfolio | `src/content/projects.ts`, with screenshots in `public/work/` |
| Testimonials (hidden while empty) | `testimonials` in `src/content/home.ts` |
| Blog | add a file in `src/content/posts/` and list it in `index.ts` |
| Old URL redirects | `public/_redirects` |

**Enquiry form:** the recipient is set in the EmailJS template, not in this code. Set the template's "To Email" to `info@mind2pixel.in`.

**Google Analytics 4:** set `NEXT_PUBLIC_GA_ID` in Netlify and rebuild. WhatsApp, phone, email and form events are then tracked, and the privacy policy text updates itself.

## Animation

- Shared effects are in `src/app/animations.css`; effects for one section sit in that section's CSS module.
- Add `data-reveal` (`rise`, `left`, `right`, `zoom`, or `stagger` on a parent) to animate an element in on scroll, and `data-pointer="tilt"` for the 3D hover.
- Animations stay off when a visitor's device asks for reduced motion, or when they use the footer switch.
