"use client"

import { useState, useEffect } from "react"
import { PhFlag } from "./ph-flag"
import { LiveClock } from "./live-clock"

const links = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Experience", href: "#experience" },
  { label: "Strengths", href: "#strengths" },
  { label: "Opportunities", href: "#opportunities" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = links.map((l) => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "glass py-2 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 md:px-8">
        <a href="#" className="flex items-center gap-3 group">
          <PhFlag className="w-10 h-7 transition-transform duration-300 group-hover:scale-110" />
          <span className="font-serif text-xl font-bold tracking-tight text-foreground">
            DANI
          </span>
          <div className="live-dot ml-1" />
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 rounded-lg ${
                active === l.href.slice(1)
                  ? "text-[#fcd116]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
              {active === l.href.slice(1) && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#fcd116] rounded-full" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:block">
            <LiveClock />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="glass mx-4 mt-2 rounded-xl p-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                active === l.href.slice(1)
                  ? "bg-[rgba(252,209,22,0.1)] text-[#fcd116]"
                  : "text-muted-foreground hover:text-foreground hover:bg-[rgba(255,255,255,0.04)]"
              }`}
            >
              {l.label}
            </a>
          ))}
          <div className="mt-2 pt-2 border-t border-[rgba(255,255,255,0.06)]">
            <LiveClock />
          </div>
        </div>
      </div>
    </nav>
  )
}
