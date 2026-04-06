"use client";
import { FileText, Shield, BookOpen, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "./Motion";

const GRN = "#28D588"; const TXT = "#94A3B8"; const BDR = "#1E2330"; const CARD = "#13161C";

const agents = [
  { icon: FileText,      badge: "Active daily",           title: "Reporting Agent",    desc: "Pulls 24hrs of validated field data and drafts your full daily report — workforce, tasks, materials, weather, issues, progress vs. plan. In your queue every morning.", highlight: false },
  { icon: Shield,        badge: "Monitors continuously",  title: "Compliance Agent",   desc: "Scans every update for safety violations, regulatory flags, and risk deviations. Push alert with worker name, timestamp, and photo within minutes of the submission.", highlight: false },
  { icon: BookOpen,      badge: "Contract-aware",         title: "Plan Agent",         desc: "Upload any contract PDF. Extracts scope, milestones, BOQ, payment triggers, risk clauses — linked to source paragraphs. Every update measured against baseline automatically.", highlight: false },
  { icon: MessageSquare, badge: "Auto follow-up",         title: "Collection Agent",   desc: "Tracks who owes updates and when. Sends WhatsApp follow-up if submission is late. Escalates to foreman, then to you — only if unresolved. Dashboard shows rates, not missed messages.", highlight: false },
  { icon: Send,          badge: "On-demand",              title: "Submission Agent",   desc: "Trigger an RFI from any flagged item. Full draft back in seconds — issue description, affected clauses, timeline impact, site photos. Approve, push to Procore. Done.", highlight: false },
  { icon: CheckCircle2,  badge: "Cross-checks all agents",title: "Validation Agent",   desc: "Runs after every agent produces output. Flags conflicts, attaches confidence scores, surfaces only what passes cross-check. If two agents disagree, you get both views — not a silent override.", highlight: true },
];

export default function AgentFleet() {
  return (
    <section id="agents" style={{ background: "#0C0E12" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          className="max-w-xl mx-auto text-center mb-14"
          variants={fadeUp} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: GRN }}>The agent fleet</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">Your Specialized Fleet</h2>
          <p className="text-base" style={{ color: TXT }}>Six agents. Six jobs you no longer do manually.</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}>
          {agents.map(({ icon: Icon, badge, title, desc, highlight }) => (
            <motion.div key={title} variants={fadeUp}
              className={`relative rounded-xl p-6 transition-all duration-200 ${highlight ? "" : "card-hover"}`}
              style={{
                background: highlight ? `linear-gradient(135deg,rgba(40,213,136,0.06),${CARD})` : CARD,
                border: `1px solid ${highlight ? "rgba(40,213,136,0.3)" : BDR}`,
              }}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{
                    background: highlight ? "rgba(40,213,136,0.15)" : "rgba(40,213,136,0.06)",
                    border: `1px solid ${highlight ? "rgba(40,213,136,0.3)" : "rgba(40,213,136,0.12)"}`,
                  }}>
                  <Icon size={15} strokeWidth={1.5} style={{ color: GRN }}/>
                </div>
                <span className="badge text-[10px]">{badge}</span>
              </div>
              <p className="text-[15px] font-semibold text-white mb-2">{title}</p>
              <p className="text-[13px] leading-relaxed" style={{ color: TXT }}>{desc}</p>
              {highlight && (
                <p className="mt-4 text-xs font-medium" style={{ color: GRN }}>
                  The layer no competitor has built →
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
