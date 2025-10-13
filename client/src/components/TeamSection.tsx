import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const team = [
  {
    name: 'Qutub Ali Khan',
    role: 'CEO & Founder',
    initials: 'QK',
    bio: 'Visionary leader with 15+ years in software architecture and business strategy.',
  },
  {
    name: 'Abdullah Anis',
    role: 'CTO',
    initials: 'AA',
    bio: 'Full-stack expert specializing in scalable cloud architectures and AI integration.',
  },
  {
    name: 'Wasif Adeel',
    role: 'Lead Designer',
    initials: 'WA',
    bio: 'Award-winning UI/UX designer passionate about creating delightful user experiences.',
  },
  {
    name: 'Dawood Rehman',
    role: 'Senior AI/ML',
    initials: 'DR',
    bio: 'Machine learning researcher with expertise in deep learning and NLP systems.',
  },
  {
    name: 'David Kim',
    role: 'DevOps Lead',
    initials: 'DK',
    bio: 'Cloud infrastructure specialist with mastery in Kubernetes and automation.',
  },
  {
    name: 'Lisa Anderson',
    role: 'Mobile Architect',
    initials: 'LA',
    bio: 'Cross-platform mobile expert delivering high-performance native experiences.',
  },
  {
    name: 'Afzaal Ur Rehman',
    role: 'Security Engineer',
    initials: 'AR',
    bio: 'Cybersecurity specialist ensuring enterprise-grade protection and compliance.',
  },
  {
    name: 'Rachel Green',
    role: 'Product Manager',
    initials: 'RG',
    bio: 'Strategic product leader turning customer needs into innovative solutions.',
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
