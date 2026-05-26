import { MapPin } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function ServiceAreaSection() {
  return (
    <section className="bg-secondary px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <ScrollReveal animation="scale-up" duration={700}>
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="size-6 text-primary" />
          </div>
        </ScrollReveal>
        
        <ScrollReveal animation="fade-in-up" duration={800} delay={150}>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Proudly Serving Your Area and Surrounding Areas
          </h2>
        </ScrollReveal>

        <ScrollReveal animation="fade-in-up" duration={800} delay={300}>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            We provide professional plumbing services throughout your local area
            and nearby communities. Contact us to confirm service availability in
            your neighborhood.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
