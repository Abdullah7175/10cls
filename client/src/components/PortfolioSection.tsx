import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'FinTech Dashboard',
    category: 'Web Application',
    description: 'Real-time financial analytics platform with advanced charting and portfolio management.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Chart.js'],
    impact: '40% increase in user engagement',
  },
  {
    title: 'HealthCare Mobile App',
    category: 'Mobile Development',
    description: 'HIPAA-compliant telemedicine platform connecting patients with healthcare providers.',
    tech: ['React Native', 'Firebase', 'WebRTC'],
    impact: '10K+ active users',
  },
  {
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    description: 'Scalable multi-vendor marketplace with AI-powered product recommendations.',
    tech: ['Next.js', 'Python', 'TensorFlow', 'Redis'],
    impact: '$2M+ in transactions',
  },
  {
    title: 'AI Content Generator',
    category: 'AI/ML',
    description: 'GPT-powered content creation tool for marketing teams and content creators.',
    tech: ['Python', 'OpenAI', 'FastAPI', 'React'],
    impact: '500+ businesses served',
  },
  {
    title: 'DevOps Automation Suite',
    category: 'Cloud Infrastructure',
    description: 'Comprehensive CI/CD pipeline with automated testing and deployment workflows.',
    tech: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
    impact: '70% faster deployments',
  },
  {
    title: 'CRM System',
    category: 'Enterprise Software',
    description: 'Custom CRM solution with advanced analytics and customer journey tracking.',
    tech: ['Vue.js', 'Laravel', 'MySQL', 'Elasticsearch'],
    impact: '200+ sales teams empowered',
  },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="section-shell border-t border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Our Work</h2>
          <p className="section-copy">
            Success stories from clients who trusted us with their digital transformation
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-reveal-stagger>
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex min-h-[280px] flex-col border border-white/10 bg-[#070a0f] p-6 transition-colors hover:border-primary/50"
              data-reveal-item
              data-testid={`card-portfolio-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-6 flex items-start justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {project.category}
                </span>
                <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="border border-primary/30 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="font-display text-sm font-semibold text-primary">{project.impact}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
