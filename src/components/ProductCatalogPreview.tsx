import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Star } from "lucide-react";
import DigitalClock from "./DigitalClock";
import { PRODUCT_CATEGORIES, PRODUCTS, formatPrice } from "@/data/site";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "2", label: "2 zones" },
  { key: "6", label: "6 zones" },
  { key: "12", label: "12 zones" },
  { key: "24", label: "24 zones" },
  { key: "instock", label: "In stock" },
  { key: "gsa", label: "GSA eligible" },
  { key: "scif", label: "SCIF / no radio" },
];

const ProductCatalogPreview: React.FC = () => {
  const [filter, setFilter] = useState("all");

  // For homepage we feature 6 representative products
  const featured = useMemo(() => {
    if (filter === "instock") return PRODUCT_CATEGORIES.filter((c) => c.slug !== "carillons").slice(0, 6);
    if (["2", "6", "12", "24"].includes(filter)) return PRODUCT_CATEGORIES.filter((c) => c.slug.includes("zone") || c.slug.includes("synchronized") || c.slug.includes("ntp") || c.slug === "specialty-digital-clocks").slice(0, 6);
    if (filter === "scif") return PRODUCT_CATEGORIES.filter((c) => c.slug.includes("synchronized") || c.slug === "ntp-time-server" || c.slug === "julian-clocks").slice(0, 6);
    return PRODUCT_CATEGORIES.slice(0, 6);
  }, [filter]);

  return (
    <section className="container mx-auto px-4 py-16 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
            Product catalog
          </div>
          <h2 className="display-font text-4xl md:text-5xl font-bold tracking-tight">
            9 product lines.<br />
            <span className="text-foreground/50">One catalog of precision timing.</span>
          </h2>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary"
        >
          View all categories <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-border">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              filter === f.key
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card/85 border-border hover:border-primary/40 hover:bg-accent/45"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured.map((c) => (
          <Link
            to={`/products/${c.slug}`}
            key={c.slug}
            className="card-warm p-5 group flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-lg mb-4 bg-secondary">
              <img
                src={c.image}
                alt={c.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-secondary rounded">
                {c.productCount} models
              </span>
              {c.slug !== "carillons" && (
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-accent text-accent-foreground rounded">
                  In stock
                </span>
              )}
            </div>
            <h3 className="display-font text-xl font-bold mb-2">{c.name}</h3>
            <p className="text-sm text-foreground/65 mb-4 leading-relaxed flex-1">{c.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {c.features.slice(0, 3).map((f, i) => (
                <span
                  key={i}
                  className="text-[10px] font-mono px-2 py-0.5 bg-secondary text-foreground/70 rounded"
                >
                  {f}
                </span>
              ))}
            </div>
            <div className="flex items-center text-sm font-semibold text-primary">
              Explore line <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </Link>
        ))}
      </div>

      {/* In stock featured strip */}
      <div className="mt-16 grid lg:grid-cols-3 gap-5">
        {PRODUCTS.filter((p) => p.inStock).slice(0, 3).map((p) => (
          <Link
            key={p.sku}
            to={`/products/${p.category}#${p.sku}`}
            className="card-warm p-5 flex gap-4"
          >
            <div className="w-24 h-24 rounded-md overflow-hidden bg-secondary shrink-0">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-wider text-primary mb-1">
                In stock · ships ≤ 1 week
              </div>
              <div className="font-semibold text-sm leading-tight mb-1 truncate">{p.name}</div>
              <div className="text-[10px] font-mono text-foreground/55 mb-2">SKU {p.sku}</div>
              <div className="text-sm font-bold">{formatPrice(p.price)}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProductCatalogPreview;
