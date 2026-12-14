"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

export function OrigamiCursor() {
  const pathname = usePathname()
  const craneRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!finePointer || reducedMotion) return

    setEnabled(true)

    const isHome = pathname === "/"
    const mouse = { x: -100, y: -100 }
    const crane = { x: -100, y: -100 }
    let angle = 0
    let rafId = 0
    let takeoffStarted = !isHome
    let takingOff = false
    let takeoffStartTime = 0
    let startX = 0
    let startY = 0
    let startScale = 1
    const TAKEOFF_DURATION = 650

    // On non-home pages, hide OS cursor immediately
    if (!isHome) {
      document.documentElement.classList.add("origami-cursor-active")
    }

    const animateCrane = () => {
      const dx = mouse.x - crane.x
      const dy = mouse.y - crane.y

      crane.x += dx * 0.35
      crane.y += dy * 0.35

      const targetAngle = Math.max(-24, Math.min(24, dx * 0.85))
      angle += (targetAngle - angle) * 0.2

      if (craneRef.current) {
        craneRef.current.style.transform = `translate3d(${crane.x}px, ${crane.y}px, 0) rotate(${angle.toFixed(2)}deg) scale(1)`
      }

      rafId = requestAnimationFrame(animateCrane)
    }

    const animateTakeoff = (now: number) => {
      const elapsed = now - takeoffStartTime
      const t = Math.min(1, elapsed / TAKEOFF_DURATION)
      // Cubic ease-out
      const ease = 1 - Math.pow(1 - t, 3)

      const curX = startX + (mouse.x - startX) * ease
      const curY = startY + (mouse.y - startY) * ease - 45 * Math.sin(t * Math.PI)
      const curScale = startScale + (1 - startScale) * ease
      const bank = Math.max(-28, Math.min(28, (mouse.x - startX) * 0.06)) * (1 - ease * 0.7)

      if (craneRef.current) {
        craneRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) rotate(${bank.toFixed(2)}deg) scale(${curScale.toFixed(3)})`
      }

      if (t < 1) {
        rafId = requestAnimationFrame(animateTakeoff)
      } else {
        takingOff = false
        crane.x = mouse.x
        crane.y = mouse.y
        rafId = requestAnimationFrame(animateCrane)
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      const target = e.target as HTMLElement | null
      const interactive = Boolean(target?.closest("a, button, .monograph-row"))
      setHovered(interactive)

      if (!takeoffStarted) {
        takeoffStarted = true
        const heroSvg = document.getElementById("heroCraneSvg")

        if (heroSvg) {
          const rect = heroSvg.getBoundingClientRect()
          startX = rect.left + rect.width / 2
          startY = rect.top + rect.height / 2
          startScale = Math.max(1, rect.width / 34)
          takingOff = true
          takeoffStartTime = performance.now()

          // Switch Hero crane to architectural blueprint ghost + update caption
          window.dispatchEvent(new Event("crane-takeoff"))
          document.documentElement.classList.add("origami-cursor-active")
          setVisible(true)
          rafId = requestAnimationFrame(animateTakeoff)
          return
        } else {
          document.documentElement.classList.add("origami-cursor-active")
          crane.x = mouse.x
          crane.y = mouse.y
          setVisible(true)
          rafId = requestAnimationFrame(animateCrane)
          return
        }
      }

      if (!takingOff && !visible) {
        setVisible(true)
      }
    }

    const onMouseLeave = () => {
      if (!takingOff) setVisible(false)
    }

    const onMouseEnter = () => {
      if (takeoffStarted) setVisible(true)
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)
    document.addEventListener("mouseenter", onMouseEnter)

    if (!isHome) {
      rafId = requestAnimationFrame(animateCrane)
    }

    return () => {
      document.documentElement.classList.remove("origami-cursor-active")
      window.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseleave", onMouseLeave)
      document.removeEventListener("mouseenter", onMouseEnter)
      cancelAnimationFrame(rafId)
    }
  }, [pathname])

  if (!enabled) return null

  return (
    <div
      id="cursorCrane"
      ref={craneRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[9999] pointer-events-none transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 100 100"
        fill="none"
        stroke={hovered ? "#FF3B00" : "#0E0E0E"}
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
        className={`-translate-x-[6px] -translate-y-[15px] transition-transform duration-200 ${
          hovered ? "scale-125" : "scale-100"
        }`}
      >
        <polygon points="15,44 26,38 30,42" fill="#F4F3EE" />
        <polygon points="26,38 40,62 34,68 22,42" fill="#F4F3EE" />
        <polygon points="40,62 66,54 58,72 34,68" fill="#F4F3EE" />
        <polygon points="40,62 56,28 60,44" fill="#F4F3EE" />
        <polygon points="45,54 84,26 66,54" fill="#F4F3EE" stroke="#FF3B00" strokeWidth="2.8" />
        <polygon points="66,54 88,68 58,72" fill="#F4F3EE" />
      </svg>
    </div>
  )
}
