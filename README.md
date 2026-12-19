# Masud Rana · Portfolio

A Next.js App Router site with TypeScript, Tailwind CSS, Motion, local fonts and a Resend enquiry endpoint.

## Development

Run `npm ci` and `npm run dev`. Visit [localhost:3000](http://localhost:3000) unless the terminal reports another port.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Configuration

Copy `.env.example` to `.env.local` for development. Set the same variables in the hosting environment before building. Restart development or rebuild production after changing them.

| Variable | How it is used |
| --- | --- |
| `RESEND_API_KEY` | Server-only Resend key with sending permission |
| `CONTACT_FROM` | Server-only sender on your verified Resend domain, such as `Portfolio <contact@your-domain.com>` |
| `CONTACT_TO` | Delivery inbox. Defaults to the email in the profile |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin. Defaults to https://ranarr.vercel.app |
| `NEXT_PUBLIC_UPWORK_URL` | Full public freelancer profile URL. Hidden when empty |
| `NEXT_PUBLIC_MEETING_URL` | Booking page URL. An email request for a call appears when empty |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics measurement ID. Analytics stays off when empty |

Set both Resend variables before building to enable direct sending. Without them the form prepares an email for the visitor to send. If delivery fails, a prefilled email link preserves the draft. The API validates inputs, checks the origin, rejects a filled honeypot and limits requests per address and IP. The limit uses instance memory and resets on restart. For a shared limit across instances, use a managed rate limiter at the host.

## Editing

- `src/data/site.ts` holds contact links, availability, navigation, employment, services, FAQ and process. Add a `dates` string to each role once confirmed.
- `src/data/testimonials.ts` holds client reviews, ratings and project details. Featured reviews appear first with expandable full text; an empty list hides the section.
- `src/data/projects.ts` holds case studies, live links and related assets. The slug generates the route and sitemap entry. Add matching preview files to `public/work`, including a 1200 × 630 share image named `<slug>-share.jpg`.
- `src/data/enquiry.ts` defines the budget and timeline choices and shared validation. `src/data/expertise.ts` groups the technologies.
- `src/data/pricing.ts` holds packages, prices, features, delivery times, additional services, and pricing copy. Package links preselect the contact form and include the selection in the enquiry email.
- `src/app/globals.css` defines the color palette for both themes. Locally hosted fonts and their licenses are in `src/app/fonts`.
- `public/masud-rana-resume.pdf` is a one-page résumé prepared from the brief. Replace the PDF when your details change. The hero uses an AI-edited portrait. The About section uses your existing portfolio photo.

## Preview sources

The web previews were captured from [Final Wish](https://finalwish.everlili.com/), [AlineMart](https://www.alinemart.com/), [EverLili](https://everlili.com/) and [Aline Arch Lab](https://alinearchlab.com/). Mobile app previews come from the public App Store pages for [AlineMart](https://apps.apple.com/us/app/alinemart/id6809417388) and [EverLili FW](https://apps.apple.com/us/app/everlili-fw/id6827724317). The SomoyPay mark comes from the archived project screenshot on [Masud’s existing portfolio](https://ranarr.vercel.app/). Other marks come from the public brand websites, including [Propadya](https://propadya.com/).
