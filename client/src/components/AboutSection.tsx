import { Target, Eye, Award, Rocket, ShieldCheck, Zap, Layers, Users } from 'lucide-react';

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower government institutions and private enterprises with tailored software products that eliminate operational inefficiencies and secure critical public data.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become Pakistan\'s most trusted customized product development house, leading the charge in national paperless digitalization and SCADA water utilities.',
    },
    {
      icon: Award,
      title: 'Our Core Values',
      description: 'We believe in technical transparency, extreme data security, long-term operational resilience, and building software that directly solves community needs.',
    },
    {
      icon: Rocket,
      title: 'Our Custom Approach',
      description: 'Rather than selling rigid AI templates, we perform direct business analysis, design custom software blueprints, and deploy on resilient local or cloud servers.',
    },
  ];

  return (
    <section id="about" className="section-shell border-t border-border bg-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        
        {/* WHO WE ARE PART */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start mb-20" data-reveal>
          <div>
            <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-bold">
              Who We Are
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Customized Software Architects Deployed in Pakistan
            </h2>
            <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-muted-foreground font-light">
              <p>
                <strong className="text-foreground font-semibold">10cls</strong> is a premier customized product engineering and IT consulting house located in Karachi, Pakistan. We are not a template vendor—we are a collective of systems analysts, software architects, and workflow automation engineers dedicated to resolving real-world organizational bottlenecks.
              </p>
              <p>
                We build fully customized, security-grade software products designed to replace manual dependencies. From city-wide water hydrant tracking networks and municipal SCADA telemetry, to paperless eFiling pipelines and command monitoring hubs, we bring digital accountability to both government divisions and high-growth commercial enterprises.
              </p>
              <p>
                As a leading <strong className="text-foreground font-semibold">IT company in Karachi</strong>, we take pride in our on-ground expertise. We work side-by-side with public leaders and private CEOs, engineering custom Laravel, React, and Next.js infrastructures that run reliably on secure local servers or scalable cloud networks.
              </p>
            </div>
          </div>
          
          <div className="lg:mt-12 space-y-6">
            <div className="rounded-2xl border border-border bg-slate-50/50 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.01)] relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
              <h3 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Pakistan-Based, Locally Deployed
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We understand the specific infrastructure requirements of Pakistan. Our customized systems are specifically designed to operate on local hosting servers, client intranets, or local XAMPP/Nginx systems to guarantee offline operational resilience.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-slate-50/50 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.01)] relative overflow-hidden">
              <div className="absolute bottom-0 right-0 h-32 w-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
              <h3 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Paperless Digitalization
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                By replacing heavy manual paperwork with optimized eFiling databases, automated SLA escalations, and real-time dashboard analytics, we ensure zero record loss and maximum speed for governmental and corporate workflows.
              </p>
            </div>
          </div>
        </div>

        {/* MISSION, VISION & APPROACH CARDS */}
        <div className="mt-14 grid gap-5 md:grid-cols-2" data-reveal-stagger>
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-xl border border-border bg-card p-8 shadow-[0_8px_30px_rgb(0,0,0,0.01)] transition-all duration-300 hover:border-primary/20 hover:shadow-lg"
              data-reveal-item
              data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10 text-primary">
                <value.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground font-light">{value.description}</p>
            </article>
          ))}
        </div>

        {/* TRUSTED BY LEADERS */}
        <div className="mt-20 max-w-4xl border-t border-border pt-12" data-reveal>
          <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Proven Government & Corporate Authority
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground font-light">
            Our customized systems have successfully revolutionized operational standards for leading public institutions including the <strong className="text-foreground font-semibold">Karachi Water & Sewerage Corporation (KW&SC)</strong> and the <strong className="text-foreground font-semibold">KWSSIP</strong> project. We construct custom, secure products engineered from scratch to meet enterprise-level specifications.
          </p>
        </div>

        {/* STATS MATRIX */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4" data-reveal-stagger>
          {[
            { label: 'Customized Systems Deployed', value: '15+' },
            { label: 'Citizens Served Daily', value: '15M+' },
            { label: 'System Uptime Secured', value: '99.9%' },
            { label: 'On-Ground Support Hours', value: '24/7' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card p-8 text-center"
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
