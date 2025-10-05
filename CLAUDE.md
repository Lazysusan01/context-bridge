# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a marketing landing page for "Context Bridge" - an enterprise MCP (Model Context Protocol) development service. Built with Vite, React, TypeScript, shadcn-ui, and Tailwind CSS. The project was created using Lovable.dev and is designed to showcase MCP integration capabilities.

## Development Commands

```bash
# Install dependencies
npm i

# Start development server (http://localhost:8080)
npm run dev

# Build for production
npm run build

# Build for development mode (includes component tagger)
npm run build:dev

# Lint the codebase
npm run lint

# Preview production build
npm run preview
```

## Architecture

### Application Structure

- **Entry Point**: [src/main.tsx](src/main.tsx) - Renders the root App component
- **App Shell**: [src/App.tsx](src/App.tsx) - Sets up routing, React Query, tooltips, and toast notifications
- **Main Page**: [src/pages/Index.tsx](src/pages/Index.tsx) - Landing page composed of section components
- **Section Components**: Located in [src/components/](src/components/) - Hero, Problem, Solution, Capabilities, UseCases, CTA, Particles
- **UI Components**: Located in [src/components/ui/](src/components/ui/) - shadcn-ui component library

### Routing

The app uses react-router-dom v6 with a simple structure:
- `/` - Main landing page ([src/pages/Index.tsx](src/pages/Index.tsx))
- `*` - 404 page ([src/pages/NotFound.tsx](src/pages/NotFound.tsx))

**Important**: Add all custom routes ABOVE the catch-all `*` route in [App.tsx:19](src/App.tsx#L19)

### State Management

- **React Query** (@tanstack/react-query) - Configured globally via QueryClientProvider in [App.tsx:9](src/App.tsx#L9)
- **Toast Notifications** - Dual setup with shadcn-ui Toaster and Sonner for flexibility

### Styling System

The project uses a dark-themed design system defined in [src/index.css](src/index.css):

- **All colors MUST be in HSL format** (see [src/index.css:5-44](src/index.css#L5-44))
- **CSS variables** define the entire color palette (background, foreground, accent, etc.)
- **Accent color**: `hsl(189 94% 43%)` - a cyan/teal shade
- **Font families**: Inter (sans) and JetBrains Mono (mono) - configured in [tailwind.config.ts:16-19](tailwind.config.ts#L16-19)
- **Custom animations**: fade-in-up, glow-pulse - defined in [tailwind.config.ts:70-111](tailwind.config.ts#L70-111)

### Path Aliases

The `@/` alias resolves to `./src/` for cleaner imports:
```typescript
import { Button } from "@/components/ui/button";
```

Configured in:
- [vite.config.ts:14-16](vite.config.ts#L14-16)
- [tsconfig.json:5-8](tsconfig.json#L5-8)

### TypeScript Configuration

TypeScript is configured with relaxed settings for rapid development:
- `noImplicitAny: false`
- `noUnusedParameters: false`
- `noUnusedLocals: false`
- `strictNullChecks: false`

See [tsconfig.json](tsconfig.json) for full configuration.

### Development Tooling

- **Lovable Tagger**: Component tagging enabled in development mode ([vite.config.ts:12](vite.config.ts#L12))
- **SWC**: Fast React compilation via @vitejs/plugin-react-swc
- **Dev Server**: Runs on port 8080 with IPv6 support ([vite.config.ts:8-11](vite.config.ts#L8-11))

## Component Patterns

### Section Components

Landing page sections follow a consistent pattern:
- Exported as named exports (e.g., `export const Hero = () => { ... }`)
- Full-screen or container-based layouts
- Use semantic HTML with Tailwind utility classes
- Leverage CSS variables from the design system

### UI Components

shadcn-ui components in [src/components/ui/](src/components/ui/):
- Based on Radix UI primitives
- Styled with Tailwind CSS and class-variance-authority
- Use the [cn() utility](src/lib/utils.ts) for conditional classes

## Key Dependencies

- **UI Framework**: React 18 + React DOM
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3 + tailwindcss-animate
- **UI Components**: shadcn-ui (Radix UI + CVA)
- **Icons**: lucide-react
- **Forms**: react-hook-form + @hookform/resolvers + zod
- **Routing**: react-router-dom v6
- **Data Fetching**: @tanstack/react-query

## Lovable Integration

This project is managed via Lovable.dev:
- Project URL: https://lovable.dev/projects/86b4fb57-b219-4ddb-abb5-6a784cbffe57
- Changes made in Lovable are auto-committed to this repo
- Local changes can be pushed and will sync to Lovable

## Design System Notes

When creating new components or modifying styles:
1. Use HSL colors defined in [src/index.css](src/index.css) via CSS variables
2. Prefer semantic color names (e.g., `bg-accent`, `text-muted-foreground`)
3. Use existing animations from [tailwind.config.ts](tailwind.config.ts)
4. Follow the monospace aesthetic with the font-mono utility class
5. Maintain the dark, enterprise-focused visual language
