# BYOND - Autonomous Retail Marketing Website

## Overview

BYOND is a B2B marketing website for an autonomous retail solution company based in Saudi Arabia. The site showcases AI-powered, cashierless smart store technology using computer vision. It's a single-page marketing site with additional SEO landing pages, targeting retail executives and enterprise decision-makers. The product enables 24/7 store operation without checkout lines using cameras, edge computing, and AI-powered product recognition.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) — NOT React Router
- **Styling**: Tailwind CSS with CSS variables for theming. Shadcn/ui component library (New York style variant). Custom CSS in `client/src/index.css` defines light and dark mode color tokens using HSL CSS variables.
- **Theme System**: Custom `ThemeProvider` context at `client/src/components/ThemeProvider.tsx` manages dark/light mode toggle, persisted to localStorage. Dark mode is the default. The HTML root element gets a `dark` or `light` class.
- **State Management**: TanStack React Query for server state. No Redux or other global state library.
- **UI Components**: Full Shadcn/ui component library located at `client/src/components/ui/`. Radix UI primitives underpin all interactive components (dialogs, accordions, tooltips, etc.).
- **Custom Components**: Landing page sections are modular components in `client/src/components/landing/` (Navigation, Hero, ValueProposition, HowItWorks, UseCases, Deployments, Benefits, Technology, SocialProof, Resources, Footer).
- **Animations**: Custom scroll-triggered animations via `useScrollAnimation` hook using IntersectionObserver. A custom `RetroCursor` component adds decorative mouse trail effects.
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript, executed via `tsx` in development
- **API Pattern**: All API routes should be prefixed with `/api`. Routes are registered in `server/routes.ts`.
- **Static Serving**: In production, the built client is served from `dist/public` via `server/static.ts`. All non-API, non-file requests fall through to `index.html` for client-side routing (SPA behavior).
- **Dev Server**: Vite dev server runs as middleware in development (`server/vite.ts`), providing HMR.
- **Build Process**: Custom build script at `script/build.ts` uses Vite for client and esbuild for server. Server output is `dist/index.cjs`.

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` — currently minimal with just a `users` table (id, username, password)
- **Validation**: Drizzle-Zod generates Zod schemas from Drizzle table definitions
- **Storage Layer**: `server/storage.ts` defines an `IStorage` interface with a `MemStorage` in-memory implementation currently in use. This is designed to be swapped for a database-backed implementation when Postgres is connected.
- **Migrations**: Drizzle Kit configured in `drizzle.config.ts`, migrations output to `./migrations`. Use `npm run db:push` to push schema changes.
- **Database URL**: Expects `DATABASE_URL` environment variable for PostgreSQL connection.

### Design System
- **Brand**: BYOND autonomous retail — confident B2B SaaS aesthetic, clean and spacious
- **Colors**: Primary purple/violet (`282deg 59.78% 36.08%`), secondary teal (`185 90% 48%`), dark charcoal backgrounds in dark mode
- **Typography**: DM Sans, Geist Mono, Inter — modern sans-serif family
- **Visual Effects**: Glassmorphism, neon glow effects, retro grid backgrounds, subtle hover animations
- **Logo**: Located at `attached_assets/byond_logo_transparent.png`

### Page Structure
- **Home** (`/`): Full marketing landing page with Navigation, Hero, ValueProposition, HowItWorks, UseCases, Deployments, Benefits, Technology, SocialProof, Resources, and Footer sections
- **SEO Landing Page** (`/autonomous-retail-saudi-arabia`): Dedicated SEO page targeting Saudi Arabia market with custom meta tags, JSON-LD structured data, and optimized content
- **404**: Simple not-found page

## External Dependencies

### Third-Party Services & Libraries
- **PostgreSQL**: Database (requires `DATABASE_URL` env var). Currently using in-memory storage as fallback.
- **Google Fonts**: DM Sans, Geist Mono, Fira Code, Architects Daughter loaded via CDN
- **Radix UI**: Complete set of accessible, unstyled UI primitives (accordion, dialog, tooltip, dropdown, etc.)
- **Lucide React**: Icon library used throughout
- **React Icons**: Additional icons (LinkedIn, Instagram via `react-icons/si`)
- **Embla Carousel**: Carousel functionality
- **Recharts**: Charting library (available but may not be actively used on marketing pages)
- **Vaul**: Drawer component
- **CMDK**: Command palette component
- **React Hook Form + Zod**: Form handling and validation
- **Replit Plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` — development-only Replit integrations

### Key NPM Scripts
- `npm run dev` — Start development server with HMR
- `npm run build` — Build client (Vite) and server (esbuild) for production
- `npm run start` — Run production build
- `npm run check` — TypeScript type checking
- `npm run db:push` — Push Drizzle schema to database