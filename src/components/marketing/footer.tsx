import Link from "next/link"

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Solutions", href: "/solutions" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "#" },
  ],
  Patients: [
    { label: "Health Records", href: "/features#records" },
    { label: "AI Structuring", href: "/features#ai" },
    { label: "ABDM Integration", href: "/features#abdm" },
    { label: "Family Profiles", href: "/features#family" },
  ],
  Providers: [
    { label: "Doctor Portal", href: "/solutions#doctors" },
    { label: "Hospital Admin", href: "/solutions#hospitals" },
    { label: "Clinic Management", href: "/solutions#clinics" },
    { label: "Lab Integration", href: "/solutions#labs" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
}

export default function MarketingFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <svg className="text-white w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="M12 5v14" />
                </svg>
              </div>
              <span className="text-white font-display font-bold text-lg">HealthStack</span>
            </Link>
            <p className="text-sm leading-relaxed">India&apos;s unified healthcare operating system. ABDM compliant. Built for Bharat.</p>
            <div className="mt-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400 font-semibold">All Systems Operational</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">© 2025 HealthStack Technologies Pvt. Ltd. · CIN: U85110MH2025PTC000001</p>
          <div className="flex items-center gap-6 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-orange-500 text-white text-[8px] flex items-center justify-center font-black">IN</span>
              Made in India
            </span>
            <span>ABDM Compliant</span>
            <span>ISO 27001 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
