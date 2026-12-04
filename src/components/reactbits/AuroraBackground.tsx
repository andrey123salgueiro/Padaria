export function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="aurora-layer absolute -left-24 -top-24 h-[460px] w-[620px] rounded-full opacity-40 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 138, 54, 0.42) 0%, rgba(124, 72, 24, 0.14) 55%, transparent 75%)',
        }}
      />
      <div
        className="aurora-layer absolute -bottom-32 right-[-10%] h-[420px] w-[540px] rounded-full opacity-35 blur-[120px]"
        style={{
          animationDelay: '-7s',
          background:
            'radial-gradient(circle, rgba(229, 179, 99, 0.30) 0%, rgba(92, 56, 26, 0.16) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 244, 224, 0.8) 0.75px, transparent 0.75px)',
          backgroundSize: '20px 20px',
        }}
      />
    </div>
  );
}
