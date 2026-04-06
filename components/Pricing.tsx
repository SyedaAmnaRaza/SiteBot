"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "./Motion";

const GRN = "#28D588"; const TXT = "#94A3B8"; const BDR = "#1E2330"; const CARD = "#13161C"; const DIM = "#64748B";

const tiers = [
  {
    name: "Try Free", price: { monthly: "0", annual: "0" }, period: "14 days",
    target: "Test the full agent experience on one active site",
    highlight: false,
    features: ["Reporting Agent — daily reports", "Collection Agent — auto follow-up", "PM dashboard", "WhatsApp + voice, up to 20 workers", "English + Arabic support", "No credit card required"],
    cta: "Activate Free Pilot →", note: "First agent report in 48 hours",
  },
  {
    name: "$399", price: { monthly: "470", annual: "399" }, period: "/site/month",
    target: "Full 6-agent platform for one or two active sites",
    highlight: true, badge: "Most Popular",
    features: ["All 6 agents — full fleet", "Up to 50 workers per site", "Procore + Autodesk CC integration", "Arabic, Urdu & English support", "Custom report templates (up to 3)", "Email support, 24-hr response"],
    cta: "Activate Free Pilot →", note: "Upgrade during pilot anytime",
  },
  {
    name: "$899", price: { monthly: "1,060", annual: "899" }, period: "/site/month",
    target: "Complex sites with heavy compliance and reporting needs",
    highlight: false,
    features: ["Everything in Growth", "Unlimited workers per site", "Unlimited custom templates", "Priority support — 4hr dedicated PM", "Digital twin integration", "Advanced compliance analytics + audit export", "White-labelled report output"],
    cta: "Activate Free Pilot →", note: "",
  },
];

const reducers = ["No per-seat fees", "All 6 agents in every paid tier", "Procore included", "Full data export on cancel"];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" style={{ background: "#111318" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          className="max-w-xl mx-auto text-center mb-12"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: GRN }}>Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-6">Structural Investment</h2>

          <div className="inline-flex items-center gap-1 rounded-full p-1.5" style={{ background: CARD, border: `1px solid ${BDR}` }}>
            {[false, true].map((isAnnual) => (
              <button key={String(isAnnual)} onClick={() => setAnnual(isAnnual)}
                className="rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200"
                style={{
                  background: annual === isAnnual ? BDR : "transparent",
                  color: annual === isAnnual ? "#fff" : TXT,
                }}>
                {isAnnual ? (
                  <span className="flex items-center gap-1.5">
                    Annual
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                      style={{ background: "rgba(40,213,136,0.15)", color: GRN }}>
                      Save 15%
                    </span>
                  </span>
                ) : "Monthly"}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8"
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}>
          {tiers.map((tier) => (
            <motion.div key={tier.name} variants={fadeUp}
              className="relative rounded-xl p-7 flex flex-col"
              style={{ background: CARD, border: `1px solid ${tier.highlight ? "rgba(40,213,136,0.4)" : BDR}` }}>
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="badge">{tier.badge}</span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-medium mb-2" style={{ color: TXT }}>{tier.name}</p>
                <div className="flex items-end gap-1 mb-2">
                  {tier.price.annual === "0" ? (
                    <span className="text-4xl font-bold text-white font-mono">Free</span>
                  ) : (
                    <>
                      <span className="text-lg mt-2" style={{ color: TXT }}>$</span>
                      <motion.span
                        key={`${tier.name}-${annual}`}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-4xl font-bold text-white font-mono">
                        {annual ? tier.price.annual : tier.price.monthly}
                      </motion.span>
                      <span className="text-sm mb-1.5" style={{ color: TXT }}>{tier.period}</span>
                    </>
                  )}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: TXT }}>{tier.target}</p>
              </div>

              <ul className="space-y-3 mb-7 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: TXT }}>
                    <Check size={13} strokeWidth={2.5} className="shrink-0 mt-0.5" style={{ color: GRN }}/>
                    {f}
                  </li>
                ))}
              </ul>

              <div>
                <a href="#" className="block w-full rounded-lg py-3 text-sm font-semibold text-center transition-colors"
                  style={tier.highlight
                    ? { background: GRN, color: "#0C0E12" }
                    : { background: BDR, color: "#fff" }}>
                  {tier.cta}
                </a>
                {tier.note && <p className="mt-2 text-center text-xs" style={{ color: DIM }}>{tier.note}</p>}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enterprise */}
        <motion.div
          className="rounded-xl px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
          style={{ background: CARD, border: `1px solid ${BDR}` }}
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.4 }}>
          <div>
            <p className="text-sm font-semibold text-white mb-0.5">Portfolio</p>
            <p className="text-sm" style={{ color: TXT }}>
              5+ active sites · Custom ACV · Multi-site dashboard · SLA guarantee · NEOM and Aramco-scale deployment
            </p>
          </div>
          <a href="#" className="shrink-0 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap btn-ghost-hover"
            style={{ borderColor: BDR, color: TXT }}>
            Talk to our team →
          </a>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {reducers.map((r) => (
            <p key={r} className="text-xs flex items-center gap-1.5" style={{ color: DIM }}>
              <span style={{ color: GRN }}>·</span>{r}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
