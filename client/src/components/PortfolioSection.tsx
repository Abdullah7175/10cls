import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'KW&SC Hydrant Management Portal',
    category: 'Government Telematics',
    description: 'A real-time queue tracking and automated tanker auditing system developed for Karachi Water & Sewerage Corporation, enabling complete visibility into water distribution operations.',
    tech: ['Laravel', 'MySQL', 'Local Servers'],
    impact: 'Serving 15M+ citizens of Karachi',
  },
  {
    title: 'KWSSIP Grievance Redressal Portal',
    category: 'Public Administration',
    description: 'A dedicated citizen feedback routing and grievance redressal platform designed for the Karachi Water and Sewerage Services Improvement Project, ensuring rapid departmental action.',
    tech: ['Laravel', 'MySQL', 'SLA Escalations'],
    impact: '95%+ automated complaint resolution',
  },
  {
    title: 'Command & Control Video Archiving Hub',
    category: 'Municipal Security',
    description: 'A centralized surveillance archiving and secure playback engine implemented to monitor contractor projects, manage video feeds, and handle security audits seamlessly.',
    tech: ['React (Next.js)', 'PostgreSQL', 'Nginx'],
    impact: '24/7 Security compliance audits',
  },
  {
    title: 'eFiling Management Portal (EFP)',
    category: 'Enterprise Digitalization',
    description: 'An enterprise-grade paperless filing system deployed across departments to securely archive, track, and manage documents, completely eliminating file loss.',
    tech: ['React (Next.js)', 'PostgreSQL', 'Nginx'],
    impact: 'Zero paper waste, 100% tracking accuracy',
  },
  {
    title: 'SCADA Water Utility Monitoring',
    category: 'Public Utilities',
    description: 'Real-time telemetry and SCADA automation platform designed to monitor tube well operations, water flow rates, and reservoir levels to optimize municipal utility distribution.',
    tech: ['SCADA', 'Telemetry Nodes', 'IoT Alerts'],
    impact: 'Prevents daily resource distribution losses',
  },
  {
    title: 'Fleet Logistics Telematics System',
    category: 'Commercial Vehicle Logistics',
    description: 'A nationwide GPS telematics platform tracking fleet coordinates, route geofencing parameters, remote engine immobilization, and fuel telemetry for logistics firms.',
    tech: ['GPS Coordinates', 'Engine Immobilization', 'Telemetry'],
    impact: '35%+ logistics operational boost',
  },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="section-shell border-t border-border bg-white/[0.01]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Our Work in Pakistan</h2>
          <p className="section-copy">
            Enterprise-grade custom solutions delivered for government institutions and leading private organizations across Pakistan.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-reveal-stagger>
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex min-h-[300px] flex-col rounded-xl border border-border bg-card p-7 shadow-[0_8px_30px_rgb(0,0,0,0.01)] transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
              data-reveal-item
              data-testid={`card-portfolio-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-6 flex items-start justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {project.category}
                </span>
                <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span key={tech} className="border border-primary/20 bg-primary/5 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-primary rounded-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-display text-sm font-semibold text-primary">{project.impact}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
