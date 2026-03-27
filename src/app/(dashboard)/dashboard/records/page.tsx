"use client"

import { motion } from "framer-motion"
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

const records = [
  { id: 1, title: "CBC & Lipid Profile", type: "LAB_REPORT", date: "Mar 25, 2026", facility: "Max Labs, Gurgaon", status: "STRUCTURED", severity: "NORMAL" },
  { id: 2, title: "General Consultation", type: "PRESCRIPTION", date: "Mar 18, 2026", facility: "Dr. Sharma's Clinic", status: "PENDING", severity: "FOLLOW_UP" },
  { id: 3, title: "X-Ray Chest PA View", type: "IMAGING", date: "Feb 28, 2026", facility: "Narayana Health", status: "STRUCTURED", severity: "NORMAL" },
  { id: 4, title: "ECG Report", type: "DIAGNOSTIC", date: "Feb 15, 2026", facility: "CardioCare Center", status: "STRUCTURED", severity: "NORMAL" },
  { id: 5, title: "Fever Medication", type: "PRESCRIPTION", date: "Feb 02, 2026", facility: "Online Consult", status: "STRUCTURED", severity: "COMPLETED" },
]

export default function RecordsPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Health Records</h1>
          <p className="text-muted-foreground font-medium mt-1">Your longitudinal digital health timeline.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5">
            <Download className="w-4 h-4 mr-2" /> Export All
          </Button>
          <Link href="/dashboard/records/upload">
            <Button className="rounded-xl shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4 mr-2" /> Upload Record
            </Button>
          </Link>
        </div>
      </div>

      {/* Search & Filter */}
      <Card className="rounded-2xl border-none shadow-xl shadow-primary/5">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search by title, facility, or doctor..." 
              className="pl-10 h-11 bg-muted/20 border-transparent rounded-xl focus:bg-background focus:border-primary/20 focus:ring-0 outline-none" 
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="h-11 rounded-xl px-4 border-primary/10">
              <Filter className="w-4 h-4 mr-2" /> Filter
            </Button>
            <Badge variant="secondary" className="h-11 rounded-xl px-4 flex items-center gap-2 bg-primary/5 text-primary border-transparent">
              All Types (12)
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Records List */}
      <div className="grid gap-4">
        {records.map((record, i) => (
          <motion.div
            key={record.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="group hover:border-primary/30 transition-all rounded-2xl cursor-pointer border-primary/5">
              <CardContent className="p-5 flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg truncate group-hover:text-primary transition-colors">{record.title}</h3>
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-1 text-sm text-muted-foreground font-medium">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {record.date}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/30 hidden sm:block" />
                    <span className="flex items-center gap-1.5 uppercase tracking-tight overflow-hidden text-ellipsis whitespace-nowrap">{record.facility}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className={cn(
                      "text-[10px] font-black uppercase tracking-widest",
                      record.severity === "NORMAL" ? "text-emerald-600" : "text-amber-600"
                    )}>
                      {record.severity}
                    </p>
                  </div>
                  <Badge 
                    variant={record.status === "STRUCTURED" ? "default" : "outline"} 
                    className={cn(
                      "rounded-lg px-3 py-1",
                      record.status === "STRUCTURED" ? "bg-emerald-500 hover:bg-emerald-600 text-white border-none" : "border-primary/20 text-primary"
                    )}
                  >
                    {record.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="rounded-xl group-hover:bg-primary/5">
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
