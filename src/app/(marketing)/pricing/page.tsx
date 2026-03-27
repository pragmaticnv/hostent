"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { CheckCircle, ArrowRight, Zap, Building2, FlaskConical } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    tagline: "For individuals who want to organise their health",
    color: "border-slate-200",
    badge: null,
    cta: "Get Started",
    href: "/signup",
    features: [
      "5 document uploads / month",
      "AI extraction (basic)",
      "Health timeline (1 year)",
      "ABHA ID linkage",
      "1 family member profile",
      "Mobile app access",
    ],
  },
  {
    name: "Plus",
    price: "₹199",
    period: "/ month",
    tagline: "For individuals and families who want complete control",
    color: "border-primary ring-2 ring-primary",
    badge: "Most Popular",
    badgeColor: "bg-primary text-white",
    cta: "Start Free Trial",
    href: "/signup?plan=plus",
    features: [
      "Unlimited document uploads",
      "Advanced AI extraction (all document types)",
      "Lifetime health timeline",
      "ABHA ID + NHA Health Locker sync",
      "Up to 10 family member profiles",
      "Medication & appointment reminders",
      "Lab result trend graphs",
      "Priority support",
    ],
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/ month",
    tagline: "For patients with complex needs and full privacy control",
    color: "border-slate-200",
    badge: null,
    cta: "Start Free Trial",
    href: "/signup?plan=pro",
    features: [
      "Everything in Plus",
      "Unlimited family members",
      "Virtual second opinion (1/month)",
      "Dedicated health concierge",
      "AI health summary reports",
      "Custom data export (PDF/FHIR)",
      "End-to-end encrypted sharing",
      "Senior care mode",
    ],
  },
]

const enterprisePlans = [
  {
    icon: Building2,
    name: "Hospital & Clinic",
    desc: "Full OPD/IPD management, billing, staff scheduling, NABH tooling, and real-time analytics. Priced per-bed or per-consultation.",
    cta: "Request Demo",
  },
  {
    icon: FlaskConical,
    name: "Diagnostics & Labs",
    desc: "FHIR-compliant result delivery pipeline, patient portal branding, and home collection slot management.",
    cta: "Partner With Us",
  },
]

const faqs = [
  { q: "Is the Free plan really free?", a: "Yes. The Free plan is free forever with no credit card required. You can upgrade anytime." },
  { q: "Can I cancel my subscription?", a: "Yes. Cancel anytime from your account settings. You'll retain access until the end of your billing period." },
  { q: "Is my health data safe?", a: "Absolutely. All data is encrypted with AES-256 at rest and TLS 1.3 in transit. We comply with India's DPDP Act 2023 and are ISO 27001 certified." },
  { q: "Does HealthStack work with my existing hospital?", a: "Yes. If your hospital is ABDM-compliant, you can pull records from them directly via your ABHA ID." },
  { q: "What languages does the AI support?", a: "Our AI currently supports documents in English, Hindi, Tamil, Bengali, Marathi, and Telugu." },
]

export default function PricingPage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section className="bg-gradient-to-br from-slate-50 to-primary/5 py-24 text-center border-b">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4 uppercase tracking-widest">Transparent Pricing</span>
            <h1 className="font-display text-5xl font-extrabold tracking-tight mb-4">Start free. Scale as you grow.</h1>
            <p className="text-xl text-muted-foreground">No hidden fees. No data lock-in. Cancel anytime.</p>
          </motion.div>
        </div>
      </section>

      {/* INDIVIDUAL PLANS */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center font-display text-3xl font-bold mb-12">Individual & Family Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-3xl border-2 ${plan.color} p-8 flex flex-col`}
              >
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black ${plan.badgeColor}`}>
                    {plan.badge}
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className="text-muted-foreground text-sm mb-1">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.tagline}</p>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`block text-center py-3.5 rounded-xl font-bold text-sm transition-all ${plan.badge ? "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20" : "bg-slate-100 text-foreground hover:bg-slate-200"}`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ENTERPRISE */}
      <section className="py-20 bg-muted/5 border-t">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold">Enterprise & Provider Plans</h2>
            <p className="text-muted-foreground mt-2">Custom pricing for hospitals, clinics, and diagnostic labs. Contact us for a tailored quote.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {enterprisePlans.map((ep, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-10 rounded-3xl bg-white border hover:border-primary/20 hover:shadow-xl transition-all flex flex-col gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <ep.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-3">{ep.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{ep.desc}</p>
                </div>
                <Link href="mailto:sales@healthstack.in" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                  {ep.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background border-t">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true}} transition={{ delay: i * 0.07 }}
                className="p-6 rounded-2xl border hover:border-primary/20 transition-colors">
                <h3 className="font-bold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-xl mx-auto px-6">
          <Zap className="w-10 h-10 mx-auto mb-4" />
          <h2 className="font-display text-4xl font-extrabold mb-4">No risk, all reward</h2>
          <p className="text-white/70 mb-8">Start free today. Your first 30 days on Plus are on us.</p>
          <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary font-bold hover:bg-white/90 hover:scale-[1.02] transition-all shadow-xl">
            Claim Free Trial <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
