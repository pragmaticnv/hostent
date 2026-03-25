"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Plus, 
  User, 
  Stethoscope, 
  Building2, 
  ArrowLeft,
  Info
} from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"

const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().optional(),
})

export default function SignupPage() {
  const router = useRouter()
  const [role, setRole] = useState<"PATIENT" | "DOCTOR" | "ADMIN">("PATIENT")
  const [loading, setLoading] = useState(false)

  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
      phone: "",
    },
  })

  async function onSubmit(values: z.infer<typeof signupSchema>) {
    setLoading(true)
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, role }),
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Account created successfully!")
        router.push("/login")
      } else {
        toast.error(data.error || "Signup failed")
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-4">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary mb-4">
            <PlusIcon className="text-white w-7 h-7" />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Create your account</h1>
          <p className="text-muted-foreground mt-2 font-medium">Join India's unified healthcare network</p>
        </div>

        <Tabs defaultValue="PATIENT" onValueChange={(v) => setRole(v as any)} className="w-full">
          <TabsList className="grid grid-cols-3 mb-8 h-12 p-1 bg-white border border-primary/10 shadow-sm rounded-xl">
            <TabsTrigger value="PATIENT" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Patient</TabsTrigger>
            <TabsTrigger value="DOCTOR" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Doctor</TabsTrigger>
            <TabsTrigger value="ADMIN" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Clinic</TabsTrigger>
          </TabsList>

          <Card className="border-primary/10 shadow-xl shadow-primary/5 rounded-2xl overflow-hidden border-t-4 border-t-primary">
            <CardHeader className="bg-white">
              <div className="flex items-center justify-between">
                <div>
                   <CardTitle className="text-2xl font-bold tracking-tight">
                    {role === "PATIENT" && "Patient Signup"}
                    {role === "DOCTOR" && "Doctor Professional"}
                    {role === "ADMIN" && "Clinic Management"}
                   </CardTitle>
                   <CardDescription className="text-sm font-medium">Enter your details to register</CardDescription>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  {role === "PATIENT" && <User className="w-5 h-5 text-primary" />}
                  {role === "DOCTOR" && <Stethoscope className="w-5 h-5 text-primary" />}
                  {role === "ADMIN" && <Building2 className="w-5 h-5 text-primary" />}
                </div>
              </div>
            </CardHeader>

            <CardContent className="bg-white pt-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }: { field: any }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder={role === "ADMIN" ? "Clinic Name" : "Nikhil Vashishtha"} className="h-11 rounded-lg border-primary/10 transition-all focus:ring-primary/20" {...field} />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }: { field: any }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="nikhil@example.com" className="h-11 rounded-lg border-primary/10 transition-all focus:ring-primary/20" {...field} />
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }: { field: any }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Mobile (+91)</FormLabel>
                          <FormControl>
                            <Input placeholder="9912345678" className="h-11 rounded-lg border-primary/10 transition-all focus:ring-primary/20" {...field} />
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }: { field: any }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Password</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••" className="h-11 rounded-lg border-primary/10 transition-all focus:ring-primary/20" {...field} />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <div className="pt-2">
                    <Button type="submit" disabled={loading} className="w-full h-11 text-base font-bold rounded-lg shadow-lg shadow-primary/20">
                      {loading ? "Creating Account..." : "Create Account"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>

            <CardFooter className="bg-muted/10 border-t py-6 flex flex-col gap-4">
              <div className="text-center text-sm">
                <span className="text-muted-foreground">Already have an account? </span>
                <Link href="/login" className="text-primary font-bold underline underline-offset-4 decoration-primary/30">Login</Link>
              </div>
              
              <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/5 text-[11px] text-muted-foreground leading-relaxed">
                <Info className="w-4 h-4 text-primary shrink-0" />
                <p>By signing up you agree to HealthStack's Terms of Service and Privacy Policy. All your data resides on secure Indian servers compliant with ABDM guidelines.</p>
              </div>
            </CardFooter>
          </Card>
        </Tabs>
      </motion.div>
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
