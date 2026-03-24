"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { PhFlag } from "./ph-flag"

const roles = [
  "Caregiver",
  "Hospitality Professional",
  "Educator",
  "Administrator",
  "Retail Specialist",
  "F&B Expert",
  "Team Leader",
]

const marqueeItems = [
  "MABUHAY",
  "RESILIENCE",
  "BAYANIHAN",
  "DEDICATION",
  "14+ YEARS",
  "4 COUNTRIES",
  "EXCELLENCE",
  "ADAPTABLE",
  "PASSIONATE",
  "PROFESSIONAL",
]

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [imageIdx, setImageIdx] = useState(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>()

  const images = ["/images/hero-ph.jpg", "/images/manila-skyline.jpg", "/images/ph-beach.jpg"]

  useEffect(() => {
    const currentRole = roles[roleIndex]
    if (!isDeleting && text === currentRole) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && text === "") {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      const speed = isDeleting ? 40 : 80
      timeoutRef.current = setTimeout(() => {
        setText(isDeleting ? currentRole.substring(0, text.length - 1) : currentRole.substring(0, text.length + 1))
      }, speed)
    }
    return () => clearTimeout(timeoutRef.current)
  }, [text, isDeleting, roleIndex])

  useEffect(() => {
    const interval = setInterval(() => setImageIdx((prev) => (prev + 1) % images.length), 6000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {images.map((src, i) => (
        <div key={src} className={`absolute inset-0 transition-opacity duration-[2000ms] ${i === imageIdx ? "opacity-100" : "opacity-0"}`}>
          <Image src={src} alt="" fill className="object-cover animate-kenburns" priority={i === 0} />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e14]/80 via-[#0b0e14]/60 to-[#0b0e14]" />

      <div className="absolute top-20 left-10 w-72 h-72 bg-[#0038a8] rounded-full opacity-15 blur-[100px] animate-float" />
      <div className="absolute bottom-40 right-10 w-80 h-80 bg-[#ce1126] rounded-full opacity-10 blur-[120px] animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#fcd116] rounded-full opacity-[0.06] blur-[150px] animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="animate-fade-in-up flex items-center justify-center gap-3 mb-8">
          <div className="glass rounded-full px-5 py-2.5 flex items-center gap-3">
            <PhFlag className="w-8 h-5" />
            <span className="text-sm font-medium text-[#fcd116] tracking-wider uppercase">Proudly Filipino</span>
            <div className="live-dot" />
          </div>
        </div>

        <h1 className="animate-fade-in-up font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-6" style={{ animationDelay: "0.15s" }}>
          <span className="text-foreground">D</span>
          <span className="text-[#0038a8]">A</span>
          <span className="text-foreground">N</span>
          <span className="text-[#ce1126]">I</span>
        </h1>

        <div className="animate-fade-in-up h-10 md:h-12 flex items-center justify-center mb-8" style={{ animationDelay: "0.3s" }}>
          <span className="font-serif text-xl md:text-3xl font-light text-[#fcd116]">{text}</span>
          <span className="ml-1 w-0.5 h-6 md:h-8 bg-[#fcd116] animate-blink inline-block" />
        </div>

        <p className="animate-fade-in-up text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed" style={{ animationDelay: "0.45s" }}>
          {"14+ years of professional excellence across 4 countries. Open to new opportunities and ready for the next chapter."}
        </p>

        <div className="animate-fade-in-up flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: "0.6s" }}>
          <a href="#contact" className="px-8 py-4 rounded-xl font-semibold text-sm tracking-wider uppercase bg-[#fcd116] text-[#0b0e14] hover:shadow-[0_0_40px_rgba(252,209,22,0.3)] transition-all duration-300">
            Get in Touch
          </a>
          <a href="#journey" className="px-8 py-4 rounded-xl font-semibold text-sm tracking-wider uppercase glass text-foreground hover:bg-[rgba(255,255,255,0.08)] transition-all duration-300">
            Explore My Journey
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(11,14,20,0.8)] backdrop-blur-sm overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="mx-6 text-xs font-bold tracking-[0.25em] text-muted-foreground flex items-center gap-4">
              {item}
              <span className="w-1.5 h-1.5 rounded-full bg-[#fcd116] opacity-50" />
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 animate-scroll">
        <div className="w-5 h-8 rounded-full border-2 border-[rgba(255,255,255,0.2)] flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-[#fcd116]" />
        </div>
      </div>
    </section>
  )
}
