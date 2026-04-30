import React from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import QuoteBar from "@/components/QuoteBar";
import { ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/site";

const Industries: React.FC = () => (
  <Layout>
    <section className="bg-secondary/40 border-b border-border">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-4">
          <Link to="/">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span>Industries</span>
        </div>
        <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Industries</div>
        <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-3xl">
          Engineered for the environments<br />
          <span className="text-foreground/55">where time is mission-critical.</span>
        </h1>
        <p className="text-lg text-foreground/65 max-w-2xl">
          BRG clocks are deployed in every major airport, federal agency, and Tier-1 manufacturer in
          North America. Browse industry-specific configurations and case studies below.
        </p>
      </div>
    </section>

    <section className="container mx-auto px-4 py-12 space-y-16">
      {INDUSTRIES.map((ind, i) => (
        <article id={ind.slug} key={ind.slug} className="scroll-mt-24">
          <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-foreground [direction:ltr]">
              <img src={ind.image} alt={ind.name} className="w-full h-full object-cover" />
            </div>
            <div className="[direction:ltr]">
              <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
                Industry 0{i + 1}
              </div>
              <h2 className="display-font text-3xl md:text-4xl font-bold mb-4">{ind.name}</h2>
              <p className="text-foreground/70 leading-relaxed mb-5">{ind.summary}</p>
              <ul className="space-y-2 mb-6">
                {ind.pillars.map((p, j) => (
                  <li key={j} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" />
                    <span className="text-foreground/85">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background rounded-md font-semibold hover:bg-primary transition"
                >
                  Spec for {ind.name.toLowerCase()} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-border rounded-md font-semibold hover:border-primary/40"
                >
                  Case studies
                </Link>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>

    <QuoteBar />
  </Layout>
);

export default Industries;
