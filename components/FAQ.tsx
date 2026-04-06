"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "./Motion";

const GRN = "#28D588"; const TXT = "#94A3B8"; const BDR = "#1E2330"; const CARD = "#13161C"; const DIM = "#2A3547";

const faqs = [
  { q: "What do my workers need to do differently?", a: "Nothing. Your workers keep using WhatsApp and voice notes exactly as they do now. The SS-Cortex bot guides any incomplete submission with a follow-up question in the same conversation. No app download. No login. No training session. The agents work on your side of the screen — your team doesn't need to know they exist." },
  { q: "Does this replace Procore?", a: "No. SS-Cortex is the field intelligence layer that feeds Procore — not a replacement. Agents read your project data from Procore and write approved reports, RFIs, and change requests back. Most teams find their Procore records become more complete, not more cluttered." },
  { q: "How do I know the agent outputs are accurate?", a: "Every output passes through the Validation Agent before it reaches your queue. Conflicts are surfaced, not resolved silently. Confidence scores are visible on every output. Nothing leaves the system without your explicit approval. You're not delegating authority to the agents — you're delegating the labor." },
  { q: "What about Dubai Law No. 7?", a: "Dubai Law No. 7 of 2025 mandates electronic platforms with full audit trails for all Dubai construction contracts — effective January 2026. SS-Cortex's immutable site diary and timestamped agent log are built for exactly this. Every submission stored permanently with timestamp, location, and source attribution. Your audit trail maintains itself." },
  { q: "What languages does the system support?", a: "English, Arabic, and Urdu in v1. Hindi and Tagalog in v2. Workers submit in their language by text or voice. Your dashboard presents everything in English. Your team submits in their language. You approve in yours." },
  { q: "Can I run a pilot on one site before committing?", a: "That's exactly how it works. One site, up to 20 workers, 14 days — Reporting Agent and Collection Agent fully active from day one. Your first agent-drafted report arrives within 48 hours of setup. Most pilots convert to paid before 14 days are up — because PMs see the output and won't go back to manual." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section style={{ background: "#0C0E12" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">

        <motion.div
          className="text-center mb-14"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: GRN }}>FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Critical Inquiries</h2>
        </motion.div>

        <motion.div
          className="space-y-2"
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}>
          {faqs.map(({ q, a }, i) => (
            <motion.div key={i} variants={fadeUp}
              className="rounded-xl overflow-hidden" style={{ background: CARD, border: `1px solid ${BDR}` }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left gap-4 transition-colors"
                style={{ color: open === i ? "#fff" : TXT }}>
                <span className="text-[15px] font-medium text-white leading-snug">{q}</span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0" style={{ color: open === i ? GRN : DIM }}>
                  {open === i ? <Minus size={15}/> : <Plus size={15}/>}
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    style={{ overflow: "hidden", borderTop: `1px solid ${BDR}` }}>
                    <p className="px-6 py-5 text-sm leading-relaxed" style={{ color: TXT }}>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
