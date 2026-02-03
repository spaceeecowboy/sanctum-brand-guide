"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { SecondaryButton } from "@/components/ui/button"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 rounded-full ${
          isScrolled
            ? "w-[90%] max-w-4xl"
            : "w-[95%] max-w-7xl"
        } border border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 shadow-lg`}
      >
        <div
          className={`relative flex items-center justify-between px-4 md:px-6 transition-all duration-300 ${
            isScrolled ? "py-3" : "py-4"
          }`}
        >
          <Link
            href="/"
            className="text-lg md:text-xl font-light tracking-wider transition-all duration-200 hover:opacity-70 whitespace-nowrap"
            style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}
          >
            SANCTUM
          </Link>
          
          {/* Desktop Navigation Links */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 md:gap-4 lg:gap-6">
            <Link
              href="/litigation"
              className={`text-xs md:text-sm transition-all duration-200 whitespace-nowrap ${
                pathname === "/litigation"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:opacity-90"
              }`}
            >
              Litigation
            </Link>
            <Link
              href="/white-collar"
              className={`text-xs md:text-sm transition-all duration-200 whitespace-nowrap ${
                pathname === "/white-collar"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:opacity-90"
              }`}
            >
              White Collar
            </Link>
            <Link
              href="/m-and-a"
              className={`text-xs md:text-sm transition-all duration-200 whitespace-nowrap ${
                pathname === "/m-and-a"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:opacity-90"
              }`}
            >
              M&A
            </Link>
          </div>

          {/* Desktop Request Access Button */}
          <SecondaryButton className="hidden md:flex text-xs md:text-sm px-3 md:px-4">
            Request Access
          </SecondaryButton>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-foreground rounded transition-opacity duration-200 hover:opacity-70"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMobileMenu}
      >
        <div className="absolute inset-0 bg-background/95 backdrop-blur-md" />
      </div>

      {/* Mobile Menu Content - Opens below header */}
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-50 md:hidden transition-all duration-300 ease-in-out rounded-2xl border border-border shadow-lg overflow-hidden ${
          isScrolled
            ? "w-[90%] max-w-4xl top-[calc(1rem+3rem+1.75rem)]"
            : "w-[95%] max-w-7xl top-[calc(1rem+4rem+1.75rem)]"
        } ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 max-h-[calc(100vh-8rem)]"
            : "opacity-0 -translate-y-4 max-h-0 pointer-events-none"
        }`}
      >
        <div className="bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
          <div className="px-4 pb-6 pt-[1.75rem] space-y-4 overflow-y-auto max-h-[calc(100vh-12rem)] text-center">
            <Link
              href="/litigation"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-base py-2 transition-all duration-200 ${
                pathname === "/litigation"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:opacity-90"
              }`}
            >
              Litigation
            </Link>
            <Link
              href="/white-collar"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-base py-2 transition-all duration-200 ${
                pathname === "/white-collar"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:opacity-90"
              }`}
            >
              White Collar
            </Link>
            <Link
              href="/m-and-a"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-base py-2 transition-all duration-200 ${
                pathname === "/m-and-a"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:opacity-90"
              }`}
            >
              M&A
            </Link>
            <div className="pt-4">
              <SecondaryButton className="w-full text-sm px-4 py-2.5">
                Request Access
              </SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
