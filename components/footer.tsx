import { Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/scroll-reveal"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary px-4 py-16 text-primary-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal animation="fade-in" duration={800} className="flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-white">
            Plumbing Inc.
          </h2>

          <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
            <a
              href="tel:+12515550148"
              className="flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-white text-base"
            >
              <Phone className="size-4 text-sky-300" />
              (251) 555-0148
            </a>
            <a
              href="mailto:help@plumbinginc.com"
              className="flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-white text-base"
            >
              <Mail className="size-4 text-sky-300" />
              help@plumbinginc.com
            </a>
          </div>

          <p className="mt-8 text-primary-foreground/90 max-w-md">
            Ready to get started? Call us or request a free quote today. We are always ready to help!
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <Button
              variant="secondary"
              className="px-6 py-5 text-base"
              asChild
            >
              <a href="#quote">Request a Quote</a>
            </Button>
            <Button
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-white px-6 py-5 text-base"
              asChild
            >
              <a href="tel:+12515550148">
                <Phone className="size-4" />
                Call Now
              </a>
            </Button>
          </div>

          <div className="mt-12 w-full border-t border-primary-foreground/15 pt-8">
            <p className="text-sm text-primary-foreground/60">
              &copy; {currentYear} Plumbing Inc. All rights reserved.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}
