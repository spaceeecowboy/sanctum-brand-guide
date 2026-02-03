"use client"

import { Button, PrimaryButton, SecondaryButton } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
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
            <a href="/services" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Services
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
            About Sanctum
          </Badge>
          <h1 className="mb-6 text-5xl font-light tracking-tight md:text-6xl lg:text-7xl">
            Where Tradition Meets
            <br />
            <span className="text-[#C9A24A]">Innovation</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            For over three decades, Sanctum has been the trusted choice for clients who demand excellence, integrity, and results.
          </p>
          <PrimaryButton size="lg">
            Contact Us
          </PrimaryButton>
        </div>
        
        {/* Hero Media Container */}
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted/30">
            {/* Video/Animation and Images will go here */}
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Story Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
              Our Story
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Founded in 1990, Sanctum was established on a simple principle: legal excellence should be accessible, measured, and uncompromising. What began as a boutique practice has grown into one of the most respected legal firms in the region, serving clients across industries and jurisdictions.
              </p>
              <p>
                Our name, Sanctum, reflects our commitment to creating a trusted space where clients can find sanctuary in complex legal matters. We believe that the best legal counsel combines timeless principles with innovative approaches, delivering results that stand the test of time.
              </p>
              <p>
                Today, our team of experienced attorneys continues this tradition, bringing decades of combined expertise to every case, transaction, and consultation. We remain committed to the values that have defined us from the beginning: precision, clarity, and unwavering dedication to our clients' success.
              </p>
            </div>
          </div>
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "30+", label: "Years of Excellence" },
                  { number: "500+", label: "Successful Cases" },
                  { number: "50+", label: "Expert Attorneys" },
                  { number: "98%", label: "Client Satisfaction" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="mb-2 text-3xl font-light text-[#C9A24A]" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Values Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
            Our Values
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            The principles that guide everything we do.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Integrity",
              description: "Unwavering ethical standards in every interaction, decision, and representation. We build trust through transparency and honesty.",
            },
            {
              title: "Excellence",
              description: "A commitment to the highest standards of legal practice. We pursue excellence in every detail, from research to execution.",
            },
            {
              title: "Precision",
              description: "Meticulous attention to detail ensures that nothing is overlooked. Precision in strategy, precision in execution, precision in results.",
            },
            {
              title: "Dedication",
              description: "Uncompromising commitment to our clients' success. We invest fully in every matter, protecting what matters most.",
            },
            {
              title: "Innovation",
              description: "Embracing new approaches while honoring proven methods. We combine tradition with innovation to deliver superior outcomes.",
            },
            {
              title: "Respect",
              description: "Professional, respectful, and approachable in all interactions. We value every relationship and treat each client with dignity.",
            },
          ].map((value, index) => (
            <Card key={index} className="transition-all hover:border-[#C9A24A]/30">
              <CardHeader>
                <CardTitle className="text-xl">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {value.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="my-16" />

      {/* Leadership Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
            Leadership Team
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Experienced attorneys who bring decades of expertise to every matter.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: "James A. Mitchell",
              role: "Managing Partner",
              bio: "With over 35 years of experience in corporate law, James has guided hundreds of businesses through complex transactions and strategic decisions.",
              expertise: "Corporate Law, M&A",
            },
            {
              name: "Patricia R. Chen",
              role: "Senior Partner",
              bio: "A renowned litigator with a track record of success in high-stakes commercial disputes. Patricia brings strategic thinking and courtroom excellence.",
              expertise: "Litigation, Dispute Resolution",
            },
            {
              name: "Michael D. Rodriguez",
              role: "Partner",
              bio: "Specializing in compliance and risk management, Michael helps organizations navigate complex regulatory environments with confidence.",
              expertise: "Compliance, Risk Management",
            },
          ].map((leader, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="mb-4 flex h-32 items-center justify-center rounded-md bg-muted/30">
                  <span className="text-4xl text-muted-foreground/40">👤</span>
                </div>
                <CardTitle className="text-xl">{leader.name}</CardTitle>
                <CardDescription className="text-base">{leader.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {leader.bio}
                </p>
                <Badge variant="outline" className="text-xs">
                  {leader.expertise}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="my-16" />

      {/* Contact Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
              Get in Touch
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              We'd love to hear from you. Whether you have a question about our services, need legal counsel, or want to learn more about how we can help, our team is here to assist.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-sm font-light tracking-wider text-foreground">Office Address</h3>
                <p className="text-sm text-muted-foreground">
                  123 Legal Avenue<br />
                  Suite 100<br />
                  New York, NY 10001
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-light tracking-wider text-foreground">Contact Information</h3>
                <p className="text-sm text-muted-foreground">
                  <a href="tel:+12125551234" className="hover:text-foreground transition-colors">
                    +1 (212) 555-1234
                  </a>
                  <br />
                  <a href="mailto:contact@sanctum.com" className="hover:text-foreground transition-colors">
                    contact@sanctum.com
                  </a>
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-light tracking-wider text-foreground">Office Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: By Appointment<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="How can we help?"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="Tell us about your legal needs..."
                  />
                </div>
                <PrimaryButton type="submit" className="w-full">
                  Send Message
                </PrimaryButton>
              </form>
            </CardContent>
          </Card>
        </div>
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
                <li><a href="/services" className="hover:text-foreground transition-colors">Corporate Law</a></li>
                <li><a href="/services" className="hover:text-foreground transition-colors">Litigation</a></li>
                <li><a href="/services" className="hover:text-foreground transition-colors">Compliance</a></li>
                <li><a href="/services" className="hover:text-foreground transition-colors">Consulting</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-light tracking-wider">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="/about" className="hover:text-foreground transition-colors">Contact</a></li>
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
