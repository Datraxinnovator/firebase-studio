"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShieldCheck } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-white p-6 lg:p-20">
      <div className="max-w-4xl mx-auto space-y-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8 hover:bg-white/5">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <ShieldCheck className="h-6 w-6 text-accent" />
          </div>
          <h1 className="text-4xl font-headline font-bold">Privacy Policy</h1>
        </div>

        <div className="glass-panel border-white/5 p-8 rounded-3xl space-y-8 text-muted-foreground leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">1. Data Sovereignty</h2>
            <p>
              At Ongo-Ki Studio, we believe in absolute data sovereignty. Your user data is encrypted at the edge and never stored in plain text. We utilize zero-knowledge proofs where possible to verify identity without exposing sensitive attributes.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">2. Information Collection</h2>
            <p>
              We collect minimal operational data required to maintain your social nodes and auth flows. This includes metadata for synchronization and performance metrics for the real-time visualizer.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">3. Third-Party Nodes</h2>
            <p>
              When connecting social nodes (Instagram, Twitter, etc.), you are subject to their respective privacy policies. Ongo-Ki Studio serves as a secure bridge, only accessing permissions you explicitly grant via the Social Nexus.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">4. Encryption Standards</h2>
            <p>
              All traffic between your local engine instance and our global nodes is secured using industry-leading TLS 1.3 encryption. Auth keys are managed using hardware security modules (HSM) for maximum protection.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">5. Your Rights</h2>
            <p>
              You have the right to purge all data associated with your engine instance at any time. This action is irreversible and will result in the immediate decommissioning of all active nodes.
            </p>
          </section>

          <div className="pt-8 border-t border-white/5 text-xs">
            Last Updated: October 25, 2024
          </div>
        </div>
      </div>
    </div>
  )
}
