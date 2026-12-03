import { Code2, BrainCircuit, Compass } from 'lucide-react';

const serviceCategories = [
  {
    icon: Code2,
    title: 'Software Development',
    description:
      'End-to-end product engineering across web, mobile, and custom platforms — built for performance, scale, and long-term maintainability.',
    items: ['Web Development', 'Mobile Apps', 'Custom Software'],
  },
  {
    icon: BrainCircuit,
    title: 'AI, Automation & DevOps',
    description:
      'Intelligent systems and automation workflows that streamline operations, plus reliable CI/CD and infrastructure practices.',
    items: ['AI/ML Solutions', 'n8n Automation', 'DevOps & Automation'],
  },
  {
    icon: Compass,
    title: 'Design, R&D & Consulting',
    description:
      'Experience-led design, exploratory R&D, and strategic IT guidance to shape products that stay competitive.',
    items: ['UI/UX Design', 'Research & Development', 'IT Consulting'],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="section-shell border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="max-w-3xl" data-reveal>
          <h2 className="section-title">What We Do Best</h2>
          <div className="section-copy space-y-4">
            <p>
              Comprehensive IT and software solutions tailored to your business needs. We offer end-to-end
              <strong className="text-foreground"> software development services</strong> including custom applications,
              web development, mobile apps, AI/ML solutions, n8n automation, and IT consulting.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3" data-reveal-stagger>
          {serviceCategories.map((category) => (
            <article
              key={category.title}
              className="border border-white/10 bg-[#070a0f] p-7 transition-colors hover:border-primary/40"
              data-reveal-item
              data-testid={`card-service-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <category.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                {category.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {category.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                {category.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="h-1.5 w-1.5 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-20 max-w-4xl" data-reveal>
          <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Comprehensive Software Development Services
          </h3>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Our <strong className="text-foreground">custom software development</strong> services use modern frameworks like Laravel and React
              to create tailored business applications. We deliver <strong className="text-foreground">responsive web development</strong>
              solutions with optimal performance and <strong className="text-foreground">mobile app development</strong> for iOS and Android platforms.
            </p>
            <p>
              Our <strong className="text-foreground">AI & Machine Learning</strong> solutions provide intelligent automation systems and data-driven insights.
              <strong className="text-foreground"> n8n workflow automation</strong> streamlines business processes, while our
              <strong className="text-foreground"> Research & Development</strong> initiatives explore emerging technologies and prototype innovative solutions.
            </p>
            <p>
              Complete your digital transformation with our <strong className="text-foreground">IT consulting services</strong>,
              offering strategic technology guidance, infrastructure planning, and system integration to ensure your business
              stays competitive in the digital landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
