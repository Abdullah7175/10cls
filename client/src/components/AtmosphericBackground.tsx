export function AtmosphericBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(to_right,rgba(184,255,60,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(184,255,60,0.08)_1px,transparent_1px)] [background-size:88px_88px]" />
      <div className="absolute -left-32 top-10 h-[32rem] w-[32rem] rounded-full bg-primary/15 blur-3xl animate-drift" />
      <div className="absolute -right-24 top-[35%] h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl animate-drift-delayed" />
      <div className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] rounded-full bg-primary/10 blur-3xl animate-drift" />
      <div className="absolute inset-0 opacity-[0.035] mix-blend-overlay [background-image:url('data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.8%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E')]" />
    </div>
  );
}
