"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const B = "#28D588";
const links = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Agents",       href: "#agents"       },
  { label: "Pricing",      href: "#pricing"      },
  { label: "For MENA",     href: "#social-proof" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50"
      style={{ background: "rgba(12,14,18,0.92)", borderBottom: "1px solid #1E2330", backdropFilter: "blur(12px)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke={B} strokeWidth="1.5"/>
              <circle cx="14" cy="14" r="3"  fill={B}/>
              <line x1="14" y1="1"  x2="14" y2="7"  stroke={B} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="14" y1="21" x2="14" y2="27" stroke={B} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1"  y1="14" x2="7"  y2="14" stroke={B} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="21" y1="14" x2="27" y2="14" stroke={B} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="5"  y1="5"  x2="9"  y2="9"  stroke={B} strokeWidth="1" strokeLinecap="round" opacity="0.35"/>
              <line x1="19" y1="19" x2="23" y2="23" stroke={B} strokeWidth="1" strokeLinecap="round" opacity="0.35"/>
              <line x1="23" y1="5"  x2="19" y2="9"  stroke={B} strokeWidth="1" strokeLinecap="round" opacity="0.35"/>
              <line x1="9"  y1="19" x2="5"  y2="23" stroke={B} strokeWidth="1" strokeLinecap="round" opacity="0.35"/>
            </svg>
            <span className="font-semibold text-[15px] tracking-tight text-white">SiteBot</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a key={l.label} href={l.href}
                className="nav-link-hover text-sm transition-colors" style={{ color: "#94A3B8" }}>
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="nav-link-hover text-sm transition-colors" style={{ color: "#94A3B8" }}>Log in</a>
            <a href="#pricing"
              className="rounded-md px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: B, color: "#0C0E12" }}>
              Activate Free Pilot →
            </a>
          </div>

          <button className="md:hidden transition-colors" style={{ color: "#94A3B8" }}
            onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-6 pt-4" style={{ background: "#0C0E12", borderTop: "1px solid #1E2330" }}>
          <nav className="flex flex-col gap-4 mb-5">
            {links.map(l => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                className="text-sm" style={{ color: "#94A3B8" }}>{l.label}</a>
            ))}
          </nav>
          <a href="#pricing" className="block w-full text-center rounded-md py-2.5 text-sm font-semibold"
            style={{ background: B, color: "#0C0E12" }}>
            Activate Free Pilot →
          </a>
        </div>
      )}
    </header>
  );
}
