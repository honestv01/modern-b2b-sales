import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import QuoteBar from "@/components/QuoteBar";
import { ChevronRight, FileText, Film, Package, Search, Download, type LucideIcon } from "lucide-react";
import { RESOURCES } from "@/data/site";

const TYPE_ICON: Record<string, LucideIcon> = { PDF: FileText, MP4: Film, ZIP: Package };

const Resources: React.FC = () => {
  const categories = ["All", ...Array.from(new Set(RESOURCES.map((r) => r.category)))];
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = RESOURCES.filter((r) => {
    if (active !== "All" && r.category !== active) return false;
    if (query && !r.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <Layout>
      <section className="bg-secondary/40 border-b border-border">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-4">
            <Link to="/">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Resources</span>
          </div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Resource center</div>
          <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-3xl">
            Documentation, downloads,<br />
            <span className="text-foreground/55">and field-tested know-how.</span>
          </h1>
          <p className="text-lg text-foreground/65 max-w-2xl">
            Spec sheets, manuals, firmware, training videos, and case studies — everything our
            engineering team gives our customers, available right here.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          <aside className="space-y-5">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-2 block">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search resources…"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-2 block">Category</label>
              <div className="space-y-1">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${active === c ? "bg-foreground text-background" : "hover:bg-secondary"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-3">
            <div className="text-sm text-foreground/55 mb-2">
              {filtered.length} of {RESOURCES.length} resources
            </div>
            {filtered.map((r, i) => {
              const Icon = TYPE_ICON[r.type] || FileText;
              return (
                <button
                  key={i}
                  className="card-warm w-full p-4 flex items-center gap-4 group text-left"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/50 mb-0.5">
                      {r.category} · {r.type} · {r.size}
                    </div>
                    <div className="font-semibold leading-tight group-hover:text-primary">
                      {r.title}
                    </div>
                  </div>
                  <Download className="w-4 h-4 text-foreground/40 group-hover:text-primary group-hover:translate-y-0.5 transition" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <QuoteBar />
    </Layout>
  );
};

export default Resources;
