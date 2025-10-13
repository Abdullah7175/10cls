import { Card } from '@/components/ui/card';

export function SEOContentSection() {
  return (
    <section className="relative py-16 bg-card/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-8 md:p-12">
          <div className="prose prose-slate max-w-none">
            <h1 className="font-mono text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Leading IT & Software House in Pakistan
            </h1>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                <strong className="text-foreground">10cls</strong> is a Karachi-based IT and software company specializing in 
                <strong className="text-foreground"> custom software solutions</strong>, 
                <strong className="text-foreground"> web development</strong>, 
                <strong className="text-foreground"> mobile app development</strong>, 
                <strong className="text-foreground"> AI & ML solutions</strong>, 
                <strong className="text-foreground"> n8n automation</strong>, and 
                <strong className="text-foreground"> digital transformation</strong> for enterprises across Pakistan and beyond.
              </p>

              <h2 className="font-mono text-2xl font-semibold text-foreground mt-8 mb-4">
                Our Expertise in IT & Software Development
              </h2>
              
              <p>
                As a premier <strong className="text-foreground">software house in Pakistan</strong>, we deliver comprehensive 
                <strong className="text-foreground"> IT consulting services</strong> and cutting-edge 
                <strong className="text-foreground"> software development solutions</strong>. Our team of expert developers, 
                designers, and IT consultants work together to create innovative technology solutions that drive business growth.
              </p>

              <h3 className="font-mono text-xl font-semibold text-foreground mt-6 mb-3">
                Comprehensive Software Development Services
              </h3>
              
              <p>
                We offer end-to-end <strong className="text-foreground">software development services</strong> including:
              </p>
              
              <ul className="list-disc pl-6 space-y-2">
                <li><a href="#services" className="text-primary hover:text-primary/80 transition-colors"><strong className="text-foreground">Custom Software Development</strong></a> - Tailored business applications using Laravel, React, and modern frameworks</li>
                <li><a href="#services" className="text-primary hover:text-primary/80 transition-colors"><strong className="text-foreground">Web Development</strong></a> - Responsive websites and web applications with optimal performance</li>
                <li><a href="#services" className="text-primary hover:text-primary/80 transition-colors"><strong className="text-foreground">Mobile App Development</strong></a> - Native iOS and Android applications with cross-platform solutions</li>
                <li><a href="#services" className="text-primary hover:text-primary/80 transition-colors"><strong className="text-foreground">AI & Machine Learning</strong></a> - Intelligent automation systems and data-driven solutions</li>
                <li><a href="#services" className="text-primary hover:text-primary/80 transition-colors"><strong className="text-foreground">n8n Workflow Automation</strong></a> - Streamline business processes with powerful automation tools</li>
                <li><a href="#services" className="text-primary hover:text-primary/80 transition-colors"><strong className="text-foreground">Research & Development</strong></a> - Exploring emerging technologies and prototyping innovative solutions</li>
                <li><a href="#services" className="text-primary hover:text-primary/80 transition-colors"><strong className="text-foreground">IT Consulting</strong></a> - Strategic technology guidance and infrastructure planning</li>
              </ul>

              <h3 className="font-mono text-xl font-semibold text-foreground mt-6 mb-3">
                Trusted by Leading Organizations
              </h3>
              
              <p>
                Our <strong className="text-foreground">software development company</strong> has successfully delivered projects for 
                <strong className="text-foreground"> Karachi Water & Sewerage Corporation (KW&SC)</strong> and other leading organizations. 
                <a href="#testimonials" className="text-primary hover:text-primary/80 transition-colors">See what our clients say about our work</a> - 
                we specialize in creating robust, scalable solutions that meet enterprise-level requirements.
              </p>

              <h3 className="font-mono text-xl font-semibold text-foreground mt-6 mb-3">
                Why Choose 10cls for Your IT & Software Needs?
              </h3>
              
              <p>
                As a leading <strong className="text-foreground">IT company in Karachi</strong>, we combine technical expertise with 
                business acumen to deliver solutions that not only meet your current needs but also scale with your growth. 
                <a href="#team" className="text-primary hover:text-primary/80 transition-colors">Meet our expert team</a> and 
                <a href="#portfolio" className="text-primary hover:text-primary/80 transition-colors">explore our portfolio</a> - 
                our commitment to quality, innovation, and customer satisfaction makes us the preferred choice for 
                <strong className="text-foreground"> software development in Pakistan</strong>.
              </p>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mt-8">
                <h4 className="font-mono text-lg font-semibold text-primary mb-3">
                  Ready to Transform Your Business?
                </h4>
                <p className="text-muted-foreground">
                  <a href="#contact" className="text-primary hover:text-primary/80 transition-colors">Contact our team of expert developers and IT consultants today</a>. We're here to help you leverage 
                  technology for business success with our comprehensive 
                  <strong className="text-foreground"> software development and IT consulting services</strong>.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
