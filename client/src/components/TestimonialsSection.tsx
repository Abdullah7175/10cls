import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Jennifer Smith',
    role: 'CEO, TechCorp',
    initials: 'JS',
    content: 'Working with 10cls transformed our business. Their AI solution increased our operational efficiency by 60% and the team was incredibly professional throughout.',
    rating: 5,
  },
  {
    name: 'Mark Wilson',
    role: 'CTO, FinanceHub',
    initials: 'MW',
    content: 'The mobile app they built exceeded all expectations. Beautiful design, flawless performance, and delivered ahead of schedule. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Lisa Chang',
    role: 'Founder, HealthPlus',
    initials: 'LC',
    content: 'Exceptional quality and attention to detail. 10cls understood our vision perfectly and delivered a HIPAA-compliant platform that our users love.',
    rating: 5,
  },
  {
    name: 'Robert Brown',
    role: 'VP Engineering, DataFlow',
    initials: 'RB',
    content: 'Their DevOps expertise helped us achieve 99.99% uptime. The automation pipelines they built saved us countless hours and significantly reduced errors.',
    rating: 5,
  },
  {
    name: 'Amanda Garcia',
    role: 'Product Lead, ShopNow',
    initials: 'AG',
    content: 'The e-commerce platform they developed is a game-changer. Our sales increased by 150% in the first quarter alone. Outstanding work!',
    rating: 5,
  },
  {
    name: 'Chris Lee',
    role: 'Director, InnovateCo',
    initials: 'CL',
    content: 'From initial consultation to final deployment, every step was handled with expertise. The custom software solution perfectly fits our unique needs.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// Testimonials'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Client Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            What our clients say about working with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate active-elevate-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-testimonial-${testimonial.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary font-mono text-sm">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-mono text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
