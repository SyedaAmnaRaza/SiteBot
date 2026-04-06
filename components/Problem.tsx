"use client";
import { Clock, AlertTriangle, Unlink } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "./Motion";

const BG = "#0C0E12"; const CARD = "#13161C"; const BDR = "#1E2330";
const GRN = "#28D588"; const TXT = "#94A3B8";

const cards = [
  { icon: Clock,         title: "The Time Gap",       subtitle: "An hour every day, manually rebuilding a report from scratch.",                   desc: "Tasks, headcount, materials, weather — pulled from three WhatsApp groups, a spreadsheet, and memory. Reformatted for the client. Pushed to Procore. Repeated every evening." },
  { icon: AlertTriangle, title: "Safety Blind Spot",  subtitle: "A safety issue happened on site. You found out three days later.",                desc: "By the time it surfaced in a status call, it was buried in the WhatsApp archive — un-actioned, undocumented, and already a liability. The record you needed didn't exist." },
  { icon: Unlink,        title: "The Procore Gap",    subtitle: "Procore has perfect records for the office. Zero idea what happened on site.",    desc: "Your workers don't log in. DPRs come in when foremen remember. The real record for your $50M project is Procore, a spreadsheet, and 400 WhatsApp messages from this week." },
];

export default function Problem() {
  return (
    <section style={{ background: BG }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="max-w-2xl mx-auto text-center mb-14"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: GRN }}>The problem</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            The Burden of Modern Site PMs
          </h2>
          <p className="text-base leading-relaxed" style={{ color: TXT }}>
            You were hired to manage a project — not to spend half your day compiling data that should compile itself.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
          {cards.map(({ icon: Icon, title, subtitle, desc }) => (
            <motion.div key={title} variants={fadeUp}
              className="card-hover rounded-xl p-6 transition-colors duration-200"
              style={{ background: CARD, border: `1px solid ${BDR}` }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg mb-5"
                style={{ background: "rgba(40,213,136,0.08)", border: "1px solid rgba(40,213,136,0.15)" }}>
                <Icon size={16} strokeWidth={1.5} style={{ color: GRN }}/>
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: GRN }}>{title}</p>
              <p className="text-[15px] font-semibold text-white leading-snug mb-3">{subtitle}</p>
              <p className="text-sm leading-relaxed" style={{ color: TXT }}>{desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="mt-12 text-center text-sm font-medium"
          style={{ color: GRN }}
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.5 }}>
          Every one of these is a job your agents can own — starting the day you activate your pilot.
        </motion.p>
      </div>
    </section>
  );
}
