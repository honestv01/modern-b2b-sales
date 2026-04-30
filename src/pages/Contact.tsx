import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ChevronDown, ChevronRight, Phone, Mail, MapPin, CheckCircle2, FileText } from "lucide-react";
import { COMPANY, PRODUCT_CATEGORIES } from "@/data/site";

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: "time-zone-clocks",
    quantity: "1",
    timeline: "1-3 months",
    message: "",
  });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email) return;
    try {
      await fetch("https://famous.ai/api/crm/69f3119f9ef8a00637de087f/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          name: form.name || undefined,
          source: "quote-request",
          tags: ["quote", "contact-form", form.interest],
        }),
      });
    } catch {
      // Let the visitor continue to confirmation even if the CRM endpoint is temporarily unavailable.
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Layout>
        <section className="container mx-auto px-4 py-24 max-w-2xl text-center">
          <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-5" />
          <h1 className="display-font text-4xl font-bold mb-3">Quote request received.</h1>
          <p className="text-foreground/65 mb-7">
            Thanks {form.name || "there"} — a BRG sales engineer will follow up at{" "}
            <strong>{form.email}</strong> within one business day. For urgent requests,
            call <a className="text-primary underline" href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>.
          </p>
          <div className="flex justify-center gap-3">
            <Link to="/products" className="px-5 py-3 bg-foreground text-background rounded-md font-semibold">
              Continue browsing
            </Link>
            <Link to="/" className="px-5 py-3 bg-white border border-border rounded-md font-semibold">
              Home
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-secondary/40 border-b border-border">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-4">
            <Link to="/">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Contact / Quote</span>
          </div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
            Talk to a BRG engineer
          </div>
          <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-3xl">
            Request a quote.<br />
            <span className="text-foreground/55">Same-day reply.</span>
          </h1>
          <p className="text-lg text-foreground/65 max-w-2xl">
            Tell us a little about your facility and we'll come back with pricing, lead time, and
            (if you're a federal agency) the matching GSA SKU.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 grid lg:grid-cols-[2fr_1fr] gap-10">
        <form onSubmit={handleSubmit} className="card-warm p-7 space-y-5">
          <h2 className="display-font text-2xl font-bold mb-2 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" /> Quote / project details
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
                Full name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
                Work email *
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
                Company / agency
              </label>
              <input
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
                Phone
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
                Product line
              </label>
              <div className="relative">
                <select
                  value={form.interest}
                  onChange={(e) => update("interest", e.target.value)}
                  className="w-full appearance-none px-3 py-2.5 pr-10 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                >
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                  <option value="custom">Custom system</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/70" />
              </div>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
                Quantity
              </label>
              <div className="relative">
                <select
                  value={form.quantity}
                  onChange={(e) => update("quantity", e.target.value)}
                  className="w-full appearance-none px-3 py-2.5 pr-10 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                >
                  <option>1</option>
                  <option>2-5</option>
                  <option>6-10</option>
                  <option>11-50</option>
                  <option>50+</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/70" />
              </div>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
                Timeline
              </label>
              <div className="relative">
                <select
                  value={form.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  className="w-full appearance-none px-3 py-2.5 pr-10 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                >
                  <option>Immediate</option>
                  <option>1-3 months</option>
                  <option>3-6 months</option>
                  <option>6+ months / planning</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/70" />
              </div>
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1.5 block">
              Project details
            </label>
            <textarea
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              rows={5}
              placeholder="Number of zones, mounting environment, sync method needs, GSA / classified, etc."
              className="w-full px-3 py-2.5 bg-white border border-border rounded-md text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/90"
          >
            Submit quote request
          </button>
          <p className="text-xs text-foreground/55">
            By submitting, you agree to receive a response from BRG Precision Products. We never
            share or sell your contact information.
          </p>
        </form>

        <aside className="space-y-4">
          <div className="card-warm p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" /> Direct lines
            </h3>
            <div className="space-y-3 text-sm">
              <a href={`tel:${COMPANY.phone}`} className="block hover:text-primary">
                <div className="text-xs text-foreground/55 font-mono uppercase tracking-wider">Toll-free sales</div>
                <div className="font-bold">{COMPANY.phone}</div>
              </a>
              <a href={`tel:${COMPANY.phoneIntl}`} className="block hover:text-primary">
                <div className="text-xs text-foreground/55 font-mono uppercase tracking-wider">International</div>
                <div className="font-bold">{COMPANY.phoneIntl}</div>
              </a>
              <a href={`tel:${COMPANY.techSupport}`} className="block hover:text-primary">
                <div className="text-xs text-foreground/55 font-mono uppercase tracking-wider">Tech support</div>
                <div className="font-bold">{COMPANY.techSupport}</div>
              </a>
            </div>
          </div>
          <div className="card-warm p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" /> Email
            </h3>
            <a href={`mailto:${COMPANY.email}`} className="text-sm font-medium hover:text-primary">
              {COMPANY.email}
            </a>
          </div>
          <div className="card-warm p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> Visit us
            </h3>
            <div className="text-sm text-foreground/75 leading-relaxed">
              {COMPANY.address}
              <div className="mt-2 text-xs text-foreground/55">{COMPANY.hours}</div>
            </div>
          </div>
          <div className="card-warm p-6 bg-primary/5 border-primary/30">
            <h3 className="font-bold mb-2">Federal customers</h3>
            <p className="text-sm text-foreground/75 mb-3">
              GSA Contract <span className="font-mono font-bold">#{COMPANY.gsaContract}</span> — buy
              direct on GSA Advantage or FedMall.
            </p>
            <Link to="/about#gsa" className="text-sm font-semibold text-primary">View GSA info →</Link>
          </div>
        </aside>
      </section>
    </Layout>
  );
};

export default Contact;
