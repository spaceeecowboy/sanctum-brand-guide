"use client"

import Image from "next/image"
import { Button, PrimaryButton, SecondaryButton } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function LitigationPage() {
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
            Sanctum for Bet-the-Company Litigation
          </h2>
          <p className="mb-8 text-xl leading-relaxed text-muted-foreground">
            When the case defines the company.
          </p>
          <p className="mb-12 text-lg leading-relaxed text-muted-foreground">
            Get your strategic intelligence environment in just a few steps.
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
                Our team verifies your credentials and matter requirements.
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
                Gain access to strategic intelligence tools designed for serious litigation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Tagline Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
            Get Strategic Clarity
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Sanctum is a private intelligence environment for litigators handling matters where outcomes reshape balance sheets, reputations, and careers. Built for moments where clarity, not speed, is the competitive advantage.
          </p>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              What Sanctum Enables
            </h2>
            <p className="text-muted-foreground">
              Not more information. Better judgment.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-[#C9A24A]/20">
              <CardContent className="pt-6 text-center">
                <div className="mb-4 text-4xl">🎯</div>
                <h3 className="mb-3 text-xl font-light">Strategic Distance</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Maintain strategic perspective under pressure with comprehensive intelligence analysis.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#C9A24A]/20">
              <CardContent className="pt-6 text-center">
                <div className="mb-4 text-4xl">⚖️</div>
                <h3 className="mb-3 text-xl font-light">Arguments That Hold</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Build arguments that withstand challenge through rigorous analysis and validation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#C9A24A]/20">
              <CardContent className="pt-6 text-center">
                <div className="mb-4 text-4xl">🔍</div>
                <h3 className="mb-3 text-xl font-light">Early Visibility</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Identify risks and leverage points early to shape strategy before positions harden.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Designed for Serious Matters */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              Designed for Serious Matters
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 text-4xl">🔒</div>
              <h3 className="mb-3 text-xl font-light">Confidentiality First</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Confidentiality is not a setting. It is the foundation of everything we do.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 text-4xl">🎯</div>
              <h3 className="mb-3 text-xl font-light">No Noise</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Operates quietly, deliberately, and without excess. No shortcuts. No training on your work.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 text-4xl">⚡</div>
              <h3 className="mb-3 text-xl font-light">Clarity Over Speed</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Built for moments where clarity, not speed, is the competitive advantage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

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
                quote: "Sanctum provided the strategic distance we needed during a critical litigation. The early visibility into risks helped us shape our position before discovery.",
                author: "Sarah Mitchell",
                role: "Partner, Corporate Litigation",
              },
              {
                quote: "The intelligence environment gave us arguments that held when challenged. It's become essential for our bet-the-company matters.",
                author: "Robert Chen",
                role: "Senior Counsel, Securities",
              },
              {
                quote: "Confidentiality and clarity when we needed it most. Sanctum operates exactly as promised—quietly and effectively.",
                author: "Emily Rodriguez",
                role: "Managing Partner, Complex Litigation",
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

      <Separator className="my-16" />

      {/* FAQs */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {[
              {
                question: "Is my data secure?",
                answer: "Confidentiality is the foundation of Sanctum. All data is encrypted, access is strictly controlled, and we operate under the highest security standards. Your work remains private.",
              },
              {
                question: "How quickly can I get access?",
                answer: "Access is granted after verification of credentials and matter requirements. The process typically takes 24-48 hours for qualified applicants.",
              },
              {
                question: "What types of matters qualify?",
                answer: "Sanctum is designed for bet-the-company litigation where outcomes significantly impact balance sheets, reputations, or careers. We evaluate each request individually.",
              },
              {
                question: "Is there a cost?",
                answer: "Access to Sanctum is by invitation only. Pricing and terms are discussed during the verification process based on your specific needs.",
              },
              {
                question: "Can I use Sanctum for multiple matters?",
                answer: "Yes, once granted access, you can use Sanctum for qualifying matters. Each matter is handled with the same level of confidentiality and care.",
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

      <Separator className="my-16" />

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
            Ready to Begin?
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
            Request access to Sanctum's private intelligence environment for bet-the-company litigation.
          </p>
          <div className="flex flex-col items-center gap-4">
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
              Private intelligence environment for bet-the-company litigation.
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
