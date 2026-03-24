"use client"

import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"
import { useEffect, useState } from "react"
import { PhFlag } from "./ph-flag"

const personalInfo = [
  { label: "Age", value: "38 years old" },
  { label: "Status", value: "Married" },
  { label: "Religion", value: "Muslim" },
  { label: "Location", value: "Riyadh, Saudi Arabia" },
  { label: "Languages", value: "English, Tagalog" },
  { label: "Iqama", value: "Transferable" },
]

const stats = [
  { target: 14, suffix: "+", label: "Years Experience" },
  { target: 4, suffix: "", label: "Countries Lived" },
  { target: 6, suffix: "+", label: "Sectors Mastered" },
]

function AnimatedCounter({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!isVisible) return
    let current = 0
    const step = target / 40
    const timer = setInterval(() => {
      current += step
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 35)
    return () => clearInterval(timer)
  }, [isVisible, target])

  return (
    <span className="text-gradient-ph font-serif text-5xl md:text-6xl font-bold">
      {count}{suffix}
    </span>
  )
}

export function AboutSection() {
  const { ref, isInView } = useInView()

  return (
    <section id="about" className="relative py-28 lg:py-36" ref={ref}>
      {/* Section background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <Image src="/images/bg-about.svg" alt="" fill className="object-cover" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-12 bg-[#fcd116]" />
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#fcd116] uppercase">About Me</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            A Story Worth Telling
          </h2>
        </div>

        <div className={`grid gap-12 lg:grid-cols-5 transition-all duration-1000 delay-200 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Text content */}
          <div className="space-y-6 lg:col-span-3">
            <p className="text-xl leading-relaxed text-muted-foreground">
              My name is <strong className="text-foreground">Dani</strong> — a name that has traveled across continents, languages, and experiences.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              For over <strong className="text-foreground">14 years</strong>, I have dedicated my life to serving others. From caring for newborns to supporting the elderly, from welcoming guests in hospitality to assisting customers with a smile — my career has been built on one simple truth: <em className="text-[#fcd116]">People matter.</em>
            </p>
            <p className="leading-relaxed text-muted-foreground">
              {"I've lived and worked in"} <strong className="text-foreground">four countries</strong> — the Philippines, Palau, Taiwan, and Saudi Arabia. Each place taught me something invaluable: how to adapt, how to listen, and how to connect with people from all walks of life.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Today, I am ready to bring all of this experience into <strong className="text-foreground">new opportunities</strong> where diversity is celebrated, dedication is valued, and every person deserves to feel safe, supported, and seen.
            </p>

            {/* Flag accent */}
            <div className="flex items-center gap-3 pt-4">
              <PhFlag className="w-10 h-7" />
              <span className="text-sm text-muted-foreground italic">{"Mabuhay — \u201CLong live,\u201D a greeting that carries the Filipino spirit of warmth and welcome."}</span>
            </div>
          </div>

          {/* Info cards */}
          <div className="space-y-3 lg:col-span-2">
            {personalInfo.map((item, i) => (
              <div
                key={item.label}
                className={`glass-card flex items-center gap-4 rounded-xl p-4 transition-all duration-700 ${
                  isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                <div className="flex h-2 w-2 shrink-0 rounded-full bg-[#fcd116]" />
                <div className="flex-1">
                  <p className="text-[10px] font-medium tracking-widest text-muted-foreground uppercase">{item.label}</p>
                  <p className="font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Animated stats */}
        <div className={`mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 transition-all duration-1000 delay-500 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-8 text-center"
            >
              <AnimatedCounter target={stat.target} suffix={stat.suffix} isVisible={isInView} />
              <p className="mt-3 text-sm font-medium text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
