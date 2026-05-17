"use client"

import { useRef } from "react"
import Nav from "./Nav"
import TextCursorProximity from "@/components/ui/text-cursor-proximity"
import { Triangle, Square, Circle, Hexagon } from "lucide-react"

const ACCENT_FROM = "#EFEAE3"  // bone
const ACCENT_TO = "#B07E5A"    // warm clay

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  const proximityStyles = {
    transform: { from: "scale(1)", to: "scale(1.18)" },
    color: { from: ACCENT_FROM, to: ACCENT_TO },
  } as const

  return (
    <section
      ref={containerRef}
      className="relative h-[100vh] min-h-[680px] w-full overflow-hidden bg-ink text-bone cursor-crosshair"
    >
      <Nav />

      <img
        src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=2000&q=85"
        alt="A still-life living room with low linen sofa and travertine table"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/55 to-ink" />

      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col">
        <div className="flex-1 flex items-end pb-20 md:pb-28">
          <div>
            <p className="eyebrow text-bone/60 mb-8">
              — A residential & architectural studio
            </p>
            <h1 className="font-display font-light leading-[0.88] tracking-tight">
              <TextCursorProximity
                label="ANORA"
                className="block text-[18vw] md:text-[12vw] will-change-transform uppercase"
                styles={proximityStyles}
                falloff="gaussian"
                radius={180}
                containerRef={containerRef}
              />
              <TextCursorProximity
                label="ARCHITECTURES"
                className="block text-[8.4vw] md:text-[5.6vw] will-change-transform uppercase italic font-extralight tracking-[-0.01em]"
                styles={proximityStyles}
                falloff="gaussian"
                radius={140}
                containerRef={containerRef}
              />
            </h1>
          </div>
        </div>

        <div className="border-t border-bone/15 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-[11px] uppercase tracking-widest text-bone/70">
          <div>
            <span className="block text-bone/40 mb-1">01 / Established</span>
            London · 2014
          </div>
          <div>
            <span className="block text-bone/40 mb-1">02 / Practice</span>
            Residential & Hospitality
          </div>
          <div>
            <span className="block text-bone/40 mb-1">03 / Recognition</span>
            Dezeen · Wallpaper*
          </div>
          <div>
            <span className="block text-bone/40 mb-1">04 / Status</span>
            Accepting commissions
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-0 right-0 z-10 px-6 md:px-10 flex justify-between text-bone/40">
        <Triangle size={14} strokeWidth={1} />
        <Square size={14} strokeWidth={1} />
        <Circle size={14} strokeWidth={1} />
        <Hexagon size={14} strokeWidth={1} />
      </div>
    </section>
  )
}
