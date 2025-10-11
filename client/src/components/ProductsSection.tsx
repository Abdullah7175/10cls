import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Box, Zap, Shield } from 'lucide-react';

const products = [
  {
    icon: Box,
    name: 'CodeFlow',
    tagline: 'Project Management for Developers',
    description: 'Streamline your development workflow with intelligent task management, code review automation, and team collaboration tools built specifically for software teams.',
    features: ['Automated code reviews', 'Sprint planning', 'Time tracking', 'Git integration'],
    color: 'from-primary/20 to-primary/5',
  },
  {
    icon: Zap,
    name: 'DataPulse',
    tagline: 'Real-time Analytics Platform',
    description: 'Transform raw data into actionable insights with our powerful analytics engine. Real-time dashboards, predictive analytics, and custom reporting at your fingertips.',
    features: ['Real-time dashboards', 'Predictive analytics', 'Custom reports', 'API access'],
    color: 'from-accent/20 to-accent/5',
  },
  {
    icon: Shield,
    name: 'SecureVault',
    tagline: 'Enterprise Security Suite',
    description: 'Comprehensive security solution featuring encryption, access control, audit logging, and compliance management to protect your sensitive business data.',
    features: ['End-to-end encryption', 'Access control', 'Audit logs', 'Compliance tools'],
    color: 'from-chart-3/20 to-chart-3/5',
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="relative py-24 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// Our Products'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Software Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Innovative SaaS solutions designed to solve real business challenges
          </p>
        </div>

        <div className="space-y-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
              data-testid={`card-product-${product.name.toLowerCase()}`}
            >
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div className="flex flex-col justify-center">
                  <div className="mb-6">
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${product.color} flex items-center justify-center mb-4`}>
                      <product.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-mono text-2xl font-bold text-foreground mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-primary mb-4">{product.tagline}</p>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {product.description}
                    </p>
                  </div>
                  <Button className="w-fit font-mono group" data-testid={`button-learn-more-${product.name.toLowerCase()}`}>
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                
                <div className="flex items-center">
                  <div className="w-full space-y-3">
                    <div className="font-mono text-sm text-muted-foreground mb-4">Key Features:</div>
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-md bg-background/50 border border-border/50"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
