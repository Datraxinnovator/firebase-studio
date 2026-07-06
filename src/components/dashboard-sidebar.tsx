"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  UserPlus, 
  Share2, 
  Calendar, 
  Zap, 
  BarChart3, 
  Settings,
  ShieldCheck,
  Home
} from "lucide-react"
import { cn } from "@/lib/utils"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator
} from "@/components/ui/sidebar"

const menuItems = [
  { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Auth Builder", icon: UserPlus, href: "/dashboard/auth-builder" },
  { name: "Social Connector", icon: Share2, href: "/dashboard/connector" },
  { name: "Content Hub", icon: Calendar, href: "/dashboard/content" },
  { name: "Analytics", icon: BarChart3, href: "/dashboard/analytics" },
  { name: "Enterprise", icon: ShieldCheck, href: "/dashboard/enterprise" },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const logoImg = PlaceHolderImages.find(img => img.id === 'iconic-logo');

  return (
    <Sidebar className="border-r border-white/10 bg-card/30 backdrop-blur-xl">
      <SidebarHeader className="p-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 relative rounded-xl overflow-hidden glow-primary transition-transform group-hover:scale-110 bg-gradient-to-br from-primary/10 to-accent/10">
            {logoImg && (
              <Image 
                src={logoImg.imageUrl} 
                alt="ONGO-KI Logo" 
                fill 
                className="object-contain"
                unoptimized
                suppressHydrationWarning
              />
            )}
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <h1 className="font-headline font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              ONGO-KI STUDIO
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Studio Engine</p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-6 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-3">
              <SidebarMenuItem>
                <SidebarMenuButton asChild className="hover:bg-white/5">
                  <Link href="/" className="flex items-center gap-3">
                    <Home className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium group-data-[collapsible=icon]:hidden">Exit to Home</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="bg-white/5" />

        <SidebarGroup>
          <SidebarGroupLabel className="px-6 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-3">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    className={cn(
                      "transition-all duration-200 hover:bg-white/5",
                      pathname === item.href && "bg-primary/10 text-primary border-l-4 border-primary rounded-l-none"
                    )}
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className={cn("h-5 w-5", pathname === item.href ? "text-primary" : "text-muted-foreground")} />
                      <span className="font-medium group-data-[collapsible=icon]:hidden">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-6 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Support</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-3">
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/dashboard/settings"} className="hover:bg-white/5">
                  <Link href="/dashboard/settings" className="flex items-center gap-3">
                    <Settings className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium group-data-[collapsible=icon]:hidden">Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/dashboard/help"} className="hover:bg-white/5">
                  <Link href="/dashboard/help" className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-accent" />
                    <span className="font-medium group-data-[collapsible=icon]:hidden">Documentation</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-6 border-t border-white/5">
        <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
            <span className="text-xs font-bold text-accent">OK</span>
          </div>
          <div className="flex-1 overflow-hidden group-data-[collapsible=icon]:hidden">
            <p className="text-sm font-semibold truncate">Dev User</p>
            <p className="text-[10px] text-muted-foreground truncate">pro-tier-v1.2</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
