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
    description: 'Empower public institutions and departments with a centralized and transparent citizen grievance handling system. It allows administrators and agents to file, track, route, and resolve complaints seamlessly, with automated escalations and performance monitoring.',
    features: ['Real-time complaint tracking', 'Department-wise routing', 'Automated SMS/email notifications', 'SLA-based escalation system'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-1" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-1)" />
        {/* Dashboard wireframe */}
        <rect x="80" y="60" width="240" height="180" rx="12" stroke="currentColor" strokeWidth="2" fill="white" strokeOpacity="0.8" />
        <line x1="100" y1="90" x2="300" y2="90" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.15" />
        
        {/* Nodes */}
        <circle cx="130" cy="140" r="14" stroke="currentColor" strokeWidth="2.5" fill="white" />
        <circle cx="130" cy="140" r="6" fill="currentColor" />
        
        <path d="M 144 140 L 186 140" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" strokeOpacity="0.4" />
        
        <circle cx="200" cy="140" r="14" stroke="currentColor" strokeWidth="2.5" fill="white" />
        <circle cx="200" cy="140" r="6" fill="currentColor" fillOpacity="0.4" />
        
        <path d="M 214 140 L 256 140" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" strokeOpacity="0.4" />
        
        <circle cx="270" cy="140" r="14" stroke="currentColor" strokeWidth="2.5" fill="white" />
        <circle cx="270" cy="140" r="6" fill="currentColor" fillOpacity="0.1" />
        
        {/* Data Bars */}
        <rect x="100" y="185" width="100" height="6" rx="3" fill="currentColor" fillOpacity="0.25" />
        <rect x="100" y="197" width="160" height="6" rx="3" fill="currentColor" fillOpacity="0.1" />
      </svg>
    ),
  },
  {
    name: 'Grievance Redressal Management System (GRMS)',
    tagline: 'EFFICIENT CITIZEN ROUTING & REDRESSAL',
    description: 'Built to provide administrative and regional divisions with complete visibility into grievance lifecycles. Streamline citizen feedback from submission to resolution, ensuring timely inter-department coordination and performance audit reviews.',
    features: ['Complaint categorization & prioritization', 'Multi-department workflow', 'Automated status updates', 'Analytics dashboard for performance review'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-2)" />
        {/* Flow routing visualization */}
        <path d="M 80 150 C 130 90, 270 210, 320 150" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.2" />
        <path d="M 80 150 C 130 210, 270 90, 320 150" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 4" />
        
        {/* Station boxes */}
        <g stroke="currentColor" strokeWidth="2" fill="white">
          <rect x="60" y="130" width="40" height="40" rx="8" />
          <rect x="180" y="80" width="40" height="40" rx="8" />
          <rect x="180" y="180" width="40" height="40" rx="8" />
          <rect x="300" y="130" width="40" height="40" rx="8" />
        </g>
        
        {/* Connector lines inside stations */}
        <path d="M 72 150 L 88 150 M 80 142 L 80 158" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="200" cy="100" r="4" fill="currentColor" />
        <circle cx="200" cy="200" r="4" fill="currentColor" />
        <path d="M 312 150 L 328 150" stroke="currentColor" strokeWidth="1.5" />
        
        {/* Pulse */}
        <circle cx="200" cy="100" r="12" stroke="currentColor" strokeWidth="1" className="animate-ping" style={{ animationDuration: '3s' }} />
      </svg>
    ),
  },
  {
    name: 'Contractual Project for Works Management (CPVAP)',
    tagline: 'CENTRALIZED SURVEILLANCE & PLAYBACK COMMAND',
    description: 'A powerful, highly secure digital portal for archiving, retrieving, and reviewing high-definition surveillance footage and metadata. Specifically designed to optimize monitoring operations and streamline security compliance audits.',
    features: ['Scalable cloud storage', 'Secure video playback', 'Metadata tagging and search', 'Role-based access management'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-3" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-3)" />
        
        {/* Video overlay mock */}
        <rect x="60" y="50" width="280" height="200" rx="12" stroke="currentColor" strokeWidth="2" fill="white" />
        
        {/* Target overlay */}
        <path d="M 75 95 L 75 75 L 95 75" stroke="currentColor" strokeWidth="2.5" />
        <path d="M 325 95 L 325 75 L 305 75" stroke="currentColor" strokeWidth="2.5" />
        <path d="M 75 205 L 75 225 L 95 225" stroke="currentColor" strokeWidth="2.5" />
        <path d="M 325 205 L 325 225 L 305 225" stroke="currentColor" strokeWidth="2.5" />
        
        {/* Center reticle */}
        <circle cx="200" cy="150" r="14" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M 200 130 L 200 170 M 180 150 L 220 150" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
        
        {/* Scanning horizontal line */}
        <line x1="60" y1="120" x2="340" y2="120" stroke="currentColor" strokeWidth="1.5" className="animate-pulse" opacity="0.6" />
        
        {/* Live Indicator */}
        <circle cx="85" cy="85" r="4.5" fill="#ef4444" className="animate-pulse" />
        <text x="96" y="88.5" fill="#ef4444" className="font-mono text-[9px] tracking-widest font-bold">LIVE</text>
      </svg>
    ),
  },
  {
    name: 'eFiling Portal (EFP)',
    tagline: 'PAPERLESS FILE CONTROL & RECORD SYSTEM',
    description: 'Simplify and modernize file tracking with our comprehensive, paperless eFiling solution. Tailored specifically for public sector organizations and private institutions, it secures file workflows, automates tracking, and eliminates document loss.',
    features: ['Version control', 'Secure upload & access permissions', 'Advanced search & tagging', 'Real-time activity tracking'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-4" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-4)" />
        
        {/* Isometric Document Stack */}
        <g stroke="currentColor" strokeWidth="2" fill="white" fillOpacity="0.9">
          <path d="M 120 195 L 240 135 L 300 165 L 180 225 Z" />
          <path d="M 105 165 L 225 105 L 285 135 L 165 195 Z" strokeOpacity="0.6" />
          <path d="M 90 135 L 210 75 L 270 105 L 150 165 Z" strokeOpacity="0.3" />
        </g>
        
        {/* Connected nodes */}
        <line x1="195" y1="120" x2="255" y2="120" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
        <circle cx="195" cy="120" r="4.5" fill="white" stroke="currentColor" strokeWidth="2" />
        <circle cx="255" cy="120" r="4.5" fill="white" stroke="currentColor" strokeWidth="2" />
        <circle cx="195" cy="120" r="8" stroke="currentColor" strokeWidth="1" className="animate-ping" style={{ animationDuration: '4s' }} />
      </svg>
    ),
  },
  {
    name: 'Health-CMS',
    tagline: 'DIGITAL HEALTH CONTENT & PRIVACY SHELL',
    description: 'A dedicated content management platform tailored specifically for healthcare institutions and clinics. It provides secure content publishing, digital data visualization, and automated performance tracking with absolute privacy focus.',
    features: ['Content creation and publishing tools', 'Data visualization dashboards', 'Secure API for integration', 'HIPAA-compliant design'],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-5" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-5)" />
        
        {/* EKG pulse line */}
        <path d="M 60 150 L 140 150 L 155 90 L 170 210 L 185 130 L 200 165 L 210 150 L 340 150" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 60 150 L 140 150 L 155 90 L 170 210 L 185 130 L 200 165 L 210 150 L 340 150" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.15" />
        
        <circle cx="155" cy="90" r="4" fill="currentColor" />
        <circle cx="170" cy="210" r="4" fill="currentColor" />
        <circle cx="185" cy="130" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Universal Medical Records',
    tagline: 'A UNIFIED SECURE PATIENT RECORD ARCHIVE',
    description: 'A comprehensive, unified digital solution that centralizes and syncs patient records across multiple hospitals and diagnostic labs. Enables instant record discovery, secure credential sharing, and compliant medical coordination.',
    features: [
      'Centralized patient data management',
      'Secure data sharing across hospitals',
      'Advanced search and analytics tools',
      'Compliance with international health data standards (HIPAA, GDPR)',
    ],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-6" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-6)" />
        
        {/* Hospital orbital mesh */}
        <circle cx="200" cy="150" r="75" stroke="currentColor" strokeWidth="1" strokeOpacity="0.15" />
        <circle cx="200" cy="150" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" strokeOpacity="0.3" />
        
        <g fill="white" stroke="currentColor" strokeWidth="2">
          <circle cx="200" cy="150" r="16" fill="currentColor" fillOpacity="0.1" />
          <circle cx="150" cy="90" r="10" />
          <circle cx="250" cy="90" r="10" />
          <circle cx="150" cy="210" r="10" />
          <circle cx="250" cy="210" r="10" />
        </g>
        
        <path d="M 196 150 L 204 150 M 200 146 L 200 154" stroke="currentColor" strokeWidth="2" />
        <path d="M 147 90 L 153 90 M 150 87 L 150 93" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 247 90 L 253 90 M 250 87 L 250 93" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Water Utility SCADA Monitoring System',
    tagline: 'REAL-TIME MUNICIPAL WATER UTILITY TELEMETRY',
    description: 'Brings advanced digital intelligence and SCADA automation to municipal water systems. Provides operators with instantaneous flow tracking, pump station status, pressure diagnostics, and automated alerts to prevent resource losses.',
    features: [
      'Real-time flow telemetry',
      'Remote pump station monitoring',
      'Reservoir level alert triggers',
      'Automated utility diagnostic logging',
    ],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-7" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-7)" />
        {/* Liquid flow pipeline */}
        <rect x="60" y="130" width="280" height="40" rx="8" stroke="currentColor" strokeWidth="2" fill="white" />
        <path d="M 60 150 C 130 135, 170 165, 240 150 C 300 135, 320 150, 340 150" stroke="currentColor" strokeWidth="3" strokeOpacity="0.4" />
        {/* Indicator Dials */}
        <circle cx="130" cy="80" r="18" stroke="currentColor" strokeWidth="2" fill="white" />
        <line x1="130" y1="80" x2="142" y2="70" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        
        <circle cx="270" cy="80" r="18" stroke="currentColor" strokeWidth="2" fill="white" />
        <line x1="270" y1="80" x2="260" y2="70" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Pulsating digital indicator */}
        <circle cx="200" cy="150" r="5" fill="#ef4444" className="animate-ping" />
        <circle cx="200" cy="150" r="5" fill="#ef4444" />
      </svg>
    ),
  },
  {
    name: 'Fleet Logistics Tracking System',
    tagline: 'NATIONWIDE GPS TELEMATICS & SECURE SHIELD',
    description: 'An enterprise-scale tracking and dispatch platform specifically designed for nationwide vehicle fleets. Delivers real-time GPS coordinates, route geofencing, overspeed thresholds, fuel level telemetry, and remote immobilization locks.',
    features: [
      'Real-time fleet GPS coordinates',
      'Automated geofencing parameters',
      'Remote vehicle lock & disable',
      'Continuous diagnostic health telematics',
    ],
    visual: () => (
      <svg className="w-full h-full max-h-[200px] md:max-h-full opacity-90 text-primary" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern-8" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(37, 99, 235, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-8)" />
        
        {/* Map grid lines */}
        <path d="M 60 100 Q 150 150, 340 100 M 100 240 Q 250 160, 320 250" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.15" />
        <path d="M 100 60 L 150 240 M 280 60 L 250 240" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.15" />
        
        {/* Navigation Route Path */}
        <path d="M 120 180 Q 200 120, 260 210" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 120 180 Q 200 120, 260 210" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.1" />
        
        {/* Target GPS Pins */}
        <circle cx="120" cy="180" r="6" fill="white" stroke="currentColor" strokeWidth="2.5" />
        
        <g transform="translate(260, 210)">
          <path d="M 0 -12 C -4 -12, -6 -10, -6 -6 C -6 -2, 0 6, 0 6 C 0 6, 6 -2, 6 -6 C 6 -10, 4 -12, 0 -12 Z" fill="currentColor" />
          <circle cx="0" cy="-6" r="2" fill="white" />
        </g>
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
          filter: 'brightness(0.5) blur(0.2px)',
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
    <section id="products" className="section-shell border-t border-border bg-white/[0.01] py-[90px] md:py-[110px]">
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
                  className="grid overflow-hidden rounded-[22px] border border-border bg-white/95 backdrop-blur-md shadow-[0_18px_50px_-12px_rgba(0,0,0,0.05)] md:grid-cols-2 hover:border-primary/30 transition-colors duration-300"
                  data-testid={`card-product-${product.name.toLowerCase()}`}
                >
                  {/* Left Column: Visual Mock area */}
                  <div className="relative flex items-center justify-center bg-slate-50 border-b border-border md:border-b-0 md:border-r border-border min-h-[220px] md:min-h-[380px] p-6 overflow-hidden">
                    {/* Ambient subtle light-source glow behind mock */}
                    <div className="absolute inset-0 bg-radial-at-c from-primary/[0.04] via-transparent to-transparent pointer-events-none" />
                    <product.visual />
                  </div>

                  {/* Right Column: Information detail area */}
                  <div className="flex flex-col justify-between p-8 sm:p-12 min-h-[380px]">
                    <div>
                      {/* Top Header Row: Tagline */}
                      <div className="flex items-center justify-between border-b border-border pb-4">
                        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-muted-foreground/75 text-left">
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
                    <div className="mt-8 border-t border-border pt-4">
                      <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
                        className="group/btn inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-primary transition-colors hover:text-primary/80"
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
