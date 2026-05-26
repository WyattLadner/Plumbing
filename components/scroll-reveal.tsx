"use client"

import { useEffect, useRef, useState, ReactNode } from "react"

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  animation?: "fade-in" | "fade-in-up" | "fade-in-down" | "fade-in-left" | "fade-in-right" | "scale-up"
  duration?: number
  delay?: number
  threshold?: number
}

export function ScrollReveal({
  children,
  className = "",
  animation = "fade-in-up",
  duration = 700,
  delay = 0,
  threshold = 0.1,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  const animationStyles = {
    "fade-in": "opacity-0",
    "fade-in-up": "opacity-0 translate-y-8",
    "fade-in-down": "opacity-0 -translate-y-8",
    "fade-in-left": "opacity-0 -translate-x-8",
    "fade-in-right": "opacity-0 translate-x-8",
    "scale-up": "opacity-0 scale-95",
  }

  const activeStyles = "opacity-100 translate-y-0 translate-x-0 scale-100"

  return (
    <div
      ref={ref}
      className={`transition-all ${isVisible ? activeStyles : animationStyles[animation]} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  )
}
