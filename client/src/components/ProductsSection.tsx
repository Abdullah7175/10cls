import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageSquare, FileText, Video, FolderOpen, Heart } from 'lucide-react';

const products = [
  {
    icon: MessageSquare,
    name: 'Complaint Management System (CMS)',
    tagline: 'Citizen Complaint Tracking & Resolution Platform',
    description: 'Empower public institutions with a complete complaint management solution designed for transparency, accountability, and efficiency. Built with Laravel and MySQL, the system allows citizens to file, track, and resolve complaints seamlessly.',
    features: ['Real-time complaint tracking', 'Department-wise routing', 'Automated SMS/email notifications', 'SLA-based escalation system'],
    color: 'from-primary/20 to-primary/5',
  },
  {
    icon: FileText,
    name: 'Grievance Redressal Management System (GRMS)',
    tagline: 'Efficient Citizen Feedback & Grievance Handling',
    description: 'Built for KWSSIP (a division of KW&SC), this platform provides complete visibility into grievance handling — from submission to resolution — ensuring timely action and transparency across departments.',
    features: ['Complaint categorization & prioritization', 'Multi-department workflow', 'Automated status updates', 'Analytics dashboard for performance review'],
    color: 'from-accent/20 to-accent/5',
  },
  {
    icon: Video,
    name: 'Contractual Works Video Archiving Portal (CWVAP)',
    tagline: 'Centralized Video Storage & Playback for Contractual Works',
    description: 'A powerful React (Next.js) and PostgreSQL-based solution for video archiving and retrieval. Designed to handle high-definition surveillance footage securely and efficiently.',
    features: ['Scalable cloud storage', 'Secure video playback', 'Metadata tagging and search', 'Role-based access management'],
    color: 'from-chart-3/20 to-chart-3/5',
  },
  {
    icon: FolderOpen,
    name: 'Files Management Portal (FMP)',
    tagline: 'Document & File Control System',
    description: 'Simplify organizational file handling with our secure file management solution. Built on React (Next.js) and PostgreSQL with Nginx, it enables teams to manage, share, and track documents effortlessly.',
    features: ['Version control', 'Secure upload & access permissions', 'Advanced search & tagging', 'Real-time activity tracking'],
    color: 'from-primary/20 to-primary/5',
  },
  {
    icon: Heart,
    name: 'Health-CMS',
    tagline: 'Digital Health Content Management System',
    description: 'A dynamic and secure healthcare CMS designed for hospitals and health organizations. Built using React and PostgreSQL, it ensures seamless management of digital health content with data privacy in focus.',
    features: ['Content creation and publishing tools', 'Data visualization dashboards', 'Secure API for integration', 'HIPAA-compliant design'],
    color: 'from-accent/20 to-accent/5',
  },
  {
    icon: FileText,
    name: 'Universal Medical Records',
    tagline: 'A Unified Patient Record Platform',
    description: 'A comprehensive digital platform that centralizes patient records across hospitals and clinics. Built with Next.js and PostgreSQL, it enables healthcare providers to access, share, and update medical data securely and efficiently.',
    features: [
      'Centralized patient data management',
      'Secure data sharing across hospitals',
      'Advanced search and analytics tools',
      'Compliance with international health data standards (HIPAA, GDPR)'
    ],
    color: 'from-blue-500/20 to-blue-500/5',
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="relative py-24 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-3 py-1 border border-primary/30 rounded-md bg-primary/5">
              {'// Our Products'}
            </span>
          </div>
          <h2 className="font-mono text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Software Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Innovative solutions designed to simplify operations, enhance transparency, and empower organizations through digital transformation.
          </p>
        </div>

        <div className="space-y-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
              data-testid={`card-product-${product.name.toLowerCase()}`}
            >
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div className="flex flex-col justify-center">
                  <div className="mb-6">
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${product.color} flex items-center justify-center mb-4`}>
                      <product.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-mono text-2xl font-bold text-foreground mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-primary mb-4">{product.tagline}</p>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {product.description}
                    </p>
                  </div>
                  <Button className="w-fit font-mono group" data-testid={`button-learn-more-${product.name.toLowerCase()}`}>
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                
                <div className="flex items-center">
                  <div className="w-full space-y-3">
                    <div className="font-mono text-sm text-muted-foreground mb-4">Key Features:</div>
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-md bg-background/50 border border-border/50"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
