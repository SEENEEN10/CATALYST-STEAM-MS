"use client"

import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"
import { Heart, MessageCircle, Brain, Ruler, Globe, Rocket, Star, Smile } from "lucide-react"

const strengths = [
  { icon: Heart, title: "Caring & Patient", desc: "Gentle with children, empathetic with all", color: "#ce1126" },
  { icon: MessageCircle, title: "Strong Communicator", desc: "Clear, kind, and culturally aware", color: "#0038a8" },
  { icon: Brain, title: "Calm Under Pressure", desc: "Composed in busy, fast-paced environments", color: "#fcd116" },
  { icon: Ruler, title: "Organized", desc: "Nothing falls through the cracks", color: "#0038a8" },
  { icon: Globe, title: "Multicultural", desc: "Lived in 4 countries, fluent in adaptation", color: "#ce1126" },
  { icon: Rocket, title: "Quick Learner", desc: "Adaptable to new systems and environments", color: "#fcd116" },
  { icon: Star, title: "Professional", desc: "Reliable, respectful, and responsible", color: "#0038a8" },
  { icon: Smile, title: "Warm Personality", desc: "Friendly, approachable, and kind", color: "#ce1126" },
]

export function StrengthsSection() {
  const { ref, isInView } = useInView()

  return (
    <section id="strengths" className="relative py-28 lg:py-36 overflow-hidden" ref={ref}>
      {/* Faint background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <Image src="/images/hero-ph.jpg" alt="" fill className="object-cover" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        {/* Section header */}
        <div className={`mb-20 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-12 bg-[#fcd116]" />
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#fcd116] uppercase">Strengths</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            What I Bring to the Table
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            These are not just skills — they are values I live by every single day.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {strengths.map((s, i) => (
            <div
              key={s.title}
              className={`group glass-card relative overflow-hidden rounded-2xl p-6 text-center transition-all duration-700 ${
                isInView ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Hover border glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: `inset 0 0 0 1px ${s.color}40` }} />

              <div className="relative">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500"
                  style={{ backgroundColor: `${s.color}12` }}
                >
                  <s.icon className="h-6 w-6 transition-transform duration-500 group-hover:scale-110" style={{ color: s.color }} />
                </div>
                <h3 className="text-sm font-bold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy quote */}
        <div className={`mt-16 glass-card relative overflow-hidden rounded-2xl p-10 text-center sm:p-14 transition-all duration-1000 delay-500 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Philippine flag colored top bar */}
          <div className="absolute top-0 left-0 right-0 flex h-1">
            <div className="flex-1 bg-[#0038a8]" />
            <div className="flex-1 bg-[#fcd116]" />
            <div className="flex-1 bg-[#ce1126]" />
          </div>

          <div className="relative">
            <div className="mx-auto mb-6 h-px w-16 bg-[#fcd116]/30" />
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-foreground/80 italic">
              {"\u201C"}I believe in creating a warm, safe, and supportive environment where every person
              feels valued, heard, and confident. {"It\u2019s"} about
              feeling seen, feeling safe, and knowing that someone truly cares.{"\u201D"}
            </p>
            <p className="mt-8 font-mono text-xs font-medium tracking-[0.3em] text-[#fcd116] uppercase">
              — Dani
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
