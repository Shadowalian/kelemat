const ITEMS = [
  'Offset Printing',
  'Digital Printing',
  'Screen Printing',
  'Flex & Vinyl Banners',
  'Wedding Invitations',
  'Gold Foil Stamping',
  'Corporate Stationery',
  'Custom Packaging',
  'Spot UV Cards',
  'Express Delivery',
];

export default function MarqueeTicker() {
  const row = [...ITEMS, ...ITEMS];

  return (
    <section className="py-4 border-y border-white/20 bg-white/10 backdrop-blur-md overflow-hidden" aria-hidden="true">
      <div className="marquee-track flex gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-3 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white/90"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
