# Dayrade Launch Pad

## Overview

This is a multi-page scrollytelling pitch site for Dayrade, a trading tournament platform. The application presents an animated, scroll-driven narrative showcasing AI-powered content production capabilities including automated video editing, social media distribution, multi-language podcasts, and engagement automation. The site serves as a sales pitch tool that can be tailored per industry vertical (Prop Firms, Broker/Exchanges, Crypto Casinos).

## User Preferences

Preferred communication style: Simple, everyday language.

## Site Structure

The site is organized into public pages and gated internal pages:

### Public Pages
- **/** - Overview page introducing Dayrade platform capabilities, Spirit Animal identity, and 5 value pillars
- **/terms** - Partnership Terms overview and commercial structure summary
- **/faq** - Frequently Asked Questions with category filtering
- **/apply** - Access Request form for potential partners

### Gated Internal Pages (require access token)
- **/internal** - Partner materials hub with navigation to deep-dive content
- **/internal/engine** - Content Engine details on automated production pipeline
- **/internal/onboarding** - Conversion funnel: Viewer to User to Verified to Player to Partner Customer
- **/internal/sponsorship** - Sponsorship inventory map across broadcast, platform, podcast, and social
- **/internal/roi** - Interactive ROI calculators for employee offset, acquisition value, and sponsorship
- **/internal/terms** - Detailed partnership terms: Schedule C (payments), Schedule D (sponsorship), Schedule N (buyout)

### Access System
- **/access/:token** - Token validation endpoint that grants 30-day access to internal materials
- Token-based access stored in localStorage with expiry
- ProtectedRoute wrapper redirects unauthorized users to apply page

## Key Concepts

### Five Value Pillars
1. **Sponsorship** - Premium inventory across broadcast, platform, podcast, and social
2. **Employee Offset** - Automation replaces 6+ FTE roles (production, editing, community, etc.)
3. **Customer Acquisition** - Qualified acquisition events with exclusive partner handoff
4. **Brand Amplification** - Multi-platform content distribution across 12+ channels
5. **Category Ownership Upside** - First-mover advantage in finance esports

### Conversion Funnel
- **Viewer**: Discovers content on social platforms
- **User**: Creates account, gets Spirit Animal avatar, earns reward points
- **Verified**: Completes identity verification, unlocks verified badge and features
- **Player**: Enters tournaments, earns badges, competes in divisions
- **Partner Customer**: Completes QAE (qualified acquisition event), exclusive handoff

### QAE Definitions by Vertical
- **Crypto Casino**: First deposit + verification threshold
- **Prop Firm**: Paid challenge purchase
- **Broker/Exchange**: Verified account + first trade

### Sponsorship Model
- Co-sponsor model: Partner gets 70% of third-party sponsor revenue, Seronn 30%
- Exclusive/ad-free package available with price uplift
- Partner approval required for all co-sponsors

## System Architecture

### Frontend Architecture
- **React SPA** with TypeScript, built using Vite
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **Framer Motion** for scroll-linked animations and complex transitions
- **Shadcn/UI** component library with Radix UI primitives
- **TanStack Query** for server state management and mutations
- **Tailwind CSS** with custom design tokens for a dark cinematic aesthetic
- **TopNav** component with sticky navigation and lock icon for internal access

### Scrollytelling System
- Data-driven journey schema in `client/src/content/journeys/` defines ordered sections with steps, ROI callouts, and industry-specific copy overrides
- Journey schemas exist for: overview, engine, funnel, league, sponsorship
- AnimatedSectionRenderer maps componentIds to animated React components
- ScrollytellingPage renders journeys with hero sections and animated sections
- Components render dynamically based on schema definitions with optional popup triggers

### Access Control
- AccessContext provides hasAccess, grantAccess, revokeAccess functions
- ProtectedRoute wrapper guards internal pages
- AccessGrant page validates tokens and redirects to internal hub
- 30-day access expiry stored in localStorage

### Backend Architecture
- **Express.js** server with TypeScript
- RESTful API pattern with typed routes defined in `shared/routes.ts`
- Zod schemas for request/response validation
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
- Lucide React for icons

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` for development error display
- `@replit/vite-plugin-cartographer` and `@replit/vite-plugin-dev-banner` for Replit environment features

### Key NPM Packages
- `framer-motion` - Animation engine
- `react-hook-form` with `@hookform/resolvers` - Form handling
- `zod` - Schema validation
- `tailwind-merge` and `clsx` - Class name utilities
