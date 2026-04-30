import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/site";

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  React.useEffect(() => setOpen(false), [loc.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-border">
      {/* Top utility strip */}
      <div className="hidden md:block bg-primary/25 text-foreground border-b border-primary/20">
        <div className="container mx-auto flex justify-between items-center text-xs h-8 px-4">
          <div className="flex gap-6 opacity-90">
            <span className="font-mono">GSA #{COMPANY.gsaContract}</span>
            <span>· Made in USA · Est. {COMPANY.founded}</span>
          </div>
          <div className="flex gap-5 items-center">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 hover:text-primary transition">
              <Phone className="w-3 h-3" />
              {COMPANY.phone}
            </a>
            <a href={`tel:${COMPANY.phoneIntl}`} className="opacity-80 hover:opacity-100">
              Intl · {COMPANY.phoneIntl}
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={COMPANY.logoUrl} alt="BRG Precision Products" className="h-12 md:h-14 w-auto" />
            <div className="hidden lg:block leading-tight">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Est. {COMPANY.founded} · Derby, KS
              </div>
              <div className="text-xs font-mono text-foreground/70">
                {COMPANY.yearsInBusiness} years of precision timing
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition ${
                    isActive
                      ? "text-primary bg-primary/8"
                      : "text-foreground/80 hover:text-foreground hover:bg-secondary"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phone}`}
              className="hidden sm:flex items-center gap-2 text-sm font-mono text-foreground/80 hover:text-primary"
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phone}
            </a>
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/80 transition shadow-sm"
            >
              Request a quote
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 -mr-2 text-foreground"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-sm font-medium ${
                    isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-secondary"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 px-4 py-3 rounded-md bg-primary text-primary-foreground text-center font-semibold"
            >
              Request a quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
