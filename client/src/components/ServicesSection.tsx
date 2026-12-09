import { Code2, BrainCircuit, Compass, ArrowUpRight } from 'lucide-react';

const pillars = [
  {
    code: '01',
    title: 'Software House',
    subtitle: 'Web · Mobile · Custom',
  },
  {
    code: '02',
    title: 'AI & Automation',
    subtitle: 'ML · n8n · Workflows',
  },
  {
    code: '03',
    title: 'Cloud & DevOps',
    subtitle: 'CI/CD · Infra · Scale',
  },
  {
    code: '04',
    title: 'Consulting & R&D',
    subtitle: 'Strategy · Prototypes',
  },
];

const serviceCategories = [
  {
    icon: Code2,
    title: 'Software Development',
    description:
      'End-to-end product engineering across web, mobile, and custom platforms — built for performance, scale, and long-term maintainability.',
    items: ['Web Development', 'Mobile Apps', 'Custom Software'],
    tags: ['React · Laravel', 'Cross-platform'],
  },
  {
    icon: BrainCircuit,
    title: 'AI, Automation & DevOps',
    description:
      'Intelligent systems and automation workflows that streamline operations, plus reliable CI/CD and infrastructure practices.',
    items: ['AI/ML Solutions', 'n8n Automation', 'DevOps & Automation'],
    tags: ['Intelligent Systems', '24/7 Pipelines'],
  },
  {
    icon: Compass,
    title: 'Design, R&D & Consulting',
    description:
      'Experience-led design, exploratory R&D, and strategic IT guidance to shape products that stay competitive.',
    items: ['UI/UX Design', 'Research & Development', 'IT Consulting'],
    tags: ['Product Design', 'Tech Strategy'],
  },
];

export function ServicesSection() {
  const handleOpenBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <section id="services" className="section-shell border-t border-border bg-slate-50/30">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end" data-reveal>
          <div>
            <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-bold">
              Our Expertise
            </span>
            <h2 className="section-title mt-2">What We Do Best</h2>
          </div>
          <p className="section-copy !mt-0 max-w-xl font-light">
            Comprehensive IT and software solutions tailored to your business needs. We offer end-to-end
            <strong className="text-foreground"> software development services</strong> including custom applications,
            web development, mobile apps, AI/ML solutions, n8n automation, and IT consulting.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-reveal-stagger>
          {pillars.map((pillar) => (
            <div 
              key={pillar.code} 
              className="esspl-card p-6 flex flex-col justify-center min-h-[120px] rounded-xl border border-border bg-card shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:shadow-md hover:border-primary/20 transition-all duration-300" 
              data-reveal-item
            >
              <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3" data-reveal-stagger>
          {serviceCategories.map((category) => (
            <article
              key={category.title}
              className="esspl-card flex h-full flex-col p-8 rounded-xl border border-border bg-card shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:shadow-lg hover:border-primary/20 transition-all duration-300"
              data-reveal-item
              data-testid={`card-service-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 text-primary">
                <category.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {category.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span key={tag} className="border border-primary/25 bg-primary/5 text-primary text-[10px] font-semibold px-2.5 py-0.5 rounded-md font-mono">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground font-light">
                {category.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-border pt-5">
                {category.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 border border-border bg-card p-8 sm:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.01)]" data-reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Comprehensive Software Development Services
              </h3>
              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground font-light">
                <p>
                  Our <strong className="text-foreground">custom software development</strong> services use modern frameworks like Laravel and React
                  to create tailored business applications. We deliver <strong className="text-foreground font-semibold">responsive web development</strong>
                  solutions with optimal performance and <strong className="text-foreground font-semibold">mobile app development</strong> for iOS and Android platforms.
                </p>
                <p>
                  Our <strong className="text-foreground font-semibold">AI & Machine Learning</strong> solutions provide intelligent automation systems and data-driven insights.
                  <strong className="text-foreground font-semibold"> n8n workflow automation</strong> streamlines business processes, while our
                  <strong className="text-foreground font-semibold"> Research & Development</strong> initiatives explore emerging technologies and prototype innovative solutions.
                </p>
              </div>
            </div>
            <button
              onClick={handleOpenBooking}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary/95 transition-all shadow-lg shadow-primary/10 hover:scale-[1.02]"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
