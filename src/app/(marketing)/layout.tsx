import MarketingNavbar from "@/components/marketing/navbar"
import MarketingFooter from "@/components/marketing/footer"

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNavbar />
      <main className="flex-1 overflow-x-hidden">{children}</main>
      <MarketingFooter />
    </div>
  )
}
