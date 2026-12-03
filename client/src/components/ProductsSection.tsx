import { ArrowUpRight, MessageSquare, FileText, Video, FolderOpen, Heart } from 'lucide-react';

const products = [
  {
    icon: MessageSquare,
    name: 'Complaint Management System (CMS)',
    tagline: 'Citizen Complaint Tracking & Resolution Platform',
    description: 'Empower public institutions with a complete complaint management solution designed for transparency, accountability, and efficiency. Built with Laravel and MySQL, the system allows citizens to file, track, and resolve complaints seamlessly.',
    features: ['Real-time complaint tracking', 'Department-wise routing', 'Automated SMS/email notifications', 'SLA-based escalation system'],
  },
  {
    icon: FileText,
    name: 'Grievance Redressal Management System (GRMS)',
    tagline: 'Efficient Citizen Feedback & Grievance Handling',
    description: 'Built for KWSSIP (a division of KW&SC), this platform provides complete visibility into grievance handling — from submission to resolution — ensuring timely action and transparency across departments.',
    features: ['Complaint categorization & prioritization', 'Multi-department workflow', 'Automated status updates', 'Analytics dashboard for performance review'],
  },
  {
    icon: Video,
    name: 'Contractual Works Video Archiving Portal (CWVAP)',
    tagline: 'Centralized Video Storage & Playback for Contractual Works',
    description: 'A powerful React (Next.js) and PostgreSQL-based solution for video archiving and retrieval. Designed to handle high-definition surveillance footage securely and efficiently.',
    features: ['Scalable cloud storage', 'Secure video playback', 'Metadata tagging and search', 'Role-based access management'],
  },
  {
    icon: FolderOpen,
    name: 'Files Management Portal (FMP)',
    tagline: 'Document & File Control System',
    description: 'Simplify organizational file handling with our secure file management solution. Built on React (Next.js) and PostgreSQL with Nginx, it enables teams to manage, share, and track documents effortlessly.',
    features: ['Version control', 'Secure upload & access permissions', 'Advanced search & tagging', 'Real-time activity tracking'],
  },
  {
    icon: Heart,
    name: 'Health-CMS',
    tagline: 'Digital Health Content Management System',
    description: 'A dynamic and secure healthcare CMS designed for hospitals and health organizations. Built using React and PostgreSQL, it ensures seamless management of digital health content with data privacy in focus.',
    features: ['Content creation and publishing tools', 'Data visualization dashboards', 'Secure API for integration', 'HIPAA-compliant design'],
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
      'Compliance with international health data standards (HIPAA, GDPR)',
    ],
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="section-shell border-t border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Software Products</h2>
          <p className="section-copy">
            Innovative solutions designed to simplify operations, enhance transparency, and empower organizations through digital transformation.
          </p>
        </div>

        <div className="mt-16 space-y-6" data-reveal-stagger>
          {products.map((product, index) => (
            <article
              key={product.name}
              className={`esspl-card grid overflow-hidden md:grid-cols-2 ${
                index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
              data-reveal-item
              data-testid={`card-product-${product.name.toLowerCase()}`}
            >
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
                  <product.icon className="h-6 w-6" />
                </div>
                <p className="esspl-chip w-fit">{product.tagline}</p>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {product.name}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-8 inline-flex w-fit items-center gap-2 border-b border-primary pb-1 font-display text-sm font-bold uppercase tracking-[0.14em] text-primary"
                  data-testid={`button-learn-more-${product.name.toLowerCase()}`}
                >
                  Talk to us
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="border-t border-white/10 bg-primary/[0.04] p-7 sm:p-10 md:border-l md:border-t-0">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Key Features
                </div>
                <ul className="mt-5 space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
