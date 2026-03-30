"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { 
  Instagram, 
  Twitter, 
  Linkedin, 
  Facebook, 
  Youtube, 
  PlusCircle, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from "lucide-react"

const socialPlatforms = [
  { 
    id: "instagram", 
    name: "Instagram", 
    icon: Instagram, 
    color: "text-pink-500", 
    bg: "bg-pink-500/10",
    status: "connected",
    handle: "@ongo_studio_dev",
    reach: "12.4K"
  },
  { 
    id: "twitter", 
    name: "Twitter (X)", 
    icon: Twitter, 
    color: "text-blue-400", 
    bg: "bg-blue-400/10",
    status: "connected",
    handle: "@ongo_studio",
    reach: "8.2K"
  },
  { 
    id: "linkedin", 
    name: "LinkedIn", 
    icon: Linkedin, 
    color: "text-blue-600", 
    bg: "bg-blue-600/10",
    status: "disconnected",
    handle: "-",
    reach: "-"
  },
  { 
    id: "facebook", 
    name: "Facebook", 
    icon: Facebook, 
    color: "text-blue-800", 
    bg: "bg-blue-800/10",
    status: "disconnected",
    handle: "-",
    reach: "-"
  },
  { 
    id: "youtube", 
    name: "YouTube", 
    icon: Youtube, 
    color: "text-red-500", 
    bg: "bg-red-500/10",
    status: "pending",
    handle: "OngoKi Official",
    reach: "1.2K"
  },
]

export default function SocialConnector() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-2">Social Nexus</h2>
          <p className="text-muted-foreground">Manage your cross-platform digital identity and connection security.</p>
        </div>
        <Button className="bg-primary text-background hover:bg-primary/90 glow-primary font-bold">
          <PlusCircle className="h-4 w-4 mr-2" /> Connect New Account
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {socialPlatforms.map((platform) => (
          <Card key={platform.id} className="glass-panel border-white/5 relative overflow-hidden group">
            {platform.status === "connected" && (
              <div className="absolute top-0 right-0 p-3">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              </div>
            )}
            <CardHeader className="pb-4">
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-xl ${platform.bg} flex items-center justify-center`}>
                  <platform.icon className={`h-6 w-6 ${platform.color}`} />
                </div>
                <div>
                  <CardTitle className="font-headline font-bold">{platform.name}</CardTitle>
                  <CardDescription className="text-xs uppercase tracking-tighter">
                    {platform.status === "connected" ? "ACTIVE NODE" : "INACTIVE NODE"}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-xl bg-background/50 border border-white/5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground font-medium">Account Handle</span>
                  <span className="text-sm font-bold">{platform.handle}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground font-medium">Weekly Reach</span>
                  <span className="text-sm font-bold text-primary">{platform.reach}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Secure Sync</span>
                </div>
                <Switch checked={platform.status === "connected"} />
              </div>
            </CardContent>
            <div className="p-4 pt-0">
              <Button 
                variant={platform.status === "connected" ? "outline" : "secondary"} 
                className="w-full border-white/10 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300"
              >
                {platform.status === "connected" ? "Manage Settings" : "Connect Account"}
                <ExternalLink className="h-3 w-3 ml-2" />
              </Button>
            </div>
          </Card>
        ))}

        <Card className="glass-panel border-white/5 border-dashed border-2 flex flex-col items-center justify-center p-8 text-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group hover:bg-white/10 transition-colors">
            <PlusCircle className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <h3 className="text-lg font-headline font-bold">Add Platform</h3>
          <p className="text-xs text-muted-foreground mt-2">Scale your reach by connecting another social node.</p>
        </Card>
      </div>

      <Card className="glass-panel border-white/5 bg-gradient-to-r from-background via-accent/5 to-background">
        <CardContent className="py-8 flex flex-col md:flex-row items-center gap-8">
          <div className="h-20 w-20 rounded-2xl bg-accent/20 flex items-center justify-center glow-accent">
            <AlertCircle className="h-10 w-10 text-accent" />
          </div>
          <div className="flex-1 space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-headline font-bold">influencer Engine Status</h3>
            <p className="text-muted-foreground max-w-2xl">
              Your social nodes are operating at 94% efficiency. One account (YouTube) is awaiting OAuth finalization. 
              Click "Complete Connection" to finalize the secure handshake.
            </p>
          </div>
          <Button className="bg-accent text-white hover:bg-accent/90 glow-accent font-bold px-8 py-6">
            Complete Connection
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}