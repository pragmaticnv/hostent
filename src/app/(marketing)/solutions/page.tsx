"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, CheckCircle, UserRound, Building2, FlaskConical, Stethoscope } from "lucide-react"

const solutions = [
  {
    id: "patients",
    icon: UserRound,
    color: "text-teal-600",
    bg: "bg-teal-50 dark:bg-teal-950/20",
    gradient: "from-teal-500 to-emerald-500",
    audience: "For Patients",
    title: "Take ownership of your health",
    desc: "HealthStack gives every Indian patient a secure, permanent digital health vault. No more carrying files, no more repeating history to every new doctor.",
    features: [
      "Lifetime health record storage — free forever",
      "AI extraction of old paper documents",
      "Share records with any doctor via QR or ABHA ID",
      "Medication reminders and refill alerts",
      "Emergency health card with critical info",
      "Works in 6 Indian languages",
    ],
    cta: "Start as Patient",
    href: "/signup?role=patient",
  },
  {
    id: "doctors",
    icon: Stethoscope,
    color: "text-blue-600",
    bg: "bg-blue-50",
    gradient: "from-blue-500 to-indigo-500",
    audience: "For Doctors",
    title: "Practice smarter, not harder",
    desc: "An EMR system built around the Indian clinical workflow. Prescription pad, drug databases, and complete patient history — all in one view.",
    features: [
      "Digital prescription with drug-to-drug interaction check",
      "Voice-to-text clinical notes (English + Hindi)",
      "Patient history and biomarker trending panel",
      "Auto-coded ICD-10 diagnoses",
      "Secure patient consent and record access",
      "Appointment management and SMS reminders",
    ],
    cta: "Start as Doctor",
    href: "/signup?role=doctor",
  },
  {
    id: "hospitals",
    icon: Building2,
    color: "text-amber-600",
    bg: "bg-amber-50",
    gradient: "from-amber-500 to-orange-500",
    audience: "For Hospitals & Clinics",
    title: "Run your facility end-to-end",
    desc: "HealthStack's Hospital OS handles everything from OPD scheduling to billing, with full ABDM integration and real-time analytics dashboards for administrators.",
    features: [
      "OPD, IPD, and emergency queue management",
      "Real-time bed availability and ward overview",
      "Automated billing and insurance claims",
      "Staff scheduling and role management",
      "NABH and ABDM compliance tooling",
      "Power BI-style analytics for leadership",
    ],
    cta: "Book a Demo",
    href: "mailto:demo@healthstack.in",
  },
  {
    id: "labs",
    icon: FlaskConical,
    color: "text-rose-600",
    bg: "bg-rose-50",
    gradient: "from-rose-500 to-pink-500",
    audience: "For Diagnostics & Labs",
    title: "Deliver results directly to patients",
    desc: "Partner with HealthStack to push structured lab results directly into patient health records. No PDF emails — just clean, trended data in the patient's portal.",
    features: [
      "HL7/FHIR result delivery pipeline",
      "Auto-structured report ingestion",
      "Test catalogue and package management",
      "Home collection slot booking system",
      "Branded patient-facing result viewer",
      "Referring doctor notifications",
    ],
    cta: "Partner With Us",
    href: "mailto:partners@healthstack.in",
  },
]

export default function SolutionsPage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-28 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-bold mb-4 uppercase tracking-widest border border-white/20">Solutions</span>
            <h1 className="font-display text-5xl font-extrabold tracking-tight mb-6">
              Designed for every<br />
              <span className="text-primary">stakeholder in Indian healthcare</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Whether you&apos;re a patient, doctor, hospital administrator, or diagnostic lab — HealthStack has a purpose-built solution for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SOLUTIONS */}
      {solutions.map((sol, i) => (
        <section id={sol.id} key={i} className={`py-24 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={i % 2 !== 0 ? "lg:order-2" : ""}
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-6 ${sol.bg} ${sol.color}`}>
                <sol.icon className="w-3.5 h-3.5" /> {sol.audience}
              </div>
              <h2 className="font-display text-4xl font-extrabold mb-4">{sol.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{sol.desc}</p>
              <ul className="space-y-3 mb-10">
                {sol.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={sol.href}
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r ${sol.gradient} text-white font-bold shadow-lg hover:opacity-90 hover:scale-[1.02] transition-all`}
              >
                {sol.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={i % 2 !== 0 ? "lg:order-1" : ""}
            >
              <div className={`rounded-3xl ${sol.bg} border-2 border-opacity-20 p-10 flex items-center justify-center h-80`}>
                <sol.icon className={`w-32 h-32 ${sol.color} opacity-20`} />
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-4xl font-extrabold text-white mb-4">Ready to get started?</h2>
          <p className="text-white/70 mb-8">Join thousands already transforming Indian healthcare with HealthStack.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/signup" className="px-8 py-4 rounded-xl bg-white text-primary font-bold hover:bg-white/90 transition-all">
              Create Free Account
            </Link>
            <Link href="/pricing" className="px-8 py-4 rounded-xl border border-white/30 text-white font-bold hover:bg-white/10 transition-all">
              View Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
