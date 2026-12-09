import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Linkedin } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';

type TeamMember = {
  name: string;
  role: string;
  initials: string;
  bio: string;
  image?: string;
};

const team: TeamMember[] = [
  {
    name: 'Qutub Ali Khan',
    role: 'CEO & Founder',
    initials: 'QK',
    image: '/team/qutub-ali-khan.jpg',
    bio: 'Visionary leader with 15+ years in software architecture and business strategy.',
  },
  {
    name: 'Abdullah Anis',
    role: 'CITO & Founder',
    initials: 'AA',
    image: '/team/abdullah-anis.jpg',
    bio: 'Chief Information Technology Officer overseeing all technical operations and strategic technology decisions.',
  },
  {
    name: 'Abdul Wasif Adeel',
    role: 'Director Projects',
    initials: 'AWA',
    image: '/team/abdul-wasif.jpg',
    bio: 'Director Projects responsible for managing the company\'s projects and ensuring the projects are completed on time and within budget.',
  },
  {
    name: 'Aadil Panhwar',
    role: 'Operational Head',
    initials: 'AP',
    image: '/team/aadil.jpg',
    bio: 'Operational Head responsible for managing the company\'s operations and ensuring the operations are completed on time and within budget.',
  },
  {
    name: 'Afzaal Rahman',
    role: 'Senior Security Officer',
    initials: 'AR',
    bio: 'Senior Security Officer managing Security operations.',
  },
  {
    name: 'Dawood Rehman',
    role: 'AI Engineer',
    initials: 'DR',
    image: '/team/dawood.jpg',
    bio: 'AI Engineer responsible for developing intelligent systems, optimizing neural networks, and applying machine learning to solve real-world business challenges.',
  },
  {
    name: 'Azfar Riaz',
    role: 'Full-stack Developer',
    initials: 'AR',
    image: '/team/azfar.jpg',
    bio: 'Full-stack developer with expertise in building high-performance applications and ensuring seamless integration across frontend and backend systems.',
  },
];

export function TeamSection() {
  return (
    <section id="team" className="section-shell border-t border-border bg-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-bold">
              Our Leadership
            </span>
            <h2 className="section-title mt-2">Meet the Experts</h2>
            <p className="section-copy">
              Talented systems analysts and product engineers united by a passion for building exceptional software.
            </p>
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
              {team.map((member) => (
                <CarouselItem
                  key={member.name}
                  className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                  data-reveal-item
                >
                  <article
                    className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 h-[340px] flex flex-col justify-center items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.01)] transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
                    data-testid={`card-team-${member.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {/* Normal State View */}
                    <div className="flex flex-col items-center justify-center transition-all duration-500 group-hover:scale-95 group-hover:opacity-10">
                      <Avatar className="h-24 w-24 border border-primary/20 transition-transform duration-500 group-hover:scale-105">
                        {member.image ? (
                          <AvatarImage
                            src={member.image}
                            alt={`${member.name} - ${member.role}`}
                            className="object-cover"
                          />
                        ) : null}
                        <AvatarFallback className="bg-primary/10 font-mono text-lg text-primary border border-primary/10 font-bold">
                          {member.initials}
                        </AvatarFallback>
                      </Avatar>

                      <h3 className="mt-5 font-display text-xl font-bold text-foreground transition-colors">
                        {member.name}
                      </h3>
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-primary font-bold">
                        {member.role}
                      </p>
                    </div>

                    {/* Interactive Hover Reveal Panel */}
                    <div
                      className="absolute inset-0 bg-slate-50/98 p-6 flex flex-col justify-between opacity-0 translate-y-4 pointer-events-none group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 rounded-xl"
                      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    >
                      <div className="flex-1 flex flex-col items-center justify-center">
                        <h4 className="font-display text-lg font-bold text-foreground mb-1">
                          {member.name}
                        </h4>
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary font-bold mb-4">
                          {member.role}
                        </p>
                        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-5 font-light">
                          {member.bio}
                        </p>
                      </div>
                      <div className="mt-4 border-t border-border pt-4 flex justify-center">
                        <button
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground shadow-sm"
                          data-testid={`button-linkedin-${member.initials}`}
                          aria-label={`${member.name} LinkedIn Profile`}
                        >
                          <Linkedin className="h-4 w-4" />
                        </button>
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
