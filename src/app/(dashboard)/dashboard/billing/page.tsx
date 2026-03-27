"use client"

import { motion } from "framer-motion"
import { 
  CreditCard, 
  Search, 
  Filter, 
  TrendingUp, 
  FileText, 
  Download, 
  DollarSign, 
  Clock, 
  ArrowRight,
  Plus,
  Zap,
  Shield,
  Stethoscope,
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  CalendarDays
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

const recentTransactions = [
  { id: 1, title: "Dr. Ananya Roy Consultation", facility: "Narayana Health", date: "Mar 25", amount: "₹850", status: "PAID", method: "UPI" },
  { id: 2, title: "Lab Test - CBC Profile", facility: "Max Labs", date: "Mar 23", amount: "₹1,200", status: "PAID", method: "CARD" },
  { id: 3, title: "General Consultation", facility: "Medical Clinic", date: "Mar 15", amount: "₹500", status: "PENDING", method: "" },
  { id: 4, title: "Medicine Refill", facility: "Apollo Pharmacy", date: "Mar 02", amount: "₹450", status: "PAID", method: "NETBANKING" },
]

export default function BillingPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">Billing & Payments</h1>
          <p className="text-muted-foreground font-medium mt-1">Manage your healthcare expenses and insurance claims.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5">
             <TrendingUp className="w-4 h-4 mr-2" /> Expense Report
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">
             <Plus className="w-4 h-4 mr-2" /> Add Expense
          </Button>
        </div>
      </div>

      {/* Cards & Stats */}
      <section className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-[32px] border-none shadow-2xl shadow-primary/5 bg-primary text-white p-10 relative overflow-hidden">
           <div className="absolute top-0 right-0 py-10 px-12 opacity-10 pointer-events-none">
              <CreditCard className="w-48 h-48 rotate-12" />
           </div>
           <div className="relative z-10 flex flex-col justify-between h-full min-h-[160px]">
              <div>
                 <p className="text-primary-foreground/70 font-black uppercase text-[10px] tracking-widest">HealthStack Expense Wallet</p>
                 <h2 className="text-5xl font-black mt-2 tracking-tighter">₹12,450.00</h2>
                 <p className="text-primary-foreground/80 font-bold mt-4 text-sm flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Comprehensive Insurance Applied
                 </p>
              </div>
              <div className="mt-8 flex gap-4">
                 <Button className="bg-white text-primary hover:bg-white/90 font-bold rounded-xl px-8 shadow-xl shadow-primary/30">Top Up</Button>
                 <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold rounded-xl px-8 bg-transparent">Add Insurance Card</Button>
              </div>
           </div>
        </Card>
        
        <div className="space-y-6">
           <Card className="rounded-2xl border-none shadow-xl shadow-primary/5 bg-card p-6">
              <p className="text-muted-foreground font-black uppercase text-[10px] tracking-widest flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5 text-primary" /> Monthly Spends</p>
              <div className="flex items-end gap-2 mt-2">
                 <h3 className="text-3xl font-black">₹3,420</h3>
                 <span className="text-emerald-500 font-black text-xs mb-1">↑ 12%</span>
              </div>
              <div className="mt-4 pt-4 border-t flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase opacity-80">
                 <CalendarDays className="w-3.5 h-3.5" /> Thru March 26
              </div>
           </Card>
           <Card className="rounded-2xl border-none shadow-xl shadow-primary/5 bg-card p-6">
              <p className="text-muted-foreground font-black uppercase text-[10px] tracking-widest flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-amber-500" /> Pending Bills</p>
              <div className="flex items-end gap-2 mt-2">
                 <h3 className="text-3xl font-black">₹500.00</h3>
                 <span className="text-muted-foreground font-bold text-xs mb-1">01 Bill</span>
              </div>
              <div className="mt-4 pt-4 border-t flex items-center gap-2 text-xs font-bold text-red-500 uppercase opacity-80">
                 <Zap className="w-3.5 h-3.5" /> Due in 2 days
              </div>
           </Card>
        </div>
      </section>

      {/* Transactions List */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
           <h2 className="font-display text-2xl font-bold">Recent Billing History</h2>
           <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input placeholder="Search transactions..." className="w-64 pl-10 h-10 bg-muted/20 border-transparent rounded-xl focus:bg-background focus:border-primary/20 focus:ring-0 text-sm outline-none" />
           </div>
        </div>

        <div className="grid gap-4">
           {recentTransactions.map((tx, i) => (
             <motion.div key={tx.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}>
                <Card className="group hover:border-primary/30 transition-all rounded-2xl cursor-pointer border-primary/10 overflow-hidden shadow-lg shadow-primary/5 bg-card">
                   <CardContent className="p-5 flex items-center justify-between gap-6">
                      <div className="flex items-center gap-6 flex-1 min-w-0">
                         <div className="w-12 h-12 rounded-xl bg-muted/20 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary/10 transition-colors">
                            <CreditCard className="w-6 h-6" />
                         </div>
                         <div className="flex-1 overflow-hidden">
                            <h4 className="font-bold text-lg truncate group-hover:text-primary transition-colors">{tx.title}</h4>
                            <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground mt-1 tracking-tight">
                               <span className="flex items-center gap-1 uppercase tracking-tighter opacity-80">{tx.facility}</span>
                               <span className="w-1 h-1 rounded-full bg-border" />
                               <span className="flex items-center gap-1 text-[10px] uppercase font-black"><CalendarDays className="w-3 h-3 text-primary" /> {tx.date}</span>
                            </div>
                         </div>
                      </div>
                      
                      <div className="flex items-center gap-8 shrink-0">
                         <div className="text-right">
                            <p className="text-lg font-black">{tx.amount}</p>
                            <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest opacity-60 mt-0.5">{tx.method || "NOT SPECIFIED"}</p>
                         </div>
                         <Badge 
                            variant={tx.status === "PAID" ? "default" : "outline"} 
                            className={cn(
                               "rounded-md px-3 font-black uppercase tracking-widest text-[9px] py-1 border-none", 
                               tx.status === "PAID" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                            )}
                         >
                            {tx.status}
                         </Badge>
                         <Button variant="ghost" size="icon" className="rounded-xl group-hover:bg-primary/5 transition-colors">
                            <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                         </Button>
                      </div>
                   </CardContent>
                </Card>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Insurance Card Placeholder */}
      <section className="bg-muted/10 rounded-3xl p-10 border border-primary/10 flex flex-col md:flex-row items-center gap-10">
         <div className="w-full md:w-64 h-40 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 shadow-2xl border border-white/10 relative overflow-hidden group hover:scale-[1.05] transition-transform flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
               <Shield className="w-32 h-32 rotate-12" />
            </div>
            <div className="flex justify-between items-start">
               <div className="flex gap-2 items-center">
                  <div className="w-6 h-6 rounded bg-primary" />
                  <span className="text-[10px] font-black tracking-widest text-white/50 uppercase">HealthStack Insure</span>
               </div>
               <Badge className="bg-primary/20 text-primary border-none text-[8px] font-black">PREMIUM</Badge>
            </div>
            <div>
               <p className="text-white text-base font-black tracking-widest select-none">•••• •••• •••• 4590</p>
               <div className="flex justify-between items-end mt-4">
                  <div>
                     <p className="text-[8px] uppercase font-black text-white/40 tracking-widest leading-none mb-1">Coverage Limit</p>
                     <p className="text-[10px] font-black text-white leading-none">₹5,00,000.00</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shadow-xl" />
               </div>
            </div>
         </div>
         <div className="flex-1 text-left">
            <h3 className="font-display text-2xl font-bold mb-3 tracking-tight">Active Insurance Coverage</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">Your NHA-verified health insurance is linked. All hospital bills within the network are automatically processed for cashless settlement via your HealthStack patient ID.</p>
            <Button variant="link" className="p-0 text-primary font-bold hover:underline underline-offset-4">Learn about cashless settlement <ChevronRight className="w-4 h-4 ml-1" /></Button>
         </div>
      </section>
    </div>
  )
}
