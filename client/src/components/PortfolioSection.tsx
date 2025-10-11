import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
    <section id="portfolio" className="relative py-24 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// Portfolio'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Success stories from clients who trusted us with their digital transformation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate active-elevate-2 transition-all duration-300 group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-portfolio-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-4">
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="secondary" className="font-mono text-xs">
                    {project.category}
                  </Badge>
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-mono text-xl font-semibold mb-2 text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm font-semibold text-primary">{project.impact}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
