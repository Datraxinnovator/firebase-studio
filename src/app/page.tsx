"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Zap, Sparkles, Lock, Globe, ShieldCheck } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useEffect, useState } from "react"

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)
  const logoImg = PlaceHolderImages.find(img => img.id === 'iconic-logo');

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-white overflow-hidden selection:bg-primary selection:text-background scroll-smooth">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px]" />
      </div>

      <nav className="relative z-50 flex items-center justify-between px-6 lg:px-20 py-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 relative rounded-xl overflow-hidden glow-primary transition-transform group-hover:scale-110 bg-gradient-to-br from-primary/10 to-accent/10">
            {logoImg && (
              <Image 
                src={logoImg.imageUrl} 
                alt="DKI AI STUDIO Logo" 
                fill 
                className="object-contain"
                unoptimized
                suppressHydrationWarning
              />
            )}
          </div>
          <span className="font-headline font-bold text-2xl tracking-tight">DKI AI STUDIO</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#security" className="hover:text-primary transition-colors">Security</Link>
          <Link href="/dashboard/enterprise" className="hover:text-primary transition-colors">Enterprise</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold px-6">
              Enter Studio
            </Button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 lg:px-20 pt-20 pb-32">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-bounce">
          <Sparkles className="h-3 w-3" />
          V1.2 Engine Active
        </div>
        
        <h1 className="text-5xl lg:text-8xl font-headline font-bold max-w-5xl leading-[1.1] tracking-tight mb-8">
          The Divine Engine for <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-gradient">Auth & Social</span>
        </h1>
        
        <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
          DKI AI Studio provides a comprehensive suite for building robust authentication systems 
          and high-impact social media influencer engines in one unified interface.
        </p>

        <div className="flex flex-col sm:row gap-4 mb-20">
          <Link href="/dashboard">
            <Button className="bg-primary text-background hover:bg-primary/90 glow-primary h-14 px-10 text-lg font-bold">
              Get Started for Free <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Button variant="outline" className="border-white/10 h-14 px-10 text-lg font-bold hover:bg-white/5">
            Book a Demo
          </Button>
        </div>

        {/* Hero Visual */}
        <div className="relative w-full max-w-4xl mx-auto rounded-[3rem] overflow-hidden aspect-square border border-white/10 shadow-2xl bg-black/40 flex flex-col items-center justify-center p-12 group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-50" />
          {logoImg && (
            <div className="relative w-64 h-64 lg:w-[450px] lg:h-[450px] animate-glow transition-transform duration-700 group-hover:scale-105">
              <Image 
                src={logoImg.imageUrl} 
                alt="DKI AI STUDIO Iconic Logo" 
                fill 
                className="object-contain"
                unoptimized
                suppressHydrationWarning
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 w-full max-w-md px-4">
            <div className="p-6 glass-panel rounded-2xl border-primary/20 backdrop-blur-xl">
              <h3 className="text-2xl font-headline font-bold mb-2 text-center">Engine Core Operational</h3>
              <p className="text-sm text-muted-foreground text-center">Divine tech synchronized across 18 global regions.</p>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full max-w-6xl scroll-mt-24">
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

        {/* Security Section */}
        <section id="security" className="mt-32 w-full max-w-6xl scroll-mt-24">
          <div className="glass-panel border-white/5 bg-gradient-to-br from-card/50 via-background to-card/50 p-12 rounded-[3rem] text-left relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
              <Lock className="h-64 w-64 text-primary" />
            </div>
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/20 px-4 py-1 text-xs font-semibold text-primary mb-6">FORTIFIED BY DKI AI STUDIO</div>
              <h2 className="text-4xl lg:text-5xl font-headline font-bold mb-6">Uncompromising Security Protocols</h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Our infrastructure is built on a foundation of zero-trust architecture. From multi-layered encryption to 
                real-time threat detection, we ensure your users' data remains sovereign and secure.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-bold text-sm">SOC2 Type II Compliant</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Globe className="h-5 w-5 text-accent" />
                  </div>
                  <span className="font-bold text-sm">Global Data Residency</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-12 px-6 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-8 bg-background/50">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 relative rounded-lg overflow-hidden transition-transform group-hover:scale-110">
            {logoImg && (
              <Image 
                src={logoImg.imageUrl} 
                alt="DKI AI STUDIO Logo" 
                fill 
                className="object-contain"
                unoptimized
                suppressHydrationWarning
              />
            )}
          </div>
          <span className="font-headline font-bold text-lg tracking-tight">DKI AI STUDIO</span>
        </Link>
        <p className="text-sm text-muted-foreground">© 2024 DKI AI Studio Technologies. All rights reserved.</p>
        <div className="flex gap-8 text-sm text-muted-foreground">
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
          <Link href="/dashboard/help" className="hover:text-primary transition-colors">Docs</Link>
        </div>
      </footer>
    </div>
  )
}
