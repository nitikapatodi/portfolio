"use client"

import type React from "react"

import { useState, useRef, type ReactNode } from "react"
import { motion } from "framer-motion"

interface HoverGlowEffectProps {
  children: ReactNode
  className?: string
  glowColor?: string
  glowSize?: number
  glowOpacity?: number
  transitionDuration?: number
  mixBlendMode?: string
}

export function HoverGlowEffect({
  children,
  className = "",
  glowColor = "#E6FF33", // Changed to neon lemon
  glowSize = 150,
  glowOpacity = 0.3, // Reduced opacity
  transitionDuration = 0.3,
  mixBlendMode = "soft-light",
}: HoverGlowEffectProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Glow effect layer */}
      <motion.div
        className="absolute pointer-events-none z-10"
        initial={{ opacity: 0 }}
        animate={{
          opacity: isHovered ? glowOpacity : 0,
          x: mousePosition.x - glowSize / 2,
          y: mousePosition.y - glowSize / 2,
        }}
        transition={{
          duration: transitionDuration,
          ease: [0.22, 1, 0.36, 1], // Custom bezier curve for smoother transition
          opacity: { duration: transitionDuration * 1.2 }, // Slightly longer fade for smoother appearance
        }}
        style={{
          width: glowSize,
          height: glowSize,
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(255,255,255,0) 75%)`,
          mixBlendMode: mixBlendMode as any,
          filter: "blur(8px)", // Add slight blur for softer edges
        }}
      />

      {/* Content */}
      <div className="relative z-20">{children}</div>
    </motion.div>
  )
}
