"use client";
import { motion } from "framer-motion";
import { fadeUp } from "./Motion";

const GRN = "#28D588"; const TXT = "#94A3B8"; const BDR = "#1E2330"; const CARD = "#13161C"; const DIM = "#64748B";

const metrics = [
  { stat: "85%",   copy: "of construction PMs spend more than a quarter of their working day on tracking and reporting.", source: "Levelset survey, n=540" },
  { stat: "$177B", copy: "lost every year in US construction alone — from rework, missing data, and avoidable mistakes.", source: "McKinsey / industry aggregate" },
  { stat: "73%",   copy: "of AEC professionals haven't adopted AI yet. First movers own the efficiency gap.",             source: "ASCE survey, Dec 2025"      },
];

const testimonials = [
  { quote: "I opened SiteBot at 7am on day two of the pilot and the report was already drafted, validated, ready to approve. I called my site manager to check it hadn't been done manually. It hadn't.", name: "Project Manager", role: "GC Firm · Dubai" },
  { quote: "We're a Procore shop. I was skeptical about adding another layer. But SiteBot doesn't replace Procore — the agents feed it. My Procore data has never been more complete.", name: "Site Manager", role: "GC Firm · Riyadh" },
  { quote: "The Compliance Agent flagged a structural pour without the inspection sign-off. It would have been buried in the WhatsApp scroll. The agent caught it before it became an incident.", name: "Project Director", role: "Contracting Firm · Abu Dhabi" },
];

const staggerGrid = { hidden: {}, show: { transition: { staggerChildren: 0.11 } } };

export default function SocialProof() {
  return (
    <section id="social-proof" style={{ background: "#111318" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          className="max-w-xl mx-auto text-center mb-14"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: GRN }}>Evidence</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Empowered for Institutional Trust
          </h2>
        </motion.div>

        {/* Metrics */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerGrid}>
          {metrics.map(({ stat, copy, source }) => (
            <motion.div key={stat} variants={fadeUp}
              className="rounded-xl p-7" style={{ background: CARD, border: `1px solid ${BDR}` }}>
              <motion.p
                className="text-4xl font-bold font-mono mb-3" style={{ color: GRN }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                {stat}
              </motion.p>
              <p className="text-sm text-white leading-relaxed mb-3">{copy}</p>
              <p className="text-xs italic" style={{ color: TXT }}>{source}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerGrid}>
          {testimonials.map(({ quote, name, role }) => (
            <motion.div key={name} variants={fadeUp}
              className="rounded-xl p-7 flex flex-col" style={{ background: CARD, border: `1px solid ${BDR}` }}>
              <p className="text-3xl font-serif mb-4" style={{ color: "rgba(40,213,136,0.3)" }}>"</p>
              <p className="text-sm leading-relaxed flex-1 mb-5 italic" style={{ color: TXT }}>{quote}</p>
              <div className="pt-4" style={{ borderTop: `1px solid ${BDR}` }}>
                <p className="text-xs font-semibold text-white">{name}</p>
                <p className="text-xs mt-0.5" style={{ color: TXT }}>{role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dubai Law block */}
        <motion.div
          className="rounded-xl p-8"
          style={{ background: CARD, border: "1px solid rgba(40,213,136,0.2)" }}
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.2 }}>
          <div className="flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full" style={{ background: GRN }}/>
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: GRN }}>
                  Dubai Law No. 7 · Compliance
                </p>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Designed for Dubai Law No. 7 compliance.</h3>
              <p className="text-sm leading-relaxed max-w-2xl" style={{ color: TXT }}>
                Dubai Law No. 7 of 2025 mandates electronic platforms with full audit trails for all
                Dubai construction contracts — effective January 2026. SiteBot's immutable site diary
                and timestamped agent log store every submission permanently with timestamp, location,
                and source attribution. Your audit trail maintains itself.
              </p>
            </div>
            <a href="#" className="shrink-0 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap btn-ghost-hover"
              style={{ border: "1px solid rgba(40,213,136,0.3)", color: GRN }}>
              Read compliance overview →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
