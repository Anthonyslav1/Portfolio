const ITEMS = [
  "Agri-Traceability",
  "Blockchain Builder",
  "Avalanche Ecosystem",
  "OriginTrace COO",
  "Agent Control",
  "AI Developer Tools",
  "The Startup Guide",
  "Export Compliance",
  "32k Concurrent Users",
];

export const Marquee = () => (
  <div data-testid="editorial-marquee" className="relative overflow-hidden border-b border-neutral-900/10 bg-[#EFECE3] py-4 select-none" aria-hidden="true">
    <div className="flex whitespace-nowrap animate-marquee will-change-transform">
      {[0, 1].map((dup) => (
        <div key={dup} className="flex items-center shrink-0">
          {ITEMS.map((item) => (
            <span key={`${dup}-${item}`} className="flex items-center">
              <span className="font-mono2 text-xs uppercase tracking-[0.3em] text-[#83867D] mx-10">{item}</span>
              <span className="w-1.5 h-1.5 bg-[#D95232] rotate-45 shrink-0" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
