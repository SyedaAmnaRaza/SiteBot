"use client";
import { Smartphone, Cpu, CheckSquare } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "./Motion";

const GRN = "#28D588"; const TXT = "#94A3B8"; const BDR = "#1E2330"; const CARD = "#13161C";

const steps = [
  { n: "01", icon: Smartphone,  title: "1-Click WhatsApp Onboarding", desc: "Workers send updates via WhatsApp, voice, or photo — no new app, no login, no training. The SS-Cortex bot guides incomplete submissions with follow-up questions. Data validated before any agent touches it." },
  { n: "02", icon: Cpu,         title: "6-Agent Processing",           desc: "Six agents run in parallel: Reporting drafts your daily report. Compliance scans for safety flags. Plan tracks contract deviations. Collection follows up on missing updates. Submission prepares RFIs. Validation cross-checks every output." },
  { n: "03", icon: CheckSquare, title: "PM Reviews & Approves",        desc: "Every report, flag, RFI, and plan update lands in your queue. Approve in one click. Edit if needed. Nothing is distributed without your explicit sign-off. Agents remove the labor — not your judgment." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: "#111318" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="max-w-xl mx-auto text-center mb-16"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: GRN }}>Deployment</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">Zero Friction Deployment</h2>
          <p className="text-base" style={{ color: TXT }}>Configure once. Your agents work every day after that.</p>
        </motion.div>

        <motion.div
          className="relative grid grid-cols-1 lg:grid-cols-3 gap-5"
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.13 } } }}>
          <div className="hidden lg:block absolute top-10 left-[calc(33.33%+12px)] right-[calc(33.33%+12px)] h-px"
            style={{ background: `linear-gradient(90deg, rgba(40,213,136,0.35), rgba(40,213,136,0.08))` }}/>

          {steps.map(({ n, icon: Icon, title, desc }) => (
            <motion.div key={n} variants={fadeUp}
              className="card-hover rounded-xl p-6 transition-colors duration-200"
              style={{ background: CARD, border: `1px solid ${BDR}` }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ background: "rgba(40,213,136,0.1)", border: "1px solid rgba(40,213,136,0.22)" }}>
                  <Icon size={16} strokeWidth={1.5} style={{ color: GRN }}/>
                </div>
                <span className="text-3xl font-bold font-mono" style={{ color: "#1E2330" }}>{n}</span>
              </div>
              <h3 className="text-[15px] font-semibold text-white mb-3">{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: TXT }}>{desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex justify-center"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.5 }}>
          <div className="btn-ghost-hover inline-flex items-center gap-3 rounded-lg px-5 py-3.5 text-sm cursor-pointer transition-colors"
            style={{ border: `1px solid ${BDR}`, color: TXT, background: CARD }}>
            <div className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{ background: "rgba(40,213,136,0.12)", border: "1px solid rgba(40,213,136,0.22)" }}>
              <svg width="9" height="11" viewBox="0 0 10 12" fill={GRN}><path d="M0 0L10 6L0 12V0Z"/></svg>
            </div>
            Watch 90-second walkthrough — contract upload to first agent report
          </div>
        </motion.div>
      </div>
    </section>
  );
}
