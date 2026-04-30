import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Send, Star } from "lucide-react";
import { COMPANY, PRODUCT_CATEGORIES } from "@/data/site";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch("https://famous.ai/api/crm/69f3119f9ef8a00637de087f/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name: name || undefined,
          source: "footer-signup",
          tags: ["newsletter", "footer"],
        }),
      });
    } catch {
      // Let the UI confirm submission even if the CRM endpoint is temporarily unavailable.
    }
    setSubmitted(true);
    setEmail("");
    setName("");
  };

  return (
    <footer className="bg-secondary/70 text-foreground mt-20 border-t border-border">
      {/* CTA strip */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-12 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-3">
              Stay informed
            </div>
            <h3 className="display-font text-3xl md:text-4xl font-bold mb-3">
              Tech notes from the BRG engineering team.
            </h3>
            <p className="text-foreground/70 max-w-lg">
              New product releases, GSA pricelist updates, and field-deployment notes from synchronized
              clock projects in government, broadcast, and aerospace.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            {submitted ? (
              <div className="p-5 rounded-lg bg-primary/15 border border-primary/40 text-foreground">
                <Star className="w-5 h-5 text-primary mb-2" />
                <div className="font-semibold">You're subscribed.</div>
                <div className="text-sm opacity-80">
                  Welcome aboard — expect a note when we publish next.
                </div>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Your name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-4 py-3 rounded-md bg-card/75 border border-border text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary"
                  />
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-4 py-3 rounded-md bg-card/75 border border-border text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/80 transition flex items-center gap-2 justify-center"
                >
                  Subscribe <Send className="w-4 h-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4 py-14 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3 mb-5">
            <img
              src={COMPANY.logoUrl}
              alt="BRG Precision Products"
              className="h-12 md:h-14 w-auto"
            />
            <div className="leading-tight">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-foreground/55">
                Est. {COMPANY.founded} · Derby, KS
              </div>
              <div className="text-xs font-mono text-foreground/70">
                {COMPANY.yearsInBusiness} years of precision timing
              </div>
            </div>
          </Link>
          <p className="text-foreground/70 text-sm leading-relaxed mb-5 max-w-sm">
            BRG Precision Products has manufactured custom digital time-zone displays in Derby,
            Kansas since 1991. Our clocks are factory-synchronized to the U.S. Atomic Clock and
            engineered to remain accurate for the life of the display.
          </p>
          <div className="space-y-2 text-sm">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2 text-foreground/85 hover:text-primary">
              <Phone className="w-4 h-4" /> {COMPANY.phone} (Toll-free)
            </a>
            <a href={`tel:${COMPANY.phoneIntl}`} className="flex items-center gap-2 text-foreground/85 hover:text-primary">
              <Phone className="w-4 h-4" /> {COMPANY.phoneIntl} (International)
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 text-foreground/85 hover:text-primary">
              <Mail className="w-4 h-4" /> {COMPANY.email}
            </a>
            <div className="flex items-start gap-2 text-foreground/85">
              <MapPin className="w-4 h-4 mt-0.5" /> {COMPANY.address}
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary">Products</h4>
          <ul className="space-y-2 text-sm">
            {PRODUCT_CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/products/${c.slug}`} className="text-foreground/75 hover:text-foreground">
                  {c.name}
                </Link>
              </li>
            ))}
            <li><Link to="/products" className="text-primary font-medium">View all →</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="text-foreground/75 hover:text-foreground">About BRG</Link></li>
            <li><Link to="/industries" className="text-foreground/75 hover:text-foreground">Industries</Link></li>
            <li><Link to="/solutions" className="text-foreground/75 hover:text-foreground">Solutions</Link></li>
            <li><Link to="/about#gsa" className="text-foreground/75 hover:text-foreground">GSA Contract</Link></li>
            <li><Link to="/about#accuracy" className="text-foreground/75 hover:text-foreground">Clock Accuracy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/resources" className="text-foreground/75 hover:text-foreground">Resource Center</Link></li>
            <li><Link to="/support" className="text-foreground/75 hover:text-foreground">Documentation</Link></li>
            <li><Link to="/support#faq" className="text-foreground/75 hover:text-foreground">FAQ</Link></li>
            <li><Link to="/support#warranty" className="text-foreground/75 hover:text-foreground">Warranty & Returns</Link></li>
            <li><Link to="/contact" className="text-foreground/75 hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row justify-between gap-3 text-xs text-foreground/55">
          <div>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved. ·
            <span className="font-mono ml-1">GSA #{COMPANY.gsaContract}</span>
          </div>
          <div className="flex gap-5">
            <Link to="/support" className="hover:text-foreground">Terms</Link>
            <Link to="/support" className="hover:text-foreground">Privacy</Link>
            <Link to="/support" className="hover:text-foreground">Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
