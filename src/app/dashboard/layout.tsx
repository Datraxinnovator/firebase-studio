import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"
import Link from "next/link"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#191B1C]">
        <DashboardSidebar />
        <SidebarInset className="flex flex-col flex-1 bg-transparent">
          <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b border-white/5 sticky top-0 bg-background/50 backdrop-blur-md z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-6 w-px bg-white/10 hidden md:block" />
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white hover:bg-white/5">
                  <Home className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Back to Home</span>
                </Button>
              </Link>
              <div className="h-6 w-px bg-white/10 hidden lg:block" />
              <div className="hidden lg:flex flex-col">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Connected Node</p>
                <p className="text-sm font-semibold text-primary">Region-US-East-1</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="h-8 px-3 rounded-md bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 transition-colors">
                Quick Action
              </button>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-primary to-accent p-[1px] glow-primary">
                <div className="h-full w-full rounded-full bg-background flex items-center justify-center">
                  <span className="text-[10px] font-bold">JD</span>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
