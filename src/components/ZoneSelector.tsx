import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";

const ZONE_OPTIONS = [
  { count: 2, models: 4, range: "Standard 2-zone master" },
  { count: 3, models: 5, range: "Tri-zone control rooms" },
  { count: 4, models: 7, range: "4-zone dispatch" },
  { count: 5, models: 6, range: "Regional ops" },
  { count: 6, models: 9, range: "Global hubs" },
  { count: 7, models: 4, range: "Custom ops" },
  { count: 8, models: 6, range: "Worldview class" },
  { count: 12, models: 8, range: "Enterprise master" },
  { count: 18, models: 4, range: "Multi-region trading" },
  { count: 24, models: 3, range: "Full world map" },
];

const ZoneSelector: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="bg-secondary/60 border-y border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 items-start">
          <div>
            <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
              Zone selector
            </div>
            <h2 className="display-font text-3xl md:text-4xl font-bold mb-3 tracking-tight">
              Search by number of time zones
            </h2>
            <p className="text-foreground/65 mb-6 leading-relaxed">
              Tell us how many zones your facility needs. We'll show every BRG model that ships in
              that configuration — from compact 2-zone control panels to a full 24-zone world map.
            </p>
            <div className="p-4 rounded-lg bg-card/75 border border-border">
              <div className="flex items-center gap-2 text-xs font-mono text-foreground/60">
                <Search className="w-3.5 h-3.5" />
                Click a number to filter the catalog
              </div>
              {selected && (
                <div className="mt-4 p-3 rounded-md bg-primary/10 border border-primary/30">
                  <div className="text-xs font-mono uppercase text-primary">Currently filtering</div>
                  <div className="font-semibold mt-1">{selected} time zones — {ZONE_OPTIONS.find((z) => z.count === selected)?.models} matching models</div>
                  <Link
                    to={`/products/time-zone-clocks?zones=${selected}`}
                    className="inline-flex items-center gap-1.5 mt-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Browse {selected}-zone models <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {ZONE_OPTIONS.map((z) => (
              <button
                key={z.count}
                onClick={() => setSelected(z.count)}
                className={`card-warm p-4 text-left transition ${
                  selected === z.count
                    ? "!border-primary ring-2 ring-primary/20"
                    : ""
                }`}
              >
                <div className="display-font text-3xl font-bold mb-1">
                  {z.count}
                  <span className="text-sm text-foreground/50 ml-1">zones</span>
                </div>
                <div className="text-[11px] text-foreground/55 leading-tight mb-2">{z.range}</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-primary">
                  {z.models} models →
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ZoneSelector;
