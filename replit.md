# Dayrade Launch Pad

## Overview

This is a multi-page scrollytelling pitch site for Dayrade, a trading tournament platform. The application presents an animated, scroll-driven narrative showcasing AI-powered content production capabilities including automated video editing, social media distribution, multi-language podcasts, and engagement automation. The site serves as a sales pitch tool that can be tailored per industry vertical (Prop Firms, Broker/Exchanges, Crypto Casinos).

## User Preferences

Preferred communication style: Simple, everyday language.

## Site Structure

The site is organized into 7 distinct pages, each with its own scrollytelling experience:
- **/** - Overview page introducing Dayrade platform capabilities
- **/engine** - Content Engine details on automated production pipeline
- **/funnel** - Tournament Funnel showing customer acquisition mechanics
- **/league** - League System explaining tournament structure and rewards
- **/roi** - ROI Calculator with interactive 5-pillar value projections
- **/terms** - Partnership Terms and commercial structure overview
- **/apply** - Access Request form for potential partners

## System Architecture

### Frontend Architecture
- **React SPA** with TypeScript, built using Vite
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **Framer Motion** for scroll-linked animations and complex transitions
- **Shadcn/UI** component library with Radix UI primitives
- **TanStack Query** for server state management and mutations
- **Tailwind CSS** with custom design tokens for a dark cinematic aesthetic
- **TopNav** component with sticky navigation across all pages

### Scrollytelling System
- Data-driven journey schema in `client/src/content/journeys/` defines ordered sections with steps, ROI callouts, and industry-specific copy overrides
- Journey schemas exist for: overview, engine, funnel, league
- Reusable `ScrollytellingPage` and `GenericSection` components for consistent rendering
- React Context (`ScrollytellingContext`) manages navigation state, audio playback, and industry selection
- Components render dynamically based on schema definitions with optional popup triggers for proof points

### Backend Architecture
- **Express.js** server with TypeScript
- RESTful API pattern with typed routes defined in `shared/routes.ts`
- Zod schemas for request/response validation
- OpenAI TTS integration for audio narration generation
- Production build bundles server with esbuild for optimized cold starts

### Data Storage
- **PostgreSQL** database via `DATABASE_URL` environment variable
- **Drizzle ORM** for type-safe database operations
- Schema defined in `shared/schema.ts` with Zod integration via drizzle-zod
- **subscribers** table for waitlist emails
- **access_requests** table for partnership inquiries

### Build System
- Vite handles frontend bundling with React plugin
- Custom build script (`script/build.ts`) creates production bundle
- Development uses tsx for TypeScript execution with hot reload
- Static assets served from `dist/public` in production

## External Dependencies

### Database
- PostgreSQL (required, connection via `DATABASE_URL`)
- Drizzle Kit for migrations (`npm run db:push`)

### UI Libraries
- Radix UI primitives (dialogs, popovers, tabs, forms)
- Embla Carousel for carousels
- React Day Picker for calendar components
- React Icons (social platform icons)

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` for development error display
- `@replit/vite-plugin-cartographer` and `@replit/vite-plugin-dev-banner` for Replit environment features

### Key NPM Packages
- `framer-motion` - Animation engine
- `react-hook-form` with `@hookform/resolvers` - Form handling
- `zod` - Schema validation
- `tailwind-merge` and `clsx` - Class name utilities