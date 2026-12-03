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
  { name: 'React', Icon: SiReact },
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'Vue.js', Icon: SiVuedotjs },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'Python', Icon: SiPython },
  { name: 'Go', Icon: SiGo },
  { name: 'Rust', Icon: SiRust },
  { name: 'Flutter', Icon: SiFlutter },
  { name: 'Swift', Icon: SiSwift },
  { name: 'PostgreSQL', Icon: SiPostgresql },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Redis', Icon: SiRedis },
  { name: 'GraphQL', Icon: SiGraphql },
  { name: 'AWS', Icon: SiAmazon },
  { name: 'Docker', Icon: SiDocker },
  { name: 'Kubernetes', Icon: SiKubernetes },
  { name: 'TensorFlow', Icon: SiTensorflow },
  { name: 'Jenkins', Icon: SiJenkins },
  { name: 'GitHub Actions', Icon: SiGithubactions },
];

export function TechStackSection() {
  const marquee = [...techStack, ...techStack];

  return (
    <section id="tech-stack" className="section-shell border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Technologies We Use</h2>
          <p className="section-copy">
            Cutting-edge tools and frameworks powering our solutions
          </p>
        </div>
      </div>

      <div className="relative mt-12 border-y border-white/10 bg-primary/[0.03] py-6" data-reveal>
        <div className="marquee-track gap-10 px-6">
          {marquee.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-3 whitespace-nowrap"
              data-testid={index < techStack.length ? `tech-${tech.name.toLowerCase().replace(/\./g, '')}` : undefined}
            >
              <tech.Icon className="h-6 w-6 text-primary" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
