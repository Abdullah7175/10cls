import { Card } from '@/components/ui/card';
import { 
  Globe, 
  Smartphone, 
  Brain, 
  Code, 
  Workflow, 
  Settings, 
  Palette, 
  Users,
  FlaskConical
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Custom web applications built with modern frameworks and cutting-edge technologies for optimal performance.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.',
  },
  {
    icon: Brain,
    title: 'AI/ML Solutions',
    description: 'Intelligent systems powered by machine learning and artificial intelligence to automate and optimize your business.',
  },
  {
    icon: Code,
    title: 'Custom Software',
    description: 'Tailored software solutions designed to meet your unique business requirements and workflows.',
  },
  {
    icon: Workflow,
    title: 'n8n Automation',
    description: 'Powerful workflow automation solutions using n8n to connect apps, automate processes, and streamline your business operations.',
  },
  {
    icon: Settings,
    title: 'DevOps & Automation',
    description: 'CI/CD pipelines, infrastructure as code, and automated deployment strategies for efficient development.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces designed with user experience at the forefront of every decision.',
  },
  {
    icon: FlaskConical,
    title: 'Research & Development',
    description: 'Cutting-edge R&D initiatives exploring emerging technologies, prototyping innovative solutions, and driving technological advancement.',
  },
  {
    icon: Users,
    title: 'IT Consulting',
    description: 'Comprehensive IT consulting services including infrastructure planning, system integration, and strategic technology guidance.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// Our Services'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            What We Do Best
          </h2>
          <div className="text-lg text-muted-foreground max-w-4xl mx-auto space-y-4">
            <p>
              Comprehensive IT and software solutions tailored to your business needs. We offer end-to-end 
              <strong className="text-foreground"> software development services</strong> including custom applications, 
              web development, mobile apps, AI/ML solutions, n8n automation, and IT consulting.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate active-elevate-2 transition-all duration-300 group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="mb-4 relative">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="absolute inset-0 bg-primary/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-mono text-lg font-semibold mb-2 text-foreground">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-mono text-2xl font-semibold text-foreground mb-6">
              Comprehensive Software Development Services
            </h3>
            <div className="text-base text-muted-foreground leading-relaxed space-y-4">
              <p>
                Our <strong className="text-foreground">custom software development</strong> services use modern frameworks like Laravel and React 
                to create tailored business applications. We deliver <strong className="text-foreground">responsive web development</strong> 
                solutions with optimal performance and <strong className="text-foreground">mobile app development</strong> for iOS and Android platforms.
              </p>
              <p>
                Our <strong className="text-foreground">AI & Machine Learning</strong> solutions provide intelligent automation systems and data-driven insights. 
                <strong className="text-foreground"> n8n workflow automation</strong> streamlines business processes, while our 
                <strong className="text-foreground"> Research & Development</strong> initiatives explore emerging technologies and prototype innovative solutions.
              </p>
              <p>
                Complete your digital transformation with our <strong className="text-foreground">IT consulting services</strong>, 
                offering strategic technology guidance, infrastructure planning, and system integration to ensure your business 
                stays competitive in the digital landscape.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
