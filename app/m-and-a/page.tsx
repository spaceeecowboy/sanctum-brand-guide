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
import { ReadyToBegin } from "@/components/ready-to-begin"

export default function MAndAPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
            For deals where<br />reputation is the asset.
          </h2>
          <p className="mx-auto mb-8 max-w-[42rem] text-xl leading-relaxed text-muted-foreground">
            For ultra-premium teams working across complex, time-compressed transactions. Where privacy and discretion define success. Protect what matters most your reputation and privacy.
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
                Submit your request for invitation to Sanctum's exclusive network.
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
                We verify your standing and the importance of the transaction you're handling.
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
                Join an exclusive circle handling the most important transactions, where privacy and discretion are absolute.
              </p>
            </div>
          </div>
        </div>
      </section>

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
                    <h3 className="mb-3 text-xl font-light">Absolute Confidence</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Absolute confidence in reputation-defining moments. You work with complete assurance that your most sensitive deals remain protected by the highest standards of privacy and discretion.
                    </p>
                  </div>
                  <div className="p-8 md:p-12">
                    <div className="relative aspect-square w-full transition-transform duration-300 hover:scale-[1.02]">
                      <Image
                        src="/m%26a/02.png"
                        alt="Absolute Confidence"
                        fill
                        className="object-cover transition-opacity duration-300 hover:opacity-95"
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
                        src="/m%26a/01.png"
                        alt="Privacy Protection"
                        fill
                        className="object-cover transition-opacity duration-300 hover:opacity-95"
                      />
                    </div>
                  </div>
                  <div className="p-8 md:p-12 order-1 md:order-2">
                    <h3 className="mb-3 text-xl font-light">Privacy That Protects</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Privacy that protects your most sensitive deals. Your transactions exist in a space where discretion is absolute, and your work remains completely confidential.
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
                    <h3 className="mb-3 text-xl font-light">Complete Confidentiality</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Confidence that your work remains completely confidential. Privacy when it matters most. Discretion that is absolute.
                    </p>
                  </div>
                  <div className="p-8 md:p-12">
                    <div className="relative aspect-square w-full transition-transform duration-300 hover:scale-[1.02]">
                      <Image
                        src="/m%26a/03.png"
                        alt="Complete Confidentiality"
                        fill
                        className="object-cover transition-opacity duration-300 hover:opacity-95"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Designed for the Top of the Market */}
      <section className="mx-auto max-w-7xl px-6 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
            <div className="text-left">
              <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
                Exclusivity
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Sanctum is built for firms and teams where privacy and exclusivity are non-negotiable. Invitation-only access. Absolute privacy. Reserved for matters of ultimate importance.
              </p>
            </div>
            <div className="relative aspect-square w-full rounded-md overflow-hidden transition-transform duration-300 hover:scale-[1.01]">
              <Image
                src="/images/klupa.png"
                alt="Exclusivity"
                fill
                className="object-cover object-left rounded-md transition-opacity duration-300 hover:opacity-95"
              />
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
                quote: "The privacy Sanctum provides gave us complete confidence in handling our most sensitive transactions. Knowing our work remains absolutely confidential is invaluable.",
                author: "Patricia Martinez",
                role: "Partner, M&A Transactions",
              },
              {
                quote: "Sanctum understands the importance of discretion in reputation-defining deals. The absolute privacy they guarantee is exactly what we need for transactions where reputation is the asset.",
                author: "Thomas Anderson",
                role: "Senior Counsel, Corporate Transactions",
              },
              {
                quote: "The discretion Sanctum demonstrates in handling our most important transactions is unmatched. Privacy and discretion are not negotiable, and Sanctum delivers both absolutely.",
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
              Questions About M&A Access
            </h2>
          </div>

          <Accordion type="multiple" className="w-full">
            {[
              {
                question: "Is my data secure?",
                answer: "Privacy is the foundation of Sanctum, not a feature. Your deal information is protected by absolute discretion and the highest standards of security. We are reserved for transactions where reputation is the asset, and that privacy is absolute.",
              },
              {
                question: "How quickly can I get access?",
                answer: "Access is by invitation only, granted after we verify your standing and the importance of the transaction. The process typically takes 24-48 hours for qualified deal counsel who meet our standards.",
              },
              {
                question: "What types of transactions qualify?",
                answer: "Sanctum exists for M&A transactions where outcomes significantly impact markets, organizations, or strategic direction. We evaluate each request based on the gravity and importance of the transaction.",
              },
              {
                question: "Is there a cost?",
                answer: "Access to Sanctum is by invitation only, reserved for those handling transactions of ultimate importance. Terms are discussed during the verification process, based on the gravity of your work.",
              },
              {
                question: "Can I use Sanctum for multiple deals?",
                answer: "Yes, once granted access, you join an exclusive network where privacy and discretion are absolute. Each transaction is handled with the same unwavering commitment to privacy and confidentiality.",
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

      {/* Access Section */}
      <ReadyToBegin
        description="Exclusive network for reputation-defining M&A transactions where privacy and discretion are absolute."
        footerText="Invitation-only access. Absolute privacy. Complete discretion."
      />

      {/* Footer */}
      <footer className="border-t border-border bg-background/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
              SANCTUM
            </div>
            <p className="text-sm text-muted-foreground">
              Privacy for reputation-defining transactions.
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
