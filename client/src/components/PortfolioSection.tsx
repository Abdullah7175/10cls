import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Karachi Hydrant Management System',
    category: 'Government Digitization',
    client: 'Karachi Water & Sewerage Corporation (KW&SC)',
    description: 'A real-time commercial hydrant monitoring portal managing water distribution, tanker dispatch, and secure billing operations across Karachi.',
    tech: ['Laravel', 'MySQL', 'Local Servers'],
    impact: 'Successfully tracks thousands of daily tanker operations with full accountability.',
  },
  {
    title: 'KWSSIP Grievance Redressal System',
    category: 'Municipal Operations',
    client: 'Karachi Water & Sewerage Services Improvement Project',
    description: 'A centralized feedback and complaint processing system connecting Karachi citizens with specific water-supply divisions, automating ticket routing and resolution.',
    tech: ['React', 'Laravel', 'PostgreSQL'],
    impact: 'Dramatically improved public response efficiency and service delivery tracking.',
  },
  {
    title: 'Public Complaint Management Portal',
    category: 'Citizen Services',
    client: 'KW&SC IT Division',
    description: 'A streamlined public complaint tracking and SLA monitoring system enabling Karachi\'s municipal team to coordinate and resolve public grievances transparently.',
    tech: ['Laravel', 'MySQL', 'Bootstrap'],
    impact: 'Improved citizen feedback resolution times by 55% across town offices.',
  },
  {
    title: 'Contractual Video Auditing System',
    category: 'Cloud Monitoring & Playback',
    client: 'Infrastructure & Development Authority',
    description: 'A secure, high-definition video archiving system built for surveillance and auditing of public construction, infrastructure projects, and city-wide physical developments in Sindh.',
    tech: ['Next.js', 'PostgreSQL', 'Nginx'],
    impact: 'Secure role-based video playback audits for government contractor compliance.',
  },
  {
    title: 'e-Filing & Paperless Office Portal',
    category: 'Enterprise Document Control',
    client: 'Sindh-Based Corporate & Public Sectors',
    description: 'A secure electronic filing, digital routing, and version control document tracking system built for both public departments and private corporate offices in Pakistan.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    impact: 'Achieved 100% paperless administration across multiple corporate departments.',
  },
  {
    title: 'Water Supply SCADA & Telemetry Sync',
    category: 'Industrial IoT / SCADA',
    client: 'Karachi Water Management',
    description: 'A SCADA-linked remote monitoring application collecting real-time water flow rates, reservoir levels, and pressure data across key pumping stations in Pakistan.',
    tech: ['SCADA APIs', 'React', 'PostgreSQL'],
    impact: 'Continuous real-time diagnostic stream and remote analytics for municipal utility engineers.',
  },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="section-shell border-t border-border bg-slate-50/50">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Our Work in Pakistan</h2>
          <p className="section-copy">
            Success stories from major government organizations and private sector partners who trusted us with their digital transformation
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-reveal-stagger>
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex min-h-[300px] flex-col border border-border bg-white p-7 rounded-xl shadow-sm hover:border-primary/30 transition-all duration-300 hover:shadow-md"
              data-reveal-item
              data-testid={`card-portfolio-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-6 flex items-start justify-between gap-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  {project.category}
                </span>
                <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  Client: {project.client}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground font-light">
                  {project.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span key={tech} className="bg-slate-50 border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground rounded-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-border/60 pt-4">
                <p className="font-display text-xs font-bold text-primary">Impact: {project.impact}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
