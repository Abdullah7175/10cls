# 10cls Software House - Design Guidelines

## Design Approach: Retro-Futuristic Dot Matrix

**Aesthetic Direction:** Drawing inspiration from classic dot matrix displays and terminal interfaces, merged with modern web design principles. Think early computing meets contemporary sophistication - monochromatic palette with digital matrix effects.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 0 0% 8% (deep charcoal black)
- Surface: 0 0% 12% (elevated surfaces)
- Primary: 0 0% 98% (crisp white for text/elements)
- Accent: 120 100% 50% (matrix green for interactive elements and highlights)
- Border: 0 0% 20% (subtle borders)

**Light Mode (Alternate):**
- Background: 0 0% 98% (off-white)
- Surface: 0 0% 100% (pure white cards)
- Primary: 0 0% 8% (dark text)
- Accent: 120 80% 35% (darker matrix green)

### B. Typography

**Primary Font:** 'JetBrains Mono' or 'IBM Plex Mono' (monospace for dot matrix feel)
**Secondary Font:** 'Inter' (for body text readability)

- Hero Headlines: 4xl-6xl, font-bold, tracking-tight
- Section Titles: 3xl-4xl, font-semibold
- Body Text: base-lg, font-normal, leading-relaxed
- Code/Terminal Elements: mono font, text-sm

### C. Layout System

**Spacing Units:** Tailwind units of 4, 8, 12, 16, 24 (consistent rhythm)
**Container:** max-w-7xl, mx-auto, px-4
**Section Padding:** py-16 md:py-24 lg:py-32

### D. Component Library & Sections

**1. Animated Hero Section:**
- Full viewport height with dot matrix particle background animation
- Large monospace typography with typing/glitch effect
- CTA buttons with matrix-style hover effects
- Terminal-like cursor animation
- Grid overlay pattern (subtle dots)

**2. Services Showcase (Grid Layout):**
- 6-8 service cards in responsive grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Scanline animation on hover
- Icon + Title + Description format
- Border glow effects on interaction
- Services: Web Development, Mobile Apps, AI/ML Solutions, Custom Software, Cloud Services, DevOps, UI/UX Design, Consulting

**3. Software Products Display:**
- 2-column alternating layout (image left/right)
- Product screenshots with CRT screen border effects
- Terminal-window styled containers
- Hover reveals detailed specs

**4. About Section:**
- Split layout: Company story + Stats dashboard
- Animated counter numbers
- Mission/Vision in terminal-style boxes
- Dot matrix world map showing global presence

**5. Portfolio/Case Studies:**
- Masonry grid or carousel
- Project cards with matrix-reveal animation
- Tech stack badges with pixelated icons
- Success metrics in terminal readouts

**6. Team Section:**
- Grid of team members (grid-cols-2 md:grid-cols-4)
- Pixelated photo effects on load
- ASCII art borders around photos
- Role badges in monospace font

**7. Tech Stack Showcase:**
- Horizontal scrolling marquee of technology logos
- Scanline overlay effect
- Grouped by category (Frontend, Backend, Mobile, Cloud)

**8. Testimonials:**
- Terminal-window styled testimonial cards
- Typing animation for quotes
- Client logos in dot matrix style
- Star ratings with pixel art stars

**9. Contact Section:**
- 2-column: Form + Info/Map
- Form inputs with matrix-glow focus states
- Submit button with loading terminal animation
- Contact details in card format with icons

**10. Footer:**
- Newsletter signup with terminal prompt
- Multi-column links (Company, Services, Resources, Legal)
- Social media icons with scan effect
- Copyright in monospace

### E. Animations & Effects

**Primary Animations:**
- Dot matrix particle system (hero background)
- Scanline overlay (subtle, moving top to bottom)
- Typing/cursor effects (headlines)
- Matrix rain effect (section transitions)
- Glitch effects (on hover, sparingly)
- Fade-in-up on scroll (sections)

**Interaction States:**
- Buttons: Matrix glow border on hover, ripple effect on click
- Cards: Lift with scanline reveal
- Links: Underline slide-in effect
- Forms: Glow border on focus

### F. Image Strategy

**Hero Section:** No large hero image - replaced with animated dot matrix particle background with grid overlay

**Other Imagery:**
- Product Screenshots: Terminal/window borders, CRT screen effects
- Team Photos: Black and white with pixelation effect
- Case Study Visuals: Monochrome product mockups
- Icon System: Custom pixel art or line icons in white/green

### G. Unique Elements

- ASCII art decorative elements between sections
- Binary code patterns as dividers
- Terminal prompt breadcrumbs
- Loading states as progress bars with percentage
- 404 page as terminal error message
- Cursor trail effect (subtle matrix green)

## Implementation Notes

- All animations respect `prefers-reduced-motion`
- Maintain 4.5:1 contrast ratio minimum
- Responsive breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)
- Dot matrix grid: 4px spacing, 1px dots, subtle opacity
- Use CSS Grid for complex layouts, Flexbox for simpler components