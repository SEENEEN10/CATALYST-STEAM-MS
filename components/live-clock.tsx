"use client"

import { useState, useEffect } from "react"

export function LiveClock() {
  const [time, setTime] = useState<Date | null>(null)

  useEffect(() => {
    setTime(new Date())
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  if (!time) return null

  const phTime = new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(time)

  const saTime = new Intl.DateTimeFormat("en-SA", {
    timeZone: "Asia/Riyadh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(time)

  return (
    <div className="flex items-center gap-6 text-xs font-mono tracking-wider">
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">PH</span>
        <span className="text-[#fcd116] tabular-nums">{phTime}</span>
      </div>
      <div className="w-px h-3 bg-[rgba(255,255,255,0.15)]" />
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">SA</span>
        <span className="text-[#fcd116] tabular-nums">{saTime}</span>
      </div>
    </div>
  )
}
