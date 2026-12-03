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
    <section id="contact" className="section-shell border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div data-reveal>
          <h2 className="section-title">Let's Build Something Amazing</h2>
          <p className="section-copy">
            Ready to transform your ideas into reality? Get in touch with our team
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]" data-reveal-stagger>
          <div className="border border-white/10 bg-[#070a0f] p-6 sm:p-8" data-reveal-item>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => contactMutation.mutate(data))} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em]">Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Name" {...field} className="rounded-sm border-white/15 bg-black/20" data-testid="input-name" />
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
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em]">Email *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="abc@example.com" {...field} className="rounded-sm border-white/15 bg-black/20" data-testid="input-email" />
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
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em]">Company (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Company" {...field} value={field.value || ''} className="rounded-sm border-white/15 bg-black/20" data-testid="input-company" />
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
                      <FormLabel className="font-mono text-[11px] uppercase tracking-[0.18em]">Message *</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about your project..." className="min-h-32 resize-none rounded-sm border-white/15 bg-black/20" {...field} data-testid="input-message" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="btn-heat w-full rounded-sm px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.16em] disabled:opacity-60"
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
                subtitle: 'Mon-Fri 9AM-6PM EST',
                content: (
                  <a href="tel:021-34330889" className="font-mono text-sm text-primary hover:underline" data-testid="link-phone">
                    +92 (021) 3-433-0889
                  </a>
                ),
              },
              {
                icon: MapPin,
                title: 'Office',
                subtitle: 'Visit our headquarters',
                content: (
                  <p className="font-mono text-sm text-foreground">
                    Kavish Crown Plaza, Suite 201<br />
                    Karachi, PK.
                  </p>
                ),
              },
            ].map((item) => (
              <div key={item.title} className="border border-white/10 bg-[#070a0f] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary text-primary-foreground">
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
