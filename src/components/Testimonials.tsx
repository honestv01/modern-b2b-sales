import React from "react";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Just wanted to give you a great review on the clock I ordered. LEDs are expensive and I've bought a few less expensive ones, but we splurged for this application and it is well worth the added cost. Everyone wants to order more equipment from BRG.",
    name: "Alfred Sauve",
    role: "Technical Director",
    org: "Aerospace Manufacturer",
  },
  {
    quote:
      "We deployed BRG's DuraTime Wi-Fi clocks across 240 patient rooms in two weekends. Zero pulled cable, zero recalibration. Three years later they're all still showing the same time to the second.",
    name: "Janet Ortiz",
    role: "Director of Facilities",
    org: "Regional Health System",
  },
  {
    quote:
      "We needed a Stratum-1 source we could trace to UTC for FAA compliance. The NTP-V2 went in our 1U rack, locked GPS in two minutes, and has held nanosecond accuracy ever since.",
    name: "Marcus Chen",
    role: "Network Operations Lead",
    org: "Class B Airport",
  },
];

const Testimonials: React.FC = () => (
  <section className="bg-secondary/55 text-foreground py-16 lg:py-24 border-y border-border">
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mb-10">
        <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
          What customers say
        </div>
        <h2 className="display-font text-4xl md:text-5xl font-bold tracking-tight">
          {`Three decades of `}
          <span className="text-foreground/50">five-star reviews.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={i}
            className="bg-card/75 backdrop-blur border border-border rounded-xl p-6 flex flex-col"
          >
            <Quote className="w-7 h-7 text-primary mb-4 shrink-0" />
            <p className="text-foreground/80 leading-relaxed mb-5 flex-1 text-[15px]">
              "{t.quote}"
            </p>
            <div className="pt-4 border-t border-border">
              <div className="font-semibold">{t.name}</div>
              <div className="text-xs text-foreground/55">
                {t.role} · {t.org}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
