import React from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import QuoteBar from "@/components/QuoteBar";
import { ChevronRight, Target, Zap, ArrowRight } from "lucide-react";
import { SOLUTIONS, PRODUCTS } from "@/data/site";

const Solutions: React.FC = () => (
  <Layout>
    <section className="bg-secondary/40 border-b border-border">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-4">
          <Link to="/">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span>Solutions</span>
        </div>
        <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Solutions</div>
        <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-3xl">
          Use-case engineered.<br />
          <span className="text-foreground/55">Field proven.</span>
        </h1>
        <p className="text-lg text-foreground/65 max-w-2xl">
          BRG isn't a catalog company. Every clock we ship was specified for a particular problem.
          Browse the most common solutions our engineers configure each month.
        </p>
      </div>
    </section>

    <section className="container mx-auto px-4 py-12 space-y-16">
      {SOLUTIONS.map((s, idx) => {
        const matchingProducts = PRODUCTS.filter((p) => s.products.includes(p.sku));
        return (
          <article id={s.slug} key={s.slug} className="grid lg:grid-cols-[1fr_2fr] gap-10 items-start scroll-mt-24">
            <div className="lg:sticky lg:top-28">
              <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
                Solution 0{idx + 1}
              </div>
              <h2 className="display-font text-3xl md:text-4xl font-bold mb-4">{s.title}</h2>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 mt-2 text-sm font-semibold text-primary hover:underline"
              >
                Spec this solution <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              <div className="card-warm p-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-md bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1">
                      The problem
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{s.problem}</p>
                  </div>
                </div>
              </div>
              <div className="card-warm p-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-md bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1">
                      The BRG solution
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{s.solution}</p>
                  </div>
                </div>
              </div>
              {matchingProducts.length > 0 && (
                <div className="grid sm:grid-cols-3 gap-3">
                  {matchingProducts.map((p) => (
                    <Link
                      key={p.sku}
                      to={`/products/${p.category}#${p.sku}`}
                      className="card-warm p-3 group"
                    >
                      <div className="aspect-square overflow-hidden rounded-md bg-secondary mb-2">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-[10px] font-mono uppercase text-foreground/55 mb-1">
                        {p.sku}
                      </div>
                      <div className="text-sm font-semibold leading-tight group-hover:text-primary">
                        {p.name}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </section>

    <QuoteBar />
  </Layout>
);

export default Solutions;
