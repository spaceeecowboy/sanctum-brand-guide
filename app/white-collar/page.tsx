"use client"

import Image from "next/image"
import { PrimaryButton, SecondaryButton } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function WhiteCollarPage() {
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
            Control before exposure<br />becomes public.
          </h2>
          <p className="mb-8 text-xl leading-relaxed text-muted-foreground">
            Sanctum supports defense teams navigating investigations, regulatory scrutiny, and reputational risk—where timing, language, and anticipation matter more than volume.
          </p>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
            It is designed to help you stay composed when the margin for error is thin.
          </p>
          <PrimaryButton size="lg">
            Request Access
          </PrimaryButton>
        </div>
        
        {/* Hero Media Container */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted/30">
            <Image
              src="/sphere.gif"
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
                Gain access to strategic intelligence tools designed for white-collar defense.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Sanctum Provides */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-light tracking-tight md:text-4xl">
            What Sanctum Provides
          </h2>
          
          <div className="mb-8 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-1 text-[#C9A24A]">•</span>
                <span>Calm, structured strategic clarity</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-[#C9A24A]">•</span>
                <span>Early insight into adversarial framing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-[#C9A24A]">•</span>
                <span>Confidence in positioning before narratives harden</span>
              </li>
            </ul>
          </div>

          <div className="mt-12 space-y-2">
            <p className="text-lg font-light text-foreground md:text-xl">
              This is not automation.
            </p>
            <p className="text-lg font-light text-[#C9A24A] md:text-xl">
              It is restraint, precision, and foresight.
            </p>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Built for Discretion */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-light tracking-tight md:text-4xl">
            Built for Discretion
          </h2>
          
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Sanctum is designed for sensitive environments.
            </p>
            <div className="space-y-2">
              <p className="block">Minimal footprint.</p>
              <p className="block">Controlled inputs.</p>
              <p className="block">Your data remains yours.</p>
            </div>
            <p className="text-foreground font-light">
              Always.
            </p>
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
                quote: "Sanctum's strategic clarity helped us navigate complex investigations. The early insight into adversarial framing was invaluable.",
                author: "Michael Thompson",
                role: "Partner, White-Collar Defense",
              },
              {
                quote: "The discretion and privacy Sanctum provides is exactly what we need for sensitive matters. No compromise on defense integrity.",
                author: "Jennifer Walsh",
                role: "Senior Counsel, Regulatory Defense",
              },
              {
                quote: "The confidence in positioning before narratives harden changed our defense strategy. Sanctum delivers restraint, precision, and foresight.",
                author: "David Park",
                role: "Managing Partner, Criminal Defense",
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
                answer: "Privacy is essential to Sanctum. All data is encrypted, access is strictly controlled, and we operate under the highest security standards. Your defense work remains completely confidential.",
              },
              {
                question: "How quickly can I get access?",
                answer: "Access is granted after verification of credentials and matter requirements. The process typically takes 24-48 hours for qualified defense counsel.",
              },
              {
                question: "What types of matters qualify?",
                answer: "Sanctum is designed for white-collar defense matters where outcomes significantly impact careers, liberty, or legacy. We evaluate each request individually.",
              },
              {
                question: "Is there a cost?",
                answer: "Access to Sanctum is by invitation only. Pricing and terms are discussed during the verification process based on your specific defense needs.",
              },
              {
                question: "Can I use Sanctum for multiple clients?",
                answer: "Yes, once granted access, you can use Sanctum for qualifying white-collar defense matters. Each matter is handled with the same level of privacy and discretion.",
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

      {/* Access Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-light tracking-tight md:text-4xl">
            Access
          </h2>
          
          <div className="mb-12 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Sanctum is not publicly available.
            </p>
          </div>

          <div className="flex flex-col items-start gap-6">
            <PrimaryButton size="lg">
              Request Access
            </PrimaryButton>
            <p className="text-sm italic text-muted-foreground">
              Access is curated to ensure discretion and focus.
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
              Private intelligence environment for white-collar defense.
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
