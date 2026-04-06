const GRN = "#28D588"; const LINK = "#94A3B8"; const DIM = "#64748B"; const BDR = "#1E2330";

const cols = [
  { heading: "Agents",   links: ["Reporting Agent","Compliance Agent","Plan Agent","Collection Agent","Submission Agent","Validation Agent"].map(l => ({ label:l, href:"#agents" })) },
  { heading: "Platform", links: [{ label:"How It Works",href:"#how-it-works" },{ label:"Pricing",href:"#pricing" },{ label:"Procore Integration",href:"#" },{ label:"For MENA Teams",href:"#social-proof" },{ label:"Free Pilot",href:"#pricing" }] },
  { heading: "Company",  links: [{ label:"About Kodifly",href:"#" },{ label:"Contact",href:"#" },{ label:"Blog",href:"#" },{ label:"Careers",href:"#" }] },
  { heading: "Legal",    links: [{ label:"Privacy Policy",href:"#" },{ label:"Terms of Service",href:"#" },{ label:"Dubai Law No. 7",href:"#" },{ label:"UAE PDPL Statement",href:"#" }] },
];

export default function Footer() {
  return (
    <footer style={{ background:"#0C0E12", borderTop:`1px solid ${BDR}` }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {cols.map(({ heading, links }) => (
            <div key={heading}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: DIM }}>
                {heading}
              </p>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="link-hover text-sm transition-colors" style={{ color: LINK }}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8"
          style={{ borderTop:`1px solid ${BDR}` }}>
          <div className="flex items-center gap-2.5">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke={GRN} strokeWidth="1.5"/>
              <circle cx="14" cy="14" r="3" fill={GRN}/>
              <line x1="14" y1="1" x2="14" y2="7" stroke={GRN} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="14" y1="21" x2="14" y2="27" stroke={GRN} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1" y1="14" x2="7" y2="14" stroke={GRN} strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="21" y1="14" x2="27" y2="14" stroke={GRN} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div>
              <p className="text-sm font-semibold text-white leading-none">SiteBot</p>
              <p className="text-xs mt-0.5" style={{ color: DIM }}>Automating Field Updates into Actionable Insights</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <a href="https://share.google/K5hVDqUqHkk7VWoib" target="_blank" rel="noopener noreferrer"
              aria-label="Kodifly on LinkedIn" className="link-hover transition-colors" style={{ color: LINK }}>
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <p className="text-xs" style={{ color: DIM }}>© Copyright 2025 Kodifly, All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
