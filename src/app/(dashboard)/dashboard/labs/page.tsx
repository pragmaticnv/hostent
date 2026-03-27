"use client"

import { motion } from "framer-motion"
import { 
  FlaskConical, 
  Search, 
  Filter, 
  TrendingUp, 
  FileText, 
  MapPin, 
  Activity, 
  Clock, 
  ArrowRight,
  Plus,
  Microscope,
  Stethoscope,
  ChevronRight,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

const labReports = [
  { id: 1, title: "CBC & Lipid Profile", facility: "Max Labs", date: "Mar 25", status: "READY", trend: "TREND_DOWN", icon: "🩸" },
  { id: 2, title: "Diabetes Panel", facility: "Dr. Lal PathLabs", date: "Mar 18", status: "READY", trend: "TREND_STABLE", icon: "🍬" },
  { id: 3, title: "X-Ray Chest", facility: "Narayana Health", date: "Feb 28", status: "READY", trend: "NONE", icon: "🩻" },
  { id: 4, title: "Thyroid T3/T4/TSH", facility: "Thyrocare", date: "Feb 15", status: "PENDING", trend: "NONE", icon: "🧬" },
]

export default function LabsPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">Lab Tests</h1>
          <p className="text-muted-foreground font-medium mt-1">Structured diagnostic results and biomarker trends.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5">
             <Activity className="w-4 h-4 mr-2" /> View All Trends
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">
             <Microscope className="w-4 h-4 mr-2" /> Find a Lab
          </Button>
        </div>
      </div>

      {/* Biomarker Trends Teaser */}
      <section className="grid lg:grid-cols-3 gap-6">
        {[
          { label: "Glucose (F)", value: "106", unit: "mg/dL", status: "BORDERLINE", color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "Cholesterol", value: "182", unit: "mg/dL", status: "NORMAL", color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Hemoglobin", value: "14.2", unit: "g/dL", status: "NORMAL", color: "text-emerald-500", bg: "bg-emerald-500/10" },
        ].map((marker, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
             <Card className="rounded-2xl border-none shadow-xl shadow-primary/5 bg-card overflow-hidden cursor-pointer group hover:scale-[1.02] transition-transform">
                <CardContent className="p-6">
                   <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{marker.label}</p>
                      <Badge className={cn("text-[9px] font-black px-1.5 py-0 border-none rounded-sm", marker.bg, marker.color)}>
                        {marker.status}
                      </Badge>
                   </div>
                   <div className="flex items-baseline gap-1 mt-1">
                      <h3 className="text-3xl font-black">{marker.value}</h3>
                      <span className="text-xs font-bold text-muted-foreground">{marker.unit}</span>
                   </div>
                   <div className="mt-4 pt-4 border-t flex items-center justify-between">
                      <TrendingUp className={cn("w-4 h-4", marker.color)} />
                      <span className="text-[10px] font-black text-muted-foreground uppercase opacity-60">Stable Trend</span>
                   </div>
                </CardContent>
             </Card>
          </motion.div>
        ))}
      </section>

      {/* Reports List */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="font-display text-2xl font-bold">Recent Lab Reports</h2>
           <Link href="/dashboard/records" className="text-sm font-bold text-primary hover:underline underline-offset-4">View Records Portal</Link>
        </div>

        <div className="grid gap-4">
           {labReports.map((report, i) => (
             <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }}>
                <Card className="group hover:border-primary/30 transition-all rounded-2xl cursor-pointer border-primary/5 overflow-hidden shadow-lg shadow-primary/5">
                   <CardContent className="p-0 flex flex-col sm:flex-row sm:items-center">
                      <div className="w-full sm:w-20 h-20 bg-muted/20 flex items-center justify-center text-3xl shrink-0 group-hover:bg-primary/5 transition-colors">
                        {report.icon}
                      </div>
                      
                      <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                         <div className="flex-1 overflow-hidden">
                            <h4 className="font-bold text-lg truncate group-hover:text-primary transition-colors">{report.title}</h4>
                            <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground mt-1">
                               <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-primary" /> {report.facility}</span>
                               <span className="w-1 h-1 rounded-full bg-border" />
                               <span className="flex items-center gap-1 uppercase tracking-tighter"><Clock className="w-3 h-3 text-primary" /> {report.date}</span>
                            </div>
                         </div>
                         
                         <div className="flex items-center gap-4 shrink-0">
                            {report.trend !== "NONE" && (
                               <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-black uppercase px-2 py-0.5 border-none rounded-lg flex items-center gap-1 shadow-sm">
                                  {report.trend === "TREND_DOWN" ? "Trending Down" : "Trending Stable"} <TrendingUp className={cn("w-3 h-3", report.trend === "TREND_DOWN" ? "rotate-180" : "")} />
                               </Badge>
                            )}
                            <Badge 
                               variant={report.status === "READY" ? "default" : "outline"} 
                               className={cn(
                                  "rounded-lg px-4 font-black uppercase tracking-tight text-[10px]", 
                                  report.status === "READY" ? "bg-emerald-500 hover:bg-emerald-600 border-none" : ""
                               )}
                            >
                               {report.status}
                            </Badge>
                            <Button variant="ghost" size="icon" className="rounded-xl group-hover:bg-primary/10 transition-colors">
                               <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                            </Button>
                         </div>
                      </div>
                   </CardContent>
                </Card>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Lab Partners CTAs */}
      <section className="bg-primary/5 rounded-3xl p-8 border border-dashed border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
         <div className="absolute top-0 right-0 py-8 px-12 opacity-5 pointer-events-none">
            <FlaskConical className="w-48 h-48 rotate-12" />
         </div>
         <div className="text-left relative z-10 flex-1">
            <h3 className="font-display text-2xl font-bold mb-2 tracking-tight">Digitally Receive Results</h3>
            <p className="text-sm text-muted-foreground max-w-lg mb-6 leading-relaxed">Partner with India's largest lab networks to receive structured diagnostic reports directly to your HealthStack timeline. No PDF uploads required.</p>
            <div className="flex flex-wrap gap-4">
               <Button className="rounded-xl font-bold shadow-lg shadow-primary/20">Find Partner Lab</Button>
               <Button variant="outline" className="rounded-xl bg-background border-primary/10">How it works</Button>
            </div>
         </div>
      </section>
    </div>
  )
}
