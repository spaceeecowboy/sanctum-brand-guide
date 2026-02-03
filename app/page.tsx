"use client"

import Image from "next/image"
import { Button, PrimaryButton, SecondaryButton } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
            SANCTUM
          </div>
          <div className="flex items-center gap-6">
            <SecondaryButton>
              Request Access
            </SecondaryButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
            Sanctum
          </h2>
          <p className="mb-8 text-xl leading-relaxed text-muted-foreground">
            Private intelligence environment for serious legal matters.
          </p>
          <PrimaryButton size="lg">
            Request Access
          </PrimaryButton>
        </div>
        
        {/* Hero Media Container */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src="/sphere.png"
              alt="Sanctum Sphere"
              fill
              className="object-contain"
              style={{ mixBlendMode: 'screen' }}
              priority
            />
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-3xl font-light tracking-tight md:text-4xl">
            Practice Areas
          </h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            <a href="/litigation" className="group">
              <div className="space-y-4 border-b border-border pb-8 transition-colors group-hover:border-[#C9A24A]/30">
                <h3 className="text-2xl font-light tracking-tight">
                  Bet-the-Company Litigation
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  When the case defines the company. Strategic distance under pressure, arguments that hold when challenged.
                </p>
                <p className="text-sm text-[#C9A24A] group-hover:underline">
                  Learn more →
                </p>
              </div>
            </a>

            <a href="/white-collar" className="group">
              <div className="space-y-4 border-b border-border pb-8 transition-colors group-hover:border-[#C9A24A]/30">
                <h3 className="text-2xl font-light tracking-tight">
                  White-Collar Defense
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  When reputation and freedom are at stake. Precision, not volume, defines the defense.
                </p>
                <p className="text-sm text-[#C9A24A] group-hover:underline">
                  Learn more →
                </p>
              </div>
            </a>

            <a href="/m-and-a" className="group">
              <div className="space-y-4 border-b border-border pb-8 transition-colors group-hover:border-[#C9A24A]/30">
                <h3 className="text-2xl font-light tracking-tight">
                  M&A Transactions
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  When the deal shapes the future. Insight, not information, drives decisions.
                </p>
                <p className="text-sm text-[#C9A24A] group-hover:underline">
                  Learn more →
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Access Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-8 text-3xl font-light tracking-tight md:text-4xl">
            Access
          </h2>
          
          <div className="mb-12 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Sanctum is available by request only.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <PrimaryButton size="lg">
              Request Access
            </PrimaryButton>
            <p className="text-sm italic text-muted-foreground">
              Invitation-only. Limited initial availability.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
              SANCTUM
            </div>
            <p className="text-sm text-muted-foreground">
              Private intelligence environment for serious legal matters.
            </p>
            <Separator className="my-4 w-24" />
            <p className="text-xs text-muted-foreground/60">
              &copy; {new Date().getFullYear()} Sanctum. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
