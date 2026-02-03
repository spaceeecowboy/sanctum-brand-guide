import type { Metadata } from "next"
import "./globals.css"
import { Container } from "@/components/ui/container"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "SANCTUM Brand Guide",
  description: "High-end legal identity system",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Adobe Fonts - Trajan Pro */}
        <link rel="stylesheet" href="https://use.typekit.net/qkn7tjp.css" />
        
        {/* Google Fonts - Inter for body text */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Navigation />
        <Container className="px-0">
          {children}
        </Container>
      </body>
    </html>
  )
}
