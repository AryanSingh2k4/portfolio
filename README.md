# Aryan Singh — Portfolio

A hand-illustrated personal portfolio for Aryan Singh: AI, cybersecurity, and web development work presented across seven illustrated scenes that shift between day and night.

**Live site:** [aryan-singh.me](https://aryan-singh.me)  
**Source:** [github.com/AryanSingh2k4/portfolio](https://github.com/AryanSingh2k4/portfolio)

## Highlights

- **Seven illustrated worlds** — coder, knight, ronin, alchemist, temple, beacon, and orbit — each with a day and night version.
- **Scene-aware motion** — falling blossoms, drifting maple leaves, waterfalls, lighthouse beams, starlight, birds, and alchemy bubbles drawn on canvas over the artwork.
- **Interactive terminal** — a working command line with history, navigation commands, and hidden mini-programs.
- **Project archive** — 26 projects with custom SVG illustrations, category filters, search, and live/source links.
- **Experience, skills, and story pages** — metrics-led work history, an illustrated skills index, and a personal note.
- **Small details** — a flipping postcard, generated postage stamp, scene picker with thumbnails, and an optional generative Web Audio soundtrack.
- **Shareable state** — scene and light preference are stored locally and can be shared with `?scene=temple&sky=night`.
- **Accessible by default** — skip link, keyboard-friendly controls, focus styles, reduced-motion support, and a pause control for scene animations.
- **Optimized artwork** — AVIF served through CSS `image-set` with an optimized WebP fallback, plus 640px thumbnails.

## Stack

- [Next.js 16](https://nextjs.org/) with the App Router and Turbopack
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- Plain CSS with custom properties
- [GSAP](https://gsap.com/) + ScrollTrigger for page and scroll motion
- Canvas 2D and the Web Audio API
- [Lucide](https://lucide.dev/) icons
- [Fontsource](https://fontsource.org/) for self-hosted fonts
- Deployed on [Vercel](https://vercel.com/)

## Getting started

Requires **Node.js 20.9 or newer**.

```bash
git clone https://github.com/AryanSingh2k4/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

## Project structure

```text
app/
  layout.tsx           Root layout, fonts, metadata, theme bootstrap
  page.tsx             Home page
  template.tsx         Page entrance and scroll animations
  scene.tsx            Canvas overlays for the seven illustrated scenes
  terminal.tsx         Interactive terminal
  stories.tsx          Project cards and the featured-work grid
  work.tsx             Experience and skills sections
  postcard.tsx         Flipping postcard
  data.ts              Project copy, experience, and skills data
  repos.json           Project metadata and live website links
  themes.ts            Scene list and thumbnail CSS variables
  [page]/page.tsx      About, experience, skills, and contact routes
  projects/            Project gallery and illustrated project scenes
  *.css                Global and feature-specific styles
public/
  *.avif / *.webp      Scene artwork and thumbnails
  Aryan-Singh-Resume.pdf
  CNAME
```

## Content and data

- **`app/data.ts`** holds the project descriptions, experience timeline, and skills content.
- **`app/repos.json`** holds project metadata, including the live website URL shown on each project card. The gallery is generated from the projects defined in `info` and matched against this file.
- **`app/themes.ts`** defines the available scenes and the CSS variables used by the scene picker and postcard stamp.
- **`app/social.tsx`** contains the GitHub, LinkedIn, and email links used across the site.

## Artwork and images

The illustrated scenes are full-width raster artwork, so each one is stored in two formats:

- `.avif` for browsers that support it
- `.webp` as the optimized fallback

The CSS uses `image-set()` inside `@supports` blocks so modern browsers fetch AVIF while older browsers keep the WebP version. Thumbnails are 640px wide and are used by the scene picker, postcard stamp, and device mockup.

If you replace an image, keep both the `.avif` and `.webp` files and preserve the scene dimensions (approximately **1942 × 809**). The canvas animations are aligned to those coordinates.

## Deployment

The site is deployed on Vercel from the `main` branch.

- `public/CNAME` points the custom domain at `aryan-singh.me`.
- `vercel.json` redirects the old résumé path to the current PDF.
- There are no environment variables or backend services. The contact form composes a `mailto:` draft in the visitor's email app and can copy the message to the clipboard.

## Accessibility and performance

- Respects `prefers-reduced-motion` and pauses scene animation when offscreen or when the tab is hidden.
- Includes a skip link, visible focus styles, and labelled controls.
- Uses semantic headings and landmarks throughout.
- Serves optimized AVIF/WebP artwork and self-hosted fonts.
- The optional soundtrack is off by default.

A recent Lighthouse audit of the home page scored **96 Accessibility, 100 Best Practices, and 100 SEO**.

## Contact

- **Email:** [aryanvsingh641@gmail.com](mailto:aryanvsingh641@gmail.com)
- **GitHub:** [@AryanSingh2k4](https://github.com/AryanSingh2k4)
- **LinkedIn:** [aryansingh2k4](https://www.linkedin.com/in/aryansingh2k4)

## License

Released under the ISC license declared in `package.json`. The artwork, writing, and personal project content are part of this portfolio and are not intended for reuse as original work.
