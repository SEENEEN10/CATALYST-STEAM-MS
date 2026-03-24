"use client"

import { useInView } from "@/hooks/use-in-view"
import { Plus, Minus } from "lucide-react"
import { useState } from "react"

const categories = [
  {
    category: "Healthcare & Caregiving",
    color: "#ce1126",
    roles: [
      { title: "Caregiver / Nanny", desc: "14+ years of hands-on experience caring for infants, children, and elderly. Certified in caregiving with midwifery studies background." },
      { title: "Nurse Assistant (Non-Licensed)", desc: "Midwifery studies and caregiving certification. Experienced with vital signs monitoring, hygiene, and patient support." },
      { title: "Home Health Aide", desc: "Compassionate in-home care for individuals needing daily assistance, from meal prep to personal hygiene to mobility support." },
    ],
  },
  {
    category: "Hospitality & Customer Service",
    color: "#0038a8",
    roles: [
      { title: "Hotel Guest Services Agent", desc: "Strong hospitality background with multicultural communication skills. Professional, warm, and guest-focused approach." },
      { title: "Receptionist / Front Desk Officer", desc: "Excellent people skills, friendly and professional communication. Experienced in handling inquiries and welcoming guests." },
      { title: "Restaurant / Cafeteria Staff", desc: "Solid F&B background with understanding of food service, hygiene standards, and customer interaction under pressure." },
    ],
  },
  {
    category: "Administrative & Office",
    color: "#fcd116",
    roles: [
      { title: "Administrative Assistant", desc: "Experienced in typing, printing, filing, document management. Reliable and organized with strong attention to detail." },
      { title: "Office Coordinator", desc: "Can manage schedules, coordinate tasks, and maintain organized work environments. Quick learner for new systems." },
      { title: "Data Entry / Filing Clerk", desc: "Fast, accurate, and detail-oriented. Comfortable with basic computer skills and repetitive task management." },
    ],
  },
  {
    category: "Education & Childcare",
    color: "#0038a8",
    roles: [
      { title: "Teacher Assistant", desc: "Patient and understanding of children. Skilled in supporting students' daily needs with genuine care and responsibility." },
      { title: "Kindergarten / Early Years Assistant", desc: "Strong experience nurturing young children. Skilled in keeping children safe, calm, and engaged through play and learning." },
      { title: "Library / Student Services Assistant", desc: "Organized, detail-focused, and great with people. Able to maintain orderly environments and assist with daily operations." },
    ],
  },
  {
    category: "Retail & Sales",
    color: "#ce1126",
    roles: [
      { title: "Sales Associate", desc: "Skilled in product presentation, customer engagement, and understanding needs. Friendly and professional approach." },
      { title: "Cashier / Customer Support", desc: "Experienced in transactions, customer interaction, and maintaining a positive service experience." },
    ],
  },
]

export function RolesSection() {
  const { ref, isInView } = useInView()
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <section id="opportunities" className="relative py-28 lg:py-36" ref={ref}>
      <div className="relative mx-auto max-w-4xl px-4 md:px-8">
        {/* Section header */}
        <div className={`mb-20 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-12 bg-[#ce1126]" />
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#ce1126] uppercase">Opportunities</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            Open to New Roles
          </h2>
          <p className="mt-4 max-w-lg text-muted-foreground">
            Multiple career paths I am ready to pursue, each backed by real-world experience and genuine passion.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {categories.map((cat, catIndex) => (
            <div
              key={cat.category}
              className={`glass-card overflow-hidden rounded-2xl transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${catIndex * 100}ms`,
                borderColor: expanded === catIndex ? `${cat.color}30` : undefined,
              }}
            >
              <button
                onClick={() => setExpanded(expanded === catIndex ? null : catIndex)}
                className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-[rgba(255,255,255,0.03)]"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    {String(catIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-foreground">{cat.category}</h3>
                </div>
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 ${expanded === catIndex ? "rotate-0" : "rotate-0"}`}
                  style={{ backgroundColor: expanded === catIndex ? `${cat.color}20` : "rgba(255,255,255,0.05)" }}
                >
                  {expanded === catIndex ? (
                    <Minus className="h-4 w-4" style={{ color: cat.color }} />
                  ) : (
                    <Plus className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              <div className={`grid transition-all duration-500 ease-in-out ${expanded === catIndex ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="space-y-2 px-5 pb-5">
                    {cat.roles.map((role) => (
                      <div
                        key={role.title}
                        className="rounded-xl bg-[rgba(255,255,255,0.02)] p-4 transition-all hover:bg-[rgba(255,255,255,0.04)]"
                      >
                        <h4 className="text-sm font-bold text-foreground">{role.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{role.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className={`mt-12 text-center transition-all duration-1000 delay-500 ${isInView ? "opacity-100" : "opacity-0"}`}>
          <span className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-muted-foreground">
            <span className="text-gradient-ph font-bold">14+</span> roles I am qualified and ready for
          </span>
        </div>
      </div>
    </section>
  )
}
