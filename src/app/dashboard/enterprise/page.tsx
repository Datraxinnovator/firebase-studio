
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle2, ShieldCheck, Zap, Star, Crown, ArrowRight, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const tiers = [
  {
    name: "Starter",
    id: "tier-starter",
    price: "$10",
    description: "3-day trial included. Note: Build exports are disabled until the first payment is processed.",
    features: [
      "Basic Auth Templates",
      "1 Social Node Connection",
      "Standard Encryption",
      "3-Day Full Feature Trial",
      "Build Exports (After Payment)"
    ],
    icon: Zap,
    color: "text-muted-foreground",
    buttonVariant: "outline" as const,
    popular: false
  },
  {
    name: "Professional",
    id: "tier-professional",
    price: "$49",
    description: "Unleash the full potential of AI content optimization and social nexus.",
    features: [
      "Advanced Auth Customization",
      "10 Social Node Connections",
      "AI Content Engine (Unlimited)",
      "Priority API Access",
      "Real-time Analytics Overlay",
      "GDPR / SOC2 Ready"
    ],
    icon: Star,
    color: "text-primary",
    buttonVariant: "default" as const,
    popular: true
  },
  {
    name: "Enterprise",
    id: "tier-enterprise",
    price: "$199",
    description: "For agencies and corporations requiring ultimate power and security.",
    features: [
      "Unlimited Social Nodes",
      "Dedicated Engine Instance",
      "White-label Auth Visualizer",
      "24/7 Concierge Support",
      "Custom Data Residency",
      "Multi-tenant Management"
    ],
    icon: Crown,
    color: "text-accent",
    buttonVariant: "outline" as const,
    popular: false
  }
]

export default function EnterprisePage() {
  const { toast } = useToast()
  const [selectedTier, setSelectedTier] = useState("tier-professional")
  const [isUpdating, setIsUpdating] = useState(false)

  const handleSelectPlan = (tierId: string) => {
    setSelectedTier(tierId)
    setIsUpdating(true)
    setTimeout(() => {
      setIsUpdating(false)
      const tierName = tiers.find(t => t.id === tierId)?.name;
      toast({
        title: "Plan Updated",
        description: `You have successfully switched to the ${tierName} tier.`,
      })
    }, 1200)
  }

  return (
    <div className="space-y-12 max-w-7xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-headline font-bold">Scaling Your Empire</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Choose the right tier to power your digital identity and influencer reach.
          Upgrade or downgrade at any time with a single click.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier) => (
          <Card 
            key={tier.id} 
            className={cn(
              "relative glass-panel border-white/5 transition-all duration-300 hover:translate-y-[-8px] cursor-pointer",
              tier.popular && "border-primary/50 shadow-2xl shadow-primary/10",
              tier.id === selectedTier && "ring-2 ring-primary/20"
            )}
            onClick={() => handleSelectPlan(tier.id)}
          >
            {tier.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-primary text-background font-bold px-4 py-1">MOST POPULAR</Badge>
              </div>
            )}
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className={cn("p-2 rounded-lg bg-white/5", tier.color)}>
                  <tier.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline font-bold text-xl">{tier.name}</CardTitle>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <CardDescription className="mt-4 min-h-[40px]">{tier.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Included Features</p>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                variant={tier.buttonVariant} 
                className={cn(
                  "w-full py-6 font-bold text-lg",
                  tier.id === selectedTier && tier.popular && "bg-primary text-background hover:bg-primary/90 glow-primary",
                  tier.id === selectedTier && !tier.popular && "border-white/50 bg-white/5"
                )}
                disabled={isUpdating && selectedTier === tier.id}
              >
                {isUpdating && selectedTier === tier.id ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                {tier.id === selectedTier ? "Selected Plan" : "Select Plan"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {selectedTier === 'tier-starter' && (
        <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-start gap-3 max-w-2xl mx-auto">
          <AlertCircle className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-200/80 leading-relaxed">
            <span className="font-bold text-yellow-500">Trial Notice:</span> Your 3-day trial begins immediately upon activation. 
            Build exports and deployment nodes will remain locked until your first successful monthly payment of $10.00 is verified.
          </p>
        </div>
      )}

      <Card className="glass-panel border-white/5 bg-gradient-to-r from-background via-primary/5 to-background p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2">
            <h3 className="text-2xl font-headline font-bold flex items-center gap-2 justify-center md:justify-start">
              <ShieldCheck className="h-6 w-6 text-primary" />
              Custom Enterprise Solutions
            </h3>
            <p className="text-muted-foreground max-w-xl">
              Need more than unlimited? Our technical team can architect a bespoke solution for high-frequency deployment environments.
            </p>
          </div>
          <Button 
            variant="outline" 
            className="border-white/10 px-8 py-6 font-bold"
            onClick={() => toast({ title: "Inquiry Sent", description: "A sales architect will contact you within 24 hours." })}
          >
            Contact Sales <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
