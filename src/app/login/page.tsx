"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { 
  Plus, 
  ArrowLeft,
  Lock,
  Mail,
  Smartphone
} from "lucide-react"
import { signIn } from "next-auth/react"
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [method, setMethod] = useState<"PASSWORD" | "OTP">("PASSWORD")

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    setLoading(true)
    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error("Invalid credentials. Please try again.")
      } else {
        toast.success("Login successful!")
        router.refresh()
        router.push("/dashboard")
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
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary mb-4 shadow-lg shadow-primary/20">
             <PlusIcon className="text-white w-7 h-7" />
          </Link>
          <h1 className="font-display text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground mt-2 font-medium">Access your health records and services</p>
        </div>

        <Tabs defaultValue="PASSWORD" onValueChange={(v) => setMethod(v as any)} className="w-full">
          <TabsList className="grid grid-cols-2 mb-8 h-11 p-1 bg-white border border-primary/10 shadow-sm rounded-xl">
            <TabsTrigger value="PASSWORD" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Email & PW</TabsTrigger>
            <TabsTrigger value="OTP" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">OTP Login</TabsTrigger>
          </TabsList>

          <Card className="border-primary/10 shadow-2xl shadow-primary/5 rounded-2xl overflow-hidden border-t-4 border-t-primary">
            <CardHeader className="bg-white pb-6">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                {method === "PASSWORD" ? <Lock className="w-4 h-4 text-primary" /> : <Smartphone className="w-4 h-4 text-primary" />}
                {method === "PASSWORD" ? "Secure Login" : "Fast OTP Verification"}
              </CardTitle>
              <CardDescription className="font-medium">
                {method === "PASSWORD" ? "Enter your credentials to continue" : "Enter your registered mobile number"}
              </CardDescription>
            </CardHeader>

            <CardContent className="bg-white">
              {method === "PASSWORD" ? (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }: { field: any }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Email Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                               <Input placeholder="nikhil@example.com" className="pl-10 h-11 rounded-lg border-primary/10" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }: { field: any }) => (
                        <FormItem>
                          <div className="flex items-center justify-between">
                             <FormLabel className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Password</FormLabel>
                             <Link href="/forgot-password" className="text-[11px] font-bold text-primary hover:underline">Forgot password?</Link>
                          </div>
                          <FormControl>
                            <div className="relative">
                               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                               <Input type="password" placeholder="••••••••" className="pl-10 h-11 rounded-lg border-primary/10" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={loading} className="w-full h-11 font-bold rounded-lg shadow-lg shadow-primary/20">
                      {loading ? "Authenticating..." : "Login"}
                    </Button>
                  </form>
                </Form>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Mobile Number (+91)</Label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input placeholder="9912345678" className="pl-10 h-11 rounded-lg border-primary/10" />
                    </div>
                  </div>
                  <Button className="w-full h-11 font-bold rounded-lg" variant="outline">
                    Send One-Time Password
                  </Button>
                </div>
              )}
            </CardContent>

            <CardFooter className="bg-muted/10 border-t py-6 text-center text-sm font-medium">
              <span className="text-muted-foreground">Don't have an account? </span>
              <Link href="/signup" className="text-primary font-bold underline underline-offset-4 decoration-primary/30 ml-1">Create Account</Link>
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

function Label({ children, className }: any) {
  return <label className={className}>{children}</label>
}
