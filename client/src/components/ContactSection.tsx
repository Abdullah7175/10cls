import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertContactMessageSchema, type InsertContactMessage } from '@shared/schema';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Mail, MapPin, Phone } from 'lucide-react';

export function ContactSection() {
  const { toast } = useToast();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      const res = await apiRequest('POST', '/api/contact', data);
      return (await res.json()) as {
        success?: boolean;
        warning?: string;
        message?: string;
      };
    },
    onSuccess: (response) => {
      if (response?.warning) {
        toast({
          title: 'Message Received',
          description: 'Your message was saved, but email notifications are not configured. We will review your message and respond soon.',
        });
      } else {
        toast({
          title: 'Message Sent!',
          description: 'Thank you for contacting us. We\'ll get back to you soon.',
        });
      }
      form.reset();
    },
    onError: (error: any) => {
      const raw = typeof error?.message === 'string' ? error.message : '';
      const friendly = raw.includes('429')
        ? 'Too many requests. Please wait a few minutes and try again.'
        : 'Failed to send message. Please try again.';
      toast({
        title: 'Error',
        description: friendly,
        variant: 'destructive',
      });
    },
  });

  return (
    <section id="contact" className="section-shell border-t border-border bg-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-bold">
            Get In Touch
          </span>
          <h2 className="section-title mt-2">Let's Build Something Amazing</h2>
          <p className="section-copy">
            Ready to transform your operations? Contact our team for a tailored software blueprint.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]" data-reveal-stagger>
          <div className="border border-border bg-card p-6 sm:p-8 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.01)]" data-reveal-item>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => contactMutation.mutate(data))} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground font-bold">Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your name" {...field} className="rounded-xl border-border bg-white text-foreground focus-visible:ring-primary/20" data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground font-bold">Email *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your.email@example.com" {...field} className="rounded-xl border-border bg-white text-foreground focus-visible:ring-primary/20" data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground font-bold">Company (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Company/Organization" {...field} value={field.value || ''} className="rounded-xl border-border bg-white text-foreground focus-visible:ring-primary/20" data-testid="input-company" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground font-bold">Message *</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about your requirements, project timeline, or operational goals..." className="min-h-32 resize-none rounded-xl border-border bg-white text-foreground focus-visible:ring-primary/20" {...field} data-testid="input-message" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="btn-heat w-full rounded-xl px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] disabled:opacity-60 bg-primary text-primary-foreground hover:bg-primary/95 transition-all duration-300"
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </Form>
          </div>

          <div className="space-y-4" data-reveal-item>
            {[
              {
                icon: Mail,
                title: 'Email Us',
                subtitle: 'Response within 24 hours',
                content: (
                  <a href="mailto:info@10cls-corp.com" className="font-mono text-sm text-primary hover:underline font-bold" data-testid="link-email">
                    info@10cls-corp.com
                  </a>
                ),
              },
              {
                icon: Phone,
                title: 'Call Direct (Sir Qutub)',
                subtitle: 'Available for consultations',
                content: (
                  <a href="tel:+923009286399" className="font-mono text-sm text-primary hover:underline font-bold" data-testid="link-phone">
                    +92-300-9286399
                  </a>
                ),
              },
              {
                icon: MapPin,
                title: 'Office Address',
                subtitle: 'Visit our headquarters in Karachi',
                content: (
                  <p className="font-display text-sm text-foreground leading-relaxed font-normal">
                    Office # 201-205, KAVISH Crown Plaza,<br />
                    Main Shah re Faisal, Near BALOCH Fly Over,<br />
                    Karachi, Pakistan.
                  </p>
                ),
              },
            ].map((item) => (
              <div key={item.title} className="border border-border bg-card p-6 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:shadow-md transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
                    <div className="mt-3">{item.content}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
