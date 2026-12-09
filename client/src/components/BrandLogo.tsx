import { cn } from '@/lib/utils';

type BrandLogoProps = {
  className?: string;
  variant?: 'short' | 'long' | 'full'; // compatibility with existing imports
  priority?: boolean; // compatibility with existing imports
};

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <span
      className={cn(
        'font-display text-xl sm:text-2xl font-black tracking-tighter select-none flex items-center',
        className
      )}
    >
      <span className="text-primary font-mono font-medium">&lt;</span>
      <span className="text-foreground font-black">10cls</span>
      <span className="text-primary font-mono font-medium">/&gt;</span>
    </span>
  );
}
