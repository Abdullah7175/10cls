import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Calendar, Clock, Phone, Layers, Building, Mail, User, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

export function BookingDialog() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, setIsPending] = React.useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: 'eFiling & Digitalization',
    dateTime: '',
    notes: '',
  });

  React.useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-booking-modal', handleOpen);
    return () => {
      window.removeEventListener('open-booking-modal', handleOpen);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.dateTime) {
      toast({
        title: 'Missing Fields',
        description: 'Please fill in Name, Email, Phone, and select a meeting Date/Time.',
        variant: 'destructive',
      });
      return;
    }

    setIsPending(true);

    try {
      const formattedMessage = `[MEETING BOOKING REQUEST]
Phone Number: ${formData.phone}
Project Domain: ${formData.projectType}
Preferred Date & Time: ${formData.dateTime}

Additional Notes:
${formData.notes || 'None provided.'}`;

      const res = await apiRequest('POST', '/api/contact', {
        name: formData.name,
        email: formData.email,
        company: formData.company,
        message: formattedMessage,
      });

      const response = await res.json();

      if (response?.warning) {
        toast({
          title: 'Consultation Scheduled!',
          description: 'Your request was saved, but email notifications are currently offline. We will review your scheduled meeting and email/call you shortly!',
        });
      } else {
        toast({
          title: 'Consultation Scheduled!',
          description: 'Thank you! Your meeting request has been submitted. Our team will contact you to confirm the final slot.',
        });
      }

      setIsOpen(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        projectType: 'eFiling & Digitalization',
        dateTime: '',
        notes: '',
      });
    } catch (err: any) {
      const raw = typeof err?.message === 'string' ? err.message : '';
      const friendly = raw.includes('429')
        ? 'Too many requests. Please wait a few minutes and try again.'
        : 'Failed to schedule consultation. Please try again.';
      toast({
        title: 'Error',
        description: friendly,
        variant: 'destructive',
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-xl p-0 overflow-hidden border border-border bg-white rounded-2xl shadow-2xl">
        <div className="bg-primary/5 px-6 py-6 border-b border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 h-24 w-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <Calendar className="h-6 w-6 text-primary" />
              Book a Professional Consultation
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-light text-sm mt-1">
              Select your preferred date & time for a custom product blueprint & strategy meeting.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-primary" />
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-primary" />
                Business Email *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="email@company.com"
                className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-primary" />
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+92 300 1234567"
                className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>

            {/* Company / Org */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Building className="h-3.5 w-3.5 text-primary" />
                Company / Organization
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Organization name"
                className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Project Type */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-primary" />
                Project Domain
              </label>
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
              >
                <option value="eFiling & Digitalization">eFiling & Digitalization</option>
                <option value="Water Utility SCADA">Water Utility SCADA</option>
                <option value="Fleet Management & Logistics">Fleet Management & Logistics</option>
                <option value="Contractual Works Management">Contractual Works Management</option>
                <option value="Custom Enterprise Product">Custom Enterprise Product</option>
                <option value="Other Consulting Project">Other Consulting Project</option>
              </select>
            </div>

            {/* Preferred Date & Time */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" />
                Preferred Date & Time *
              </label>
              <input
                type="datetime-local"
                name="dateTime"
                required
                value={formData.dateTime}
                onChange={handleChange}
                className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
              Additional Notes / Specific Requirements
            </label>
            <textarea
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Tell us about any specific workflows, timelines, or local server requirements..."
              className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary/95 disabled:opacity-60 shadow-lg shadow-primary/20 mt-2"
          >
            {isPending ? 'Scheduling Meeting...' : 'Schedule Strategy Consultation'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
