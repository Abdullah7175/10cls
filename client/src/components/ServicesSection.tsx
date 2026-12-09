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
  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <section id="services" className="section-shell border-t border-border">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end" data-reveal>
          <div>
            <h2 className="section-title">What We Do Best</h2>
          </div>
          <p className="section-copy !mt-0 max-w-xl">
            Comprehensive IT and software solutions tailored to your business needs. We offer end-to-end
            <strong className="text-foreground"> software development services</strong> including custom applications,
            web development, mobile apps, AI/ML solutions, n8n automation, and IT consulting.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-reveal-stagger>
          {pillars.map((pillar) => (
            <div key={pillar.code} className="esspl-card p-5 flex flex-col justify-center min-h-[110px]" data-reveal-item>
              <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-primary font-medium">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3" data-reveal-stagger>
          {serviceCategories.map((category) => (
            <article
              key={category.title}
              className="esspl-card flex h-full flex-col p-7"
              data-reveal-item
              data-testid={`card-service-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/5 text-primary">
                <category.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {category.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span key={tag} className="esspl-chip">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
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

        <div className="mt-16 esspl-card p-7 sm:p-9" data-reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Ready to digitize your operations with a custom enterprise platform?
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  From robust, localized telemetry SCADA installations to secure e-Filing databases and automated contractual projects management portals, we design and construct elite, clean-coded software ecosystems. Partner with a premier engineering house to modernize your workflows.
                </p>
              </div>
            </div>
            <button
              onClick={openBooking}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-md shadow-primary/10 hover:bg-primary/95 transition-all"
            >
              Schedule a Consultation
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
