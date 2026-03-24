"use client"

import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"
import { MapPin, MessageCircle, Mail, Globe, Zap, ArrowUpRight } from "lucide-react"
import { PhFlag } from "./ph-flag"

const contactItems = [
  { icon: MessageCircle, label: "WhatsApp", value: "0565513212", link: "https://wa.me/966565513212", linkText: "Message me", color: "#22c55e" },
  { icon: Mail, label: "Email", value: "maf.bdc@gmail.com", link: "mailto:maf.bdc@gmail.com", linkText: "Send email", color: "#0038a8" },
  { icon: MapPin, label: "Location", value: "Riyadh, Saudi Arabia", link: "https://maps.google.com/?q=Riyadh,Saudi+Arabia", linkText: "View map", color: "#ce1126" },
  { icon: Globe, label: "Languages", value: "English, Tagalog", color: "#fcd116" },
  { icon: Zap, label: "Availability", value: "Immediate start", color: "#fcd116" },
]

export function ContactSection() {
  const { ref, isInView } = useInView()

  return (
    <section id="contact" className="relative py-28 lg:py-36 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <Image src="/images/manila-skyline.jpg" alt="" fill className="object-cover" />
      </div>

      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] bg-[#0038a8] rounded-full opacity-[0.04] blur-[120px] animate-float" />
        <div className="absolute top-1/4 right-1/4 h-[300px] w-[300px] bg-[#fcd116] rounded-full opacity-[0.04] blur-[100px] animate-float-slow" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 md:px-8">
        {/* Section header */}
        <div className={`mb-20 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-12 bg-[#fcd116]" />
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#fcd116] uppercase">Connect</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            {"Let\u2019s Work Together"}
          </h2>
          <p className="mt-4 max-w-lg text-muted-foreground">
            {"Looking for someone who brings care, experience, and genuine dedication? I\u2019d love to hear from you."}
          </p>
        </div>

        {/* Contact grid */}
        <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-1000 delay-200 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {contactItems.map((item, i) => (
            <div
              key={item.label}
              className="glass-card group rounded-2xl p-6"
              style={{ transitionDelay: `${300 + i * 80}ms` }}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon className="h-5 w-5" style={{ color: item.color }} />
              </div>
              <p className="font-mono text-[10px] font-medium tracking-[0.25em] text-muted-foreground/50 uppercase">{item.label}</p>
              <p className="mt-1 font-medium text-foreground">{item.value}</p>
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium transition-all hover:gap-2.5"
                  style={{ color: item.color }}
                >
                  {item.linkText}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <a
            href="https://wa.me/966565513212"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#22c55e] px-10 py-4 text-base font-semibold text-[#0b0e14] transition-all hover:shadow-2xl hover:shadow-[#22c55e]/25 animate-glow-gold"
          >
            <MessageCircle className="h-5 w-5" />
            Message on WhatsApp
          </a>
          <div className="flex items-center justify-center gap-2 mt-5">
            <PhFlag className="w-6 h-4" />
            <p className="text-xs text-muted-foreground/40">Mabuhay! Available for immediate start</p>
          </div>
        </div>
      </div>
    </section>
  )
}
