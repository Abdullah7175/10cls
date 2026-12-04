import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Product = {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  visual: () => JSX.Element;
};

const products: Product[] = [
  {
    name: 'Complaint Management System (CMS)',
    tagline: 'PERIMETER COMPLAINT TRACKING & OPERATIONS',
    description: 'Empower public institutions with a complete complaint management solution designed for transparency, accountability, and efficiency. Built with Laravel and MySQL, the system allows citizens to file, track, and resolve complaints seamlessly.',
    features: ['Real-time complaint tracking', 'Department-wise routing', 'Automated SMS/email notifications', 'SLA-based escalation system'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-85" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-1" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 229, 255, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-1)" />
        {/* Animated ticket card dashboard wireframe */}
        <rect x="80" y="60" width="240" height="180" rx="8" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="2" fill="#060a12" fillOpacity="0.6" />
        <line x1="100" y1="90" x2="300" y2="90" stroke="rgba(0, 229, 255, 0.1)" strokeWidth="2" />
        
        {/* Glowing Progress Nodes */}
        <circle cx="130" cy="140" r="16" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="4" />
        <circle cx="130" cy="140" r="8" fill="#00e5ff" />
        
        <path d="M 146 140 L 184 140" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="2" strokeDasharray="4 4" />
        
        <circle cx="200" cy="140" r="16" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="4" />
        <circle cx="200" cy="140" r="8" fill="#00e5ff" fillOpacity="0.4" />
        
        <path d="M 216 140 L 254 140" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="2" strokeDasharray="4 4" />
        
        <circle cx="270" cy="140" r="16" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="4" />
        <circle cx="270" cy="140" r="8" fill="#00e5ff" fillOpacity="0.1" />
        
        {/* Data Bars */}
        <rect x="100" y="185" width="100" height="6" rx="3" fill="rgba(0, 229, 255, 0.3)" />
        <rect x="100" y="197" width="160" height="6" rx="3" fill="rgba(0, 229, 255, 0.15)" />
      </svg>
    ),
  },
  {
    name: 'Grievance Redressal Management System (GRMS)',
    tagline: 'EFFICIENT CITIZEN ROUTING & REDRESSAL',
    description: 'Built for KWSSIP (a division of KW&SC), this platform provides complete visibility into grievance handling — from submission to resolution — ensuring timely action and transparency across departments.',
    features: ['Complaint categorization & prioritization', 'Multi-department workflow', 'Automated status updates', 'Analytics dashboard for performance review'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-85" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 229, 255, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-2)" />
        {/* Flow routing visualization */}
        <path d="M 80 150 C 130 90, 270 210, 320 150" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="3" />
        <path d="M 80 150 C 130 210, 270 90, 320 150" stroke="#00e5ff" strokeWidth="2" strokeDasharray="4 4" />
        
        {/* Department Station boxes */}
        <g stroke="#00e5ff" strokeWidth="2" fill="#060a12">
          <rect x="60" y="130" width="40" height="40" rx="6" />
          <rect x="180" y="80" width="40" height="40" rx="6" />
          <rect x="180" y="180" width="40" height="40" rx="6" />
          <rect x="300" y="130" width="40" height="40" rx="6" />
        </g>
        
        {/* Connector lines inside stations */}
        <path d="M 72 150 L 88 150 M 80 142 L 80 158" stroke="#00e5ff" strokeWidth="1.5" />
        <circle cx="200" cy="100" r="4" fill="#00e5ff" />
        <circle cx="200" cy="200" r="4" fill="#00e5ff" />
        <path d="M 312 150 L 328 150" stroke="#00e5ff" strokeWidth="1.5" />
        
        {/* Active tracking signal pulse */}
        <circle cx="200" cy="100" r="12" stroke="#00e5ff" strokeWidth="1" className="animate-ping" style={{ animationDuration: '3s' }} />
      </svg>
    ),
  },
  {
    name: 'Contractual Works Video Archiving Portal (CWVAP)',
    tagline: 'CENTRALIZED SURVEILLANCE & PLAYBACK COMMAND',
    description: 'A powerful React (Next.js) and PostgreSQL-based solution for video archiving and retrieval. Designed to handle high-definition surveillance footage securely and efficiently.',
    features: ['Scalable cloud storage', 'Secure video playback', 'Metadata tagging and search', 'Role-based access management'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-85" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-3" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 229, 255, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-3)" />
        
        {/* Video feed overlay mock */}
        <rect x="60" y="50" width="280" height="200" rx="12" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="2" fill="#060a12" fillOpacity="0.4" />
        
        {/* Target overlay */}
        <path d="M 75 95 L 75 75 L 95 75" stroke="#00e5ff" strokeWidth="2.5" />
        <path d="M 325 95 L 325 75 L 305 75" stroke="#00e5ff" strokeWidth="2.5" />
        <path d="M 75 205 L 75 225 L 95 225" stroke="#00e5ff" strokeWidth="2.5" />
        <path d="M 325 205 L 325 225 L 305 225" stroke="#00e5ff" strokeWidth="2.5" />
        
        {/* Center reticle */}
        <circle cx="200" cy="150" r="14" stroke="#00e5ff" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M 200 130 L 200 170 M 180 150 L 220 150" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="1" />
        
        {/* Scanning horizontal line */}
        <line x1="60" y1="120" x2="340" y2="120" stroke="#00e5ff" strokeWidth="1.5" className="animate-pulse" opacity="0.6" />
        
        {/* Live Indicator */}
        <circle cx="85" cy="85" r="4.5" fill="#ef4444" className="animate-pulse" />
        <text x="96" y="88.5" fill="#ef4444" className="font-mono text-[9px] tracking-widest font-bold">LIVE</text>
      </svg>
    ),
  },
  {
    name: 'Files Management Portal (FMP)',
    tagline: 'DOCUMENT CONTROL & VERSION ARCHIVE',
    description: 'Simplify organizational file handling with our secure file management solution. Built on React (Next.js) and PostgreSQL with Nginx, it enables teams to manage, share, and track documents effortlessly.',
    features: ['Version control', 'Secure upload & access permissions', 'Advanced search & tagging', 'Real-time activity tracking'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-85" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-4" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 229, 255, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-4)" />
        
        {/* Isometric Document Stack */}
        <g stroke="#00e5ff" strokeWidth="2" fill="#060a12" fillOpacity="0.8">
          <path d="M 120 195 L 240 135 L 300 165 L 180 225 Z" />
          <path d="M 105 165 L 225 105 L 285 135 L 165 195 Z" strokeOpacity="0.6" />
          <path d="M 90 135 L 210 75 L 270 105 L 150 165 Z" strokeOpacity="0.3" />
        </g>
        
        {/* Connected nodes of access */}
        <line x1="195" y1="120" x2="255" y2="120" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="1.5" />
        <circle cx="195" cy="120" r="4.5" fill="#060a12" stroke="#00e5ff" strokeWidth="2" />
        <circle cx="255" cy="120" r="4.5" fill="#060a12" stroke="#00e5ff" strokeWidth="2" />
        <circle cx="195" cy="120" r="8" stroke="#00e5ff" strokeWidth="1" className="animate-ping" style={{ animationDuration: '4s' }} />
      </svg>
    ),
  },
  {
    name: 'Health-CMS',
    tagline: 'DIGITAL HEALTH CONTENT & PRIVACY SHELL',
    description: 'A dynamic and secure healthcare CMS designed for hospitals and health organizations. Built using React and PostgreSQL, it ensures seamless management of digital health content with data privacy in focus.',
    features: ['Content creation and publishing tools', 'Data visualization dashboards', 'Secure API for integration', 'HIPAA-compliant design'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-85" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-5" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 229, 255, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-5)" />
        
        {/* Pulsating neon heartbeat trace */}
        <path d="M 60 150 L 140 150 L 155 90 L 170 210 L 185 130 L 200 165 L 210 150 L 340 150" stroke="#00e5ff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 60 150 L 140 150 L 155 90 L 170 210 L 185 130 L 200 165 L 210 150 L 340 150" stroke="#00e5ff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.15" />
        
        {/* Technical node circle */}
        <circle cx="155" cy="90" r="4" fill="#00e5ff" />
        <circle cx="170" cy="210" r="4" fill="#00e5ff" />
        <circle cx="185" cy="130" r="4" fill="#00e5ff" />
      </svg>
    ),
  },
  {
    name: 'Universal Medical Records',
    tagline: 'A UNIFIED ENCRYPTED PATIENT RECORD ARCHIVE',
    description: 'A comprehensive digital platform that centralizes patient records across hospitals and clinics. Built with Next.js and PostgreSQL, it enables healthcare providers to access, share, and update medical data securely and efficiently.',
    features: [
      'Centralized patient data management',
      'Secure data sharing across hospitals',
      'Advanced search and analytics tools',
      'Compliance with international health data standards (HIPAA, GDPR)',
    ],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-85" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-6" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 229, 255, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-6)" />
        
        {/* Orbital hospital synchronizer mesh */}
        <circle cx="200" cy="150" r="75" stroke="rgba(0, 229, 255, 0.12)" strokeWidth="1" />
        <circle cx="200" cy="150" r="45" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="2" strokeDasharray="6 6" />
        
        {/* Hospital terminal sync points */}
        <g fill="#060a12" stroke="#00e5ff" strokeWidth="2">
          <circle cx="200" cy="150" r="16" fill="#00e5ff" fillOpacity="0.1" />
          <circle cx="150" cy="90" r="10" />
          <circle cx="250" cy="90" r="10" />
          <circle cx="150" cy="210" r="10" />
          <circle cx="250" cy="210" r="10" />
        </g>
        
        {/* Clean technical medical cross details */}
        <path d="M 196 150 L 204 150 M 200 146 L 200 154" stroke="#00e5ff" strokeWidth="2" />
        <path d="M 147 90 L 153 90 M 150 87 L 150 93" stroke="#00e5ff" strokeWidth="1.5" />
        <path d="M 247 90 L 253 90 M 250 87 L 250 93" stroke="#00e5ff" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export function ProductsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll('.stack-card');
      if (!cards || cards.length === 0) return;

      cards.forEach((card, index) => {
        if (index === cards.length - 1) return; // Last card doesn't scale down

        gsap.to(card, {
          scale: 0.95 - (cards.length - 1 - index) * 0.005,
          opacity: 0.35 + index * 0.1,
          filter: 'brightness(0.3) blur(0.5px)',
          scrollTrigger: {
            trigger: cards[index + 1],
            start: 'top 95%',
            end: 'top 20%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="products" className="section-shell border-t border-white/10 bg-white/[0.02] py-[90px] md:py-[110px]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal className="max-w-[700px] mx-auto text-center mb-[52px]">
          <h2 className="section-title">Software Products</h2>
          <p className="section-copy">
            Innovative solutions designed to simplify operations, enhance transparency, and empower organizations through digital transformation.
          </p>
        </div>

        {/* Stacking Cards Container */}
        <div ref={containerRef} className="relative mt-16 space-y-6 pb-12">
          {products.map((product, index) => {
            const indexStr = String(index + 1).padStart(2, '0');
            return (
              <div
                key={product.name}
                className="stack-card sticky mb-6 md:mb-[4vh]"
                style={{
                  top: `${96 + index * 16}px`, // Exact layout spacing offsets from user screenshot (96px, 112px, etc)
                  zIndex: index + 1,
                  transformOrigin: 'top center',
                }}
              >
                <article
                  className="grid overflow-hidden rounded-[22px] border border-white/10 bg-[#070a0f]/90 backdrop-blur-md shadow-[0_18px_50px_-12px_rgba(0,0,0,0.6)] md:grid-cols-2 hover:border-primary/30 transition-colors duration-300"
                  data-testid={`card-product-${product.name.toLowerCase()}`}
                >
                  {/* Left Column: Visual Mock area */}
                  <div className="relative flex items-center justify-center bg-[#060a12] border-b border-white/10 md:border-b-0 md:border-r border-white/10 min-h-[220px] md:min-h-[380px] p-6 overflow-hidden">
                    {/* Ambient subtle light-source glow behind mock */}
                    <div className="absolute inset-0 bg-radial-at-c from-primary/[0.05] via-transparent to-transparent pointer-events-none" />
                    <product.visual />
                  </div>

                  {/* Right Column: Information detail area */}
                  <div className="flex flex-col justify-between p-8 sm:p-12 min-h-[380px]">
                    <div>
                      {/* Top Header Row: Index + Tagline */}
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <span className="font-mono text-sm font-extrabold text-primary tracking-wider">
                          {indexStr}
                        </span>
                        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-muted-foreground/75 text-right pl-4">
                          {product.tagline}
                        </span>
                      </div>

                      {/* Main Title & Body Copy */}
                      <h3 className="mt-6 font-display text-2xl md:text-[28px] font-extrabold text-foreground tracking-tight leading-[1.2]">
                        {product.name}
                      </h3>
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground font-light">
                        {product.description}
                      </p>

                      {/* Micro-pills features */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {product.features.map((feature) => (
                          <span
                            key={feature}
                            className="rounded-sm bg-primary/[0.04] border border-primary/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-primary"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer CTA Link */}
                    <div className="mt-8 border-t border-white/5 pt-4">
                      <button
                        type="button"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="group/btn inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-primary transition-colors hover:text-white"
                        data-testid={`button-learn-more-${product.name.toLowerCase()}`}
                      >
                        Talk to us
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
