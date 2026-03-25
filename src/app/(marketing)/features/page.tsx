"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Brain, FileText, Activity, Shield, Users, FlaskConical,
  Pill, Bell, QrCode, Clock, Lock, CloudUpload, ArrowRight, CheckCircle
} from "lucide-react"

const allFeatures = [
  {
    category: "AI Engine",
    icon: Brain,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    id: "ai",
    title: "Clinical AI Extraction",
    headline: "Turns any document into structured data",
    desc: "Upload handwritten prescriptions, printed lab reports, discharge summaries, or imaging reports. Our LLM-powered pipeline extracts medications, dosages, diagnoses, lab values, and clinical notes — structured in seconds.",
    bullets: [
      "Supports handwritten & printed documents",
      "Extracts 40+ clinical data fields per document",
      "ICD-10 and SNOMED code auto-tagging",
      "Confidence scoring per extracted field",
      "Works in Hindi, Tamil, Bengali, and English",
    ],
  },
  {
    category: "Health Records",
    icon: FileText,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    id: "records",
    title: "Unified Health Record",
    headline: "One longitudinal record for life",
    desc: "Every test, visit, and prescription stored in one place. HealthStack creates a continuous timeline linking your records across years and healthcare providers, giving doctors full context at a glance.",
    bullets: [
      "Lifetime health timeline",
      "Cross-provider record linkage",
      "Medication history with dosage tracking",
      "Allergy and adverse reaction flags",
      "Biomarker trend graphs (HbA1c, Creatinine, etc.)",
    ],
  },
  {
    category: "ABDM",
    icon: Shield,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    id: "abdm",
    title: "ABDM & ABHA Integration",
    headline: "India's health ID, fully supported",
    desc: "Link your Ayushman Bharat Health Account (ABHA ID) with one click. Share verified records with any ABDM-compliant hospital and control who sees your data — always with your explicit consent.",
    bullets: [
      "ABHA ID creation and linkage",
      "Consent-based record sharing",
      "FHIR R4 compliant data exchange",
      "Works with NHA's Health Locker",
      "Federated record pulls from linked facilities",
    ],
  },
  {
    category: "Family Profiles",
    icon: Users,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    id: "family",
    title: "Family Health Management",
    headline: "Manage your entire family's health",
    desc: "Add parents, children, and spouses to your account. Each member gets their own records, timeline, and AI-structured documents — all accessible from one login with role-based file separation.",
    bullets: [
      "Up to 10 family members per account",
      "Individual health timelines per member",
      "Smart medication reminders",
      "Senior care mode with large-text UI",
      "Emergency access cards with QR",
    ],
  },
  {
    category: "Lab & Pharmacy",
    icon: FlaskConical,
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
    id: "labs",
    title: "Lab & Pharmacy Integration",
    headline: "Results delivered direct to your record",
    desc: "Partner labs and pharmacies push reports and medication history directly into your HealthStack record. No more PDFs on WhatsApp — results are auto-structured and trended the moment they're available.",
    bullets: [
      "300+ partner labs across India",
      "Home collection booking via platform",
      "Auto-trend lab values over time",
      "Pharmacy medication history sync",
      "Refill reminders and digitial prescriptions",
    ],
  },
  {
    category: "Security",
    icon: Lock,
    color: "text-slate-600",
    bg: "bg-slate-50",
    border: "border-slate-100",
    id: "security",
    title: "Enterprise-Grade Security",
    headline: "Your data is yours, always",
    desc: "End-to-end encryption, zero-knowledge architecture, and full compliance with India's Digital Personal Data Protection (DPDP) Act 2023. We never sell your data. You always control access.",
    bullets: [
      "AES-256 encryption at rest",
      "TLS 1.3 in transit",
      "DPDP Act 2023 compliant",
      "ISO 27001 certified infrastructure",
      "Full audit log of every data access",
    ],
  },
]

export default function FeaturesPage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-slate-50 to-violet-50/30 py-24 border-b">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold mb-4 uppercase tracking-widest">Platform Features</span>
            <h1 className="font-display text-5xl font-extrabold tracking-tight mb-6">
              Every tool your health needs — <span className="text-primary">in one platform</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              From AI document structuring to ABDM compliance and family health profiles, HealthStack is India&apos;s most comprehensive health record platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURE SECTIONS ── */}
      {allFeatures.map((feat, i) => (
        <section
          id={feat.id}
          key={i}
          className={`py-24 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}`}
        >
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={i % 2 !== 0 ? "lg:order-2" : ""}
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4 ${feat.bg} ${feat.color} border ${feat.border}`}>
                <feat.icon className="w-3.5 h-3.5" /> {feat.category}
              </div>
              <h2 className="font-display text-4xl font-extrabold mb-3">{feat.title}</h2>
              <p className="text-2xl font-semibold text-muted-foreground mb-6">{feat.headline}</p>
              <p className="text-muted-foreground leading-relaxed mb-8">{feat.desc}</p>
              <ul className="space-y-3">
                {feat.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={i % 2 !== 0 ? "lg:order-1" : ""}
            >
              <div className={`w-full h-80 rounded-3xl ${feat.bg} border-2 ${feat.border} flex items-center justify-center`}>
                <feat.icon className={`w-28 h-28 ${feat.color} opacity-20`} />
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-4xl font-extrabold mb-4">Everything you need. Nothing you don&apos;t.</h2>
          <p className="text-white/70 mb-8">Start for free. Upgrade when you need more.</p>
          <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary font-bold text-base hover:bg-white/90 hover:scale-[1.02] transition-all shadow-xl">
            Get Started Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
