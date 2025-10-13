import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Bhutto Illahi Baksh',
    role: 'Deputy Project Director, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'BIB',
    content: 'The Hydrant Management Portal developed by 10cls has completely transformed how we monitor and manage hydrant operations across Karachi. With real-time tracking, automated reporting, and role-based access, our field teams are now more efficient than ever. The Laravel-based system with a MySQL backend runs smoothly on our XAMPP infrastructure — a major leap forward in our digital transformation.',
    rating: 5,
  },
  {
    name: 'Faisal Qureshi',
    role: 'Project Director IT, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'FQ',
    content: '10cls delivered the Complaint Management Portal that revolutionized our citizen response operations. Built on Laravel with a MySQL backend, the system allows for complaint tracking, SLA monitoring, and seamless coordination between departments. The portal has improved our response time and transparency, greatly enhancing public trust.',
    rating: 5,
  },
  {
    name: 'Engr. Syed Salahauddin',
    role: 'PD(IT), KWSSIP (A Project of KW&SC)',
    initials: 'SS',
    content: 'Our Grievance Redressal Management System for KWSSIP was delivered by 10cls with precision and speed. The Laravel-powered platform provides complete visibility into grievance lifecycles and automated escalation processes. It\'s a user-friendly solution that has streamlined feedback handling across departments.',
    rating: 5,
  },
  {
    name: 'Ahmed Ali Siddique',
    role: 'CEO, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'AA',
    content: 'The Video Archiving Portal built by 10cls has been a game-changer for our security and monitoring operations. Developed using Next.js and PostgreSQL with Nginx as the web server, it offers secure, scalable video storage and smooth playback. We can now access and manage large video archives efficiently from anywhere.',
    rating: 5,
  },
  {
    name: 'Ahmed Ali Siddique',
    role: 'CEO, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'AA',
    content: 'Managing thousands of internal documents was once a challenge — until 10cls delivered our Files Management Portal. Built on React (Next.js) with PostgreSQL and Nginx, the system provides version control, access management, and secure cloud integration. It has drastically reduced file loss and improved team collaboration.',
    rating: 5,
  },
  {
    name: 'Dr. Sarah Qutub',
    role: 'Project Director, Health-CMS Project',
    initials: 'SQ',
    content: 'Our Health-CMS platform, developed by 10cls, is an outstanding example of digital healthcare transformation. Using React with PostgreSQL, they delivered a dynamic and responsive content management system tailored for health organizations. The platform simplifies data visualization, content publishing, and performance monitoring with HIPAA-grade security.',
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
