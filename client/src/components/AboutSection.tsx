import { Target, Eye, Award, Rocket } from 'lucide-react';

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower businesses with innovative software solutions that drive growth, efficiency, and digital transformation.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading software house recognized for excellence in delivering cutting-edge technology solutions globally.',
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Innovation, integrity, excellence, and client success are the pillars that guide everything we do.',
    },
    {
      icon: Rocket,
      title: 'Our Approach',
      description: 'Agile methodologies, collaborative partnerships, and a relentless focus on quality and user experience.',
    },
  ];

  return (
    <section id="about" className="section-shell border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Leading IT & Software House in Pakistan</h2>
          <div className="section-copy space-y-4">
            <p>
              <strong className="text-foreground">10cls</strong> is a Karachi-based IT and software company specializing in
              <strong className="text-foreground"> custom software solutions</strong>,
              <strong className="text-foreground"> web development</strong>,
              <strong className="text-foreground"> mobile app development</strong>,
              <strong className="text-foreground"> AI & ML solutions</strong>,
              <strong className="text-foreground"> n8n automation</strong>, and
              <strong className="text-foreground"> digital transformation</strong> for enterprises across Pakistan and beyond.
            </p>
            <p>
              As a premier <strong className="text-foreground">software house in Pakistan</strong>, we deliver comprehensive
              <strong className="text-foreground"> IT consulting services</strong> and cutting-edge
              <strong className="text-foreground"> software development solutions</strong>. Our team of expert developers,
              designers, and IT consultants work together to create innovative technology solutions that drive business growth.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2" data-reveal-stagger>
          {values.map((value) => (
            <article
              key={value.title}
              className="border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-primary/40"
              data-reveal-item
              data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <value.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 max-w-4xl" data-reveal>
          <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Trusted by Leading Organizations
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Our <strong className="text-foreground">software development company</strong> has successfully delivered projects for
            <strong className="text-foreground"> Karachi Water & Sewerage Corporation (KW&SC)</strong> and other leading organizations.
            We specialize in creating robust, scalable solutions that meet enterprise-level requirements.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            As a leading <strong className="text-foreground">IT company in Karachi</strong>, we combine technical expertise with
            business acumen to deliver solutions that not only meet your current needs but also scale with your growth.
            Our commitment to quality, innovation, and customer satisfaction makes us the preferred choice for
            <strong className="text-foreground"> software development in Pakistan</strong>.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-4" data-reveal-stagger>
          {[
            { label: 'Technologies Mastered', value: '25+' },
            { label: 'Countries Served', value: '10+' },
            { label: 'Code Commits', value: '50K+' },
            { label: 'Support Hours', value: '24/7' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#070a0f] p-6 text-center"
              data-reveal-item
              data-testid={`stat-about-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="font-display text-3xl font-extrabold text-primary">{stat.value}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
