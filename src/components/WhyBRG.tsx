import React from "react";
import { Clock, Palette, Wifi, Layers, ShieldCheck, Award } from "lucide-react";
import AccuracyMeter from "./AccuracyMeter";

const FEATURES = [
  {
    icon: Clock,
    title: "Accurate for life",
    body: "Factory synchronized to the U.S. Atomic Clock. No GPS, network wiring, or manual adjustments ever required. Time is retained through power outages.",
  },
  {
    icon: Palette,
    title: "Fully customizable LEDs",
    body: "Red, Blue, Green, Yellow, Magenta, Cyan, or White LEDs — or any combination. Three digit sizes cover viewing distances from 40 to 100 feet.",
  },
  {
    icon: Wifi,
    title: "Flexible sync inputs",
    body: "GPS, NTP network, IRIG-B, and SMPTE receivers all supported. Secure SCIF-approved no-radio configurations available for classified environments.",
  },
  {
    icon: Layers,
    title: "Rich display modes",
    body: "UTC/Zulu, Julian day, sunrise/sunset, temperature, 12 or 24-hour, 30-minute time zones, and DST rules — all field-configurable.",
  },
  {
    icon: ShieldCheck,
    title: "Government procurement ready",
    body: "Listed on GSA Advantage and FedMall under contract 47QSMS26D002K. Available to all federal, state, and local agencies at pre-negotiated rates.",
  },
  {
    icon: Award,
    title: "33 years of expertise",
    body: "Founded in 1991. Trusted by the US military, federal agencies, and corporations worldwide. Dedicated sales staff in Derby, Kansas.",
  },
];

const WhyBRG: React.FC = () => (
  <section className="bg-secondary/40 border-y border-border">
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-start">
        <div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
            Why BRG
          </div>
          <h2 className="display-font text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Engineering you<br />can set and forget.
          </h2>
          <p className="text-foreground/65 leading-relaxed mb-8">
            Every clock leaves Derby, Kansas factory-synchronized to the U.S. Atomic Clock. The
            TCXO and OCXO oscillators we use stay accurate within seconds — for the life of the
            display, with no maintenance.
          </p>
          <div className="hidden lg:flex justify-center">
            <AccuracyMeter />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {FEATURES.map((f, i) => (
            <div key={i} className="card-warm p-5">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-foreground/65 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default WhyBRG;
