"use client"

import { Button, PrimaryButton, SecondaryButton } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
            SANCTUM
          </a>
          <div className="flex items-center gap-6">
            <a href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Home
            </a>
            <a href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              About
            </a>
            <PrimaryButton>
              Contact Us
            </PrimaryButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-6 border-[#C9A24A]/30 text-[#C9A24A]">
            Our Services
          </Badge>
          <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
            Comprehensive Legal
            <br />
            <span className="text-[#C9A24A]">Solutions</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            From corporate strategy to complex litigation, we provide authoritative counsel across all areas of legal practice.
          </p>
          <PrimaryButton size="lg">
            Schedule Consultation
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

      {/* Main Services */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          {[
            {
              title: "Corporate Law",
              description: "Strategic corporate counsel for businesses of all sizes. We guide you through formation, governance, mergers, acquisitions, and complex transactions with precision and clarity.",
              features: [
                "Business Formation & Structure",
                "Mergers & Acquisitions",
                "Corporate Governance",
                "Contract Negotiation",
                "Regulatory Compliance",
              ],
              icon: "🏢",
            },
            {
              title: "Litigation & Dispute Resolution",
              description: "Experienced trial attorneys who protect your interests with unwavering dedication. From pre-litigation strategy to appellate advocacy, we deliver results.",
              features: [
                "Commercial Litigation",
                "Contract Disputes",
                "Employment Law",
                "Appellate Practice",
                "Alternative Dispute Resolution",
              ],
              icon: "⚖️",
            },
            {
              title: "Compliance & Risk Management",
              description: "Proactive compliance strategies that protect your organization. We help you navigate complex regulatory landscapes with confidence and precision.",
              features: [
                "Regulatory Compliance",
                "Risk Assessment",
                "Policy Development",
                "Internal Investigations",
                "Training & Education",
              ],
              icon: "🛡️",
            },
            {
              title: "Intellectual Property",
              description: "Protecting your innovations and creative works. Our IP practice covers patents, trademarks, copyrights, and trade secrets with meticulous attention to detail.",
              features: [
                "Patent Prosecution",
                "Trademark Registration",
                "Copyright Protection",
                "IP Licensing",
                "Enforcement & Litigation",
              ],
              icon: "📜",
            },
            {
              title: "Real Estate Law",
              description: "Comprehensive real estate services for transactions, development, and disputes. We ensure your property interests are protected with authoritative counsel.",
              features: [
                "Commercial Transactions",
                "Development & Zoning",
                "Lease Negotiations",
                "Title & Due Diligence",
                "Dispute Resolution",
              ],
              icon: "🏛️",
            },
            {
              title: "Estate Planning",
              description: "Thoughtful estate planning that preserves your legacy. We create comprehensive plans that protect your assets and provide for future generations.",
              features: [
                "Estate Planning",
                "Trust Administration",
                "Probate Services",
                "Tax Planning",
                "Charitable Giving",
              ],
              icon: "📋",
            },
          ].map((service, index) => (
            <Card key={index} className="transition-all hover:border-[#C9A24A]/30">
              <CardHeader>
                <div className="mb-4 flex items-center gap-4">
                  <div className="text-4xl">{service.icon}</div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Separator className="mb-6" />
                <div>
                  <h4 className="mb-4 text-sm font-light tracking-wider text-foreground">Key Services</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1 text-[#C9A24A]">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <SecondaryButton className="w-full">
                    Learn More
                  </SecondaryButton>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="my-16" />

      {/* Process Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
            Our Process
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            A measured approach that ensures optimal outcomes through careful planning and execution.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {[
            {
              step: "01",
              title: "Consultation",
              description: "We begin with a comprehensive consultation to understand your needs, objectives, and the unique challenges you face.",
            },
            {
              step: "02",
              title: "Strategy",
              description: "Our team develops a precise, measured strategy tailored to your specific situation and desired outcomes.",
            },
            {
              step: "03",
              title: "Execution",
              description: "With unwavering dedication, we execute your strategy with meticulous attention to detail and professional excellence.",
            },
            {
              step: "04",
              title: "Resolution",
              description: "We guide you to successful resolution, protecting what matters most with uncompromising commitment.",
            },
          ].map((step, index) => (
            <div key={index} className="relative">
              <div className="mb-4 text-5xl font-light text-[#C9A24A]/20" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
                {step.step}
              </div>
              <h3 className="mb-3 text-xl font-light tracking-tight">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
              {index < 3 && (
                <div className="absolute right-0 top-8 hidden text-[#C9A24A]/20 md:block">
                  <svg className="h-8 w-16" fill="none" viewBox="0 0 64 32">
                    <path d="M0 16 L48 16 M40 8 L48 16 L40 24" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-16" />

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <Card className="border-[#C9A24A]/30 bg-gradient-to-br from-card to-card/50">
          <CardContent className="px-6 py-12 text-center md:px-12 md:py-16">
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              Ready to Discuss Your Needs?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
              Schedule a consultation to learn how our expertise can serve your specific legal requirements.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <PrimaryButton size="lg">
                Schedule Consultation
              </PrimaryButton>
              <SecondaryButton size="lg">
                Contact Our Team
              </SecondaryButton>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
                SANCTUM
              </div>
              <p className="text-sm text-muted-foreground">
                High-end legal identity system. Excellence in every detail.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-light tracking-wider">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Corporate Law</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Litigation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Consulting</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-light tracking-wider">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-light tracking-wider">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>123 Legal Avenue</li>
                <li>Suite 100</li>
                <li>New York, NY 10001</li>
                <li className="mt-4">
                  <a href="mailto:contact@sanctum.com" className="hover:text-foreground transition-colors">
                    contact@sanctum.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Sanctum. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
