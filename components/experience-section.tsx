"use client"

import { useInView } from "@/hooks/use-in-view"
import { Baby, Hotel, UtensilsCrossed, ShoppingBag, ClipboardList } from "lucide-react"

const experiences = [
  {
    icon: Baby,
    title: "Childcare & Caregiving",
    items: ["Infant care & child supervision", "Elderly support & patient assistance", "Basic nursing skills (vital signs, hygiene)", "Compassionate, personalized care"],
    accent: "#ce1126",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    items: ["Customer service excellence", "Guest support & assistance", "Multicultural communication", "High service standards"],
    accent: "#0038a8",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Beverage",
    items: ["Customer service & cashiering", "Maintaining clean, safe environments", "Working under pressure", "Polite, professional interaction"],
    accent: "#fcd116",
  },
  {
    icon: ShoppingBag,
    title: "Retail & Sales",
    items: ["Product presentation", "Customer engagement", "Sales assistance", "Understanding customer needs"],
    accent: "#ce1126",
  },
  {
    icon: ClipboardList,
    title: "Administrative Support",
    items: ["Typing, filing, printing", "Basic computer skills", "Organization & coordination", "Document management"],
    accent: "#0038a8",
  },
]

export function ExperienceSection() {
  const { ref, isInView } = useInView()

  return (
    <section id="experience" className="relative py-28 lg:py-36" ref={ref}>
      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        {/* Section header */}
        <div className={`mb-20 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-12 bg-[#0038a8]" />
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#0038a8] uppercase">Experience</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            Built on Real Experience
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className={`group glass-card relative overflow-hidden rounded-2xl p-6 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundColor: exp.accent }} />

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500"
                style={{ backgroundColor: `${exp.accent}15` }}
              >
                <exp.icon className="h-7 w-7 transition-transform duration-500 group-hover:scale-110" style={{ color: exp.accent }} />
              </div>
              <h3 className="mb-4 font-serif text-lg font-bold text-foreground">{exp.title}</h3>
              <ul className="space-y-2.5">
                {exp.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: exp.accent }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
