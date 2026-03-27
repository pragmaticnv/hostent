"use client"

import { motion } from "framer-motion"
import { 
  UserRound, 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Clock, 
  ChevronRight,
  Stethoscope, 
  CheckCircle2,
  CalendarCheck,
  MoreVertical,
  MessageSquare,
  Video
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

const myDoctors = [
  { id: 1, name: "Dr. Ananya Roy", special: "Cardiologist", facility: "Narayana Health, Delhi", years: "12+ Yrs Exp", rating: "4.9", reviews: "124", nextAppt: "Oct 24", icon: "👩‍⚕️" },
  { id: 2, name: "Dr. Rohit Sharma", special: "General Surgeon", facility: "Max Care Hospital", years: "8+ Yrs Exp", rating: "4.8", reviews: "89", nextAppt: "Nov 02", icon: "👨‍⚕️" },
  { id: 3, name: "Dr. Pallavi Singh", special: "Dermatologist", facility: "SkinCraft Clinic, Noida", years: "15+ Yrs Exp", rating: "5.0", reviews: "210", nextAppt: "Nov 15", icon: "👩‍⚕️" },
]

export default function DoctorsPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">My Doctors</h1>
          <p className="text-muted-foreground font-medium mt-1">Your primary care network and specialists.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5">
            <MessageSquare className="w-4 h-4 mr-2" /> Recent Messages
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">
            <Search className="w-4 h-4 mr-2" /> Find Specialist
          </Button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid lg:grid-cols-2 gap-8">
        {myDoctors.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="group hover:border-primary/40 transition-all rounded-[32px] cursor-pointer border-primary/10 overflow-hidden shadow-2xl shadow-primary/5 bg-card">
              <CardContent className="p-0">
                {/* Header/Banner Area */}
                <div className="h-28 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent flex items-end px-8 pb-4">
                   <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-white dark:bg-muted/30 shadow-lg flex items-center justify-center text-3xl border border-primary/10">
                        {doc.icon}
                      </div>
                      <div className="mt-2 text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified Provider
                      </div>
                   </div>
                </div>
                
                <div className="p-8 pt-6">
                   <div className="flex items-start justify-between">
                      <div>
                         <h3 className="text-2xl font-black group-hover:text-primary transition-colors tracking-tight">{doc.name}</h3>
                         <p className="text-sm font-bold text-muted-foreground mt-1 flex items-center gap-2">
                           <Stethoscope className="w-4 h-4 text-primary" /> {doc.special}
                         </p>
                      </div>
                      <div className="flex flex-col items-end">
                         <div className="flex items-center gap-1 text-xs font-black text-amber-500 bg-amber-500/10 px-2 py-1 rounded-lg">
                            <Star className="w-3 h-3 fill-amber-500" /> {doc.rating}
                         </div>
                         <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mt-1.5">{doc.reviews} Reviews</p>
                      </div>
                   </div>

                   <div className="mt-6 grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-muted/20 border border-primary/5 group-hover:bg-primary/5 transition-colors">
                        <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Facility</p>
                        <p className="text-sm font-bold mt-1.5 truncate flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-primary" /> {doc.facility.split(",")[0]}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-muted/20 border border-primary/5 group-hover:bg-primary/5 transition-colors">
                        <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Experience</p>
                        <p className="text-sm font-bold mt-1.5 flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-primary" /> {doc.years}
                        </p>
                      </div>
                   </div>

                   <div className="mt-8 pt-6 border-t flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                         <Badge variant="secondary" className="rounded-full bg-primary/5 text-primary border-none">
                           Next: {doc.nextAppt}
                         </Badge>
                      </div>
                      <div className="flex gap-2">
                         <Button variant="ghost" size="icon" className="rounded-xl group-hover:bg-primary/5 text-muted-foreground hover:text-primary">
                            <Video className="w-4.5 h-4.5" />
                         </Button>
                         <Button size="sm" className="rounded-xl font-bold gap-2 px-5 py-5 shadow-lg shadow-primary/10">
                            <CalendarCheck className="w-4 h-4" /> Book Appt
                         </Button>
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
