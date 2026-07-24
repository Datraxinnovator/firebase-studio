
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Shield, Bell, User, Zap, Database, Key, Loader2, Save } from "lucide-react"

export default function SettingsPage() {
  const { toast } = useToast()
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState({
    name: "Dev User",
    email: "dev@ongo-ki.studio",
    org: "ONGO-KI STUDIO"
  })
  
  const [security, setSecurity] = useState({
    mfa: true,
    logging: true,
    tls: true
  })

  const handleSaveProfile = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Profile Synchronized",
        description: "Your administrative identity has been propagated to all nodes.",
      })
    }, 1200)
  }

  const handleSecurityChange = (key: keyof typeof security, value: boolean) => {
    setSecurity(prev => ({ ...prev, [key]: value }))
    toast({
      title: "Protocol Update",
      description: `${key.toUpperCase()} protocol is now ${value ? 'active' : 'inactive'}.`,
    })
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-2">System Heuristics</h2>
          <p className="text-muted-foreground">Configure your engine preferences and security parameters.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-bold text-primary uppercase">Engine Optimal</span>
        </div>
      </div>

      <Card className="glass-panel border-white/5">
        <CardHeader>
          <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Profile Configuration
          </CardTitle>
          <CardDescription>Update your personal and organizational node details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase text-muted-foreground">Administrative Name</Label>
              <Input 
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                className="bg-background border-white/10 h-11" 
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase text-muted-foreground">Secure Email Endpoint</Label>
              <Input 
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                className="bg-background border-white/10 h-11" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase text-muted-foreground">Organization Authority</Label>
            <Input 
              value={profile.org}
              onChange={(e) => setProfile({...profile, org: e.target.value})}
              className="bg-background border-white/10 h-11" 
            />
          </div>
          <Button 
            className="bg-primary text-background font-bold px-8 h-11"
            onClick={handleSaveProfile}
            disabled={saving}
          >
            {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            {saving ? "Synchronizing..." : "Propagate Changes"}
          </Button>
        </CardContent>
      </Card>

      <Card className="glass-panel border-white/5">
        <CardHeader>
          <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
            <Shield className="h-5 w-5 text-accent" />
            Fortification Layers
          </CardTitle>
          <CardDescription>Manage global authentication layers and API residency.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent/30 transition-colors">
            <div className="space-y-0.5">
              <p className="text-sm font-bold">Multi-Factor Authentication (MFA)</p>
              <p className="text-xs text-muted-foreground">Mandatory verification on every node login.</p>
            </div>
            <Switch 
              checked={security.mfa} 
              onCheckedChange={(v) => handleSecurityChange('mfa', v)} 
            />
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent/30 transition-colors">
            <div className="space-y-0.5">
              <p className="text-sm font-bold">Deep API Access Logging</p>
              <p className="text-xs text-muted-foreground">Heuristic tracking for all cross-node requests.</p>
            </div>
            <Switch 
              checked={security.logging} 
              onCheckedChange={(v) => handleSecurityChange('logging', v)} 
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent/30 transition-colors">
            <div className="space-y-0.5">
              <p className="text-sm font-bold">Forced TLS 1.3 Sync</p>
              <p className="text-xs text-muted-foreground">Enforce highest encryption standards on Social Nexus.</p>
            </div>
            <Switch 
              checked={security.tls} 
              onCheckedChange={(v) => handleSecurityChange('tls', v)} 
            />
          </div>

          <div className="pt-4 flex gap-4">
            <Button variant="outline" className="border-white/10 h-11 flex-1 font-bold" onClick={() => toast({ title: "Keys Rotated", description: "All active API keys invalidated and replaced." })}>
              <Key className="h-4 w-4 mr-2" /> Rotate API Keys
            </Button>
            <Button variant="outline" className="border-white/10 h-11 flex-1 font-bold" onClick={() => toast({ title: "Cache Purged", description: "Local engine cache has been cleared." })}>
              <Database className="h-4 w-4 mr-2" /> Flush Cache
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-panel border-white/5 border-destructive/20 bg-destructive/5">
        <CardHeader>
          <CardTitle className="text-lg font-headline font-bold text-destructive">Decommission Zone</CardTitle>
          <CardDescription>Irreversible actions for your engine instance.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground max-w-md">
            Decommissioning your engine will purge all auth flows, social nodes, and historical datasets from the global network.
          </p>
          <Button variant="destructive" className="font-bold h-11" onClick={() => toast({ title: "Action Restricted", description: "Please contact SOC support to initiate decommissioning.", variant: "destructive" })}>Decommission Instance</Button>
        </CardContent>
      </Card>
    </div>
  )
}
