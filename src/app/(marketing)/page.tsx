"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, Sparkles, Shield, Activity, FileText, Brain, Users, Zap } from "lucide-react"

const stats = [
  { value: "2M+", label: "Health Records Structured" },
  { value: "500+", label: "Hospitals Onboarded" },
  { value: "50K+", label: "Active Patients" },
  { value: "99.9%", label: "Uptime SLA" },
]

const features = [
  {
    icon: Brain,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-900/10",
    title: "AI Document Extraction",
    desc: "Upload any prescription, lab report, or discharge summary. Our AI reads and structures it instantly — even handwritten."
  },
  {
    icon: Activity,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-900/10",
    title: "Longitudinal Timeline",
    desc: "Every visit, medication, and test result is chronologically mapped into one continuous health narrative."
  },
  {
    icon: Shield,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-900/10",
    title: "ABDM Compliant",
    desc: "Fully integrated with Ayushman Bharat Digital Mission. Link your ABHA ID and share records with any provider."
  },
]

const personas = [
  {
    role: "Patient",
    icon: "🧑‍⚕️",
    headline: "Own your health story",
    desc: "Upload old prescriptions, connect your ABHA, and share records with any doctor — across any hospital.",
    cta: "Start as Patient",
    href: "/signup?role=patient",
    color: "from-teal-500 to-emerald-500",
  },
  {
    role: "Doctor",
    icon: "👨‍⚕️",
    headline: "See the full picture",
    desc: "Access structured patient history, prescription autocomplete, and drug interaction alerts.",
    cta: "Start as Doctor",
    href: "/signup?role=doctor",
    color: "from-blue-500 to-indigo-500",
  },
  {
    role: "Hospital",
    icon: "🏥",
    headline: "Digitize your entire operation",
    desc: "OPD management, billing, staff scheduling, and real-time bed availability — in one admin panel.",
    cta: "Book a Demo",
    href: "/solutions#hospitals",
    color: "from-amber-500 to-orange-500",
  },
]

export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-background">
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-background via-background to-primary/10 dark:from-background dark:via-background dark:to-primary/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              ABDM COMPLIANT · MADE FOR INDIA
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6">
              Your complete<br />health record,<br />
              <span className="text-primary italic">finally organized.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg">
              The unified healthcare operating system for India. AI that reads your prescriptions,
              structures your lab reports, and builds a lifelong health timeline.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/signup" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white font-bold shadow-xl shadow-primary/25 hover:bg-primary/90 hover:scale-[1.02] transition-all text-base">
                I&apos;m a Patient <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/solutions" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-card text-card-foreground font-bold border hover:border-primary/30 hover:bg-primary/5 transition-all text-base">
                I&apos;m a Doctor / Clinic
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6">
              {["No credit card required", "ABHA Linkage free", "HIPAA & DPDP ready"].map(t => (
                <span key={t} className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="hidden lg:block">
            <div className="relative">
              <div className="w-full h-[520px] rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 shadow-2xl overflow-hidden border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="text-slate-500 text-xs ml-4 font-mono">HealthStack AI · Processing</span>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Prescription Uploaded", status: "✓ Structured", color: "text-emerald-400" },
                    { label: "Medications Extracted", status: "Metformin 500mg · OD", color: "text-blue-400" },
                    { label: "Drug Interactions", status: "✓ No Conflicts", color: "text-emerald-400" },
                    { label: "ABHA Record Sync", status: "⟳ Syncing...", color: "text-amber-400" },
                    { label: "Doctor Notified", status: "Dr. Sharma · Notified", color: "text-violet-400" },
                  ].map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15 }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-white/70 text-sm font-medium">{item.label}</span>
                      <span className={`text-xs font-bold ${item.color}`}>{item.status}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-xl bg-primary/20 border border-primary/30">
                  <p className="text-primary/90 text-xs font-bold">🤖 AI Summary</p>
                  <p className="text-white/80 text-sm mt-1">Patient has Type 2 Diabetes on Metformin therapy. HbA1c trending down. Next review in 3 months.</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-primary shadow-xl shadow-primary/30 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-primary/95 dark:bg-primary/10 py-14 border-y border-primary/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <p className="text-4xl font-black text-white">{s.value}</p>
              <p className="text-primary-foreground/70 text-sm font-semibold mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURES TEASER ── */}
      <section className="py-24 bg-background border-t">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-bold uppercase tracking-widest">Core Capabilities</span>
            <h2 className="font-display text-4xl font-extrabold mt-2">Everything in one platform</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">No more carrying files to appointments or losing test reports. HealthStack is your single source of truth.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border bg-card/50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-7 h-7 ${f.color}`} />
                </div>
                <h3 className="font-bold text-xl mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/features" className="inline-flex items-center gap-2 text-primary font-bold hover:underline underline-offset-4">
              Explore all features <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PERSONAS ── */}
      <section className="py-24 bg-muted/20 dark:bg-muted/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-bold uppercase tracking-widest">Built For Everyone</span>
            <h2 className="font-display text-4xl font-extrabold mt-2">Who is HealthStack for?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {personas.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="rounded-3xl overflow-hidden border bg-card hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                <div className={`h-3 bg-gradient-to-r ${p.color}`} />
                <div className="p-8">
                  <div className="text-4xl mb-4">{p.icon}</div>
                  <span className="text-xs font-black text-muted-foreground uppercase tracking-widest">{p.role}</span>
                  <h3 className="font-display text-2xl font-bold mt-2 mb-3">{p.headline}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-8">{p.desc}</p>
                  <Link href={p.href}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${p.color} text-white font-bold text-sm hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg`}>
                    {p.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-primary/30">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Zap className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="font-display text-4xl font-extrabold text-white mb-4">
            Ready to take control of your health?
          </h2>
          <p className="text-slate-400 mb-10 text-lg">Join thousands of patients and hundreds of clinics already on HealthStack.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/signup" className="px-8 py-4 rounded-xl bg-primary text-white font-bold text-base shadow-xl shadow-primary/20 hover:bg-primary/90 hover:scale-[1.02] transition-all">
              Create Free Account
            </Link>
            <Link href="/pricing" className="px-8 py-4 rounded-xl bg-white/10 text-white font-bold text-base border border-white/20 hover:bg-white/20 transition-all">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
