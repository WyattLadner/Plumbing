"use client"

import { useState, useEffect } from "react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span
            className={`text-lg font-bold sm:text-xl transition-colors duration-300 ${
              isScrolled ? "text-primary" : "text-white"
            }`}
          >
            Plumbing Inc.
          </span>
        </div>
        <Button
          variant={isScrolled ? "outline" : "ghost"}
          size="sm"
          className={`transition-colors duration-300 ${
            isScrolled
              ? "text-foreground hover:bg-slate-100"
              : "text-white border-white/50 hover:bg-white/10"
          }`}
          asChild
        >
          <a href="tel:+12515550148" className="flex items-center gap-2">
            <Phone className="size-4" />
            <span className="hidden sm:inline">(251) 555-0148</span>
            <span className="sm:hidden">Call</span>
          </a>
        </Button>
      </div>
    </header>
  )
}
