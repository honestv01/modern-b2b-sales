import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/site";

const GSABanner: React.FC = () => (
  <section className="container mx-auto px-4 py-10">
    <div className="rounded-2xl bg-gradient-to-br from-primary/18 via-card/90 to-accent/45 border border-primary/25 p-7 lg:p-9 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/50 via-secondary to-accent/70" />
      <div className="relative grid md:grid-cols-[auto_1fr_auto] gap-6 items-center">
        <div className="w-14 h-14 rounded-xl bg-primary/25 text-primary flex items-center justify-center shrink-0">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-1.5">
            US Government procurement
          </div>
          <h3 className="display-font text-2xl font-bold mb-1.5">
            Available on GSA Advantage & FedMall
          </h3>
          <p className="text-sm text-foreground/70 max-w-xl">
            Pre-negotiated pricing for US federal, state, and local government agencies under
            contract <span className="font-mono font-bold">#{COMPANY.gsaContract}</span>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <span className="px-3 py-2 bg-card/85 border border-primary/25 rounded-md font-mono text-sm text-center">
            {COMPANY.gsaContract}
          </span>
          <Link
            to="/about#gsa"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/80 transition text-sm"
          >
            View GSA products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default GSABanner;
