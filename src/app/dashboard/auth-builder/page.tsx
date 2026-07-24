
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { 
  ShieldCheck, 
  Smartphone, 
  Mail, 
  Globe, 
  Lock,
  Fingerprint,
  Loader2,
  Zap
} from "lucide-react"

export default function AuthBuilder() {
  const { toast } = useToast()
  const [isDeploying, setIsDeploying] = useState(false)
  const [config, setConfig] = useState({
    title: "Welcome Back",
    brandColor: "#47B4EB",
    emailAuth: true,
    socialGoogle: true,
    socialApple: false,
    mfa: true,
    theme: "dark"
  })

  const handleDeploy = () => {
    setIsDeploying(true)
    setTimeout(() => {
      setIsDeploying(false)
      toast({
        title: "Configuration Deployed",
        description: "Your custom auth flow is now live on the edge nodes.",
      })
    }, 2000)
  }

  const toggleFeature = (key: keyof typeof config) => {
    const newVal = !config[key]
    setConfig(prev => ({ ...prev, [key]: newVal }))
    toast({
      title: "Handshake Updated",
      description: `${key.toUpperCase()} parameter modified in real-time preview.`,
    })
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-2">Auth Visualizer</h2>
          <p className="text-muted-foreground">Configure and preview your secure authentication flows in real-time.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/10" onClick={() => toast({ title: "Draft Saved", description: "Current build state stored in local buffer." })}>Save Build</Button>
          <Button 
            className="bg-primary text-background hover:bg-primary/90 glow-primary font-bold px-8 h-11"
            onClick={handleDeploy}
            disabled={isDeploying}
          >
            {isDeploying ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Zap className="h-4 w-4 mr-2" />}
            {isDeploying ? "Deploying Nodes..." : "Deploy Configuration"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <Card className="glass-panel border-white/5">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Interface Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Header Text</Label>
                <Input 
                  value={config.title} 
                  onChange={(e) => setConfig({...config, title: e.target.value})}
                  className="bg-background border-white/10 h-11"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Brand Accent</Label>
                <div className="flex gap-2">
                  <Input 
                    type="color" 
                    value={config.brandColor} 
                    onChange={(e) => setConfig({...config, brandColor: e.target.value})}
                    className="w-12 h-11 p-1 bg-background border-white/10 cursor-pointer rounded-lg"
                  />
                  <Input 
                    value={config.brandColor}
                    onChange={(e) => setConfig({...config, brandColor: e.target.value})}
                    className="flex-1 bg-background border-white/10 font-mono text-xs h-11"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-panel border-white/5">
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Injection Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer" onClick={() => toggleFeature('emailAuth')}>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">Email & Password</p>
                    <p className="text-[10px] text-muted-foreground">Standard registration flow</p>
                  </div>
                </div>
                <Switch 
                  checked={config.emailAuth} 
                  onCheckedChange={() => toggleFeature('emailAuth')} 
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer" onClick={() => toggleFeature('socialGoogle')}>
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-accent" />
                  <div>
                    <p className="text-sm font-semibold">Google Auth</p>
                    <p className="text-[10px] text-muted-foreground">One-click social login</p>
                  </div>
                </div>
                <Switch 
                  checked={config.socialGoogle} 
                  onCheckedChange={() => toggleFeature('socialGoogle')} 
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer" onClick={() => toggleFeature('mfa')}>
                <div className="flex items-center gap-3">
                  <Smartphone className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">MFA / 2FA</p>
                    <p className="text-[10px] text-muted-foreground">Extra security layer</p>
                  </div>
                </div>
                <Switch 
                  checked={config.mfa} 
                  onCheckedChange={() => toggleFeature('mfa')} 
                />
              </div>
            </CardContent>
          </Card>

          <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Every change is automatically compiled into a secure JWT-based backend node. 
              <span className="text-primary font-bold cursor-pointer hover:underline ml-1"> View Manifest.</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="h-full min-h-[600px] glass-panel rounded-3xl border-white/5 p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-4 px-2">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/50" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                <div className="h-3 w-3 rounded-full bg-green-500/50" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-[10px] font-mono text-muted-foreground bg-white/5 px-3 py-1 rounded-full border border-white/5 uppercase tracking-widest">
                  Preview Node: https://auth.ongo-ki.engine/
                </span>
              </div>
            </div>

            <div className="flex-1 bg-background/50 rounded-2xl flex items-center justify-center p-8 relative overflow-hidden group">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[100px] animate-pulse delay-700" />

              <div className="w-full max-w-[380px] space-y-8 z-10 transition-all duration-500">
                <div className="text-center space-y-2">
                  <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-accent items-center justify-center mb-4 shadow-xl glow-primary">
                    <Fingerprint className="text-background h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-headline font-bold">{config.title || "Welcome Back"}</h3>
                  <p className="text-sm text-muted-foreground">Authorized Node Access Required</p>
                </div>

                <div className="space-y-4">
                  {config.emailAuth && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Email Endpoint</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input disabled className="pl-10 h-12 bg-white/5 border-white/10" placeholder="admin@node.local" />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Cipher</Label>
                          <span className="text-[10px] font-bold text-primary cursor-pointer hover:underline uppercase">Recover</span>
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input disabled type="password" className="pl-10 h-12 bg-white/5 border-white/10" placeholder="••••••••" />
                        </div>
                      </div>
                      <Button className="w-full h-12 font-bold shadow-xl text-background" style={{ backgroundColor: config.brandColor }}>
                        Initiate Handshake
                      </Button>
                    </div>
                  )}

                  {config.socialGoogle && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 py-2">
                        <div className="h-px flex-1 bg-white/10" />
                        <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Protocol Sync</span>
                        <div className="h-px flex-1 bg-white/10" />
                      </div>
                      <Button variant="outline" className="w-full h-12 border-white/10 bg-white/5 hover:bg-white/10 transition-all font-bold">
                        <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26.81-.58z" fill="#FBBC05" />
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Google Protocol
                      </Button>
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground">
                    Node unassigned? <span className="text-primary font-bold cursor-pointer hover:underline">Request Identity</span>
                  </p>
                </div>
              </div>

              <div className="absolute bottom-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <ShieldCheck className="h-4 w-4 text-green-500" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">End-to-End Encryption: TLS 1.3</span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div className="flex gap-6">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Compliance</p>
                  <p className="text-sm font-bold">GDPR / SOC2</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Handshake</p>
                  <p className="text-sm font-bold text-primary">~18ms</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Live Node Preview</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
