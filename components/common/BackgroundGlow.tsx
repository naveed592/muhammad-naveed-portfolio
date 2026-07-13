export default function BackgroundGlow() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[140px]" />

        <div className="absolute top-1/3 right-0 h-[380px] w-[380px] rounded-full bg-purple-500/10 blur-[140px]" />

        <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-cyan-500/10 blur-[120px]" />

      </div>
    </>
  );
}