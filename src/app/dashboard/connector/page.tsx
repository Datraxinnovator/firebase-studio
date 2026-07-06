
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { 
  Instagram, 
  Twitter, 
  Linkedin, 
  Facebook, 
  Youtube, 
  PlusCircle, 
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Lock,
  RefreshCw
} from "lucide-react"

const initialPlatforms = [
  { 
    id: "instagram", 
    name: "Instagram", 
    icon: Instagram, 
    color: "text-pink-500", 
    bg: "bg-pink-500/10",
    status: "connected",
    handle: "@ongo_studio_dev",
    reach: "12.4K",
    protocol: "TLS 1.3 / AES-256"
  },
  { 
    id: "twitter", 
    name: "Twitter (X)", 
    icon: Twitter, 
    color: "text-blue-400", 
    bg: "bg-blue-400/10",
    status: "connected",
    handle: "@ongo_studio",
    reach: "8.2K",
    protocol: "SSL Proxy / OAuth 2.1"
  },
  { 
    id: "linkedin", 
    name: "LinkedIn", 
    icon: Linkedin, 
    color: "text-blue-600", 
    bg: "bg-blue-600/10",
    status: "connected",
    handle: "Ongo-Ki Studio",
    reach: "4.1K",
    protocol: "OpenID / RSA-4096"
  },
  { 
    id: "facebook", 
    name: "Facebook", 
    icon: Facebook, 
    color: "text-blue-800", 
    bg: "bg-blue-800/10",
    status: "connected",
    handle: "OngoKi Official",
    reach: "15.9K",
    protocol: "Graph API v18.0"
  },
  { 
    id: "youtube", 
    name: "YouTube", 
    icon: Youtube, 
    color: "text-red-500", 
    bg: "bg-red-500/10",
    status: "connected",
    handle: "Ongo-Ki Divine Tech",
    reach: "2.8K",
    protocol: "Data V3 / JWT"
  },
]

export default function SocialConnector() {
  const { toast } = useToast()
  const [platforms, setPlatforms] = useState(initialPlatforms)
  const [completing, setCompleting] = useState(false)
  const [verifyingId, setVerifyingId] = useState<string | null>(null)

  const allConnected = platforms.every(p => p.status === 'connected')

  const handleCompleteConnection = () => {
    setCompleting(true)
    setTimeout(() => {
      setCompleting(false)
      setPlatforms(prev => prev.map(p => ({ ...p, status: 'connected' })))
      toast({
        title: "Global Handshake Complete",
        description: "All social nodes are now fully synchronized with your engine using the latest security protocols.",
      })
    }, 1500)
  }

  const handleProtocolVerify = (platformId: string, platformName: string) => {
    setVerifyingId(platformId)
    setTimeout(() => {
      setVerifyingId(null)
      toast({
        title: `${platformName} Protocol Verified`,
        description: "Encryption handshake and data residency parameters confirmed.",
      })
    }, 800)
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-2">Social Nexus</h2>
          <p className="text-muted-foreground">Manage your cross-platform digital identity and connection security with activated protocols.</p>
        </div>
        <Button 
          className="bg-primary text-background hover:bg-primary/90 glow-primary font-bold"
          onClick={() => toast({ title: "Portal Opening", description: "Redirecting to platform authorization gateway..." })}
        >
          <PlusCircle className="h-4 w-4 mr-2" /> Connect New Account
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {platforms.map((platform) => (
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
                <div className="flex justify-between items-center border-t border-white/5 pt-2">
                  <span className="text-xs text-muted-foreground font-medium">Weekly Reach</span>
                  <span className="text-sm font-bold text-primary">{platform.reach}</span>
                </div>
                <div className="flex justify-between items-center border-t border-white/5 pt-2">
                  <div className="flex items-center gap-1.5">
                    <Lock className="h-3 w-3 text-muted-foreground" />
                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Protocol</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-accent">{platform.protocol}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Secure Sync</span>
                </div>
                <Switch 
                  checked={platform.status === "connected"} 
                  onCheckedChange={(v) => {
                    const newStatus = v ? "connected" : "disconnected";
                    setPlatforms(prev => prev.map(p => p.id === platform.id ? { ...p, status: newStatus as any } : p))
                    toast({
                      title: v ? "Node Activated" : "Node Deactivated",
                      description: `${platform.name} sync status and protocols have been updated.`
                    })
                  }}
                />
              </div>
            </CardContent>
            <div className="p-4 pt-0">
              <Button 
                variant={platform.status === "connected" ? "outline" : "secondary"} 
                className="w-full border-white/10 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300"
                onClick={() => handleProtocolVerify(platform.id, platform.name)}
                disabled={verifyingId === platform.id}
              >
                {verifyingId === platform.id ? (
                  <RefreshCw className="h-3 w-3 mr-2 animate-spin" />
                ) : (
                  <Lock className="h-3 w-3 mr-2" />
                )}
                {verifyingId === platform.id ? "Verifying..." : "Protocol Settings"}
                <ExternalLink className="h-3 w-3 ml-2" />
              </Button>
            </div>
          </Card>
        ))}

        <Card 
          className="glass-panel border-white/5 border-dashed border-2 flex flex-col items-center justify-center p-8 text-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
          onClick={() => toast({ title: "Feature Coming Soon", description: "Direct platform integration is being expanded." })}
        >
          <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group hover:bg-white/10 transition-colors">
            <PlusCircle className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <h3 className="text-lg font-headline font-bold">Add Platform</h3>
          <p className="text-xs text-muted-foreground mt-2">Scale your reach by connecting another social node.</p>
        </Card>
      </div>

      <Card className="glass-panel border-white/5 bg-gradient-to-r from-background via-primary/5 to-background">
        <CardContent className="py-8 flex flex-col md:flex-row items-center gap-8">
          <div className={`h-20 w-20 rounded-2xl flex items-center justify-center transition-all duration-500 ${allConnected ? 'bg-primary/20 glow-primary' : 'bg-accent/20 glow-accent'}`}>
            {allConnected ? (
              <CheckCircle2 className="h-10 w-10 text-primary animate-in zoom-in" />
            ) : (
              <AlertCircle className="h-10 w-10 text-accent" />
            )}
          </div>
          <div className="flex-1 space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-headline font-bold">
              {allConnected ? "Influencer Engine Optimal" : "Influencer Engine Status"}
            </h3>
            <p className="text-muted-foreground max-w-2xl">
              {allConnected 
                ? "All social nodes are operating at 100% efficiency. Your divine reach and security protocols are synchronized across all global regions." 
                : "Your social nodes are operating below peak efficiency. One or more accounts require sync finalization and protocol verification."}
            </p>
          </div>
          <Button 
            className={`font-bold px-8 py-6 transition-all duration-500 ${allConnected ? 'bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20' : 'bg-accent text-white hover:bg-accent/90 glow-accent'}`}
            onClick={handleCompleteConnection}
            disabled={completing || allConnected}
          >
            {completing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
            {allConnected ? "All Protocols Verified" : "Activate All Protocols"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
