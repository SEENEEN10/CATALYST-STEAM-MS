"use client"

import { useInView } from "@/hooks/use-in-view"
import { GraduationCap, Award, Quote } from "lucide-react"

export function CredentialsSection() {
  const { ref, isInView } = useInView()

  return (
    <section className="relative py-28 lg:py-36" ref={ref}>
      <div className="relative mx-auto max-w-4xl px-4 md:px-8">
        {/* Section header */}
        <div className={`mb-20 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-12 bg-[#0038a8]" />
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#0038a8] uppercase">Credentials</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            Education & Certifications
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className={`glass-card rounded-2xl p-8 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0038a8]/15">
              <GraduationCap className="h-7 w-7 text-[#0038a8]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">Midwifery Studies</h3>
            <p className="mt-1 text-muted-foreground">Misamis University</p>
            <span className="mt-4 inline-block rounded-full bg-[#0038a8]/10 px-3 py-1 font-mono text-xs font-semibold text-[#0038a8]">
              2004 - 2005
            </span>
          </div>

          <div className={`glass-card rounded-2xl p-8 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`} style={{ transitionDelay: "150ms" }}>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fcd116]/15">
              <Award className="h-7 w-7 text-[#fcd116]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">Caregiving Certificate</h3>
            <p className="mt-1 text-muted-foreground">International Healthlink Center Inc.</p>
            <span className="mt-4 inline-block rounded-full bg-[#fcd116]/10 px-3 py-1 font-mono text-xs font-semibold text-[#fcd116]">
              2006
            </span>
          </div>
        </div>

        {/* Testimonial */}
        <div className={`mt-12 glass-card relative overflow-hidden rounded-2xl p-10 text-center transition-all duration-1000 delay-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Philippine flag colored bar */}
          <div className="absolute top-0 left-0 right-0 flex h-1">
            <div className="flex-1 bg-[#0038a8]" />
            <div className="flex-1 bg-[#fcd116]" />
            <div className="flex-1 bg-[#ce1126]" />
          </div>
          <div className="relative">
            <Quote className="mx-auto mb-5 h-8 w-8 text-[#fcd116]/20" />
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-foreground/70 italic">
              {"\u201CDani is hardworking, polite, and trusted by our whole team. Her dedication and warmth make her invaluable in any environment.\u201D"}
            </p>
            <p className="mt-6 font-mono text-xs tracking-[0.2em] text-muted-foreground/60 uppercase">
              — Former Colleague
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
