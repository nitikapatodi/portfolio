"use client"

import { useEffect, useRef } from "react"

interface ScrollingTextBandProps {
  className?: string
}

const CLIENTS = [
  "RIPPLE",
  "PAYPALxGOOGLE",
  "IRIS WORLDWIDE",
  "PAYPALxVALERO",
  "OKHAI",
  "TYPECON",
]

export function ScrollingTextBand({ className = "" }: ScrollingTextBandProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  // Subtle scroll-velocity nudge on the marquee playback rate
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) return

    let lastY = window.scrollY
    let resetTimer: ReturnType<typeof setTimeout> | null = null

    const onScroll = () => {
      const currentY = window.scrollY
      const delta = Math.abs(currentY - lastY)
      lastY = currentY

      const anim = trackRef.current?.getAnimations?.()[0]
      if (anim) {
        const boost = Math.min(2.6, 1 + delta * 0.03)
        anim.playbackRate = boost

        if (resetTimer) clearTimeout(resetTimer)
        resetTimer = setTimeout(() => {
          if (anim) anim.playbackRate = 1
        }, 160)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (resetTimer) clearTimeout(resetTimer)
    }
  }, [])

  const renderSequence = (keyPrefix: string) =>
    CLIENTS.map((client, idx) => (
      <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center">
        <span className="font-mono font-normal text-[12px] tracking-[0.12em] uppercase text-[#0E0E0E]">
          {client}
        </span>
        <span
          className="mx-7 inline-block w-[4px] h-[4px] bg-[#FF3B00] shrink-0"
          aria-hidden="true"
        />
      </span>
    ))

  return (
    <div
      className={`client-marquee-wrap w-full overflow-hidden py-5 bg-transparent border-y border-[var(--line)] ${className}`}
      aria-label="Selected clients"
    >
      <div ref={trackRef} className="client-marquee-track whitespace-nowrap">
        <div className="flex items-center shrink-0">
          {renderSequence("a")}
          {renderSequence("b")}
        </div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderSequence("c")}
          {renderSequence("d")}
        </div>
      </div>
    </div>
  )
}
