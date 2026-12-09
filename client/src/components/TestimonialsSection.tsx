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
    content: 'The Hydrant Management Portal developed by 10cls has completely transformed how we monitor and manage hydrant operations across Karachi. With real-time tracking, automated reporting, and role-based access, our field teams are now more efficient than ever. The system is extremely secure and runs smoothly on our local server infrastructure — a major leap forward in our digital transformation.',
    rating: 5,
  },
  {
    name: 'Hameeda',
    role: 'Project Director IT, Karachi Water & Sewerage Corporation (KW&SC)',
    initials: 'HM',
    content: '10cls delivered a Customized Complaint Management Portal that revolutionized our citizen response operations. The system allows for rapid complaint tracking, SLA monitoring, and seamless coordination between departments. The portal has drastically improved our response times, proving that bespoke systems beat template-built ones every single time.',
    rating: 5,
  },
  {
    name: 'Engr. Syed Salahauddin',
    role: 'PD(IT), KWSSIP (A Project of KW&SC)',
    initials: 'SS',
    content: 'Our Grievance Redressal Management System for KWSSIP was delivered by 10cls with precision and speed. The custom-built platform provides complete visibility into grievance lifecycles and automated SLA escalations. It\'s a user-friendly solution that has streamlined feedback handling across multiple public divisions.',
    rating: 5,
  },
  {
    name: 'Mohammad Haris Khan',
    role: 'Executive Director, Sindh Municipal Infrastructure Initiative',
    initials: 'MHK',
    content: 'Implementing the SCADA telemetry systems with 10cls has saved our regional water utility significant hours of manual checking. The real-time flow dashboards and immediate SMS alerts keep our field operators informed of every pipe well anomaly before citizen complaints even start.',
    rating: 5,
  },
  {
    name: 'Brig. (Rtd.) Tariq Javed',
    role: 'Chief of Logistics, Indus Transport Logistics Pvt Ltd.',
    initials: 'TJ',
    content: '10cls customized a GPS-based fleet management platform exactly to our specifications. Unlike standard commercial packages that charge heavy subscription fees, we have our own database containing real-time coordinates, fuel telemetry, and geo-fenced routes running flawlessly. A complete game changer for Pakistan\'s logistics sector.',
    rating: 5,
  },
  {
    name: 'Dr. Farooq Shah',
    role: 'Chief Executive, National Medical Services Hub',
    initials: 'FS',
    content: 'We transitioned to 10cls\'s paperless eFiling system to coordinate internal transmittals and records across three major Karachi health centers. The reliability, security rights configuration, and simplicity of eFiling have saved thousands of staff hours, making auditing effortless.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-shell border-t border-border bg-slate-50/50">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-bold">
              Testimonials
            </span>
            <h2 className="section-title mt-2">Client Success Stories</h2>
            <p className="section-copy">What public administrators and private CEOs say about working with 10cls</p>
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
                    className="flex h-[380px] flex-col justify-between border border-border bg-card p-8 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:border-primary/20 hover:shadow-lg transition-all duration-300"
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

                    <div className="mt-6 flex items-center gap-4 border-t border-border pt-5">
                      <Avatar className="h-11 w-11 rounded-sm shrink-0">
                        <AvatarFallback className="rounded-sm bg-primary/10 font-mono text-sm text-primary border border-primary/20 font-bold">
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
              <CarouselPrevious className="static h-10 w-10 border border-border bg-card text-foreground hover:bg-primary/10 hover:text-primary rounded-xl translate-y-0" />
              <CarouselNext className="static h-10 w-10 border border-border bg-card text-foreground hover:bg-primary/10 hover:text-primary rounded-xl translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
