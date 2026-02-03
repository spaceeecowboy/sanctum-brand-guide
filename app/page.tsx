"use client"

import Image from "next/image"
import { Button, PrimaryButton, SecondaryButton } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
            Sanctum
          </h2>
          <p className="mx-auto mb-8 max-w-[42rem] text-xl leading-relaxed text-muted-foreground">
            Private intelligence environment for serious legal matters.
          </p>
          <SecondaryButton size="lg">
            Request Access
          </SecondaryButton>
        </div>
        
        {/* Hero Media Container */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg transition-transform duration-300 hover:scale-[1.01]">
            <Image
              src="/sphere.png"
              alt="Sanctum Sphere"
              fill
              className="object-contain transition-opacity duration-300 hover:opacity-95"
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
              <div className="space-y-4 border-b border-border pb-8 transition-all duration-200 group-hover:border-[#C9A24A]/30 group-hover:opacity-95">
                <h3 className="text-2xl font-light tracking-tight transition-colors duration-200 group-hover:text-[#C9A24A]/90">
                  Bet-the-Company Litigation
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  When the case defines the company. Strategic distance under pressure, arguments that hold when challenged.
                </p>
                <p className="text-sm text-[#C9A24A] transition-all duration-200 group-hover:underline group-hover:opacity-90">
                  Learn more →
                </p>
              </div>
            </a>

            <a href="/white-collar" className="group">
              <div className="space-y-4 border-b border-border pb-8 transition-all duration-200 group-hover:border-[#C9A24A]/30 group-hover:opacity-95">
                <h3 className="text-2xl font-light tracking-tight transition-colors duration-200 group-hover:text-[#C9A24A]/90">
                  White-Collar Defense
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  When reputation and freedom are at stake. Precision, not volume, defines the defense.
                </p>
                <p className="text-sm text-[#C9A24A] transition-all duration-200 group-hover:underline group-hover:opacity-90">
                  Learn more →
                </p>
              </div>
            </a>

            <a href="/m-and-a" className="group">
              <div className="space-y-4 border-b border-border pb-8 transition-all duration-200 group-hover:border-[#C9A24A]/30 group-hover:opacity-95">
                <h3 className="text-2xl font-light tracking-tight transition-colors duration-200 group-hover:text-[#C9A24A]/90">
                  M&A Transactions
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  When the deal shapes the future. Insight, not information, drives decisions.
                </p>
                <p className="text-sm text-[#C9A24A] transition-all duration-200 group-hover:underline group-hover:opacity-90">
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
            <SecondaryButton size="lg">
              Request Access
            </SecondaryButton>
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
