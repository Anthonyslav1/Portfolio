const ITEMS = [
  "Web3 Architecture",
  "Agri-Traceability",
  "Smart Contracts",
  "Export Compliance",
  "Startup Execution",
  "Celo · Ethereum · Avalanche",
  "Made in Nigeria",
];

export const Marquee = () => (
  <div data-testid="editorial-marquee" className="relative overflow-hidden border-y border-[#1F2433] bg-[#0E1017] py-5 select-none" aria-hidden="true">
    <div className="flex whitespace-nowrap animate-marquee will-change-transform">
      {[0, 1].map((dup) => (
        <div key={dup} className="flex items-center shrink-0">
          {ITEMS.map((item) => (
            <span key={`${dup}-${item}`} className="flex items-center">
              <span className="font-display text-base lg:text-lg uppercase tracking-[0.25em] text-slate-600 mx-8">{item}</span>
              <span className="w-1.5 h-1.5 bg-emerald-500 rotate-45 shrink-0" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
