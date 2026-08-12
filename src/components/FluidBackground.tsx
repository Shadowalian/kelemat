export default function FluidBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 fluid-bg-image" />
      <div className="absolute inset-0 fluid-color-mesh-static" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] via-transparent to-black/[0.08]" />
    </div>
  );
}
