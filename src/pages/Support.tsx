import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import QuoteBar from "@/components/QuoteBar";
import { ChevronRight, ChevronDown, Phone, Mail, FileText, Film, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/site";

const FAQS = [
  {
    q: "Are BRG clocks accurate without GPS or network?",
    a: "Yes. Every BRG clock leaves Derby, Kansas factory-synchronized to the U.S. Atomic Clock and uses a TCXO oscillator (DuraTime HP uses an OCXO) that holds time within 1 second over 20 years — no GPS, no network, no maintenance ever required.",
  },
  {
    q: "Can I change the LED color after I install the clock?",
    a: "Absolutely. All BRG digital clocks ship with user-changeable multi-color LEDs (Red, Green, Blue, Yellow, Magenta, Cyan, White). The included IR remote lets you switch colors at any time with no factory reprogramming.",
  },
  {
    q: "What's the difference between Wi-Fi, PoE, and OCXO clocks?",
    a: "Wi-Fi and PoE clocks pull NTP time from a master server over your existing network. PoE clocks get power and time on a single Cat-5/6 cable. OCXO (DuraTime HP) clocks are standalone and don't require any network or sync wiring — perfect for SCIF and classified spaces.",
  },
  {
    q: "Are BRG clocks GSA approved?",
    a: `Yes. We hold GSA Contract #${COMPANY.gsaContract} and are listed on GSA Advantage and FedMall. All federal, state, and local agencies receive pre-negotiated pricing.`,
  },
  {
    q: "How long does it take to receive my order?",
    a: "In-stock models ship within one week. Custom configurations and large multi-zone displays typically ship in 4-6 weeks. Call our sales team at " + COMPANY.phone + " for current lead times on specific SKUs.",
  },
  {
    q: "What's the warranty?",
    a: "All BRG clocks carry a one-year manufacturer warranty against defects in materials and workmanship. Our tech support team in Derby answers calls directly — no offshored support — for the life of your clock.",
  },
  {
    q: "Can I display Julian day, sunrise/sunset, or temperature?",
    a: "Yes. BRG bar-segment displays can be field-configured to show Julian day/date, sunrise, sunset, ambient temperature, configurable fixed numbers, or military shipping codes. No factory reprogramming required.",
  },
  {
    q: "Do you support 30-minute time zones?",
    a: "Yes. BRG clocks support all standard world time-zone rules including 30-minute and 45-minute offsets (India, Iran, Nepal, etc.) and rule-based DST that updates automatically as countries change rules.",
  },
];

const Support: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Layout>
      <section className="bg-secondary/40 border-b border-border">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-xs font-mono text-foreground/55 mb-4">
            <Link to="/">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Support</span>
          </div>
          <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">Support</div>
          <h1 className="display-font text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-3xl">
            We answer the phone.<br />
            <span className="text-foreground/55">Real engineers, in Kansas.</span>
          </h1>
          <p className="text-lg text-foreground/65 max-w-2xl">
            BRG has provided lifetime tech support since 1991. No tickets, no offshore call centers,
            no AI chatbots — call {COMPANY.phone} and an engineer picks up.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Phone, title: "Call us", body: COMPANY.phone, link: `tel:${COMPANY.phone}`, sub: "Toll-free, M–F" },
            { icon: Phone, title: "Tech support", body: COMPANY.techSupport, link: `tel:${COMPANY.techSupport}`, sub: "Direct engineering" },
            { icon: Mail, title: "Email", body: COMPANY.email, link: `mailto:${COMPANY.email}`, sub: "Same-day reply" },
            { icon: MessageCircle, title: "Live chat", body: "Click to start", link: "#", sub: "M–F · 8am–4pm CT" },
          ].map((c, i) => (
            <a
              key={i}
              href={c.link}
              className="card-warm p-5 group"
            >
              <c.icon className="w-6 h-6 text-primary mb-3" />
              <div className="text-xs font-mono uppercase tracking-wider text-foreground/55 mb-1">
                {c.title}
              </div>
              <div className="font-bold mb-1 group-hover:text-primary transition truncate">{c.body}</div>
              <div className="text-xs text-foreground/55">{c.sub}</div>
            </a>
          ))}
        </div>

        <div id="faq" className="grid lg:grid-cols-[1fr_2fr] gap-10 scroll-mt-24">
          <div className="lg:sticky lg:top-28 self-start">
            <div className="text-xs font-mono tracking-[0.25em] uppercase text-primary mb-3">FAQs</div>
            <h2 className="display-font text-3xl md:text-4xl font-bold mb-3">Common questions</h2>
            <p className="text-foreground/65 mb-5">
              Compiled from 33 years of customer calls. Don't see your answer? Email{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-primary underline">{COMPANY.email}</a>.
            </p>
          </div>
          <div className="space-y-2">
            {FAQS.map((f, i) => (
              <div key={i} className="card-warm overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-semibold pr-4">{f.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-foreground/40 shrink-0 transition ${
                      open === i ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                {open === i && (
                  <div className="px-5 pb-5 text-foreground/75 leading-relaxed border-t border-border pt-4">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div id="warranty" className="mt-16 grid lg:grid-cols-3 gap-5 scroll-mt-24">
          {[
            { icon: FileText, title: "Documentation library", body: "Manuals, spec sheets, and CAD packs for every product line.", link: "/resources" },
            { icon: Film, title: "Tech support videos", body: "Step-by-step installation, configuration, and replacement walkthroughs.", link: "/resources" },
            { icon: FileText, title: "Warranty & returns", body: "1-year manufacturer warranty. RMA process and policies in plain English.", link: "/resources" },
          ].map((c, i) => (
            <Link to={c.link} key={i} className="card-warm p-6 group">
              <c.icon className="w-7 h-7 text-primary mb-3" />
              <h3 className="display-font text-xl font-bold mb-2 group-hover:text-primary">{c.title}</h3>
              <p className="text-sm text-foreground/65 leading-relaxed">{c.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <QuoteBar />
    </Layout>
  );
};

export default Support;
