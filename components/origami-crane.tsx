"use client"

import { useState, useEffect } from "react"

const STEPS = [
  {
    id: 0,
    label: "01 / UNCORRUPTED SQUARE — CLICK TO FOLD",
  },
  {
    id: 1,
    label: "02 / DIAGONAL CREASE — CLICK TO FOLD",
  },
  {
    id: 2,
    label: "03 / FORM FROM CONSTRAINT — CLICK TO UNFOLD",
  },
] as const

export function OrigamiCrane() {
  // Start on the finished crane (step 2) so the hero looks iconic on load; clicking cycles 0 -> 1 -> 2
  const [step, setStep] = useState<number>(2)
  const [inFlight, setInFlight] = useState<boolean>(false)

  useEffect(() => {
    const onTakeoff = () => setInFlight(true)
    window.addEventListener("crane-takeoff", onTakeoff)
    return () => window.removeEventListener("crane-takeoff", onTakeoff)
  }, [])

  const handleFold = () => {
    setInFlight(false)
    setStep((prev) => (prev + 1) % STEPS.length)
  }

  return (
    <button
      type="button"
      onClick={handleFold}
      aria-label={`Interactive origami crane, step ${step + 1} of 3. Click to fold.`}
      className="group flex flex-col items-center justify-center w-full py-6 text-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF3B00]"
    >
      <svg
        id="heroCraneSvg"
        viewBox="0 0 320 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[260px] h-auto transition-transform duration-300 group-hover:scale-[1.02]"
        role="img"
        aria-hidden="true"
      >
        {/* Minimal circular construction guide + crosshair */}
        <g stroke="#0E0E0E" strokeOpacity="0.14" strokeWidth="0.85">
          <circle cx="160" cy="130" r="96" />
          <line x1="48" y1="130" x2="272" y2="130" />
          <line x1="160" y1="18" x2="160" y2="242" />
        </g>

        {/* Subtle center plus mark */}
        <g stroke="#0E0E0E" strokeOpacity="0.4" strokeWidth="0.9">
          <line x1="156" y1="130" x2="164" y2="130" />
          <line x1="160" y1="126" x2="160" y2="134" />
        </g>

        {/* STEP 1: Flat Square Sheet with Crease Guides */}
        <g
          style={{
            opacity: step === 0 ? 1 : 0,
            transform: step === 0 ? "scale(1)" : "scale(0.92)",
            transformOrigin: "160px 130px",
            transition: "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <rect
            x="92"
            y="62"
            width="136"
            height="136"
            fill="#F4F3EE"
            stroke="#0E0E0E"
            strokeWidth="1.65"
          />
          <line x1="92" y1="62" x2="228" y2="198" stroke="#FF3B00" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="228" y1="62" x2="92" y2="198" stroke="#0E0E0E" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="160" cy="130" r="2.6" fill="#FF3B00" />
        </g>

        {/* STEP 2: Folded Diamond / Bird Base */}
        <g
          style={{
            opacity: step === 1 ? 1 : 0,
            transform: step === 1 ? "scale(1)" : "scale(0.92)",
            transformOrigin: "160px 130px",
            transition: "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <polygon
            points="160,42 238,130 160,218 82,130"
            fill="#F4F3EE"
            stroke="#0E0E0E"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <line x1="160" y1="42" x2="160" y2="218" stroke="#0E0E0E" strokeWidth="1.2" />
          <polyline
            points="160,42 238,130 160,154"
            stroke="#FF3B00"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="204" cy="130" r="2.6" fill="#FF3B00" />
        </g>

        {/* STEP 3: Finished Origami Crane (switches to blueprint ghost on takeoff) */}
        <g
          style={{
            opacity: step === 2 ? (inFlight ? 0.18 : 1) : 0,
            strokeDasharray: inFlight ? "4 4" : undefined,
            transform: step === 2 ? "scale(1)" : "scale(0.92)",
            transformOrigin: "160px 130px",
            transition:
              "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <g stroke="#0E0E0E" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
            {/* Beak & Head */}
            <polygon points="48,118 76,96 86,108" fill="#F4F3EE" />
            {/* Neck */}
            <polygon points="76,96 86,108 124,186 106,162" fill="#F4F3EE" />
            {/* Back Wing */}
            <polygon points="122,126 190,52 178,112 126,154" fill="#F4F3EE" />
            {/* Tail */}
            <polygon points="190,156 266,200 202,188" fill="#F4F3EE" />
            {/* Lower Body */}
            <polygon points="124,186 126,154 190,156 202,188 158,176" fill="#F4F3EE" />
            {/* Front Wing */}
            <polygon points="126,154 156,104 256,56 210,144 156,164" fill="#F4F3EE" stroke="none" />
            <polyline points="156,104 126,154 156,164 210,144" fill="none" />
          </g>

          {/* Signal Orange outer wing highlight + accent dot */}
          <polyline
            points="156,104 256,56 210,144"
            stroke="#FF3B00"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="204" cy="134" r="2.6" fill="#FF3B00" />
        </g>
      </svg>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.06em] text-[#4A4945] group-hover:text-[#FF3B00] transition-colors">
        {inFlight
          ? "STATUS: LEFT THE GRID. CURRENTLY FOLLOWING YOUR MOUSE."
          : STEPS[step].label}
      </p>
    </button>
  )
}
