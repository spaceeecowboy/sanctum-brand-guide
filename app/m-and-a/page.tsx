"use client"

import Image from "next/image"
import { Button, PrimaryButton, SecondaryButton } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function MAndAPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
            SANCTUM
          </a>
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
            Precision for deals where reputation is the asset.
          </h2>
          <p className="mb-8 text-xl leading-relaxed text-muted-foreground">
            Sanctum supports ultra-premium deal teams working across complex, time-compressed transactions—where risk is subtle and mistakes surface too late.
          </p>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
            It exists to <span className="text-foreground">protect judgment at scale</span>.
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

      {/* Step-by-Step Process */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              How It Works
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A24A]/30 mx-auto">
                <span className="text-2xl font-light text-[#C9A24A]" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
                  1
                </span>
              </div>
              <h3 className="mb-3 text-xl font-light">Request Access</h3>
              <p className="text-muted-foreground">
                Submit your request for access to Sanctum's private intelligence environment.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A24A]/30 mx-auto">
                <span className="text-2xl font-light text-[#C9A24A]" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
                  2
                </span>
              </div>
              <h3 className="mb-3 text-xl font-light">Verification</h3>
              <p className="text-muted-foreground">
                Our team verifies your credentials and transaction requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A24A]/30 mx-auto">
                <span className="text-2xl font-light text-[#C9A24A]" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
                  3
                </span>
              </div>
              <h3 className="mb-3 text-xl font-light">Access Granted</h3>
              <p className="text-muted-foreground">
                Gain access to strategic intelligence tools designed for M&A transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Sanctum Delivers */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-light tracking-tight md:text-4xl">
            What Sanctum Delivers
          </h2>
          
          <div className="mb-8 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-1 text-[#C9A24A]">•</span>
                <span>Clear visibility into hidden risk</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-[#C9A24A]">•</span>
                <span>Confidence under compressed timelines</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-[#C9A24A]">•</span>
                <span>Focus on decisions, not scanning</span>
              </li>
            </ul>
          </div>

          <div className="mt-12 space-y-2">
            <p className="text-lg font-light text-foreground md:text-xl">
              Faster conviction.
            </p>
            <p className="text-lg font-light text-[#C9A24A] md:text-xl">
              Cleaner closes.
            </p>
          </div>
        </div>
      </section>

      {/* Designed for the Top of the Market */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-light tracking-tight md:text-4xl">
            Designed for the Top of the Market
          </h2>
          
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Sanctum is built for firms and teams where standards are non-negotiable.
            </p>
            <div className="space-y-2">
              <p className="block">White-glove onboarding.</p>
              <p className="block">Private access.</p>
              <p className="block">Enterprise-grade discretion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote: "Sanctum's strategic clarity helped us navigate complex negotiations. The early risk detection saved us from deal-breaking issues.",
                author: "Patricia Martinez",
                role: "Partner, M&A Transactions",
              },
              {
                quote: "The secrecy and confidentiality Sanctum provides is exactly what we need for sensitive deals. No leaks, no delays.",
                author: "Thomas Anderson",
                role: "Senior Counsel, Corporate Transactions",
              },
              {
                quote: "The due diligence intelligence gave us deeper understanding when we needed it most. Sanctum delivers insight, not just information.",
                author: "Lisa Chang",
                role: "Managing Partner, Strategic Transactions",
              },
            ].map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <p className="mb-6 italic leading-relaxed text-muted-foreground">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="multiple" className="w-full">
            {[
              {
                question: "Is my data secure?",
                answer: "Secrecy is fundamental to Sanctum. All data is encrypted, access is strictly controlled, and we operate under the highest security standards. Your deal information remains completely confidential.",
              },
              {
                question: "How quickly can I get access?",
                answer: "Access is granted after verification of credentials and transaction requirements. The process typically takes 24-48 hours for qualified deal counsel.",
              },
              {
                question: "What types of transactions qualify?",
                answer: "Sanctum is designed for M&A transactions where outcomes significantly impact markets, organizations, or strategic direction. We evaluate each request individually.",
              },
              {
                question: "Is there a cost?",
                answer: "Access to Sanctum is by invitation only. Pricing and terms are discussed during the verification process based on your specific transaction needs.",
              },
              {
                question: "Can I use Sanctum for multiple deals?",
                answer: "Yes, once granted access, you can use Sanctum for qualifying M&A transactions. Each deal is handled with the same level of secrecy and strategic focus.",
              },
            ].map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-[#C9A24A]/20">
                <AccordionTrigger className="text-lg font-light text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Access Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-light tracking-tight md:text-4xl">
            Access
          </h2>
          
          <div className="mb-12 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Sanctum is available by invitation.
            </p>
          </div>

          <div className="flex flex-col items-start gap-6">
            <PrimaryButton size="lg">
              Request Access
            </PrimaryButton>
            <p className="text-sm italic text-muted-foreground">
              Limited access for select firms and teams.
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
              Private intelligence environment for M&A transactions.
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
