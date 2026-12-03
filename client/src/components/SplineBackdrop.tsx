import { lazy, Suspense } from 'react';

type SplineBackdropProps = {
  className?: string;
};

const Spline = lazy(() => import('@splinetool/react-spline'));

export function SplineBackdrop({ className }: SplineBackdropProps) {
  return (
    <div className={className}>
      <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-primary/10 via-background to-accent/10" />}>
        <Spline
          scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </Suspense>
    </div>
  );
}
