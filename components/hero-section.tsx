"use client"

import { Phone } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/scroll-reveal"

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-slate-950 text-white">
      {/* Background Image with dark overlay for maximum text contrast */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-35"
        style={{
          backgroundImage: `url('/hero_bg.png')`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />
      {/* Sleek, deep-toned gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-900/50" />

      <div className="relative z-10 flex h-full items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
        <ScrollReveal animation="fade-in-up" duration={800}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-sky-400">
            Serving Your Area and surrounding areas
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-in-up" duration={800} delay={150}>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white drop-shadow-sm">
            Fast, Reliable Plumbing Help When You Need It
          </h1>
        </ScrollReveal>

        <ScrollReveal animation="fade-in-up" duration={800} delay={300}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">
            From leaks and clogged drains to water heater issues, Plumbing Inc.
            helps homeowners get the job done quickly with clear
            communication and dependable service.
          </p>
          <p className="mt-3 text-sm text-sky-300 font-medium">
            Most calls answered within 30 minutes. Same-day service available.
          </p>
        </ScrollReveal>

        <ScrollReveal animation="scale-up" duration={800} delay={450}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="bg-sky-500 hover:bg-sky-600 text-white border-0 font-medium px-8 py-6 text-base" asChild>
              <a href="#quote">Request a Quote</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 bg-white text-[#0B2D4D] hover:bg-[#0B2D4D] hover:text-white px-8 py-6 text-base"
              asChild
            >
              <a href="tel:+12515550148" className="flex items-center gap-2">
                <Phone className="size-4" />
                Call Now: (251) 555-0148
              </a>
            </Button>
          </div>
        </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
