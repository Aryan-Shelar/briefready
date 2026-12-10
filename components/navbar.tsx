"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { scrollToSection } from "@/components/reveal"

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#output-preview", label: "Sample Brief" },
  { href: "#dashboard", label: "Workspace" },
  { href: "#privacy", label: "Privacy" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const goTo = (href: string) => {
    const id = href.replace("#", "")
    if (!scrollToSection(id)) router.push(`/${href}`)
    setIsOpen(false)
  }

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    goTo(href)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="sm" onClick={() => goTo("#output-preview")}>
            See a Sample
          </Button>
          <Button size="sm" onClick={() => goTo("#upload")} className="transition-transform hover:-translate-y-0.5">
            Get Started Free
          </Button>
        </div>
        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isOpen && (
        <div id="mobile-menu" className="border-t border-border/40 bg-background lg:hidden animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-4 px-4 py-6" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" size="sm" onClick={() => goTo("#output-preview")}>
                See a Sample
              </Button>
              <Button size="sm" onClick={() => goTo("#upload")}>
                Get Started Free
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
