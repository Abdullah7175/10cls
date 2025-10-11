import { 
  SiReact, 
  SiNodedotjs, 
  SiPython, 
  SiTypescript, 
  SiDocker, 
  SiKubernetes,
  SiAmazon,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiTensorflow,
  SiGraphql,
  SiNextdotjs,
  SiVuedotjs,
  SiFlutter,
  SiSwift,
  SiGo,
  SiRust,
  SiJenkins,
  SiGithubactions,
} from 'react-icons/si';

const techStack = [
  { name: 'React', Icon: SiReact, category: 'Frontend' },
  { name: 'Next.js', Icon: SiNextdotjs, category: 'Frontend' },
  { name: 'Vue.js', Icon: SiVuedotjs, category: 'Frontend' },
  { name: 'TypeScript', Icon: SiTypescript, category: 'Frontend' },
  { name: 'Node.js', Icon: SiNodedotjs, category: 'Backend' },
  { name: 'Python', Icon: SiPython, category: 'Backend' },
  { name: 'Go', Icon: SiGo, category: 'Backend' },
  { name: 'Rust', Icon: SiRust, category: 'Backend' },
  { name: 'Flutter', Icon: SiFlutter, category: 'Mobile' },
  { name: 'Swift', Icon: SiSwift, category: 'Mobile' },
  { name: 'PostgreSQL', Icon: SiPostgresql, category: 'Database' },
  { name: 'MongoDB', Icon: SiMongodb, category: 'Database' },
  { name: 'Redis', Icon: SiRedis, category: 'Database' },
  { name: 'GraphQL', Icon: SiGraphql, category: 'API' },
  { name: 'AWS', Icon: SiAmazon, category: 'Cloud' },
  { name: 'Docker', Icon: SiDocker, category: 'Cloud' },
  { name: 'Kubernetes', Icon: SiKubernetes, category: 'Cloud' },
  { name: 'TensorFlow', Icon: SiTensorflow, category: 'AI/ML' },
  { name: 'Jenkins', Icon: SiJenkins, category: 'DevOps' },
  { name: 'GitHub Actions', Icon: SiGithubactions, category: 'DevOps' },
];

export function TechStackSection() {
  const categories = Array.from(new Set(techStack.map(tech => tech.category)));

  return (
    <section id="tech-stack" className="relative py-24 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// Tech Stack'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Technologies We Use
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge tools and frameworks powering our solutions
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category, catIndex) => (
            <div key={category} className="animate-fade-in-up" style={{ animationDelay: `${catIndex * 0.1}s` }}>
              <h3 className="font-mono text-lg font-semibold text-foreground mb-6 text-center">
                {category}
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-8">
                {techStack
                  .filter(tech => tech.category === category)
                  .map((tech, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-3 p-4 rounded-md hover-elevate active-elevate-2 transition-all group cursor-pointer"
                      data-testid={`tech-${tech.name.toLowerCase().replace(/\./g, '')}`}
                    >
                      <tech.Icon className="h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="text-sm font-mono text-muted-foreground group-hover:text-foreground transition-colors">
                        {tech.name}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
