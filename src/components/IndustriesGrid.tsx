import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/site";

const IndustriesGrid: React.FC = () => (
  <section className="container mx-auto px-4 py-16 lg:py-24">
    <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
      <div>
        <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
          Industries we serve
        </div>
        <h2 className="display-font text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
          Built for environments
          <br />
          <span className="text-foreground/50">where seconds matter.</span>
        </h2>
      </div>
      <Link to="/industries" className="text-sm font-semibold hover:text-primary inline-flex items-center gap-1.5">
        All industries <ArrowUpRight className="w-4 h-4" />
      </Link>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {INDUSTRIES.map((ind) => (
        <Link
          key={ind.slug}
          to={`/industries#${ind.slug}`}
          className="group relative overflow-hidden rounded-xl border border-border bg-foreground"
        >
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={ind.image}
              alt={ind.name}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-700"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-background">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2">
              {ind.pillars.length} use cases
            </div>
            <h3 className="display-font text-2xl font-bold mb-2">{ind.name}</h3>
            <p className="text-sm text-background/80 leading-relaxed mb-3">{ind.summary}</p>
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
              See solutions <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default IndustriesGrid;
