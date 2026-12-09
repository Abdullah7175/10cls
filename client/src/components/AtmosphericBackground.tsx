export function AtmosphericBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white" aria-hidden="true">
      <div className="absolute inset-0 opacity-[0.4] [background-image:linear-gradient(to_right,rgba(37,99,235,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.025)_1px,transparent_1px)] [background-size:80px_80px]" />
      <div className="absolute -left-28 top-8 h-[30rem] w-[30rem] rounded-full bg-blue-200/20 blur-3xl animate-drift" />
      <div className="absolute -right-20 top-[30%] h-[26rem] w-[26rem] rounded-full bg-slate-100/30 blur-3xl animate-drift-delayed" />
      <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-blue-100/15 blur-3xl animate-drift" />
    </div>
  );
}
