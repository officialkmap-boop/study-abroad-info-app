# Figma Integration Rules for Nexa Abroad

This document summarizes the current codebase so future Figma work stays aligned with the live product.

## 1. Design Tokens

### Source of truth

- Tokens live in [`app/globals.css`](../app/globals.css).
- The app currently uses CSS custom properties rather than a separate JSON token pipeline.
- Tailwind v4 is present, but the project leans on CSS variables for brand colors and surface styling.

### Current token pattern

```css
:root {
  --background: #f7f4ee;
  --foreground: #1d1d17;
  --reading-surface: rgba(255, 255, 255, 0.95);
  --brand: #17594a;
  --brand-soft: #edf4f1;
  --gold: #c88a28;
  --muted: #6f685e;
}
```

### Implications for Figma

- Treat `--brand` as the primary action color.
- Use light editorial surfaces, not dark app chrome.
- Cards should prefer `--reading-surface` rather than translucent green fills.
- Important actions should use the shared CTA styles, not ad-hoc green fills.

## 2. Component Library

### Current structure

- There is no standalone shared UI library folder yet.
- Product-level components live under [`components/`](../components).
- Key reusable UI patterns:
  - [`components/home-landing.tsx`](../components/home-landing.tsx)
  - [`components/motion-reveal.tsx`](../components/motion-reveal.tsx)
  - [`components/destination-browser.tsx`](../components/destination-browser.tsx)
  - [`components/community-browser.tsx`](../components/community-browser.tsx)
  - [`components/consultancy-browser.tsx`](../components/consultancy-browser.tsx)
  - [`components/advisor-panel.tsx`](../components/advisor-panel.tsx)

### Architecture notes

- Most pages are App Router server components that compose client-side interactive modules.
- Filtering/search UIs are implemented as client components.
- Shared visual primitives are still mostly CSS classes rather than React wrapper components.

### Figma guidance

- Build reusable Figma components for:
  - primary CTA
  - secondary CTA
  - chip
  - reading panel card
  - filter field
  - comparison card
  - stat card
- Avoid designing one-off card treatments per page.

## 3. Frameworks and Libraries

### Frontend stack

- Framework: `Next.js App Router`
- Language: `TypeScript`
- Styling: `Tailwind v4 + global CSS variables`
- Animation: `GSAP + @gsap/react`

### Relevant dependencies

See [`package.json`](../package.json):

```json
{
  "dependencies": {
    "@gsap/react": "^2.1.2",
    "gsap": "^3.15.0",
    "next": "16.2.4",
    "react": "19.2.4"
  }
}
```

### Figma guidance

- Designs should expect React/Next.js implementation, not canvas-only layouts.
- Motion-heavy concepts should be scoped to discovery/marketing surfaces.
- Dense reading pages should stay calm and content-first.

## 4. Asset Management

### Current state

- The app currently relies mostly on CSS, typography, and layout rather than image-heavy assets.
- There is no dedicated asset pipeline yet beyond standard Next.js public assets.
- Current app icon is the default favicon in [`app/favicon.ico`](../app/favicon.ico).

### Figma guidance

- Favor gradients, shapes, and subtle atmosphere over large decorative raster assets.
- If new images are added, they should support the editorial/trust-oriented tone rather than generic startup imagery.

## 5. Icon System

### Current state

- There is no formal icon library integrated yet.
- The UI currently avoids dependency-heavy icon usage.
- Brand mark in header is text-based (`NA`) rather than SVG-driven.

### Figma guidance

- If icons are introduced, define a tight naming system before expanding usage.
- Use a consistent stroke weight and quiet visual style.
- Avoid mixing outline and filled icon families.

## 6. Styling Approach

### Methodology

- Global styling lives in [`app/globals.css`](../app/globals.css).
- Tailwind utility classes are used directly in components.
- Shared semantic classes include:
  - `.reading-panel`
  - `.glass-panel`
  - `.chip`
  - `.cta-primary`
  - `.cta-secondary`
  - `.soft-field`
  - `.panel-link`

### Example

```css
.cta-primary,
.cta-primary:visited {
  background:
    linear-gradient(135deg, #1e6c59 0%, #17594a 60%, #114538 100%);
  color: #ffffff !important;
}
```

### Responsive design

- Responsive behavior is handled with Tailwind breakpoint utilities directly in markup.
- Layout patterns commonly shift from single-column to 2-column or 3-column grids at `md` and `lg`.

### Figma guidance

- Design desktop and mobile intentionally, not by scaling one frame.
- Large titles and asymmetry are acceptable on marketing sections.
- Data-heavy panels must preserve line length and contrast on mobile.

## 7. Project Structure

### App Router organization

- Route files live under [`app/`](../app).
- Public routes include:
  - `/`
  - `/destinations`
  - `/destinations/[slug]`
  - `/scholarships`
  - `/cost-planner`
  - `/community`
  - `/consultancies`
  - `/advisor`
  - `/sources-and-method`
- Internal launch operations live under [`app/admin`](../app/admin).

### Data organization

- Seed content is stored in [`lib/site-data.ts`](../lib/site-data.ts).
- Launch operations scaffolding is stored in [`lib/launch-ops.ts`](../lib/launch-ops.ts).

### Figma guidance

- Organize Figma pages by product area:
  - Marketing / Landing
  - Discovery / Directories
  - Detail Pages
  - Advisor
  - Trust / Report / Legal
  - Admin / Launch Ops
- Keep the same section order between Figma and code for destination detail pages.

## 8. Motion Rules

### Current implementation

- GSAP is used through `useGSAP()` with scoped selectors.
- Reusable reveal logic lives in [`components/motion-reveal.tsx`](../components/motion-reveal.tsx).
- Homepage-specific motion lives in [`components/home-landing.tsx`](../components/home-landing.tsx).

### Rules for future design work

- Motion should support orientation and emphasis, not novelty.
- Use GSAP-friendly animation primitives:
  - opacity
  - transform
  - staggered entrances
  - gentle ambient background motion
- Avoid relying on layout-jumping effects for core reading surfaces.
- Always support reduced motion.

## 9. Product Tone Rules

### What the UI should feel like

- credible
- warm
- editorial
- Bangladesh-first
- structured and grounded

### What to avoid

- generic SaaS purple gradients
- dark-on-dark readability problems
- overly “AI-first” product framing
- investor-pitch language in customer-facing screens
- decorative clutter that weakens trust

## 10. Near-Term Design Opportunities

Priority opportunities for future Figma work:

1. Create a full reusable component set for cards, CTA buttons, filters, and comparison panels.
2. Define a real icon set and usage scale.
3. Add richer mobile nav and small-screen hierarchy patterns.
4. Design a more advanced destination comparison view.
5. Design authenticated flows for saved lists, posting, and moderation.
