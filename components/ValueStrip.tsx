"use client";
import { Clock, Shield, FileText, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "./Motion";

const items = [
  { icon: Clock,     label: "Daily report — drafted by morning",  desc: "Generated from validated field data. No manual input."     },
  { icon: Shield,    label: "Safety flags — in real time",         desc: "Every update scanned. Alerts in minutes, not days."        },
  { icon: FileText,  label: "Contract to baseline — in minutes",   desc: "Upload any contract PDF. Plan extracted automatically."    },
  { icon: RefreshCw, label: "Procore — automatically updated",     desc: "Approved reports pushed back without manual entry."        },
];

export default function ValueStrip() {
  return (
    <section style={{ background: "#111318", borderTop: "1px solid #1E2330", borderBottom: "1px solid #1E2330" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          style={{ borderColor: "#1E2330" }}>
          {items.map(({ icon: Icon, label, desc }, i) => (
            <motion.div key={label} variants={fadeUp}
              className="flex flex-col gap-2"
              style={{ paddingLeft: i > 0 ? "2rem" : undefined, paddingRight: i < 3 ? "2rem" : undefined, borderLeft: i > 0 ? "1px solid #1E2330" : undefined }}>
              <Icon size={17} strokeWidth={1.5} style={{ color: "#28D588", marginBottom: 4 }}/>
              <p className="text-sm font-semibold text-white leading-snug">{label}</p>
              <p className="text-xs leading-relaxed" style={{ color: "#94A3B8" }}>{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
