"use client"

import type React from "react"

import { useState, useRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react"
import { motion } from "framer-motion"

interface HoverGlowInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string
  glowColor?: string
  glowSize?: number
  glowOpacity?: number
  transitionDuration?: number
  mixBlendMode?: string
  label?: string
}

interface HoverGlowTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string
  glowColor?: string
  glowSize?: number
  glowOpacity?: number
  transitionDuration?: number
  mixBlendMode?: string
  label?: string
}

export function HoverGlowInput({
  className = "",
  glowColor = "#7F5FA7", // Deep lavender
  glowSize = 120,
  glowOpacity = 0.6,
  transitionDuration = 0.3,
  mixBlendMode = "soft-light",
  label,
  id,
  ...inputProps
}: HoverGlowInputProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const inputRef = useRef<HTMLInputElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!inputRef.current) return

    const rect = inputRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-black/70 mb-1">
          {label}
        </label>
      )}
      <motion.div
        className="relative w-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Glow effect layer */}
        <motion.div
          className="absolute pointer-events-none z-10"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isHovered || isFocused ? glowOpacity : 0,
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

        {/* Input */}
        <input
          ref={inputRef}
          className={`w-full bg-white/70 border border-black/10 rounded-md p-3 text-black placeholder:text-black/40 focus:ring-1 focus:ring-black/30 focus:border-black/30 relative z-20 transition-all duration-300 ${className}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          id={id}
          {...inputProps}
        />
      </motion.div>
    </div>
  )
}

export function HoverGlowTextarea({
  className = "",
  glowColor = "#7F5FA7", // Deep lavender
  glowSize = 150,
  glowOpacity = 0.6,
  transitionDuration = 0.3,
  mixBlendMode = "soft-light",
  label,
  id,
  rows = 4,
  ...textareaProps
}: HoverGlowTextareaProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!textareaRef.current) return

    const rect = textareaRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-black/70 mb-1">
          {label}
        </label>
      )}
      <motion.div
        className="relative w-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Glow effect layer */}
        <motion.div
          className="absolute pointer-events-none z-10"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isHovered || isFocused ? glowOpacity : 0,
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

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          className={`w-full bg-white/70 border border-black/10 rounded-md p-3 text-black placeholder:text-black/40 focus:ring-1 focus:ring-black/30 focus:border-black/30 relative z-20 transition-all duration-300 ${className}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          id={id}
          rows={rows}
          {...textareaProps}
        />
      </motion.div>
    </div>
  )
}
