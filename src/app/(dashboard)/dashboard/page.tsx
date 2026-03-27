"use client"

import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import { 
  FileText, 
  Calendar, 
  Activity, 
  TrendingUp, 
  ArrowRight, 
  Stethoscope, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  Plus,
  Search,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function PatientDashboard() {
  const { data: session } = useSession()

  const stats = [
    { label: "Total Records", value: "12", icon: FileText, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" },
    { label: "Medications", value: "4 Active", icon: Stethoscope, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
    { label: "Next Visit", value: "Oct 24", icon: Calendar, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-900/20" },
    { label: "Health Score", value: "82/100", icon: TrendingUp, color: "text-primary", bg: "bg-primary/5" },
  ]

  const recentRecords = [
    { title: "CBC & Lipid Profile", type: "LAB_REPORT", date: "2 days ago", facility: "Max Labs, Gurgaon", status: "STRUCTURED", severity: "NORMAL" },
    { title: "General Consultation", type: "PRESCRIPTION", date: "1 week ago", facility: "Dr. Sharma's Clinic", status: "PENDING", severity: "FOLLOW_UP" },
    { title: "X-Ray Chest PA View", type: "IMAGING", date: "1 month ago", facility: "Narayana Health", status: "STRUCTURED", severity: "NORMAL" },
  ]

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <section>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div>
             <h1 className="font-display text-4xl font-bold tracking-tight">Good morning, {session?.user?.name?.split(' ')[0] || "HealthStack User"}</h1>
             <p className="text-muted-foreground font-medium mt-1">Here's your health overview for today.</p>
           </div>
           <div className="flex gap-3">
             <Link href="/dashboard/records/upload">
               <Button className="h-11 px-6 rounded-xl shadow-lg shadow-primary/20">
                 <Plus className="w-4 h-4 mr-2" /> New Record
               </Button>
             </Link>
           </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-xl shadow-primary/5 rounded-2xl overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
              <CardContent className="p-6">
                 <div className="flex items-center justify-between mb-4">
                    <div className={cn("p-3 rounded-xl", stat.bg)}>
                      <stat.icon className={cn("w-6 h-6", stat.color)} />
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <h3 className="text-2xl font-black">{stat.value}</h3>
                 <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
         {/* Main Activity / Timeline */}
         <section className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <h2 className="font-display text-2xl font-bold">Recent Records</h2>
               <Link href="/dashboard/records" className="text-sm font-bold text-primary hover:underline underline-offset-4">View All</Link>
            </div>

            <div className="space-y-4">
               {recentRecords.map((record, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.2 + i * 0.1 }}
                 >
                   <Card className="border-primary/5 hover:border-primary/20 hover:bg-muted/5 transition-all rounded-2xl cursor-pointer group">
                     <CardContent className="p-4 py-5 flex items-center gap-5">
                       <div className="w-12 h-12 rounded-full border-2 border-primary/10 flex items-center justify-center bg-background group-hover:bg-primary/5 group-hover:border-primary/30 transition-colors">
                          <FileText className="w-5 h-5 text-primary" />
                       </div>
                       <div className="flex-1 overflow-hidden">
                          <h4 className="font-bold truncate group-hover:text-primary transition-colors">{record.title}</h4>
                          <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground mt-1">
                             <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {record.date}</span>
                             <span className="w-1 h-1 rounded-full bg-border" />
                             <span className="flex items-center gap-1 uppercase tracking-tighter">{record.facility}</span>
                          </div>
                       </div>
                       <div className="text-right flex flex-col items-end gap-2">
                          <Badge variant={record.status === "STRUCTURED" ? "default" : "outline"} className={cn("text-[10px] p-0 px-2 leading-tight rounded-md", record.status === "STRUCTURED" ? "bg-emerald-500 hover:bg-emerald-600" : "")}>
                             {record.status}
                          </Badge>
                          <div className={cn("text-[10px] font-black uppercase tracking-widest", record.severity === "NORMAL" ? "text-emerald-600" : "text-amber-600")}>
                             {record.severity}
                          </div>
                       </div>
                     </CardContent>
                   </Card>
                 </motion.div>
               ))}
            </div>

            <div className="bg-primary/5 rounded-3xl p-8 border border-dashed border-primary/20 flex flex-col items-center justify-center text-center gap-4">
               <Activity className="w-12 h-12 text-primary/40" />
               <h3 className="font-bold text-xl">Longitudinal Health Summary</h3>
               <p className="text-sm text-muted-foreground max-w-md">Our AI is processing your history to build a medication timeline and biomarker graph. View your full history for better clinical context.</p>
               <Button variant="outline" className="border-primary/20 hover:bg-primary/5 text-primary">Explore Timeline</Button>
            </div>
         </section>

         {/* Right Sidebar - Vitals & Doctors */}
         <aside className="space-y-8">
            <section>
               <h2 className="font-display text-2xl font-bold mb-6">Vital Trends</h2>
               <Card className="rounded-2xl border-none shadow-xl shadow-primary/5">
                  <CardHeader>
                     <CardTitle className="text-lg font-bold">Latest Pulse Rate</CardTitle>
                     <CardDescription>Measured 4 hours ago</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                     <div className="flex items-end gap-3">
                        <span className="text-5xl font-black text-primary">76</span>
                        <span className="text-muted-foreground font-bold mb-1">BPM</span>
                        <Badge className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-none mb-1 ml-auto">NORMAL</Badge>
                     </div>
                     <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[75%]" />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-muted/20 rounded-xl">
                           <p className="text-[10px] font-black text-muted-foreground uppercase">Weight</p>
                           <p className="font-bold">68.4 kg</p>
                        </div>
                        <div className="p-3 bg-muted/20 rounded-xl">
                           <p className="text-[10px] font-black text-muted-foreground uppercase">Blood Sugar</p>
                           <p className="font-bold text-amber-600">106 md/dL</p>
                        </div>
                     </div>
                  </CardContent>
               </Card>
            </section>

            <section>
               <h2 className="font-display text-2xl font-bold mb-6">Upcoming Care</h2>
               <div className="space-y-4">
                  {[
                    { doctor: "Dr. Ananya Roy", special: "Cardiologist", time: "Oct 24, 10:30 AM" },
                  ].map((appt, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-card border border-primary/5 shadow-sm group cursor-pointer hover:shadow-md transition-shadow">
                       <div className="w-12 h-12 rounded-xl bg-muted/30 flex items-center justify-center shrink-0">
                          <p className="text-sm font-black text-muted-foreground">{appt.time.split(' ')[1]}</p>
                       </div>
                       <div className="flex-1 min-w-0">
                          <p className="font-bold text-sm truncate">{appt.doctor}</p>
                          <p className="text-xs text-muted-foreground mb-2">{appt.special}</p>
                          <div className="flex items-center gap-1 text-[10px] font-black text-primary uppercase tracking-tighter">
                             <Clock className="w-3 h-3" /> {appt.time}
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
               <Button variant="ghost" className="w-full mt-4 text-sm font-bold text-muted-foreground group">
                  Manage Appointments <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
               </Button>
            </section>
         </aside>
      </div>
    </div>
  )
}
