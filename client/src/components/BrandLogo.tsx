import { cn } from '@/lib/utils';

export type BrandLogoVariant = 'short' | 'long' | 'full';

const LOGO_SRC: Record<BrandLogoVariant, string> = {
  short: '/logos/short%20logo.png',
  long: '/logos/long%20logo.png',
  full: '/logos/full%20logo.png',
};

const LOGO_ALT: Record<BrandLogoVariant, string> = {
  short: '10cls',
  long: '10cls',
  full: '10cls — IT & Software House',
};

type BrandLogoProps = {
  variant: BrandLogoVariant;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

export function BrandLogo({ variant, className, imgClassName, priority = false }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center', className)}>
      <img
        src={LOGO_SRC[variant]}
        alt={LOGO_ALT[variant]}
        className={cn('h-full w-auto object-contain mix-blend-screen', imgClassName)}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        draggable={false}
      />
    </span>
  );
}
