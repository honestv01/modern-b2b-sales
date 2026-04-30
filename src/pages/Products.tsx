import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import QuoteBar from "@/components/QuoteBar";
import { ChevronRight, Search, Filter } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, formatPrice } from "@/data/site";

const Products: React.FC = () => {
  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [stockOnly, setStockOnly] = useState(false);

  const filtered = PRODUCTS.filter((p) => {
    if (stockOnly && !p.inStock) return false;
    if (filterCat !== "all" && p.category !== filterCat) return false;
    if (query && !`${p.name} ${p.sku} ${p.short}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <Layout>
      <section className="bg-secondary/40 border-b border-border">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-4">
            <Link to="/">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Products</span>
          </div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
            Product catalog
          </div>
          <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Every BRG product line
          </h1>
          <p className="text-lg text-foreground/65 max-w-2xl">
            9 categories. {PRODUCTS.length}+ models. Filter by category, search by SKU, or browse
            below to find the right precision time display for your facility.
          </p>
        </div>
      </section>

      {/* Category cards */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="display-font text-2xl font-bold mb-5">Browse by category</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRODUCT_CATEGORIES.map((c) => (
            <Link
              to={`/products/${c.slug}`}
              key={c.slug}
              className="card-warm p-5 group flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-lg mb-4 bg-secondary">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-secondary rounded">
                  {c.productCount} models
                </span>
              </div>
              <h3 className="display-font text-xl font-bold mb-2">{c.name}</h3>
              <p className="text-sm text-foreground/65 mb-4 leading-relaxed flex-1">{c.description}</p>
              <div className="flex items-center text-sm font-semibold text-primary">
                Explore {c.name.toLowerCase()} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* All products list with filters */}
      <section className="container mx-auto px-4 py-12 border-t border-border">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <h2 className="display-font text-2xl font-bold">All models — {filtered.length} of {PRODUCTS.length}</h2>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          <aside className="space-y-5">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-2 block">
                Search
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search SKU or name…"
                  className="w-full pl-9 pr-3 py-2.5 bg-card/85 border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-2 block">
                Category
              </label>
              <div className="space-y-1">
                <button
                  onClick={() => setFilterCat("all")}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm ${filterCat === "all" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
                >
                  All categories
                </button>
                {PRODUCT_CATEGORIES.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => setFilterCat(c.slug)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${filterCat === c.slug ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={stockOnly}
                onChange={(e) => setStockOnly(e.target.checked)}
                className="accent-primary w-4 h-4"
              />
              In stock only
            </label>
          </aside>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {filtered.map((p) => {
              const cat = PRODUCT_CATEGORIES.find((c) => c.slug === p.category);
              return (
                <Link
                  to={`/products/${p.category}#${p.sku}`}
                  key={p.sku}
                  className="card-warm p-4 group h-full flex flex-col"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-secondary mb-3">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-[10px] font-mono uppercase tracking-wider">
                    <span className="px-2 py-0.5 bg-secondary rounded">{p.sku}</span>
                    {p.inStock ? (
                      <span className="px-2 py-0.5 bg-accent text-accent-foreground rounded">In stock</span>
                    ) : (
                      <span className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded">Build to order</span>
                    )}
                  </div>
                  <div className="font-bold leading-tight mb-1">{p.name}</div>
                  <div className="text-xs text-foreground/55 mb-3">{cat?.name}</div>
                  <div className="text-sm text-foreground/70 line-clamp-2 mb-3">{p.short}</div>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-border">
                    <span className="font-bold text-base">{formatPrice(p.price)}</span>
                    <span className="text-sm font-semibold text-primary">View →</span>
                  </div>
                </Link>
              );
            })}
            {filtered.length === 0 && (
              <div className="col-span-full text-center py-16 text-foreground/55">
                <Filter className="w-10 h-10 mx-auto mb-3 opacity-40" />
                No products match those filters.
              </div>
            )}
          </div>
        </div>
      </section>

      <QuoteBar />
    </Layout>
  );
};

export default Products;
