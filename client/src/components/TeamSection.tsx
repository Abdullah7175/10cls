import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Github, Linkedin, Twitter } from 'lucide-react';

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
    <section id="team" className="section-shell border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Meet the Experts</h2>
          <p className="section-copy">
            Talented individuals united by a passion for building exceptional software
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-reveal-stagger>
          {team.map((member) => (
            <article
              key={member.name}
              className="group border border-white/10 bg-[#070a0f] p-6 transition-colors hover:border-primary/40"
              data-reveal-item
              data-testid={`card-team-${member.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Avatar className="mb-5 h-20 w-20 rounded-sm border border-primary/30">
                {member.image ? (
                  <AvatarImage
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    className="rounded-sm object-cover"
                  />
                ) : null}
                <AvatarFallback className="rounded-sm bg-primary/15 font-mono text-primary">
                  {member.initials}
                </AvatarFallback>
              </Avatar>

              <h3 className="font-display text-xl font-bold text-foreground">{member.name}</h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>

              <div className="mt-5 flex items-center gap-2">
                <button className="text-muted-foreground transition-colors hover:text-primary" data-testid={`button-linkedin-${member.initials}`}>
                  <Linkedin className="h-4 w-4" />
                </button>
                <button className="text-muted-foreground transition-colors hover:text-primary" data-testid={`button-github-${member.initials}`}>
                  <Github className="h-4 w-4" />
                </button>
                <button className="text-muted-foreground transition-colors hover:text-primary" data-testid={`button-twitter-${member.initials}`}>
                  <Twitter className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
