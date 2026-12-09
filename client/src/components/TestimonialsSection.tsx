import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Bhutto Illahi Baksh',
    role: 'Deputy Project Director, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'BIB',
    content: 'The Hydrant Management Portal developed by 10cls has completely transformed how we monitor and manage hydrant operations across Karachi. With real-time tracking, automated reporting, and role-based access, our field teams are now more efficient than ever. The system runs smoothly and securely, representing a major leap forward in our digital transformation.',
    rating: 5,
  },
  {
    name: 'Hameeda',
    role: 'Project Manager IT, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'H',
    content: '10cls delivered the Complaint Management Portal that revolutionized our citizen response operations. The system allows for streamlined complaint tracking, SLA monitoring, and seamless coordination between municipal departments. The portal has significantly improved our response time and public transparency.',
    rating: 5,
  },
  {
    name: 'Engr. Syed Salahauddin',
    role: 'PD(IT), KWSSIP (A Project of KW&SC)',
    initials: 'SS',
    content: 'Our Grievance Redressal Management System for KWSSIP was delivered by 10cls with precision and speed. The platform provides complete visibility into grievance lifecycles and automated escalation processes. It\'s an exceptionally user-friendly solution that has streamlined feedback handling across multiple town divisions.',
    rating: 5,
  },
  {
    name: 'Dr. Sarah Qutub',
    role: 'Project Director, Health-CMS Project',
    initials: 'SQ',
    content: 'The Health-CMS platform developed by 10cls has modernized our digital content operations. It simplifies patient-facing data visualizations, secure content publishing, and department-level performance monitoring with robust HIPAA-grade security features.',
    rating: 5,
  },
  {
    name: 'Ahmed Ali Siddique',
    role: 'CEO, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'AA',
    content: 'Their custom e-Filing and files management portals have drastically reduced paperwork, lag, and file loss across our administrative divisions. It has streamlined collaborative document approvals and improved inter-departmental workflows.',
    rating: 5,
  },
  {
    name: 'Faisal Qureshi',
    role: 'Director Operations, Logistics Pakistan',
    initials: 'FQ',
    content: 'The customized Fleet Management solution delivered by 10cls provides real-time GPS coordinates and route analytics for our distribution network. It has drastically improved transit tracking and fuel efficiency.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-shell border-t border-border bg-slate-50/50">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <h2 className="section-title">Client Success Stories</h2>
            <p className="section-copy">What our clients say about working with us</p>
          </div>
        </div>

        <div className="mt-14 relative" data-reveal-stagger>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={`${testimonial.name}-${index}`}
                  className="pl-4 basis-full md:basis-1/2 lg:basis-1/3"
                  data-reveal-item
                >
                  <article
                    className="flex h-[360px] flex-col justify-between border border-border bg-white p-8 rounded-xl shadow-sm hover:border-primary/20 transition-all duration-300 hover:shadow-md"
                    data-testid={`card-testimonial-${testimonial.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div>
                      <div className="mb-6 flex items-center gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="text-[14px] leading-relaxed text-muted-foreground italic font-light">
                        "{testimonial.content}"
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-4 border-t border-border/50 pt-5">
                      <Avatar className="h-11 w-11 rounded-full shrink-0">
                        <AvatarFallback className="rounded-full bg-primary/5 font-mono text-sm text-primary border border-primary/10">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="font-display text-sm font-bold text-foreground truncate">
                          {testimonial.name}
                        </div>
                        <div className="text-xs text-muted-foreground line-clamp-2 mt-0.5 leading-snug">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-8 flex justify-end gap-2 sm:absolute sm:-top-16 sm:right-0 sm:mt-0">
              <CarouselPrevious className="static h-10 w-10 border-border bg-white text-foreground hover:bg-primary/5 hover:text-primary rounded-lg shadow-sm translate-y-0 transition-all" />
              <CarouselNext className="static h-10 w-10 border-border bg-white text-foreground hover:bg-primary/5 hover:text-primary rounded-lg shadow-sm translate-y-0 transition-all" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
