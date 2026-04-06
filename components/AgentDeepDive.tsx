"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "./Motion";

const GRN = "#28D588"; const TXT = "#94A3B8"; const BDR = "#1E2330"; const CARD = "#13161C"; const DIM = "#64748B";

const tabs = [
  {
    label: "Reporting Agent",
    headline: "From 24 hours of field data to an approved report — before your morning briefing.",
    body: ["The Reporting Agent pulls every validated submission from the prior 24 hours — workforce count, tasks completed, materials logged, weather (API-sourced), issues flagged, and progress vs. your contract plan — and assembles your daily report.", "Coverage gaps are flagged explicitly: if data coverage is below 70%, the report is marked Incomplete with specific gaps listed. You know exactly what you're approving.", "Review, edit if needed, approve in one click. Distribution is automatic."],
    callout: null,
    stat: { value: "85%", label: "of PMs spend >25% of their day on tracking and reporting", source: "Levelset, n=540" },
  },
  {
    label: "Validation Agent",
    headline: "Every other agent's output is cross-checked before it reaches you.",
    body: ["The Validation Agent runs after every other agent produces an output. It checks for consistency across the data stream.", "If the Collection Agent marks a submission as complete but the Compliance Agent flags the same update as suspicious, the Validation Agent surfaces both views with a recommended resolution.", "Every agent output carries a confidence score. Low-confidence outputs are flagged, not hidden. Nothing bypasses this layer."],
    callout: "The Validation Agent is what makes agent outputs trustworthy rather than just automated. It is the layer no competitor has built.",
    stat: null,
  },
  {
    label: "Plan Agent",
    headline: "Upload your contract. Your project baseline is live before end of day.",
    body: ["Upload any contract PDF or Word document. The Plan Agent extracts scope, milestones, BOQ items, payment triggers, obligations, and penalty clauses — every item linked to its source paragraph.", "Ambiguous clauses are flagged with a risk rating. A completeness check identifies missing standard elements before the plan is approved.", "Once approved, every subsequent field update is automatically measured against the baseline. Deviation alerts fire when progress diverges from plan."],
    callout: "NotebookLM-style source attribution — every extracted item links to its exact contract clause.",
    stat: null,
  },
];

export default function AgentDeepDive() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <section id="deep-dive" style={{ background: "#0C0E12" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          className="max-w-xl mx-auto text-center mb-14"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: GRN }}>Under the hood</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How the agents work —{" "}
            <span style={{ color: TXT }}>and why you can trust what lands in your queue.</span>
          </h2>
        </motion.div>

        {/* Tab strip */}
        <div className="flex border-b mb-10 overflow-x-auto" style={{ borderColor: BDR }}>
          {tabs.map((t, i) => (
            <button key={t.label} onClick={() => setActive(i)}
              className="shrink-0 px-6 py-3 text-sm font-medium border-b-2 transition-all duration-200"
              style={{
                borderColor: active === i ? GRN : "transparent",
                color: active === i ? "#fff" : TXT,
              }}>
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Copy */}
            <div>
              <h3 className="text-xl lg:text-2xl font-bold text-white leading-snug mb-5">{tab.headline}</h3>
              {tab.body.map((para, i) => (
                <p key={i} className="text-sm leading-relaxed mb-4" style={{ color: TXT }}>{para}</p>
              ))}
              {tab.callout && (
                <div className="mt-5 rounded-lg px-5 py-4" style={{ borderLeft: `2px solid ${GRN}`, background: "rgba(40,213,136,0.05)" }}>
                  <p className="text-sm font-medium" style={{ color: GRN }}>{tab.callout}</p>
                </div>
              )}
              {tab.stat && (
                <div className="mt-5 rounded-lg p-5 flex items-start gap-4" style={{ background: CARD, border: `1px solid ${BDR}` }}>
                  <p className="text-3xl font-bold font-mono shrink-0" style={{ color: GRN }}>{tab.stat.value}</p>
                  <div>
                    <p className="text-sm text-white leading-snug">{tab.stat.label}</p>
                    <p className="text-xs mt-1 italic" style={{ color: DIM }}>{tab.stat.source}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Mockup placeholder */}
            <div className="rounded-xl overflow-hidden" style={{ background: CARD, border: `1px solid ${BDR}` }}>
              <div className="flex items-center gap-1.5 px-4 py-3 border-b" style={{ background: "#0C0E12", borderColor: BDR }}>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: BDR }}/>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: BDR }}/>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: BDR }}/>
                <span className="ml-2 text-xs font-mono" style={{ color: DIM }}>{tab.label}</span>
              </div>
              <div className="p-8 min-h-64 flex flex-col items-center justify-center text-center gap-3">
                <motion.div
                  className="h-12 w-12 rounded-full flex items-center justify-center"
                  style={{ border: `1px solid ${BDR}`, background: "#0C0E12" }}
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                  <span className="h-2 w-2 rounded-full pulse" style={{ background: GRN }}/>
                </motion.div>
                <p className="text-sm" style={{ color: TXT }}>{tab.label} output mockup</p>
                <p className="text-xs max-w-xs" style={{ color: DIM }}>[PLACEHOLDER — add product screenshot before launch]</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
