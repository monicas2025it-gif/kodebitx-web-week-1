# Northstar — Make great work happen together

A polished, responsive SaaS marketing page and UI component showcase built for the **Modern Tooling, Semantic UI & Git Workflow** Week 1 internship task. Northstar is a fictional team-workspace product, designed to demonstrate a realistic product story, reusable interface patterns, and a complete Next.js implementation.

## Project overview

Northstar brings projects, people, and progress into a clear shared workspace. The landing page introduces the product, shows a simple dashboard preview, explains core features, demonstrates interactive reusable UI components, and shares customer stories.

## Features

- Responsive marketing page with mobile navigation drawer
- Product dashboard preview built from accessible HTML and CSS
- Features, interactive component showcase, testimonials, and footer sections
- Accessible signup dialog with keyboard dismissal and form confirmation
- Reusable, typed Button, Badge, Card, and Modal components
- Semantic landmarks, accessible labels, focus styles, and reduced-motion support
- Strict TypeScript configuration and ESLint flat configuration
- Ready for Vercel or Netlify deployment

## Technologies

- Next.js 15 App Router
- React 19
- TypeScript (strict mode)
- Tailwind CSS 4
- ESLint 9
- Semantic HTML5 and responsive CSS

## Prerequisites

- Node.js 20.9 or later
- npm 10 or later

## Getting started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available commands

```bash
npm run dev        # Start the local development server
npm run build      # Create a production build
npm run start      # Serve the production build
npm run lint       # Run ESLint
npm run typecheck  # Check TypeScript types
```

## Project structure

```text
app/
  globals.css      Global design system and responsive styles
  layout.tsx       Root layout and page metadata
  page.tsx         Landing page sections and interactive state
components/
  icons.tsx        Lightweight inline SVG icon set
  site-header.tsx  Responsive navigation
  site-footer.tsx  Footer content
  ui/              Reusable Button, Badge, Card, and Modal
public/
  northstar-preview.svg
  screenshots/
    northstar-hero.png
    northstar-dashboard.png
    northstar-features.png
    northstar-components.png
    northstar-testimonials.png
    northstar-footer.png
```

## Preview

![Northstar landing page project preview](public/northstar-preview.svg)

The preview illustration is included in the repository so the README renders without a separate image-hosting service.

## Screenshots

| Hero | Dashboard |
|:---:|:---:|
| <img src="./public/screenshots/northstar-hero.png" alt="Northstar hero section" width="100%"> | <img src="./public/screenshots/northstar-dashboard.png" alt="Northstar team dashboard preview" width="100%"> |

| Features | UI components |
|:---:|:---:|
| <img src="./public/screenshots/northstar-features.png" alt="Northstar feature cards" width="100%"> | <img src="./public/screenshots/northstar-components.png" alt="Northstar interactive UI component showcase" width="100%"> |

| Testimonials | Footer |
|:---:|:---:|
| <img src="./public/screenshots/northstar-testimonials.png" alt="Northstar customer testimonials" width="100%"> | <img src="./public/screenshots/northstar-footer.png" alt="Northstar page footer" width="100%"> |

## Deployment

### Vercel

Live site: [kodebitx-web-week-1-tau.vercel.app](https://kodebitx-web-week-1-tau.vercel.app).

Import the repository into Vercel. The default Next.js settings are detected automatically; use `npm run build` as the build command.

### Netlify

Connect the repository to Netlify and use the Next.js runtime/plugin. The project uses the standard Next.js App Router build, so no custom export step is required.

## GitHub repository

This project is available in the public repository:
[github.com/monicas2025it-gif/kodebitx-web-week-1](https://github.com/monicas2025it-gif/kodebitx-web-week-1).

To clone the project:

```bash
git clone https://github.com/monicas2025it-gif/kodebitx-web-week-1.git
cd kodebitx-web-week-1
```
