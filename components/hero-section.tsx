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
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-slate-950 text-white">
      {/* Keep the plumbing photography prominent while preserving text contrast. */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-75"
        style={{
          backgroundImage: `url('/hero_bg.png')`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950/85 via-slate-900/55 to-slate-900/30" />

      <div className="relative z-10 flex min-h-[100svh] items-center justify-center px-4 pb-10 pt-20 sm:px-6 sm:py-24 lg:px-8">
        <div
          className="mx-auto max-w-4xl text-center drop-shadow-md"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <ScrollReveal animation="fade-in-up" duration={800}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 sm:mb-4 sm:text-sm">
              Professional plumbing service
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fade-in-up" duration={800} delay={150}>
            <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white drop-shadow-sm">
              Reliable Plumbing Help, Right When You Need It
            </h1>
          </ScrollReveal>

          <ScrollReveal animation="fade-in-up" duration={800} delay={300}>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-slate-100 sm:mt-6 sm:text-lg">
              Leaks, clogged drains, water heaters, and fixture problems—handled
              professionally with clear communication from first call to final
              fix.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" duration={800} delay={450}>
            <div className="mx-auto mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:items-center">
              <Button size="lg" className="h-12 w-full border-0 bg-sky-500 px-8 text-base font-semibold text-white shadow-lg shadow-slate-950/20 hover:bg-sky-600 sm:w-auto" asChild>
                <a href="#quote">Request a Quote</a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 w-full border-white/60 bg-slate-950/30 px-8 text-base text-white shadow-lg shadow-slate-950/20 backdrop-blur-sm hover:bg-white hover:text-[#0B2D4D] sm:w-auto"
                asChild
              >
                <a href="tel:+12515550148" className="flex items-center gap-2">
                  <Phone className="size-4" />
                  Call Now: (251) 555-0148
                </a>
              </Button>
            </div>
            <p className="mt-4 text-xs font-medium tracking-wide text-slate-200 sm:mt-5 sm:text-sm">
              Fast response <span aria-hidden="true">&middot;</span> Clear
              communication <span aria-hidden="true">&middot;</span> Professional
              service
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
