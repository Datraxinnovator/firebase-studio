
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Shield, Bell, User, Zap, Database, Key, Loader2 } from "lucide-react"

export default function SettingsPage() {
  const { toast } = useToast()
  const [saving, setSaving] = useState(false)

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast({
        title: "Settings Saved",
        description: "Your system preferences have been updated across all connected nodes.",
      })
    }, 1000)
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-2">System Settings</h2>
        <p className="text-muted-foreground">Configure your engine preferences and security parameters.</p>
      </div>

      <Card className="glass-panel border-white/5">
        <CardHeader>
          <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Profile Information
          </CardTitle>
          <CardDescription>Update your personal and organizational details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input placeholder="John Doe" defaultValue="Dev User" className="bg-background border-white/10" />
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input placeholder="john@example.com" defaultValue="dev@ongo-ki.studio" className="bg-background border-white/10" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Organization Name</Label>
            <Input placeholder="Ongo-Ki Studio Technologies" defaultValue="ONGO-KI STUDIO" className="bg-background border-white/10" />
          </div>
          <Button 
            className="bg-primary text-background font-bold px-8"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </CardContent>
      </Card>

      <Card className="glass-panel border-white/5">
        <CardHeader>
          <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
            <Shield className="h-5 w-5 text-accent" />
            Security & Access
          </CardTitle>
          <CardDescription>Manage authentication layers and API keys.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-sm font-bold">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
            </div>
            <Switch defaultChecked onCheckedChange={(v) => toast({ title: v ? "2FA Enabled" : "2FA Disabled", description: "Security settings updated." })} />
          </div>
          <Separator className="bg-white/5" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-sm font-bold">API Access Logging</p>
              <p className="text-xs text-muted-foreground">Track all incoming requests to your nodes.</p>
            </div>
            <Switch defaultChecked onCheckedChange={(v) => toast({ title: "Logging Updated", description: `API logging is now ${v ? 'active' : 'inactive'}.` })} />
          </div>
          <Separator className="bg-white/5" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-sm font-bold">Secure Sync Protocols</p>
              <p className="text-xs text-muted-foreground">Force TLS 1.3 across all social nodes.</p>
            </div>
            <Switch defaultChecked onCheckedChange={(v) => toast({ title: "Protocol Updated", description: `TLS 1.3 enforcement is now ${v ? 'active' : 'inactive'}.` })} />
          </div>
          <div className="pt-4">
            <Button variant="outline" className="border-white/10" onClick={() => toast({ title: "Keys Rotated", description: "All active API keys have been invalidated and replaced." })}>
              <Key className="h-4 w-4 mr-2" /> Rotate API Keys
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-panel border-white/5 border-destructive/20">
        <CardHeader>
          <CardTitle className="text-lg font-headline font-bold text-destructive">Danger Zone</CardTitle>
          <CardDescription>Irreversible actions for your engine.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground max-w-md">
            Deleting your account will purge all auth flows, social nodes, and historical data from our servers.
          </p>
          <Button variant="destructive" onClick={() => toast({ title: "Action Restricted", description: "Please contact support to initiate account deletion.", variant: "destructive" })}>Delete Engine Instance</Button>
        </CardContent>
      </Card>
    </div>
  )
}
