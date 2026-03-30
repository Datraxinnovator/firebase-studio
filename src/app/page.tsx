import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Database, Shield, Zap, Sparkles } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#191B1C] text-white overflow-hidden selection:bg-primary selection:text-background">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px]" />
      </div>

      <nav className="relative z-10 flex items-center justify-between px-6 lg:px-20 py-8">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
            <Database className="text-background h-6 w-6" />
          </div>
          <span className="font-headline font-bold text-2xl tracking-tight">ONGO-KI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#security" className="hover:text-primary transition-colors">Security</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Enterprise</Link>
        </div>
        <Link href="/dashboard">
          <Button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold px-6">
            Enter Studio
          </Button>
        </Link>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 lg:px-20 pt-20 pb-32">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-bounce">
          <Sparkles className="h-3 w-3" />
          V1.2 Now Available
        </div>
        
        <h1 className="text-5xl lg:text-8xl font-headline font-bold max-w-5xl leading-[1.1] tracking-tight mb-8">
          The Divine Engine for <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-gradient">Auth & Social</span>
        </h1>
        
        <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
          Ongo-Ki Studio provides a comprehensive suite for building robust authentication systems 
          and high-impact social media influencer engines in one unified interface.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/dashboard">
            <Button className="bg-primary text-background hover:bg-primary/90 glow-primary h-14 px-10 text-lg font-bold">
              Get Started for Free <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Button variant="outline" className="border-white/10 h-14 px-10 text-lg font-bold hover:bg-white/5">
            Book a Demo
          </Button>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full max-w-6xl">
          {[
            { 
              title: "Secure Auth Flows", 
              desc: "Deploy enterprise-grade registration and login systems with a single click.", 
              icon: Shield 
            },
            { 
              title: "Social Nexus", 
              desc: "Connect your digital identity across all platforms with built-in analytics.", 
              icon: Zap 
            },
            { 
              title: "AI Optimisation", 
              desc: "Maximize your reach using our proprietary generative content engine.", 
              icon: Sparkles 
            }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 text-left hover:border-primary/50 transition-all duration-500 hover:translate-y-[-5px] group">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-12 px-6 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-sm text-muted-foreground">© 2024 Ongo-Ki Technologies. All rights reserved.</p>
        <div className="flex gap-8 text-sm text-muted-foreground">
          <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          <Link href="#" className="hover:text-white transition-colors">Status</Link>
        </div>
      </footer>
    </div>
  )
}