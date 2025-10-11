# 10cls - Software House Website

## Overview
Professional website for 10cls software house featuring a retro-futuristic dot matrix black and white theme. Built with Vite, React, TypeScript, and modern web technologies.

## Project Purpose
Marketing and client acquisition website showcasing 10cls's software solutions, products, team, and portfolio. Features an animated, terminal-inspired design with dot matrix effects.

## Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom dot matrix theme
- **UI Components**: Shadcn/ui (Radix UI primitives)
- **Routing**: Wouter
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query (React Query v5)
- **Animations**: Framer Motion + custom CSS animations
- **Icons**: Lucide React + React Icons (for tech logos)

### Backend
- **Runtime**: Node.js with Express
- **Data Storage**: In-memory storage (MemStorage)
- **Validation**: Zod schemas
- **Type Safety**: Shared TypeScript schemas

### Design System
- **Primary Colors**: Black (#0a0a0a), White (#fafafa), Matrix Green (#00ff41)
- **Typography**: JetBrains Mono (monospace), Inter (sans-serif)
- **Theme**: Dot matrix/terminal aesthetic with scanline effects
- **Animations**: Typing effects, matrix rain, fade-in-up, pulse glow

## Key Features

### Sections
1. **Hero Section**: Animated typing effect, dot matrix background, CTA buttons
2. **Services**: 8 service cards (Web Dev, Mobile, AI/ML, Custom Software, Cloud, DevOps, UI/UX, Consulting)
3. **Products**: 3 featured software products (CodeFlow, DataPulse, SecureVault)
4. **About**: Mission, vision, values, company stats
5. **Portfolio**: 6 case studies with tech stacks and impact metrics
6. **Team**: 8 team member cards with roles and bios
7. **Tech Stack**: 20+ technologies organized by category
8. **Testimonials**: 6 client testimonials with ratings
9. **Contact**: Form with validation + contact information
10. **Footer**: Newsletter signup, social links, site navigation

### Visual Effects
- Animated dot matrix particle background
- Matrix rain effect (binary code falling)
- Typing animation in hero
- Scanline overlay (subtle CRT effect)
- Hover elevation effects on cards
- Smooth scroll animations
- Responsive design (mobile-first)

### Contact Form
- Client-side validation with Zod
- Fields: Name, Email, Company (optional), Message
- Backend API endpoint for form submission
- Email notifications via Nodemailer (configurable with SMTP)
- Toast notifications for success/error states:
  - ✅ Email sent successfully: "Message Sent!" toast
  - ⚠️  SMTP not configured: "Message Received" toast with warning
  - ❌ Email failed: Error toast
- In-memory storage of contact messages
- Graceful fallback if email credentials not configured

## Project Structure

```
/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DotMatrixBackground.tsx
│   │   │   ├── MatrixRain.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── ProductsSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── PortfolioSection.tsx
│   │   │   ├── TeamSection.tsx
│   │   │   ├── TechStackSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── App.tsx
│   │   └── index.css
│   └── index.html
├── server/
│   ├── routes.ts
│   └── storage.ts
├── shared/
│   └── schema.ts
├── tailwind.config.ts
├── design_guidelines.md
└── replit.md (this file)
```

## API Endpoints

### POST /api/contact
Submit contact form
- **Body**: `{ name: string, email: string, company?: string, message: string }`
- **Response**: `{ success: boolean, message: string, id: string }`

### GET /api/contact
Get all contact messages (admin view)
- **Response**: `ContactMessage[]`

## Development

### Running Locally
```bash
# Copy environment variables (optional, for email)
cp .env.example .env
# Edit .env with your SMTP credentials

# Start development server
npm run dev
```
Starts both frontend (Vite) and backend (Express) on the same port.

### Email Configuration
To enable email notifications for contact form submissions:

1. Copy `.env.example` to `.env`
2. Configure SMTP settings:
   - **Gmail**: Use app-specific password (requires 2FA enabled)
   - **SendGrid**: Use SMTP relay
   - **Mailgun**: Use SMTP credentials
   - **Custom SMTP**: Any SMTP server

If not configured, messages are still stored in memory and logged to console.

### Building for Production
```bash
npm run build
```
Creates optimized production build in `dist/` directory.

## Deployment to cPanel

### Build Steps
1. Run `npm run build` to create production build
2. Upload contents of `dist/public` to cPanel public_html directory
3. Create `.htaccess` file in public_html with SPA routing rules

### .htaccess Configuration
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Environment Setup
- Ensure Node.js 20+ is available on server
- Install dependencies: `npm install`
- Build application: `npm run build`
- Deploy static files to web root

## SEO & Meta Tags
- Title: "10cls - Software House | Custom Software Solutions & Products"
- Description: Comprehensive meta description for search engines
- Open Graph tags for social media sharing
- Twitter card support

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive (iOS Safari, Chrome Mobile)
- Progressive enhancement for older browsers

## Performance Optimizations
- Vite build optimization
- Code splitting
- Lazy loading of components
- Optimized animations (prefers-reduced-motion support)
- Efficient Canvas rendering for dot matrix background

## Future Enhancements
- Blog section with CMS integration
- Case study detail pages
- Team member detail pages
- Product detail pages
- Live chat integration
- Multi-language support
- Analytics dashboard
- Client portal

## Recent Changes
- **2025-01-11**: Initial website build with all core sections
- Contact form with in-memory storage
- Dot matrix theme implementation
- All 10 sections completed with animations

## Notes
- All animations respect `prefers-reduced-motion` media query
- Form validation uses Zod schemas for type safety
- In-memory storage - messages are lost on server restart
- Ready for cPanel static deployment
