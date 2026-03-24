import { PhFlag } from "./ph-flag"

export function Footer() {
  return (
    <footer className="relative px-6 py-10">
      {/* Philippine flag colored line */}
      <div className="flex h-0.5 mb-10">
        <div className="flex-1 bg-[#0038a8]" />
        <div className="flex-1 bg-[#fcd116]" />
        <div className="flex-1 bg-[#ce1126]" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <PhFlag className="w-8 h-5" />
          <p className="font-mono text-xs text-muted-foreground/40">
            {"\u00A9"} {new Date().getFullYear()} Dani. All rights reserved.
          </p>
        </div>
        <p className="text-xs text-muted-foreground/30 italic">
          Dedicated to Service, Driven by Care. Mabuhay!
        </p>
      </div>
    </footer>
  )
}
