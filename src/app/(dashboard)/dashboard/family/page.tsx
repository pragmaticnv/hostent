"use client"

import { motion } from "framer-motion"
import { 
  FileText,
  Users, 
  Plus, 
  Search, 
  UserPlus, 
  Heart, 
  Shield, 
  ArrowRight,
  MoreVertical,
  Activity,
  UserRound,
  Trash2,
  Edit2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

const familyMembers = [
  { id: 1, name: "Anita Vashishtha", relation: "Mother", age: "58", gender: "FEMALE", records: "4", abha: "Linkage Active", icon: "👵" },
  { id: 2, name: "Rajesh Vashishtha", relation: "Father", age: "62", gender: "MALE", records: "12", abha: "Linkage Active", icon: "👴" },
  { id: 3, name: "Isha Vashishtha", relation: "Sister", age: "24", gender: "FEMALE", records: "2", abha: "Pending Auth", icon: "👧" },
]

export default function FamilyPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">Family Profiles</h1>
          <p className="text-muted-foreground font-medium mt-1">Manage health records for your entire household.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5">
             <Shield className="w-4 h-4 mr-2" /> Consent Settings
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">
             <UserPlus className="w-4 h-4 mr-2" /> Add Member
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        <Card className="rounded-2xl border-none shadow-xl shadow-primary/5 bg-primary/5 p-6 border-primary/10">
          <p className="text-primary font-black uppercase text-[10px] tracking-widest flex items-center gap-1.5"><Heart className="w-3.5 h-3.5" /> Total Members</p>
          <div className="flex items-end gap-2 mt-2">
            <h3 className="text-3xl font-black">{familyMembers.length + 1}</h3>
            <span className="text-muted-foreground font-bold text-sm mb-1">Total</span>
          </div>
        </Card>
        <Card className="rounded-2xl border-none shadow-xl shadow-primary/5 bg-emerald-500/5 p-6 border-emerald-500/10">
          <p className="text-emerald-600 font-black uppercase text-[10px] tracking-widest flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> ABHA Linkage</p>
          <div className="flex items-end gap-2 mt-2">
            <h3 className="text-3xl font-black">03</h3>
            <span className="text-muted-foreground font-bold text-sm mb-1">Active</span>
          </div>
        </Card>
      </div>

      {/* Member Cards */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {familyMembers.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="group hover:border-primary/40 transition-all rounded-3xl cursor-pointer border-primary/5 overflow-hidden shadow-xl shadow-primary/5 bg-card">
              <CardContent className="p-8">
                 <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-2xl bg-muted/30 flex items-center justify-center text-3xl shadow-sm border border-primary/5 group-hover:scale-110 transition-transform">
                       {member.icon}
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg hover:bg-primary/5 text-muted-foreground hover:text-primary">
                          <Edit2 className="w-3.5 h-3.5" />
                       </Button>
                       <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg hover:bg-destructive/5 text-muted-foreground hover:text-destructive">
                          <Trash2 className="w-3.5 h-3.5" />
                       </Button>
                    </div>
                 </div>

                 <div className="mt-6">
                    <div className="flex items-center gap-2">
                       <h3 className="text-xl font-black group-hover:text-primary transition-colors tracking-tight">{member.name}</h3>
                       <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-black uppercase px-2 py-0 border-none">
                         {member.relation}
                       </Badge>
                    </div>
                    <p className="text-sm font-bold text-muted-foreground mt-1 tracking-tight">
                       {member.age} Yrs · {member.gender}
                    </p>
                 </div>

                 <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-muted/10 border border-primary/5 flex flex-col items-center justify-center text-center">
                       <FileText className="w-4 h-4 text-primary opacity-60 mb-2" />
                       <p className="text-base font-black">{member.records}</p>
                       <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-80 mt-0.5">Records</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-muted/10 border border-primary/5 flex flex-col items-center justify-center text-center">
                       <Shield className="w-4 h-4 text-emerald-500 opacity-60 mb-2" />
                       <p className="text-[10px] font-black uppercase mt-1 leading-tight">{member.abha}</p>
                       <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-80 mt-1">Status</p>
                    </div>
                 </div>

                 <div className="mt-8 pt-6 border-t font-bold">
                    <Button variant="ghost" className="w-full justify-between rounded-xl group-hover:bg-primary/5 group-hover:text-primary transition-colors h-11 px-4">
                       <span className="flex items-center gap-2"><UserRound className="w-4 h-4" /> View Full Profile</span>
                       <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                 </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        
        {/* ADD NEW MEMBER PLACEHOLDER */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
           <div className="h-full min-h-[380px] rounded-3xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center p-8 text-center bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                 <UserPlus className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Grow your family network</h3>
              <p className="text-sm text-muted-foreground max-w-xs mb-8">Add family members to manage their digital health records under your primary account with shared consent.</p>
              <Button className="rounded-xl px-10 py-5 font-bold shadow-lg shadow-primary/20">Add Member Profile</Button>
           </div>
        </motion.div>
      </div>
    </div>
  )
}
