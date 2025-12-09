# BYOND Autonomous Retail - Design Guidelines

## Brand & Visual Identity

**Tone**: Confident B2B SaaS, future-of-retail, approachable for non-technical retail executives

**Visual Style**:
- Clean, spacious, high contrast design
- Rounded corners throughout
- Subtle glassmorphism effects
- Avoid playful or "gamer" aesthetics

**Color Scheme**:
- Primary: Deep charcoal/dark background
- Accent: Electric blue or vivid teal
- Dual theme system: Dark mode (default) + Light mode with toggle
- Both themes must be fully designed, not afterthoughts

**Typography**:
- Modern sans-serif family
- Large, legible headings with clear hierarchy
- Comfortable line length for body text
- Strong visual contrast between heading levels

**Imagery Strategy**:
- Use abstract 3D or isometric illustrations of autonomous stores
- Show cameras, heatmaps, shopping journey visualizations
- Avoid generic stock photos
- Hero right side: animated visual mockup of autonomous store flow

## Layout Structure

### 1. Sticky Navigation Bar
- Left: BYOND logo
- Center/Right: "Solution", "How It Works", "Use Cases", "Benefits", "Technology", "Resources", "About", "Contact"
- Right: Primary "Book a Demo" button + Dark/Light mode toggle
- Visible on scroll, smooth transition

### 2. Hero Section (Full-Width Split Layout)
**Left Side**:
- Main headline: `[Hero headline placeholder: describe core value in 7–9 words]`
- Supporting subheadline mentioning 24/7 operation, no queues, computer-vision-powered shopping
- Dual CTAs: Primary "Book a Demo", Secondary "See Store in Action"
- "Trusted by" row with 3-5 placeholder retailer logos

**Right Side**:
- Animated autonomous store visualization
- Show customer flow: entering → picking items → leaving
- Smooth organic animation: gentle float, parallax on mouse move, fade-in on load

### 3. Problem/Value Section (3 Columns)
- "Remove checkout lines" with icon and placeholder text
- "Run 24/7 without extra staff" with icon and placeholder text
- "Gain real-time store intelligence" with icon and placeholder text
- Each card: subtle hover (2-3% scale up, softened shadow, icon animation)

### 4. How It Works (Horizontal 4-Step Timeline)
- Step 1: "Enter" (QR, app, or card)
- Step 2: "Shop" (shelf tracking with computer vision)
- Step 3: "Walk out" (automatic checkout)
- Step 4: "Operate & optimize" (analytics dashboard)
- Scroll-triggered: reveal left-to-right with connecting lines drawing in organically

### 5. Use Cases Section
Grid/tabs for environments: Convenience Stores, Campuses, Petrol Stations, Residential Towers, Airports/Transit
- Hover effects: gradient background shift, icon active state
- Include 1-2 line description + key metrics placeholder per case

### 6. Benefits & Metrics (Two-Column)
**Left**: Bullet list of business benefits (reduced labor, higher hours, fewer stock-outs, increased basket size)
**Right**: KPI cards with bold numbers - `"+X% revenue per sq. m."`, `"−Y% shrinkage"`, `"Z min avg. visit time"`
- Cards animate: gentle upward motion and fade on scroll

### 7. Technology Section
- Split layout: Vision AI engine explanation + layered diagram
- Diagram flow: Cameras → AI layer → Store operations dashboard
- Security badges: "Data privacy", "Security", "Compliance" as pill-shaped elements with tooltips
- Hover micro-interactions: node glow, connector highlights, tooltips

### 8. Social Proof & Customers
- Carousel/grid: customer logos, testimonials, deployment stats (all placeholders)
- Smooth horizontal scroll, pause on hover

### 9. Resources/FAQ Preview
- Two-column: whitepapers, case studies, FAQs
- Card hover: icon rotation, background lightens, arrow appears

### 10. Footer
- Multi-column with navigation mirrors, social icons, contact info
- Subtle top border gradient (respects both themes)

## Animation & Interaction System

**Dark/Light Mode Toggle**:
- Global theme affecting all sections, buttons, cards, text
- Smooth 250-400ms transitions (fade/shift, not snap)

**Scroll Animations**:
- Fade/slide from bottom on section entrance
- Slight parallax on key visuals
- Organic slow-easing (ease-out curves)
- Each element animates once on first appearance only

**Hover States**:
- All interactive elements: color shifts, shadows, border changes
- Optional: subtle cursor halo/gradient trail on hero and use-case cards (low opacity)

**Performance**:
- Use CSS transforms and opacity (avoid heavy JS)
- Smooth on modern laptops and mobile

## Responsive Behavior

- Hero stacks vertically on mobile
- Navigation: hamburger menu with slide-out panel (includes dark-mode toggle)
- All sections adapt gracefully to mobile viewports
- Maintain readability and touch-friendly targets

## Accessibility Requirements

- Good contrast ratios in both dark and light modes
- Focus states for keyboard navigation
- Readable font sizes (minimum 16px body)
- Semantic HTML structure

## Content Placeholders

All content clearly labeled with brackets for easy replacement:
- `[Hero headline placeholder: describe core value in 7–9 words]`
- `[Section description placeholder]`
- `[Use-case description and KPI numbers]`
- `[Testimonial placeholder]`, `[Customer name]`, `[Logo placeholder]`
- `[Resource title: e.g., "Case Study: Campus Store"]`

## Key Design Principles

1. **Competitive Polish**: Visual quality matching AiFi, Cloudpick, and Trigo
2. **Always Accessible CTA**: "Book a Demo" in sticky nav and footer
3. **Performance-First**: Fast-loading, optimized images, lightweight animations
4. **Dual Theme Excellence**: Both modes fully designed and intentional
5. **Clear Hierarchy**: Visual flow guiding users from awareness → interest → action