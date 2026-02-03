"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

const today = new Date().toLocaleDateString("en-US", { 
  year: "numeric", 
  month: "long", 
  day: "numeric" 
})

export default function BrandGuidePage() {
  return (
    <div className="min-h-screen bg-[#0B1F2A] print:bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16 print:py-8">
        
        {/* A) Header / Cover */}
        <header className="mb-16 print:mb-12 print-break-avoid">
          <h1 className="mb-4 text-5xl tracking-tight text-[#E8E1D6] uppercase print:text-4xl print:text-[#0B1F2A]">
            SANCTUM Brand Guide
          </h1>
          <p className="mb-2 text-xl text-[#E8E1D6]/80 print:text-lg print:text-[#0B1F2A]/80">
            High-end legal identity system
          </p>
          <p className="text-sm text-[#E8E1D6]/60 print:text-[#0B1F2A]/60">
            Version 1.0 • {today}
          </p>
        </header>

        <Separator className="my-12 print:my-8" />

        {/* B) Logo */}
        <section className="mb-16 print:mb-12 print-break-avoid">
          <h2 className="mb-8 text-3xl text-[#E8E1D6] uppercase print:text-2xl print:text-[#0B1F2A]">
            Logo
          </h2>
          
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3 print:grid-cols-3">
            <Card className="print-break-avoid">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Primary Lockup</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-32 items-center justify-center border-2 border-dashed border-[#CBD5E1]/30 bg-[#08161F] print:border-gray-300 print:bg-[#E8E1D6]/20">
                  <span className="text-sm text-[#E8E1D6]/40 print:text-[#0B1F2A]/40">Logo + Wordmark</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="print-break-avoid">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Icon Only</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-32 items-center justify-center border-2 border-dashed border-[#CBD5E1]/30 bg-[#08161F] print:border-gray-300 print:bg-[#E8E1D6]/20">
                  <span className="text-sm text-[#E8E1D6]/40 print:text-[#0B1F2A]/40">Crest Icon</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="print-break-avoid">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Wordmark Only</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-32 items-center justify-center border-2 border-dashed border-[#CBD5E1]/30 bg-[#08161F] print:border-gray-300 print:bg-[#E8E1D6]/20">
                  <span className="text-sm text-[#0B1F2A]/40" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>SANCTUM</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-6">
            <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Clear Space</h3>
            <p className="text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
              Clear space = height of the &apos;S&apos; inside the crest
            </p>
          </div>

          <div className="mb-6">
            <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Minimum Sizes</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium text-[#E8E1D6] print:text-[#0B1F2A]">Digital</p>
                <ul className="space-y-1 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  <li>• Icon: 24px minimum</li>
                  <li>• Lockup: 140px minimum</li>
                </ul>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-[#E8E1D6] print:text-[#0B1F2A]">Print</p>
                <ul className="space-y-1 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  <li>• Icon: 8mm minimum</li>
                  <li>• Lockup: 45mm minimum</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 print:grid-cols-2">
            <Card className="print-break-avoid">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-green-400 print:text-green-700">Do</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  <li>✓ Maintain clear space</li>
                  <li>✓ Use approved color combinations</li>
                  <li>✓ Scale proportionally</li>
                  <li>✓ Use on approved backgrounds</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="print-break-avoid">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-red-400 print:text-red-700">Don&apos;t</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  <li>✗ Rotate or distort</li>
                  <li>✗ Add effects or shadows</li>
                  <li>✗ Use unapproved colors</li>
                  <li>✗ Place on busy backgrounds</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12 print:my-8" />

        {/* C) Color Palette */}
        <section className="mb-16 print:mb-12 print-break-avoid">
          <h2 className="mb-8 text-3xl text-[#E8E1D6] uppercase print:text-2xl print:text-[#0B1F2A]">
            Color Palette
          </h2>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-3">
            {[
              { name: "Sanctum Navy", hex: "#0B1F2A", rgb: "11, 31, 42", usage: "Primary brand color, headers" },
              { name: "Midnight Navy", hex: "#08161F", rgb: "8, 22, 31", usage: "Dark backgrounds, depth" },
              { name: "Antique Gold", hex: "#C9A24A", rgb: "201, 162, 74", usage: "Accents, highlights" },
              { name: "Parchment", hex: "#E8E1D6", rgb: "232, 225, 214", usage: "Light backgrounds, subtle contrast" },
              { name: "Ink", hex: "#0F172A", rgb: "15, 23, 42", usage: "Body text, high contrast" },
              { name: "Mist", hex: "#CBD5E1", rgb: "203, 213, 225", usage: "Borders, dividers" },
            ].map((color) => (
              <Card key={color.name} className="print-break-avoid">
                <CardContent className="pt-6">
                  <div 
                    className="mb-4 h-24 w-full rounded-md border border-[#CBD5E1]/30 print:border-gray-300"
                    style={{ backgroundColor: color.hex }}
                  />
                  <h3 className="mb-2 text-sm text-[#E8E1D6] print:text-[#0B1F2A]">{color.name}</h3>
                  <div className="space-y-1 text-xs text-[#E8E1D6]/70 print:text-[#0B1F2A]/70">
                    <p><strong>HEX:</strong> {color.hex}</p>
                    <p><strong>RGB:</strong> {color.rgb}</p>
                    <p className="mt-2 text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">{color.usage}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-12 print:my-8" />

        {/* D) Typography */}
        <section className="mb-16 print:mb-12 print-break-avoid">
          <h2 className="mb-8 text-3xl text-[#E8E1D6] uppercase print:text-2xl print:text-[#0B1F2A]">
            Typography
          </h2>
          
          <div className="mb-8">
            <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Font Stacks</h3>
            <div className="space-y-3 text-sm text-[#0B1F2A]/80">
              <p>
                <strong>Title:</strong> Trajan Pro (fallback: Cinzel, Times New Roman, serif)
              </p>
              <p>
                <strong>Body:</strong> Inter (fallback: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif)
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Type Hierarchy</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Element</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Line Height</TableHead>
                  <TableHead>Tracking</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { element: "H1", size: "48px", lineHeight: "1.1", tracking: "-0.02em" },
                  { element: "H2", size: "36px", lineHeight: "1.2", tracking: "-0.01em" },
                  { element: "H3", size: "24px", lineHeight: "1.3", tracking: "0" },
                  { element: "Body", size: "16px", lineHeight: "1.6", tracking: "0" },
                  { element: "Small", size: "14px", lineHeight: "1.5", tracking: "0" },
                ].map((row) => (
                  <TableRow key={row.element}>
                    <TableCell className="font-medium">{row.element}</TableCell>
                    <TableCell>{row.size}</TableCell>
                    <TableCell>{row.lineHeight}</TableCell>
                    <TableCell>{row.tracking}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div>
            <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Type Sample</h3>
            <Card className="print-break-avoid">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <h1 className="text-4xl text-[#E8E1D6] uppercase print:text-[#0B1F2A]" style={{ letterSpacing: "-0.02em" }}>
                    Heading One
                  </h1>
                  <h2 className="text-3xl text-[#E8E1D6] uppercase print:text-[#0B1F2A]" style={{ letterSpacing: "-0.01em" }}>
                    Heading Two
                  </h2>
                  <h3 className="text-2xl text-[#E8E1D6] uppercase print:text-[#0B1F2A]">
                    Heading Three
                  </h3>
                  <p className="text-base leading-relaxed text-[#E8E1D6] print:text-[#0F172A]">
                    Body text example. This demonstrates the Inter font family used for paragraphs and body content. It maintains excellent readability at all sizes and provides a modern, professional appearance that complements the traditional elegance of Trajan Pro.
                  </p>
                  <p className="text-sm text-[#E8E1D6]/80 print:text-[#0F172A]/80">
                    Small text example for captions, metadata, and secondary information.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12 print:my-8" />

        {/* E) Iconography & Motifs */}
        <section className="mb-16 print:mb-12 print-break-avoid">
          <h2 className="mb-8 text-3xl text-[#E8E1D6] uppercase print:text-2xl print:text-[#0B1F2A]">
            Iconography & Motifs
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Key/Crest Motif</h3>
              <ul className="space-y-2 text-sm text-[#0B1F2A]/80">
                <li>• Direction: Maintain consistent orientation</li>
                <li>• Stroke weight: 1.5px minimum for digital, 0.5pt for print</li>
                <li>• Corner radius: 2px for digital elements, 0.5mm for print</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">UI Token</h3>
              <Card className="print-break-avoid">
                <CardContent className="pt-6">
                  <pre className="overflow-x-auto rounded-md bg-[#0B1F2A] p-4 text-sm text-[#E8E1D6] print:bg-gray-900 print:text-gray-100">
{`// Border radius token
--radius-sm: 2px;
--radius-md: 4px;
--radius-lg: 8px;

// Icon size scale
--icon-xs: 12px;
--icon-sm: 16px;
--icon-md: 24px;
--icon-lg: 32px;`}
                  </pre>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="my-12 print:my-8" />

        {/* F) Photography / Imagery */}
        <section className="mb-16 print:mb-12 print-break-avoid">
          <h2 className="mb-8 text-3xl text-[#E8E1D6] uppercase print:text-2xl print:text-[#0B1F2A]">
            Photography / Imagery
          </h2>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 print:grid-cols-2">
            <Card className="print-break-avoid">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-green-400 print:text-green-700">Use</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  <li>✓ Architectural details</li>
                  <li>✓ Abstract textures</li>
                  <li>✓ Natural light, minimal compositions</li>
                  <li>✓ Professional environments</li>
                  <li>✓ Timeless, elegant settings</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="print-break-avoid">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-red-400 print:text-red-700">Avoid</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  <li>✗ Gavels and legal clichés</li>
                  <li>✗ Handshake stock photos</li>
                  <li>✗ Overly staged corporate imagery</li>
                  <li>✗ Bright, saturated colors</li>
                  <li>✗ Generic business stock</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12 print:my-8" />

        {/* G) Voice & Messaging */}
        <section className="mb-16 print:mb-12 print-break-avoid">
          <h2 className="mb-8 text-3xl text-[#E8E1D6] uppercase print:text-2xl print:text-[#0B1F2A]">
            Voice & Messaging
          </h2>
          
          <div className="mb-8">
            <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Tone Rules</h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 print:grid-cols-2">
              {[
                "Authoritative yet approachable",
                "Precise and measured",
                "Confident without arrogance",
                "Timeless, not trendy",
                "Respectful and professional",
                "Clear and direct",
              ].map((rule, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  <span className="mt-0.5 text-[#C9A24A]">•</span>
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Example Phrases</h3>
            <Card className="print-break-avoid">
              <CardContent className="pt-6">
                <div className="space-y-3 text-sm text-[#E8E1D6]/80 print:text-[#0B1F2A]/80">
                  {[
                    "We deliver exceptional legal counsel with unwavering integrity.",
                    "Trusted expertise, refined through decades of practice.",
                    "Your success is built on a foundation of precision and clarity.",
                    "Excellence in every detail, excellence in every outcome.",
                    "Where tradition meets innovation in legal practice.",
                    "Protecting what matters most with uncompromising dedication.",
                  ].map((phrase, i) => (
                    <p key={i} className="italic leading-relaxed">
                      &ldquo;{phrase}&rdquo;
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-12 print:my-8" />

        {/* H) Layout & UI Notes */}
        <section className="mb-16 print:mb-12 print-break-avoid">
          <h2 className="mb-8 text-3xl text-[#E8E1D6] uppercase print:text-2xl print:text-[#0B1F2A]">
            Layout & UI Notes
          </h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Grid System</h3>
              <ul className="space-y-2 text-sm text-[#0B1F2A]/80">
                <li>• 12-column grid</li>
                <li>• Max width: 1280px (80rem)</li>
                <li>• Gutter: 24px (1.5rem)</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Spacing Scale</h3>
              <div className="flex flex-wrap gap-2">
                {[4, 8, 12, 16, 24, 32, 48, 64].map((size) => (
                  <Badge key={size} variant="outline" className="text-xs">
                    {size}px
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-[#C9A24A] text-[#0B1F2A] hover:bg-[#B8943A] print:bg-gray-900 print:text-white">
                  Primary
                </Button>
                <Button variant="outline" className="border-[#E8E1D6] text-[#E8E1D6] hover:bg-[#E8E1D6]/10 print:border-gray-900 print:text-gray-900">
                  Secondary
                </Button>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Borders & Shadows</h3>
              <ul className="space-y-2 text-sm text-[#0B1F2A]/80">
                <li>• Borders: 1px solid, subtle (#CBD5E1)</li>
                <li>• Shadows: Minimal, soft elevation (0 1px 3px rgba(0,0,0,0.1))</li>
                <li>• Focus states: 2px solid #C9A24A outline</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg text-[#E8E1D6] uppercase print:text-[#0B1F2A]">Accessibility</h3>
              <ul className="space-y-2 text-sm text-[#0B1F2A]/80">
                <li>• Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text</li>
                <li>• Focus indicators: Always visible, 2px minimum</li>
                <li>• Touch targets: 44px minimum</li>
                <li>• Color: Never rely solely on color to convey information</li>
              </ul>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
