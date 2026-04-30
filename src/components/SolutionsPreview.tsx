import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Zap } from "lucide-react";
import { SOLUTIONS } from "@/data/site";

const SolutionsPreview: React.FC = () => (
  <section className="container mx-auto px-4 py-16 lg:py-24">
    <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
      <div>
        <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
          Solutions
        </div>
        <h2 className="display-font text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
          Real problems.<br />
          <span className="text-foreground/50">Engineered solutions.</span>
        </h2>
      </div>
      <Link to="/solutions" className="text-sm font-semibold hover:text-primary inline-flex items-center gap-1.5">
        All solutions <ArrowRight className="w-4 h-4" />
      </Link>
    </div>

    <div className="grid md:grid-cols-2 gap-5">
      {SOLUTIONS.slice(0, 4).map((s) => (
        <Link
          key={s.slug}
          to={`/solutions#${s.slug}`}
          className="card-warm p-6 group block"
        >
          <h3 className="display-font text-xl font-bold mb-4 flex items-center justify-between">
            {s.title}
            <ArrowRight className="w-5 h-5 text-foreground/40 group-hover:text-primary group-hover:translate-x-1 transition" />
          </h3>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-md bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-foreground/50 mb-0.5">
                  Problem
                </div>
                <div className="text-sm text-foreground/80">{s.problem}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-md bg-accent text-accent-foreground flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-foreground/50 mb-0.5">
                  Solution
                </div>
                <div className="text-sm text-foreground/80">{s.solution}</div>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-1.5">
            {s.products.map((p) => (
              <span key={p} className="text-[10px] font-mono px-2 py-0.5 bg-secondary rounded">
                {p}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default SolutionsPreview;
