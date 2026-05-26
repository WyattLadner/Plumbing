import {
  Clock,
  MapPin,
  MessageCircle,
  Award,
  Users,
  Droplets,
} from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const trustPoints = [
  {
    title: "Fast Response Times",
    icon: Clock,
  },
  {
    title: "Local & Reliable",
    icon: MapPin,
  },
  {
    title: "Clear Communication",
    icon: MessageCircle,
  },
  {
    title: "Quality Workmanship",
    icon: Award,
  },
  {
    title: "Serving Your Area & Nearby Areas",
    icon: Users,
  },
]

export function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-background px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      {/* Subtle decorative water drop pattern */}
      <div className="pointer-events-none absolute -right-8 top-8 opacity-[0.04]" aria-hidden="true">
        <Droplets className="size-48 text-primary" strokeWidth={1} />
      </div>
      <div className="pointer-events-none absolute -left-4 bottom-12 opacity-[0.03]" aria-hidden="true">
        <Droplets className="size-32 rotate-12 text-primary" strokeWidth={1} />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <ScrollReveal animation="fade-in-up" duration={800}>
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Why Choose Plumbing Inc.
          </h2>
        </ScrollReveal>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 justify-center">
          {trustPoints.map((point, index) => (
            <ScrollReveal
              key={point.title}
              animation="scale-up"
              duration={600}
              delay={index * 100}
              className="flex flex-col items-center text-center"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
                <point.icon className="size-6 text-primary" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {point.title}
              </h3>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
