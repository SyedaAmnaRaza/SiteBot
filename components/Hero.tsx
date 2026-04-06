"use client";
import { motion } from "framer-motion";
import { fadeUp, slideRight } from "./Motion";

const BG   = "#0C0E12";
const CARD = "#13161C";
const BDR  = "#1E2330";
const GRN  = "#28D588";
const TXT  = "#94A3B8";
const DIM  = "#64748B";

const queueItems = [
  { agent: "Reporting Agent",  status: "Daily Report · Ready for Review", conf: "97%", ok: true  },
  { agent: "Compliance Agent", status: "2 Flags · Safety · Site B",        conf: "91%", ok: false },
  { agent: "Plan Agent",       status: "Progress 67% · Baseline 71%",      conf: "88%", ok: false },
];

const stats = [
  { value: "230K+", label: "Job sites using WhatsApp input"     },
  { value: "85%",   label: "PMs burdened by daily reporting"    },
  { value: "48hrs", label: "To your first agent-drafted report" },
];

const leftStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28"
      style={{ background: `linear-gradient(155deg, ${BG} 55%, #0F1318 100%)` }}>

      <div className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: `radial-gradient(${GRN} 1px, transparent 1px)`, backgroundSize: "48px 48px", opacity: 0.03 }}/>
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
        style={{ background: `radial-gradient(circle, rgba(40,213,136,0.12) 0%, transparent 65%)` }}/>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left ── */}
          <motion.div variants={leftStagger} initial="hidden" animate="show">

            <motion.div variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-8"
              style={{ border: `1px solid rgba(40,213,136,0.18)`, background: "rgba(40,213,136,0.06)" }}>
              <span className="h-1.5 w-1.5 rounded-full pulse" style={{ background: GRN }}/>
              <span className="text-xs font-medium tracking-wide" style={{ color: GRN }}>
                Agentic PM platform · Built for MENA
              </span>
            </motion.div>

            <motion.h1 variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-white mb-6">
              Six AI agents run<br className="hidden sm:block"/>
              your construction<br className="hidden sm:block"/>
              project.{" "}
              <span style={{ color: GRN }}>You run<br className="hidden sm:block"/>the decisions.</span>
            </motion.h1>

            <motion.p variants={fadeUp}
              className="text-base lg:text-lg leading-relaxed mb-10 max-w-[500px]" style={{ color: TXT }}>
              Construction PMs spend 40–60% of every day on work that requires no judgment — just time.
              SiteBot assigns each of those jobs to a dedicated AI agent, so your morning starts with
              decisions waiting for your approval, not data waiting for your attention.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 mb-4">
              <a href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-semibold transition-opacity hover:opacity-90"
                style={{ background: GRN, color: "#0C0E12" }}>
                Activate Free Pilot →
              </a>
              <a href="#how-it-works"
                className="btn-ghost-hover inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3.5 text-[15px] font-medium transition-colors"
                style={{ borderColor: BDR, color: TXT }}>
                See how it works ↓
              </a>
            </motion.div>

            <motion.p variants={fadeUp} className="text-xs mb-10" style={{ color: TXT }}>
              One site · No credit card · First agent-drafted report in 48 hours
            </motion.p>

            <motion.div variants={fadeUp}
              className="flex flex-wrap gap-8 pt-6" style={{ borderTop: `1px solid ${BDR}` }}>
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-xl font-bold" style={{ color: GRN }}>{value}</p>
                  <p className="text-xs mt-0.5" style={{ color: TXT }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right — Dashboard ── */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative">
            <div className="absolute -inset-4 rounded-3xl opacity-15 blur-3xl"
              style={{ background: `linear-gradient(135deg, ${GRN}, transparent 60%)` }}/>

            <div className="relative rounded-2xl overflow-hidden"
              style={{ background: CARD, border: `1px solid ${BDR}` }}>

              <div className="flex items-center justify-between px-4 py-3"
                style={{ background: "#0F1117", borderBottom: `1px solid ${BDR}` }}>
                <div className="flex items-center gap-1.5">
                  {[0,1,2].map(i => <span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: BDR }}/>)}
                </div>
                <span className="text-xs font-mono" style={{ color: TXT }}>sitebot · dashboard</span>
                <span className="badge text-[10px]">Live</span>
              </div>

              <div className="px-5 pt-5 pb-3">
                <div className="flex items-end justify-between mb-2">
                  <p className="text-xs font-semibold text-white">Site Progress vs. Baseline</p>
                  <span className="text-xs font-mono" style={{ color: GRN }}>−4% deviation</span>
                </div>
                <div className="flex items-end gap-[3px] h-14">
                  {[38,50,44,60,55,68,62,70,65].map((h, i) => (
                    <motion.div key={i} className="flex-1 rounded-sm"
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: 0.6 + i * 0.06, ease: "easeOut" }}
                      style={{
                        background: i === 8 ? GRN : `rgba(40,213,136,${i % 2 === 0 ? "0.15" : "0.25"})`,
                      }}/>
                  ))}
                </div>
                <div className="flex justify-between mt-1.5">
                  <span className="text-[10px]" style={{ color: TXT }}>Week 1</span>
                  <span className="text-[10px]" style={{ color: TXT }}>Today</span>
                </div>
              </div>

              <div className="h-px mx-5" style={{ background: BDR }}/>

              <div className="flex items-center justify-between px-5 py-3">
                <p className="text-xs font-semibold text-white">Agent Queue</p>
                <span className="text-xs" style={{ color: TXT }}>3 pending review</span>
              </div>

              <div style={{ borderTop: `1px solid ${BDR}` }}>
                {queueItems.map((item, i) => (
                  <motion.div key={item.agent}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.9 + i * 0.1, ease: "easeOut" }}
                    className="flex items-center justify-between px-5 py-3.5"
                    style={{ borderBottom: i < queueItems.length - 1 ? `1px solid ${BDR}` : undefined }}>
                    <div className="min-w-0">
                      <p className="text-[11px] mb-0.5" style={{ color: TXT }}>{item.agent}</p>
                      <p className="text-[13px] font-medium text-white truncate">{item.status}</p>
                    </div>
                    <div className="flex items-center gap-2.5 ml-3 shrink-0">
                      <span className="text-xs font-mono" style={{ color: item.ok ? GRN : "#F59E0B" }}>
                        {item.conf}
                      </span>
                      <button className="rounded px-2.5 py-1 text-[11px] font-semibold"
                        style={{ background: "rgba(40,213,136,0.1)", color: GRN, border: "1px solid rgba(40,213,136,0.2)" }}>
                        Approve
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="px-5 py-3" style={{ background: "#0F1117", borderTop: `1px solid ${BDR}` }}>
                <p className="text-[10px] mb-2" style={{ color: TXT }}>Latest field input</p>
                <div className="flex items-start gap-2">
                  <div className="h-6 w-6 rounded-full flex items-center justify-center shrink-0 text-[9px] font-bold"
                    style={{ background: BDR, color: "#94A3B8" }}>FM</div>
                  <div className="rounded-lg px-3 py-2 flex-1" style={{ background: "#1A1F2B", border: `1px solid ${BDR}` }}>
                    <p className="text-xs" style={{ color: TXT }}>
                      Piling complete on Grid C4–C7. 28 workers on site. No issues.
                    </p>
                    <p className="text-[10px] mt-1" style={{ color: DIM }}>WhatsApp · 06:47am · ✓ validated</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
