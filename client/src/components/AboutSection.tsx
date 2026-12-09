import { Target, Eye, Award, Rocket, Info } from 'lucide-react';

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower public and private sector enterprises with innovative software solutions that drive absolute transparency, efficiency, and digital transformation.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading enterprise software house in Pakistan, recognized for excellence in custom product engineering and large-scale industrial digitization.',
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Accountability, technical precision, client success, and operational integrity are the core pillars that guide our development team.',
    },
    {
      icon: Rocket,
      title: 'Our Approach',
      description: 'Agile co-development, robust local server infrastructure planning, and a relentless focus on reliable, high-performance security standards.',
    },
  ];

  return (
    <section id="about" className="section-shell border-t border-border bg-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        
        {/* Who We Are Sub-Section */}
        <div className="grid gap-10 lg:grid-cols-12 mb-16" data-reveal>
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/15 rounded-full w-fit mb-4">
              <Info className="h-3.5 w-3.5 text-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold">Who We Are</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black text-foreground tracking-tight leading-tight">
              A High-Performance Technology Partner
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground font-light">
              We are a dedicated group of custom software architects, automation experts, and system integrators operating nationwide across Pakistan. We specialize in building secure, bespoke, and high-performance software environments for organizations that require complete technical control and localized server deployments.
            </p>
          </div>
          <div className="lg:col-span-7 bg-slate-50 border border-border p-8 sm:p-10 rounded-2xl flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <h3 className="font-display text-xl font-bold text-foreground">Our Technical Foundation</h3>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground font-light">
              Unlike agencies that rely on generic SaaS templates, we construct tailored, clean-coded custom ecosystems. We deliver everything from municipal complaint management platforms and SCADA interfaces to paperless electronic filing suites. Our solutions are engineered to integrate seamlessly with both modern cloud structures and localized client environments.
            </p>
          </div>
        </div>

        <div data-reveal>
          <h2 className="section-title">Leading IT & Software House in Pakistan</h2>
          <div className="section-copy space-y-4">
            <p>
              <strong className="text-foreground">10cls</strong> is a premier Pakistan-based IT and software company specializing in
              <strong className="text-foreground"> custom software solutions</strong>,
              <strong className="text-foreground"> web development</strong>,
              <strong className="text-foreground"> mobile app development</strong>,
              <strong className="text-foreground"> SCADA & industrial automation</strong>, and
              <strong className="text-foreground"> digital transformation</strong> for enterprise clients across the country.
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
              className="esspl-card p-7"
              data-reveal-item
              data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/10">
                <value.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 max-w-4xl" data-reveal>
          <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Trusted by Leading Organizations
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Our <strong className="text-foreground">software development company</strong> has successfully delivered enterprise projects for the
            <strong className="text-foreground"> Karachi Water & Sewerage Corporation (KW&SC)</strong> and other high-profile municipal organizations in Pakistan.
            We specialize in creating robust, scalable solutions that meet strict compliance and local server requirements.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            As a leading <strong className="text-foreground">IT and software house in Pakistan</strong>, we combine technical expertise with
            business acumen to deliver solutions that not only meet your current needs but also scale with your growth.
            Our commitment to quality, innovation, and customer satisfaction makes us the preferred choice for
            <strong className="text-foreground"> software development in Pakistan</strong>.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4" data-reveal-stagger>
          {[
            { label: 'Technologies Mastered', value: '25+' },
            { label: 'Countries Served', value: '10+' },
            { label: 'Code Commits', value: '50K+' },
            { label: 'Support Hours', value: '24/7' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white p-6 text-center"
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
