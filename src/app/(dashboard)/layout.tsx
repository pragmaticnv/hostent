"use client"

import { useSession } from "next-auth/react"
import { useRouter, usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { 
  LayoutDashboard, 
  FileText, 
  Calendar, 
  UserRound, 
  Users, 
  FlaskConical, 
  CreditCard, 
  Settings,
  Menu,
  X,
  Plus,
  LogOut,
  Search,
  Bell,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ui/theme-toggle"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { name: "AI Analysis", icon: Sparkles, href: "/dashboard/ai-analysis" },
    { name: "Health Records", icon: FileText, href: "/dashboard/records" },
    { name: "Appointments", icon: Calendar, href: "/dashboard/appointments" },
    { name: "My Doctors", icon: UserRound, href: "/dashboard/doctors" },
    { name: "Family", icon: Users, href: "/dashboard/family" },
    { name: "Lab Tests", icon: FlaskConical, href: "/dashboard/labs" },
    { name: "Billing", icon: CreditCard, href: "/dashboard/billing" },
  ]

  if (status === "loading") {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-muted/20">
        <div className="flex flex-col items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary/10 animate-pulse">
            <PlusIcon className="w-10 h-10 text-primary" />
          </div>
          <span className="text-sm font-bold text-muted-foreground animate-pulse">Initializing Portal...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col border-r bg-muted/10">
        <div className="p-6 border-b flex items-center gap-2">
           <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
             <PlusIcon className="text-white w-5 h-5" />
           </div>
           <span className="font-display text-xl font-bold tracking-tight">HealthStack</span>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-8 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                pathname === item.href 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
              )}
            >
              <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-white" : "group-hover:text-primary")} />
              <span className="font-medium">{item.name}</span>
              {pathname === item.href && (
                <motion.div layoutId="activeNav" className="absolute left-0 w-1 h-6 bg-white rounded-r-full" />
              )}
            </Link>
          ))}
        </div>

        <div className="p-4 border-t space-y-4">
           {/* Profile Identity Card */}
           <div className="p-3 rounded-2xl bg-card border shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                {session?.user?.name?.[0]?.toUpperCase() || "H"}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold truncate">{session?.user?.name || "Guest"}</p>
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">
                  {session?.user?.role || "PATIENT"}
                </p>
              </div>
              <button title="Settings" className="p-2 hover:bg-muted rounded-lg transition-colors">
                 <Settings className="w-4 h-4 text-muted-foreground" />
              </button>
           </div>

           <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:bg-destructive/10 hover:text-destructive group h-11">
             <LogOut className="w-5 h-5 group-hover:text-destructive" />
             <span className="font-medium">Sign Out</span>
           </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-0 relative">
        {/* Header (Top Navbar) */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-background shrink-0">
          <div className="flex items-center gap-4 lg:hidden">
             <button onClick={() => setIsMobileMenuOpen(true)}>
                <Menu className="w-6 h-6" />
             </button>
             <span className="font-display font-bold">HealthStack</span>
          </div>

          <div className="hidden md:flex items-center flex-1 max-w-md ml-4">
             <div className="relative w-full group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search records, appointments..." 
                  className="w-full h-10 pl-10 pr-4 bg-muted/30 border-transparent rounded-xl focus:bg-card focus:border-primary/20 focus:ring-0 transition-all text-sm outline-none"
                />
             </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="p-2 relative bg-muted/30 rounded-full hover:bg-muted transition-colors cursor-pointer">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
             </div>
              <ThemeToggle />
              <Link href="/dashboard/records/upload">
                <Button size="sm" className="hidden sm:flex gap-2 rounded-lg shadow-sm">
                  <Plus className="w-4 h-4" /> Upload Record
                </Button>
              </Link>
            </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-muted/10">
           {children}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
             <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
             <motion.div
               initial={{ x: "-100%" }}
               animate={{ x: 0 }}
               exit={{ x: "-100%" }}
               transition={{ type: "spring", damping: 25, stiffness: 200 }}
               className="absolute top-0 left-0 bottom-0 w-[280px] bg-background flex flex-col"
             >
                <div className="p-6 border-b flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PlusIcon className="text-primary w-6 h-6" />
                    <span className="font-bold">HealthStack</span>
                  </div>
                  <button onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="w-6 h-6 text-muted-foreground" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2 pt-8">
                   {navItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-4 px-4 py-4 rounded-xl transition-colors",
                          pathname === item.href ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted"
                        )}
                      >
                         <item.icon className="w-5 h-5" />
                         <span className="font-bold tracking-tight">{item.name}</span>
                      </Link>
                   ))}
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function PlusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}
