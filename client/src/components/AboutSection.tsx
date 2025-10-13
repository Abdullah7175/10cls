import { Card } from '@/components/ui/card';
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
    <section id="about" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// About Us'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Leading IT & Software House in Pakistan
          </h2>
          <div className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed space-y-4">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {values.map((value, index) => (
            <Card
              key={index}
              className="p-8 hover-elevate active-elevate-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-mono text-lg font-semibold mb-2 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mb-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-mono text-2xl font-semibold text-foreground mb-6">
              Trusted by Leading Organizations
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our <strong className="text-foreground">software development company</strong> has successfully delivered projects for 
              <strong className="text-foreground"> Karachi Water & Sewerage Corporation (KW&SC)</strong> and other leading organizations. 
              We specialize in creating robust, scalable solutions that meet enterprise-level requirements.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              As a leading <strong className="text-foreground">IT company in Karachi</strong>, we combine technical expertise with 
              business acumen to deliver solutions that not only meet your current needs but also scale with your growth. 
              Our commitment to quality, innovation, and customer satisfaction makes us the preferred choice for 
              <strong className="text-foreground"> software development in Pakistan</strong>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Technologies Mastered', value: '25+' },
            { label: 'Countries Served', value: '10+' },
            { label: 'Code Commits', value: '50K+' },
            { label: 'Support Hours', value: '24/7' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-md border border-border bg-card/50 hover-elevate transition-all"
              data-testid={`stat-about-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="font-mono text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
