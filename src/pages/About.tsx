import React from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import QuoteBar from "@/components/QuoteBar";
import AccuracyMeter from "@/components/AccuracyMeter";
import { ChevronRight, Award, Factory, Users, ShieldCheck, Globe2 } from "lucide-react";
import { COMPANY } from "@/data/site";

const TIMELINE = [
  { year: "1991", title: "Founded in Derby, Kansas", body: "BRG Precision Products opens its doors building custom digital time-zone displays for broadcast facilities." },
  { year: "1998", title: "First federal contract", body: "BRG ships its first multi-zone display to the Department of Defense — the start of a 25+ year federal partnership." },
  { year: "2005", title: "GSA listing", body: "Awarded GSA Schedule contract, making BRG products directly orderable by every federal, state, and local agency." },
  { year: "2012", title: "DuraTime synchronized line", body: "Launches PoE and Wi-Fi synchronized clocks with OCXO oscillators rated for 20-year standalone accuracy." },
  { year: "2018", title: "NTP-V2 Stratum-1 server", body: "Releases the BRG NTP-V2, putting GPS-disciplined time distribution into a 1U rack-mount chassis." },
  { year: "2024", title: "Contract renewed: 47QSMS26D002K", body: "GSA renewal extends BRG's federal partnership through the next decade." },
];

const About: React.FC = () => (
  <Layout>
    <section className="bg-secondary/40 border-b border-border">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-4">
          <Link to="/">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span>About</span>
        </div>
        <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">About BRG</div>
        <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-3xl">
          {COMPANY.yearsInBusiness} years building<br />
          <span className="text-foreground/55">precision time displays in Kansas.</span>
        </h1>
        <p className="text-lg text-foreground/65 max-w-2xl">
          BRG Precision Products has been engineering and manufacturing custom digital clocks from
          our facility in Derby, Kansas since {COMPANY.founded}. Every product is designed,
          assembled, and tested in the United States.
        </p>
      </div>
    </section>

    <section className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-5">
      {[
        { icon: Factory, label: "Made in USA", body: "Designed, assembled, and tested in Derby, KS." },
        { icon: Users, label: "Family-run", body: "Same engineering team for over 30 years." },
        { icon: Globe2, label: "Worldwide", body: "Customers in 47 countries. Real US support." },
      ].map((b, i) => (
        <div key={i} className="card-warm p-6">
          <b.icon className="w-7 h-7 text-primary mb-3" />
          <h3 className="font-bold mb-2">{b.label}</h3>
          <p className="text-sm text-foreground/65 leading-relaxed">{b.body}</p>
        </div>
      ))}
    </section>

    <section className="container mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border">
          <img
            src="https://d64gsuwffb70l.cloudfront.net/69f3119f9ef8a00637de087f_1777538205980_d2067156.jpg"
            alt="BRG Precision Products factory in Derby, Kansas"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Our facility</div>
          <h2 className="display-font text-3xl md:text-4xl font-bold mb-4">600 River Street, Derby</h2>
          <p className="text-foreground/70 leading-relaxed mb-3">
            Our manufacturing floor sits just south of Wichita, Kansas — the historical heart of
            American aerospace manufacturing. We share suppliers, talent, and standards with the
            companies that build airplanes for a living.
          </p>
          <p className="text-foreground/70 leading-relaxed">
            Every BRG clock is hand-assembled, calibrated against an in-house atomic time reference,
            burn-in tested for 72 hours, and then carefully packed for shipment. We don't outsource
            any of it.
          </p>
        </div>
      </div>
    </section>

    <section id="accuracy" className="bg-secondary/40 border-y border-border scroll-mt-24">
      <div className="container mx-auto px-4 py-14 grid lg:grid-cols-[1fr_2fr] gap-10 items-center">
        <div className="flex justify-center">
          <AccuracyMeter size={280} />
        </div>
        <div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Clock accuracy</div>
          <h2 className="display-font text-3xl md:text-4xl font-bold mb-4">Three classes of timekeeping</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { tier: "Consumer", drift: "10 minutes / year", color: "bg-primary/15 text-foreground border-primary/25", note: "Typical wall clock" },
              { tier: "Precision", drift: "1 minute / year", color: "bg-secondary/80 text-foreground border-secondary", note: "BRG TCXO clocks" },
              { tier: "Atomic-class", drift: "0.06 sec / year", color: "bg-accent text-accent-foreground border-accent", note: "BRG OCXO + DuraTime HP" },
            ].map((t, i) => (
              <div key={i} className={`rounded-lg border p-4 ${t.color}`}>
                <div className="text-xs font-mono uppercase tracking-wider mb-1">{t.tier}</div>
                <div className="font-bold text-lg">{t.drift}</div>
                <div className="text-xs mt-1 opacity-80">{t.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="container mx-auto px-4 py-14">
      <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">History</div>
      <h2 className="display-font text-3xl md:text-4xl font-bold mb-10">Three decades of precision</h2>
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
        {TIMELINE.map((t, i) => (
          <div key={i} className="relative pl-12 pb-8 last:pb-0">
            <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background ring-2 ring-primary/30" />
            <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">{t.year}</div>
            <h3 className="font-bold text-lg mb-1">{t.title}</h3>
            <p className="text-foreground/70 leading-relaxed">{t.body}</p>
          </div>
        ))}
      </div>
    </section>

    {/* GSA */}
    <section id="gsa" className="bg-accent/60 text-foreground border-y border-border scroll-mt-24">
      <div className="container mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">
            Government procurement
          </div>
          <h2 className="display-font text-3xl md:text-4xl font-bold mb-4">
            GSA Contract #{COMPANY.gsaContract}
          </h2>
          <p className="text-foreground/75 leading-relaxed mb-5">
            BRG is listed on GSA Advantage and FedMall under our current Multiple Award Schedule
            contract. Every federal, state, and local agency can purchase BRG products at
            pre-negotiated rates with no further competition required.
          </p>
          <ul className="space-y-2 mb-6">
            {[
              "Multiple Award Schedule (MAS) — Information Technology",
              "FedMall and GSA Advantage — direct online ordering",
              "FAR & DFARS compliant",
              "Made in USA — Trade Agreements Act compliant",
            ].map((b, i) => (
              <li key={i} className="flex gap-2.5 text-foreground/85">
                <ShieldCheck className="w-4 h-4 text-primary mt-1 shrink-0" />
                {b}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/80"
          >
            Get GSA pricing
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-square bg-card/70 rounded-xl border border-border p-5 flex flex-col justify-between">
            <Award className="w-8 h-8 text-primary" />
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1">Contract</div>
              <div className="font-mono text-2xl font-bold">{COMPANY.gsaContract}</div>
            </div>
          </div>
          <div className="aspect-square bg-card/70 rounded-xl border border-border p-5 flex flex-col justify-between">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1">Compliance</div>
              <div className="font-bold text-lg">FAR · DFARS · TAA</div>
            </div>
          </div>
          <div className="aspect-square bg-card/70 rounded-xl border border-border p-5 flex flex-col justify-between">
            <Factory className="w-8 h-8 text-primary" />
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1">Origin</div>
              <div className="font-bold text-lg">Made in USA</div>
            </div>
          </div>
          <div className="aspect-square bg-card/70 rounded-xl border border-border p-5 flex flex-col justify-between">
            <Globe2 className="w-8 h-8 text-primary" />
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1">Catalogs</div>
              <div className="font-bold text-lg">GSA Advantage · FedMall</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <QuoteBar />
  </Layout>
);

export default About;
