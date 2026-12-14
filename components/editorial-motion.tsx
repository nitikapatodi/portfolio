"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

export function HairlineRule({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`hairline-draw ${visible ? "is-visible" : ""} ${className}`}
    />
  )
}

export function MaskedReveal({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={ref} className={`mask-reveal ${className}`}>
      <span className={`mask-reveal-inner ${visible ? "is-visible" : ""}`}>{children}</span>
    </span>
  )
}

export function RollText({ children }: { children: ReactNode }) {
  return (
    <span className="roll-text">
      <span className="roll-text-primary">{children}</span>
      <span className="roll-text-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  )
}
