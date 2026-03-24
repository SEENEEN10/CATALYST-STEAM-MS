"use client"

import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"

const timelineItems = [
  {
    period: "2004 - 2006",
    title: "The Foundation",
    description: "Studied Midwifery at Misamis University and earned a Caregiving Certificate from International Healthlink Center Inc. This is where my journey of caring began.",
    tag: "Education",
    color: "#0038a8",
  },
  {
    period: "Early Career",
    title: "Childcare & Caregiving",
    description: "Worked closely with infants, children, and the elderly. Learned patience, gentleness, and the art of listening \u2014 skills that became the foundation of everything I do.",
    tag: "Care",
    color: "#ce1126",
  },
  {
    period: "Expanding Horizons",
    title: "Hospitality & Service",
    description: "From guest services to food & beverage, mastered the art of creating welcoming environments. Small gestures \u2014 a smile, a kind word \u2014 can change someone\u2019s entire day.",
    tag: "Hospitality",
    color: "#fcd116",
  },
  {
    period: "Global Experience",
    title: "Living Across Cultures",
    description: "Working in the Philippines, Palau, Taiwan, and Saudi Arabia taught adaptability and cultural sensitivity. Kindness is a universal language.",
    tag: "Global",
    color: "#0038a8",
  },
  {
    period: "Now",
    title: "Ready for New Opportunities",
    description: "Now bringing all these skills \u2014 care, service, communication, and cultural awareness \u2014 into new roles where I can make a real difference.",
    tag: "Future",
    color: "#fcd116",
  },
]

export function JourneySection() {
  const { ref, isInView } = useInView()

  return (
    <section id="journey" className="relative py-28 lg:py-36 overflow-hidden" ref={ref}>
      {/* Parallax background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <Image src="/images/ph-beach.jpg" alt="" fill className="object-cover" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 md:px-8">
        {/* Section header */}
        <div className={`mb-20 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-12 bg-[#ce1126]" />
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#ce1126] uppercase">My Journey</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            A Path of Growth
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute top-0 left-6 h-full w-px md:left-1/2 md:-translate-x-px">
            <div className="h-full w-full bg-[rgba(255,255,255,0.06)]" />
            <div
              className={`absolute top-0 left-0 w-full transition-all duration-[3s] ease-out ${isInView ? "h-full" : "h-0"}`}
              style={{ background: "linear-gradient(180deg, #0038a8 0%, #fcd116 50%, #ce1126 100%)" }}
            />
          </div>

          <div className="space-y-16">
            {timelineItems.map((item, i) => (
              <div
                key={item.title}
                className={`relative flex flex-col gap-6 md:flex-row md:items-start transition-all duration-1000 ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                } ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                {/* Node */}
                <div className="absolute top-2 left-6 z-10 -translate-x-1/2 md:left-1/2">
                  <div className="relative flex h-5 w-5 items-center justify-center">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <div className="absolute h-5 w-5 rounded-full opacity-30 animate-ping" style={{ backgroundColor: item.color, animationDuration: "3s" }} />
                  </div>
                </div>

                {/* Content card */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${i % 2 === 0 ? "md:pr-4 md:text-right" : "md:pl-4"}`}>
                  <div className={`glass-card rounded-2xl p-6 ${i % 2 === 0 ? "md:ml-auto md:max-w-md" : "md:max-w-md"}`}>
                    <div className={`mb-3 flex items-center gap-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      <span
                        className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase"
                        style={{ backgroundColor: `${item.color}20`, color: item.color }}
                      >
                        {item.tag}
                      </span>
                      <span className="text-xs text-muted-foreground/50">{item.period}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
