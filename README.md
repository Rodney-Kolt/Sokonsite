# Sokoni Smart — Landing Page

AI-Powered Hyperlocal Marketplace landing page built with Vite + React + Tailwind CSS v4.

## Tech Stack

- **Vite 8** — build tool
- **React 19** — UI framework
- **Tailwind CSS 4** — utility-first styling (CSS-based config via `@theme`)
- **react-intersection-observer** — scroll-triggered fade-in animations
- **Google Fonts** — Inter (body) + Space Grotesk (headings)

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky glass-morphism nav with mobile menu
│   ├── Hero.jsx            # Full-viewport hero with phone mockup
│   ├── Problem.jsx         # Pain points for consumers & vendors
│   ├── HowItWorks.jsx      # 3-step solution walkthrough
│   ├── Features.jsx        # 2×2 feature grid
│   ├── ForVendors.jsx      # Vendor benefits + dashboard mockup
│   ├── Technology.jsx      # Tech stack grid + JA Company note
│   ├── Team.jsx            # Team member cards
│   ├── Footer.jsx          # CTA + links + copyright
│   ├── PhoneMockup.jsx     # CSS-only phone mockups (hero + vendor)
│   └── AnimatedSection.jsx # Intersection Observer fade-in wrapper
├── App.jsx                 # Root component — assembles all sections
├── App.css                 # Minimal app-level styles
├── index.css               # Tailwind v4 directives + custom theme + animations
└── main.jsx                # React entry point
```

## Design Tokens

| Token | Value |
|-------|-------|
| Background | `#0A0E14` |
| Card background | `#141920` |
| Primary text | `#F1F5F9` (slate-100) |
| Secondary text | `#94A3B8` (slate-400) |
| Primary gradient | `from-orange-500 to-red-500` |
| Heading font | Space Grotesk |
| Body font | Inter |

## Deployment

The project includes a `vercel.json` with SPA rewrite rules. Deploy directly to Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

Live app: [https://sokosmart-two.vercel.app](https://sokosmart-two.vercel.app)
