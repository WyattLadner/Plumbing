import {
  Siren,
  Pipette,
  Droplets,
  Flame,
  Wrench,
  CircleDot,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollReveal } from "@/components/scroll-reveal"

const services = [
  {
    title: "Emergency Plumbing",
    description:
      "Available when you need us most. We respond quickly to urgent plumbing problems.",
    icon: Siren,
    image: "/service_emergency.png",
  },
  {
    title: "Drain Cleaning",
    description:
      "Slow or clogged drains? We clear blockages and restore proper flow.",
    icon: Pipette,
    image: "/service_drain.png",
  },
  {
    title: "Leak Repair",
    description:
      "From small drips to major leaks, we find and fix the problem fast.",
    icon: Droplets,
    image: "/service_leak.png",
  },
  {
    title: "Water Heater Repair",
    description:
      "No hot water? We diagnose and repair water heater issues promptly.",
    icon: Flame,
    image: "/service_heater.png",
  },
  {
    title: "Fixture Installation",
    description:
      "Professional installation of faucets, sinks, and other fixtures.",
    icon: Wrench,
    image: "/service_fixture.png",
  },
  {
    title: "Toilet Repair",
    description:
      "Running, leaking, or clogged? We fix all toilet issues quickly and affordably.",
    icon: CircleDot,
    image: "/service_toilet.png",
  },
]

export function ServicesSection() {
  return (
    <section className="bg-secondary px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal animation="fade-in-up" duration={800}>
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Plumbing Services for Your Home
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-muted-foreground">
            From urgent leaks to planned fixture work, find the service you need
            and request a straightforward quote.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ScrollReveal
              key={service.title}
              animation="fade-in-up"
              duration={700}
              delay={index * 100}
            >
              <Card className="overflow-hidden border-0 bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md h-full flex flex-col">
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
                    <service.icon className="size-5" />
                  </div>
                </div>
                <CardHeader className="pb-2 pt-6">
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 pb-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
