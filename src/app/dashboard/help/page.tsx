
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Search, 
  Book, 
  Code, 
  MessageCircle, 
  ExternalLink,
  ChevronRight,
  Database,
  Shield,
  Zap
} from "lucide-react"

const docs = [
  {
    title: "Quick Start Guide",
    desc: "Deploy your first auth flow in under 5 minutes.",
    icon: Zap,
    category: "Basics"
  },
  {
    title: "API Documentation",
    desc: "Complete reference for our REST and WebSocket APIs.",
    icon: Code,
    category: "Technical"
  },
  {
    title: "Node Configuration",
    desc: "Scale your social identity across multiple regions.",
    icon: Database,
    category: "Architecture"
  },
  {
    title: "Security Protocols",
    desc: "Understanding our end-to-end encryption standards.",
    icon: Shield,
    category: "Security"
  }
]

export default function HelpDocumentation() {
  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-6">
        <h2 className="text-4xl font-headline font-bold">Documentation Hub</h2>
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search documentation, components, and APIs..." 
            className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl text-lg focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {docs.map((doc, i) => (
          <Card key={i} className="glass-panel border-white/5 hover:bg-white/5 transition-all cursor-pointer group">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
              <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <doc.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{doc.category}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl font-headline font-bold">{doc.title}</CardTitle>
                <CardDescription className="mt-2 text-sm">{doc.desc}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-panel border-white/5 lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline font-bold flex items-center gap-2">
              <Book className="h-5 w-5 text-accent" />
              Latest Updates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { date: "Oct 24, 2024", title: "AI Content Engine v2.0 released", tag: "Major" },
              { date: "Oct 18, 2024", title: "New TikTok OAuth integration layer", tag: "Social" },
              { date: "Oct 12, 2024", title: "Enhanced SOC2 compliance logging", tag: "Security" },
            ].map((update, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="space-y-1">
                  <p className="text-sm font-bold">{update.title}</p>
                  <p className="text-xs text-muted-foreground">{update.date}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-1 rounded bg-accent/10 text-accent uppercase tracking-tighter">
                  {update.tag}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-panel border-white/5 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline font-bold">Need Help?</CardTitle>
            <CardDescription>Our technical architects are standing by.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full bg-primary text-background font-bold">
              <MessageCircle className="h-4 w-4 mr-2" /> Live Support
            </Button>
            <Button variant="outline" className="w-full border-white/10">
              Join Discord Community
            </Button>
            <div className="pt-4 flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest justify-center">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Support Response: ~12min
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
