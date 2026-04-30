import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, Award, CheckCircle2 } from "lucide-react";
import DigitalClock from "./DigitalClock";
import { COMPANY, TIME_ZONES } from "@/data/site";

const heroBg = "https://d64gsuwffb70l.cloudfront.net/69f3119f9ef8a00637de087f_1777537767352_560cf9c4.jpg";

const Hero: React.FC = () => {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-70 saturate-110 contrast-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/65 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/25 via-transparent to-background/80" />
      </div>
      <div className="absolute inset-0 -z-10 bg-grid opacity-20" />

      <div className="container mx-auto px-4 pt-16 lg:pt-24 pb-12">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Trusted by the US Government for {COMPANY.yearsInBusiness} years
          </div>

          <h1 className="display-font text-5xl md:text-7xl font-bold leading-[0.95] mb-6 tracking-tight">
            Precision time displays
            <br />
            <span className="text-foreground/55">for </span>
            <span className="text-primary">any</span>
            <span className="text-foreground/55"> environment</span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mb-8 leading-relaxed">
            From 2 to 24 time zones in a single frame. Factory-synchronized to the U.S. Atomic
            Clock — accurate for life, zero maintenance, no GPS or network wiring required.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/80 transition"
            >
              Browse products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about#gsa"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-card/85 border border-border rounded-md font-semibold hover:border-primary/40 hover:bg-accent/45 transition"
            >
              GSA contract info
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl">
            {[
              { icon: Award, label: `GSA #${COMPANY.gsaContract}` },
              { icon: ShieldCheck, label: "Lifetime accuracy" },
              { icon: Truck, label: "In-stock ships in 1 week" },
              { icon: CheckCircle2, label: "SCIF / secure approved" },
            ].map((b, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2.5 bg-card/85 border border-border rounded-md text-xs"
              >
                <b.icon className="w-4 h-4 text-primary shrink-0" />
                <span className="font-medium text-foreground/85 truncate">{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live world clock strip */}
        <div className="mt-12 lg:mt-16 p-5 lg:p-6 bg-card/70 backdrop-blur-xl border border-border rounded-2xl shadow-[0_18px_50px_-30px_rgb(94_58_82_/_0.35)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-foreground/70">
                Live display preview · 8 zones
              </span>
            </div>
            <Link to="/products/time-zone-clocks" className="text-xs font-medium text-primary hover:underline">
              See clock product line →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {TIME_ZONES.map((tz) => (
              <DigitalClock
                key={tz.city}
                timezone={tz.tz}
                city={tz.city}
                color={tz.color}
                size="md"
                variant="card"
                showSeconds={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
