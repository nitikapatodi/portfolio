"use client"

import { useEffect } from "react"

const CRANES = [
  { size: 30, top: "82%", opacity: 0.16, duration: "24s", delay: "-2s", bobDuration: "4.2s" },
  { size: 42, top: "64%", opacity: 0.2, duration: "28s", delay: "-8s", bobDuration: "5.1s" },
  { size: 54, top: "90%", opacity: 0.18, duration: "36s", delay: "-15s", bobDuration: "5.8s" },
  { size: 34, top: "48%", opacity: 0.17, duration: "26s", delay: "-22s", bobDuration: "4.6s" },
  { size: 48, top: "74%", opacity: 0.22, duration: "32s", delay: "-29s", bobDuration: "5.4s" },
  { size: 38, top: "56%", opacity: 0.19, duration: "30s", delay: "-36s", bobDuration: "4.9s" },
]

export function AmbientCranes() {
  useEffect(() => {
    const originalTitle = document.title

    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = "The crane misses you ↗"
      } else {
        document.title = originalTitle
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      document.title = originalTitle
    }
  }, [])

  return (
    <div className="ambient-cranes" aria-hidden="true">
      {CRANES.map((crane, idx) => (
        <div
          key={idx}
          className="ambient-crane"
          style={{
            top: crane.top,
            opacity: crane.opacity,
            animationDuration: crane.duration,
            animationDelay: crane.delay,
          }}
        >
          <div
            className="ambient-crane-bob"
            style={{ animationDuration: crane.bobDuration }}
          >
            <svg
              width={crane.size}
              height={crane.size}
              viewBox="0 0 100 100"
              fill="none"
              stroke="#0E0E0E"
              strokeWidth="1.3"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <polygon points="15,44 26,38 30,42" />
              <polygon points="26,38 40,62 34,68 22,42" />
              <polygon points="40,62 66,54 58,72 34,68" />
              <polygon points="40,62 56,28 60,44" />
              <polygon points="45,54 84,26 66,54" />
              <polygon points="66,54 88,68 58,72" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
}
