import React from "react";
import { Link } from "react-router-dom";
import { Phone, FileText } from "lucide-react";
import { COMPANY } from "@/data/site";

const QuoteBar: React.FC = () => (
  <section className="bg-accent/55 text-foreground border-y border-border relative overflow-hidden">
    <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
    <div className="container mx-auto px-4 py-14 relative">
      <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
        <div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
            Talk to engineering
          </div>
          <h2 className="display-font text-3xl md:text-4xl font-bold mb-3 max-w-2xl">
            Need help spec'ing the right clock for your facility?
          </h2>
          <p className="text-foreground/70 max-w-xl">
            Our sales engineers in Derby, Kansas have configured precision time displays for the
            U.S. military, every major airline, and the world's most secure facilities. We answer
            technical questions in plain English.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/80 transition justify-center"
          >
            <FileText className="w-4 h-4" /> Request a quote
          </Link>
          <a
            href={`tel:${COMPANY.phone}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-card/70 border border-border rounded-md font-semibold hover:bg-card transition justify-center"
          >
            <Phone className="w-4 h-4" /> {COMPANY.phone}
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default QuoteBar;
