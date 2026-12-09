import { cn } from '@/lib/utils';

export type BrandLogoVariant = 'short' | 'long' | 'full';

type BrandLogoProps = {
  variant: BrandLogoVariant;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

export function BrandLogo({ variant, className }: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span className="font-mono text-xl sm:text-2xl font-black tracking-tighter flex items-center">
        <span className="text-primary font-bold">&lt;</span>
        <span className="text-foreground font-black">10cls</span>
        <span className="text-primary font-bold">/&gt;</span>
      </span>
      {variant !== 'short' && (
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground border-l border-border pl-2.5 leading-none h-4 flex items-center">
          IT &amp; Software House
        </span>
      )}
    </div>
  );
}
