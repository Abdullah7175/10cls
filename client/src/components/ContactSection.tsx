import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { insertContactMessageSchema as insertContactSchema, type InsertContactMessage as InsertContact } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export function ContactSection() {
  const { toast } = useToast();
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const res = await apiRequest('POST', '/api/contact', data);
      return res.json();
    },
    onSuccess: (data) => {
      if (data.warning) {
        toast({
          title: 'Message Sent!',
          description: 'Your request was saved, but email notifications are currently offline. Our team will review your message shortly!',
        });
      } else {
        toast({
          title: 'Success!',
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
          <h2 className="section-title">Let's Build Something Amazing</h2>
          <p className="section-copy">
            Ready to transform your ideas into reality? Get in touch with our team
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]" data-reveal-stagger>
          <div className="border border-border bg-white p-6 sm:p-8 rounded-xl shadow-sm" data-reveal-item>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => contactMutation.mutate(data))} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground font-bold">Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Name" {...field} className="rounded-lg border-border bg-slate-50 text-foreground focus:bg-white" data-testid="input-name" />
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
                        <Input type="email" placeholder="abc@example.com" {...field} className="rounded-lg border-border bg-slate-50 text-foreground focus:bg-white" data-testid="input-email" />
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
                        <Input placeholder="Your Company" {...field} value={field.value || ''} className="rounded-lg border-border bg-slate-50 text-foreground focus:bg-white" data-testid="input-company" />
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
                        <Textarea placeholder="Tell us about your project..." className="min-h-32 resize-none rounded-lg border-border bg-slate-50 text-foreground focus:bg-white" {...field} data-testid="input-message" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full rounded-lg bg-primary py-3.5 font-display text-sm font-bold uppercase tracking-[0.16em] text-primary-foreground shadow-md shadow-primary/10 hover:bg-primary/95 transition-all disabled:opacity-60"
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </Form>
          </div>

          <div className="space-y-4" data-reveal-item>
            {[
              {
                icon: Mail,
                title: 'Email',
                subtitle: 'Send us an email anytime',
                content: (
                  <a href="mailto:info@10cls-corp.com" className="font-mono text-sm text-primary hover:underline" data-testid="link-email">
                    info@10cls-corp.com
                  </a>
                ),
              },
              {
                icon: Phone,
                title: 'Phone',
                subtitle: 'Direct Mobile & Whatsapp Support',
                content: (
                  <a href="tel:+923009286399" className="font-mono text-sm text-primary hover:underline" data-testid="link-phone">
                    +92 (300) 928-6399
                  </a>
                ),
              },
              {
                icon: MapPin,
                title: 'Office',
                subtitle: 'Visit our headquarters in Karachi',
                content: (
                  <p className="font-mono text-sm text-foreground leading-relaxed font-light">
                    Office # 201-205, KAVISH Crown Plaza,<br />
                    Main Shah re Faisal, Near BALOCH Fly Over,<br />
                    Karachi, Pakistan.
                  </p>
                ),
              },
            ].map((item) => (
              <div key={item.title} className="border border-border bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/10">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>
                    <div className="mt-2">{item.content}</div>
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
