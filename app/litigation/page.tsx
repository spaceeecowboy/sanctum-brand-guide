"use client"

import Image from "next/image"
import { Lock, Target, Zap } from "lucide-react"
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
import { ReadyToBegin } from "@/components/ready-to-begin"

export default function LitigationPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-8 text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
            When the case<br />
            defines the company.
          </h2>
          <p className="mx-auto mb-12 max-w-[42rem] text-lg leading-relaxed text-muted-foreground">
            Trusted with matters where outcomes reshape balance sheets, reputations, and careers.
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

      {/* Step-by-Step Process */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              How It Works
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center transition-opacity duration-200 hover:opacity-90">
              <div className="mb-4 mx-auto w-64 aspect-square relative transition-transform duration-300 hover:scale-[1.02]">
                <Image
                  src="/litigation/01.png"
                  alt="Request Access"
                  fill
                  className="object-contain transition-opacity duration-300 hover:opacity-95"
                />
              </div>
              <h3 className="mb-3 text-xl font-light transition-colors duration-200 hover:text-[#C9A24A]/80">Request Access</h3>
              <p className="text-muted-foreground">
                Submit your request for invitation to Sanctum's trusted circle.
              </p>
            </div>

            <div className="text-center transition-opacity duration-200 hover:opacity-90">
              <div className="mb-4 mx-auto w-64 aspect-square relative transition-transform duration-300 hover:scale-[1.02]">
                <Image
                  src="/litigation/02.png"
                  alt="Verification"
                  fill
                  className="object-contain transition-opacity duration-300 hover:opacity-95"
                />
              </div>
              <h3 className="mb-3 text-xl font-light transition-colors duration-200 hover:text-[#C9A24A]/80">Verification</h3>
              <p className="text-muted-foreground">
                We verify your standing and the gravity of the matter you're handling.
              </p>
            </div>

            <div className="text-center transition-opacity duration-200 hover:opacity-90">
              <div className="mb-4 mx-auto w-64 aspect-square relative transition-transform duration-300 hover:scale-[1.02]">
                <Image
                  src="/litigation/03.png"
                  alt="Access Granted"
                  fill
                  className="object-contain transition-opacity duration-300 hover:opacity-95"
                />
              </div>
              <h3 className="mb-3 text-xl font-light transition-colors duration-200 hover:text-[#C9A24A]/80">Access Granted</h3>
              <p className="text-muted-foreground">
                Join an exclusive circle trusted with matters of ultimate importance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Tagline Section */}
      <section className="mx-auto max-w-7xl px-6 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
            <div className="text-left">
              <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
                Trusted with What Matters Most
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We are trusted with the work that defines companies, where privacy is not negotiable, and discretion is the foundation of everything.
              </p>
            </div>
            <div className="relative aspect-square w-full rounded-md overflow-hidden transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/images/klupa.png"
                alt="Trusted with What Matters Most"
                fill
                className="object-cover object-left rounded-md transition-opacity duration-300 hover:opacity-95"
              />
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* What Sanctum Means */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              What Sanctum Means
            </h2>
          </div>
          
          <div className="relative">
            {/* Card 1: Text left, Image right */}
            <div className="sticky top-0 z-10 mb-8">
              <Card className="overflow-hidden py-0">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="p-8 md:p-12">
                    <h3 className="mb-3 text-xl font-light">Confidence Under Pressure</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      The assurance that comes from being trusted with matters of ultimate importance. You work with complete confidence in the discretion and privacy of your environment.
                    </p>
                  </div>
                  <div className="p-8 md:p-12">
                    <div className="relative aspect-square w-full transition-transform duration-300 hover:scale-[1.02]">
                      <Image
                        src="/sphere.png"
                        alt="Confidence Under Pressure"
                        fill
                        className="object-contain transition-opacity duration-300 hover:opacity-95"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Card 2: Image left, Text right */}
            <div className="sticky top-0 z-20 mb-8">
              <Card className="overflow-hidden py-0">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="p-8 md:p-12 order-2 md:order-1">
                    <div className="relative aspect-square w-full transition-transform duration-300 hover:scale-[1.02]">
                      <Image
                        src="/sphere.png"
                        alt="Trust in Your Judgment"
                        fill
                        className="object-contain transition-opacity duration-300 hover:opacity-95"
                      />
                    </div>
                  </div>
                  <div className="p-8 md:p-12 order-1 md:order-2">
                    <h3 className="mb-3 text-xl font-light">Trust in Your Judgment</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      The trust that your work remains private, your decisions are respected, and your judgment is supported by an environment built for gravity, not volume.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Card 3: Text left, Image right */}
            <div className="sticky top-0 z-30">
              <Card className="overflow-hidden py-0">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="p-8 md:p-12">
                    <h3 className="mb-3 text-xl font-light">The Importance of Privacy</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Privacy is not a feature—it is the foundation. Your work, your strategy, your client's future: all protected by the same standards that define Sanctum.
                    </p>
                  </div>
                  <div className="p-8 md:p-12">
                    <div className="relative aspect-square w-full transition-transform duration-300 hover:scale-[1.02]">
                      <Image
                        src="/sphere.png"
                        alt="The Importance of Privacy"
                        fill
                        className="object-contain transition-opacity duration-300 hover:opacity-95"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Designed for Serious Matters */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[56rem]">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              Built on Trust
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:grid-rows-2">
            {/* Left column - 2 horizontal cards taking 2/3 space */}
            <Card className="md:col-span-2 md:row-start-1">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Lock className="w-8 h-8" strokeWidth={1} style={{ color: '#C9A24A' }} />
                </div>
                <h3 className="mb-3 text-xl font-light">Privacy as Foundation</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Privacy is not a feature you enable. It is the foundation upon which everything is built. Your work exists in a space where discretion is absolute.
                </p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 md:row-start-2">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Target className="w-8 h-8" strokeWidth={1} style={{ color: '#C9A24A' }} />
                </div>
                <h3 className="mb-3 text-xl font-light">Trust, Not Volume</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  We operate quietly, deliberately, and with restraint. No shortcuts. No compromise. Your work remains yours, always.
                </p>
              </CardContent>
            </Card>

            {/* Right column - 1 vertical card taking 1/3 space, spanning both rows, aligned to bottom */}
            <Card className="md:col-span-1 md:row-span-2 md:row-start-1 md:row-end-3 h-full flex flex-col">
              <CardContent className="pt-6 flex flex-col h-full justify-end">
                <div className="mb-4">
                  <Zap className="w-8 h-8" strokeWidth={1} style={{ color: '#C9A24A' }} />
                </div>
                <h3 className="mb-3 text-xl font-light">The Gravity of Importance</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Built for moments where the weight of the matter demands the highest standards of trust, privacy, and discretion.
                </p>
              </CardContent>
            </Card>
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
                quote: "The trust and privacy Sanctum provides gave us the confidence to handle our most critical litigation. Knowing our work remains completely private and secure is invaluable.",
                author: "Sarah Mitchell",
                role: "Partner, Corporate Litigation",
              },
              {
                quote: "Sanctum understands the importance of what we do. The discretion and trust they demonstrate makes them essential for our bet-the-company matters.",
                author: "Robert Chen",
                role: "Senior Counsel, Securities",
              },
              {
                quote: "Privacy and trust when it matters most. Sanctum operates with the discretion and gravity that matches the importance of our work.",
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
              Questions About Litigation Access
            </h2>
          </div>

          <Accordion type="multiple" className="w-full">
            {[
              {
                question: "Is my data secure?",
                answer: "Privacy is the foundation of Sanctum, not a feature. Your work is protected by the highest standards of security and discretion. We are trusted with matters of ultimate importance, and that trust is absolute.",
              },
              {
                question: "How quickly can I get access?",
                answer: "Access is by invitation only, granted after we verify your standing and the gravity of the matter. The process typically takes 24-48 hours for qualified applicants who meet our standards of trust.",
              },
              {
                question: "What types of matters qualify?",
                answer: "Sanctum exists for bet-the-company litigation where outcomes significantly impact balance sheets, reputations, or careers. We evaluate each request based on the importance and gravity of the matter.",
              },
              {
                question: "Is there a cost?",
                answer: "Access to Sanctum is by invitation only, reserved for those handling matters of ultimate importance. Terms are discussed during the verification process, based on trust and the gravity of your work.",
              },
              {
                question: "Can I use Sanctum for multiple matters?",
                answer: "Yes, once granted access, you join an exclusive circle trusted with matters of importance. Each matter is handled with the same absolute commitment to privacy, discretion, and trust.",
              },
            ].map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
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
      <ReadyToBegin
        description="Reserved for bet-the-company litigation that reshape balance sheets, reputations, and careers."
      />

      {/* Footer */}
      <footer className="border-t border-border bg-background/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
              SANCTUM
            </div>
            <p className="text-sm text-muted-foreground">
              Trusted with matters of ultimate importance.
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
