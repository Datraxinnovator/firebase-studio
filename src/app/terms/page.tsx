"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ScrollText } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-white p-6 lg:p-20">
      <div className="max-w-4xl mx-auto space-y-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8 hover:bg-white/5">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <ScrollText className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-bold">Terms of Service</h1>
        </div>

        <div className="glass-panel border-white/5 p-8 rounded-3xl space-y-8 text-muted-foreground leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Ongo-Ki Studio, you agree to be bound by these Terms of Service. If you do not agree to all of the terms and conditions, you may not access the service.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">2. Divine Tech License</h2>
            <p>
              We grant you a limited, non-exclusive, non-transferable license to use our proprietary engine for building authentication and social systems as intended within the platform.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">3. User Sovereignty</h2>
            <p>
              You maintain full ownership of the data processed through your social nodes. Ongo-Ki Studio acts as a secure processing layer, ensuring zero-trust integrity across your ecosystem.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">4. Prohibited Uses</h2>
            <p>
              Users are prohibited from attempting to reverse-engineer the divine engine core, bypassing security protocols, or using the platform for malicious social manipulation.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-headline font-bold text-white">5. Termination</h2>
            <p>
              We reserve the right to suspend or terminate access to any node or account that violates these terms or threatens the stability of the global Ongo-Ki Studio network.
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
