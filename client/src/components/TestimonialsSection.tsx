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
    <section id="testimonials" className="section-shell border-t border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Client Success Stories</h2>
          <p className="section-copy">What our clients say about working with us</p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-reveal-stagger>
          {testimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.name}-${index}`}
              className="flex h-full flex-col border border-white/10 bg-[#070a0f] p-6"
              data-reveal-item
              data-testid={`card-testimonial-${testimonial.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-4 flex items-center gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">"{testimonial.content}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <Avatar className="h-10 w-10 rounded-sm">
                  <AvatarFallback className="rounded-sm bg-primary/15 font-mono text-sm text-primary">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-display text-sm font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
