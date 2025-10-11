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
            Who We Are
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            10cls is a forward-thinking software house dedicated to building exceptional digital experiences. 
            With a team of passionate developers, designers, and strategists, we transform complex challenges 
            into elegant software solutions.
          </p>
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
