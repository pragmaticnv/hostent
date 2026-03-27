"use client"

import { motion } from "framer-motion"
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  CalendarCheck,
  Stethoscope, 
  ChevronRight,
  Phone,
  Video
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

const appts = [
  { id: 1, doctor: "Dr. Ananya Roy", special: "Cardiologist", date: "Oct 24, 2026", time: "10:30 AM", type: "IN_PERSON", status: "CONFIRMED", facility: "Narayana Health, Delhi" },
  { id: 2, doctor: "Dr. Rohit Sharma", special: "General Surgeon", date: "Nov 02, 2026", time: "02:15 PM", type: "VIDEO_CONSULT", status: "PENDING", facility: "Max Care Hospital" },
  { id: 3, doctor: "Dr. Pallavi Singh", special: "Dermatologist", date: "Nov 15, 2026", time: "05:00 PM", type: "IN_PERSON", status: "REQUESTED", facility: "SkinCraft Clinic, Noida" },
]

export default function AppointmentsPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground font-medium mt-1">Manage your consultations and care schedule.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5 shadow-sm">
            <CalendarCheck className="w-4 h-4 mr-2" /> Google Calendar
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" /> Book New
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-none shadow-xl shadow-primary/5 bg-primary p-6">
          <p className="text-primary-foreground/80 font-bold uppercase text-[10px] tracking-widest">Upcoming Confirmed</p>
          <div className="flex items-end gap-2 mt-2">
            <h3 className="text-4xl font-black text-white">01</h3>
            <span className="text-primary-foreground/70 font-bold text-sm mb-1">Appointment</span>
          </div>
        </Card>
        <Card className="rounded-2xl border-none shadow-xl shadow-emerald-500/5 bg-emerald-500 p-6">
          <p className="text-white/80 font-bold uppercase text-[10px] tracking-widest">Completed (Month)</p>
          <div className="flex items-end gap-2 mt-2">
            <h3 className="text-4xl font-black text-white">04</h3>
            <span className="text-white/70 font-bold text-sm mb-1">Consultations</span>
          </div>
        </Card>
        <Card className="rounded-2xl border-none shadow-xl shadow-primary/5 bg-muted/20 p-6 border border-primary/10">
          <p className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Waitlisted / Pending</p>
          <div className="flex items-end gap-2 mt-2">
            <h3 className="text-4xl font-black text-foreground">02</h3>
            <span className="text-muted-foreground font-bold text-sm mb-1">Requests</span>
          </div>
        </Card>
      </div>

      {/* Appointment Cards */}
      <div className="grid gap-6">
        <h2 className="font-display text-2xl font-bold">Upcoming Consultations</h2>
        {appts.map((appt, i) => (
          <motion.div
            key={appt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="group hover:border-primary/30 transition-all rounded-3xl cursor-pointer border-primary/10 overflow-hidden shadow-lg shadow-primary/5">
              <CardContent className="p-0 flex flex-col md:flex-row">
                <div className="md:w-56 p-8 bg-muted/20 flex flex-col items-center justify-center border-r md:border-b-0 border-b">
                   <div className="w-16 h-16 rounded-2xl bg-white dark:bg-muted/30 flex items-center justify-center mb-4 shadow-sm">
                      <Stethoscope className="w-8 h-8 text-primary" />
                   </div>
                   <p className="text-sm font-black text-center">{appt.special}</p>
                   <p className="text-[10px] text-muted-foreground text-center font-bold tracking-widest uppercase mt-1">Specialization</p>
                </div>
                
                <div className="flex-1 p-8 flex flex-col justify-between">
                   <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                         <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{appt.doctor}</h3>
                         <div className="flex flex-wrap items-center gap-4 mt-2 font-medium text-muted-foreground">
                            <span className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full text-xs font-bold text-foreground">
                               <Calendar className="w-3.5 h-3.5 text-primary" /> {appt.date}
                            </span>
                            <span className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full text-xs font-bold text-foreground">
                               <Clock className="w-3.5 h-3.5 text-primary" /> {appt.time}
                            </span>
                         </div>
                      </div>
                      <Badge 
                         variant="outline" 
                         className={cn(
                            "rounded-lg px-4 py-1.5 text-xs font-black uppercase tracking-widest",
                            appt.status === "CONFIRMED" ? "bg-emerald-500 hover:bg-emerald-500 text-white border-none" : 
                            appt.status === "PENDING" ? "bg-amber-500 hover:bg-amber-500 text-white border-none" : 
                            "border-primary/20 text-primary"
                         )}
                      >
                         {appt.status}
                      </Badge>
                   </div>

                   <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground">
                         <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            {appt.type === "IN_PERSON" ? <MapPin className="w-4 h-4 text-primary" /> : <Video className="w-4 h-4 text-primary" />}
                         </div>
                         {appt.type === "IN_PERSON" ? appt.facility : "Video Consultation · Online"}
                      </div>
                      <div className="flex gap-2">
                         <Button variant="outline" size="sm" className="rounded-xl font-bold bg-muted/10">Reschedule</Button>
                         <Button size="sm" className="rounded-xl font-bold shadow-lg shadow-primary/10">View Directions</Button>
                      </div>
                   </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
