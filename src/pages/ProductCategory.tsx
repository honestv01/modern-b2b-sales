import React from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import QuoteBar from "@/components/QuoteBar";
import DigitalClock from "@/components/DigitalClock";
import AccuracyMeter from "@/components/AccuracyMeter";
import { ChevronRight, Download, Phone, FileText, ArrowRight, Check } from "lucide-react";
import { COMPANY, PRODUCT_CATEGORIES, PRODUCTS, formatPrice } from "@/data/site";

const COLOR_OPTIONS = ["Red", "Green", "Blue", "Yellow", "Magenta", "Cyan", "White"];
const CLOCK_PREVIEW_ZONES = [
  { color: "red", city: "Washington DC", tz: "America/New_York" },
  { color: "green", city: "London", tz: "Europe/London" },
  { color: "amber", city: "Tokyo", tz: "Asia/Tokyo" },
  { color: "cyan", city: "Zulu / UTC", tz: "UTC" },
  { color: "red", city: "Sydney", tz: "Australia/Sydney" },
  { color: "green", city: "Berlin", tz: "Europe/Berlin" },
] as const;

const ProductCategory: React.FC = () => {
  const { slug } = useParams();
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  const products = PRODUCTS.filter((p) => p.category === slug);

  if (!category) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-bold">Category not found</h1>
          <Link to="/products" className="text-primary mt-4 inline-block">← All products</Link>
        </div>
      </Layout>
    );
  }

  const isClockCategory = ["time-zone-clocks", "synchronized-clocks", "precision-digital-clocks", "specialty-digital-clocks", "julian-clocks"].includes(category.slug);

  return (
    <Layout>
      {/* Breadcrumb + hero */}
      <section className="bg-secondary/40 border-b border-border">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-5">
            <Link to="/">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/products">Products</Link>
            <ChevronRight className="w-3 h-3" />
            <span>{category.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
                {category.short}
              </div>
              <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-5">
                {category.name}
              </h1>
              <p className="text-lg text-foreground/70 max-w-xl leading-relaxed mb-6">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {category.features.map((f, i) => (
                  <span key={i} className="text-xs font-mono px-3 py-1.5 bg-white border border-border rounded-full">
                    {f}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/90"
                >
                  <FileText className="w-4 h-4" /> Request quote
                </Link>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-border rounded-md font-semibold hover:border-primary/40"
                >
                  <Phone className="w-4 h-4" /> {COMPANY.phone}
                </a>
              </div>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-foreground border border-border">
              <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* LED color preview for clock categories */}
      {isClockCategory && (
        <section className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10 items-center">
            <div>
              <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
                User changeable
              </div>
              <h2 className="display-font text-3xl md:text-4xl font-bold mb-4">
                7 LED colors. Switch any time.
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-5">
                BRG digital clocks ship with user-changeable multi-color LEDs. Use the included IR
                remote to flip between Red, Green, Blue, Yellow, Magenta, Cyan, or White — instantly.
              </p>
              <div className="grid grid-cols-7 gap-2">
                {COLOR_OPTIONS.map((c) => (
                  <div key={c} className="text-center">
                    <div
                      className="w-full aspect-square rounded-md border border-border"
                      style={{
                        background:
                          c === "Red" ? "#ff3030" :
                          c === "Green" ? "#2dff5e" :
                          c === "Blue" ? "#3a7bff" :
                          c === "Yellow" ? "#ffe430" :
                          c === "Magenta" ? "#ff30e0" :
                          c === "Cyan" ? "#30ffe6" : "#ffffff",
                        boxShadow: `0 0 12px ${c === "White" ? "#ddd" : "currentColor"}`,
                      }}
                    />
                    <div className="text-[10px] font-mono mt-1.5 text-foreground/65">{c}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CLOCK_PREVIEW_ZONES.map((tz, i) => (
                <DigitalClock
                  key={i}
                  timezone={tz.tz}
                  city={tz.city}
                  color={tz.color}
                  variant="card"
                  size="lg"
                  showSeconds
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products list */}
      <section className="container mx-auto px-4 py-12 border-t border-border">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="display-font text-3xl md:text-4xl font-bold tracking-tight">
              {products.length > 0 ? `${products.length} models in this line` : "Models coming soon"}
            </h2>
            <p className="text-foreground/60 mt-2">
              All BRG models include factory atomic synchronization, IR remote, and 1-year warranty.
            </p>
          </div>
          {isClockCategory && <AccuracyMeter size={140} />}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {products.map((p) => (
            <article id={p.sku} key={p.sku} className="card-warm p-5 h-full flex flex-col">
              <div className="aspect-square rounded-lg overflow-hidden bg-secondary mb-4">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center gap-2 mb-2 text-[10px] font-mono uppercase tracking-wider">
                <span className="px-2 py-0.5 bg-secondary rounded">{p.sku}</span>
                {p.inStock && <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded">In stock · ships ≤ 1 wk</span>}
                <span className="px-2 py-0.5 bg-amber-50 text-amber-800 rounded">GSA</span>
              </div>
              <h3 className="display-font text-lg font-bold mb-2">{p.name}</h3>
              <p className="text-sm text-foreground/70 mb-4 leading-relaxed">{p.short}</p>
              <dl className="grid grid-cols-2 gap-2 text-xs mb-4">
                {Object.entries(p.specs).slice(0, 4).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-foreground/50 font-mono uppercase tracking-wide text-[10px]">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-border">
                <div className="font-bold text-lg">{formatPrice(p.price)}</div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-foreground text-background rounded-md text-xs font-semibold hover:bg-primary"
                >
                  Get quote <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-foreground/60 mb-5">
              Detailed model listings for this category are available by phone or quote.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md font-semibold"
            >
              Request product details
            </Link>
          </div>
        )}
      </section>

      {/* Spec / standards block */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="container mx-auto px-4 py-14">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Why this line</div>
              <h2 className="display-font text-3xl font-bold mb-5">Engineering you can trust</h2>
              <ul className="space-y-3">
                {[
                  "Factory synchronized to the U.S. Atomic Clock — accurate for life.",
                  "User-changeable multi-color LEDs — change without re-shipping.",
                  "Rule-based DST and 30-minute time zones supported worldwide.",
                  "1-year manufacturer warranty, lifetime tech support from Derby, KS.",
                  "GSA / FedMall pricing pre-negotiated for government buyers.",
                  "All clocks ship with IR remote and mounting hardware included.",
                ].map((b, i) => (
                  <li key={i} className="flex gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-warm p-6">
              <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Downloads</div>
              <h3 className="display-font text-2xl font-bold mb-4">{category.name} resources</h3>
              <div className="space-y-2">
                {[
                  `${category.name} — Spec Sheet (PDF)`,
                  `${category.name} — Installation Guide (PDF)`,
                  `${category.name} — User Manual (PDF)`,
                  `${category.name} — CAD Drawing Pack (ZIP)`,
                ].map((d, i) => (
                  <Link
                    to="/resources"
                    key={i}
                    className="flex items-center justify-between p-3 bg-white border border-border rounded-md hover:border-primary/40 group"
                  >
                    <span className="flex items-center gap-2 text-sm">
                      <Download className="w-4 h-4 text-primary" />
                      {d}
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteBar />
    </Layout>
  );
};

export default ProductCategory;
