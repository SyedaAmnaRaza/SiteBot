"use client";
import { motion } from "framer-motion";
import { fadeUp } from "./Motion";

const GRN = "#28D588"; const TXT = "#94A3B8"; const DIM = "#64748B";

const reducers = ["No credit card", "Set up in 30 minutes", "Cancel any time", "Your agents, your data"];

export default function FinalCTA() {
  return (
    <section style={{ background: "#111318" }} className="py-24 lg:py-32 relative overflow-hidden">

      {/* Ambient glow */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-3xl"
        style={{ background: GRN, opacity: 0.06 }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.06, 0.09, 0.06] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}/>

      <div className="relative mx-auto max-w-3xl px-6 lg:px-8 text-center">
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>

          <motion.div variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 mb-8"
            style={{ borderColor: "rgba(40,213,136,0.2)", background: "rgba(40,213,136,0.06)" }}>
            <span className="h-1.5 w-1.5 rounded-full pulse" style={{ background: GRN }}/>
            <span className="text-xs font-medium" style={{ color: GRN }}>Agents ready to deploy</span>
          </motion.div>

          <motion.h2 variants={fadeUp}
            className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight mb-5">
            Your agents are ready.{" "}
            <br className="hidden sm:block"/>
            <span style={{ color: GRN }}>Your first report is 48 hours away.</span>
          </motion.h2>

          <motion.p variants={fadeUp}
            className="text-lg leading-relaxed mb-10 max-w-md mx-auto" style={{ color: TXT }}>
            One site. No credit card. Your Reporting Agent and Compliance Agent are live the day you connect your project.
          </motion.p>

          <motion.div variants={fadeUp}>
            <a href="#pricing"
              className="inline-flex items-center gap-2 rounded-lg px-8 py-4 text-[15px] font-semibold transition-opacity hover:opacity-90"
              style={{ background: GRN, color: "#0C0E12" }}>
              Activate Your Free Pilot →
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1.5">
            {reducers.map((r) => (
              <span key={r} className="text-xs" style={{ color: DIM }}>{r}</span>
            ))}
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 text-sm" style={{ color: DIM }}>
            Managing a portfolio of sites?{" "}
            <a href="#pricing" style={{ color: GRN }} className="hover:opacity-80 transition-opacity">
              Talk to our team →
            </a>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
