import React from "react";

const STATS = [
  { value: "33+", label: "Years in business", sub: "Founded 1991, Derby KS" },
  { value: "50,000+", label: "Clocks deployed worldwide", sub: "US Mil · FAA · Fortune 500" },
  { value: "20yr", label: "Standalone OCXO accuracy", sub: "Within 1 second" },
  { value: "1U", label: "Stratum-1 NTP server", sub: "GPS / IRIG-B / SMPTE outputs" },
];

const StatsRow: React.FC = () => (
  <section className="border-y border-border bg-card/75 backdrop-blur">
    <div className="container mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
      {STATS.map((s, i) => (
        <div key={i} className="text-center md:text-left">
          <div className="display-font text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {s.value}
          </div>
          <div className="text-sm font-semibold mt-1">{s.label}</div>
          <div className="text-xs text-foreground/55 mt-0.5 font-mono">{s.sub}</div>
        </div>
      ))}
    </div>
  </section>
);

export default StatsRow;
