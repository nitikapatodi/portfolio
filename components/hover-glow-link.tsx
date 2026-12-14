"use client"

import type React from "react"

import { useState, useRef, type ReactNode } from "react"
import Link, { type LinkProps } from "next/link"
import { motion } from "framer-motion"

interface HoverGlowLinkProps extends LinkProps {
  children: ReactNode
  className?: string
  glowColor?: string
  glowSize?: number
  glowOpacity?: number
  transitionDuration?: number
  mixBlendMode?: string
}

export function HoverGlowLink({
  children,
  className = "",
  glowColor = "#E6FF33", // Changed to neon lemon
  glowSize = 80,
  glowOpacity = 0.3, // Reduced opacity
  transitionDuration = 0.3,
  mixBlendMode = "soft-light",
  ...linkProps
}: HoverGlowLinkProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const linkRef = useRef<HTMLAnchorElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!linkRef.current) return

    const rect = linkRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <Link
      {...linkProps}
      ref={linkRef}
      className={`relative inline-block overflow-hidden ${className}`}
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
      <span className="relative z-20">{children}</span>
    </Link>
  )
}
