import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    <section id="team" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// Our Team'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Meet the Experts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Talented individuals united by a passion for building exceptional software
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate active-elevate-2 transition-all duration-300 text-center group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-team-${member.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-4 flex justify-center">
                <Avatar className="h-24 w-24 border-2 border-primary/20">
                  {member.image ? (
                    <AvatarImage
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      className="object-cover"
                    />
                  ) : null}
                  <AvatarFallback className="bg-primary/10 text-primary font-mono text-lg">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <h3 className="font-mono text-lg font-semibold mb-1 text-foreground">
                {member.name}
              </h3>
              <p className="text-sm text-primary mb-3">{member.role}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {member.bio}
              </p>

              <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" className="h-8 w-8" data-testid={`button-linkedin-${member.initials}`}>
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8" data-testid={`button-github-${member.initials}`}>
                  <Github className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8" data-testid={`button-twitter-${member.initials}`}>
                  <Twitter className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
