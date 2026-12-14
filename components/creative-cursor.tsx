"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function CreativeCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [trailPositions, setTrailPositions] = useState<{ x: number; y: number }[]>([])

  // Updated colors to neon lemon theme
  const primaryColor = "#CCFF00" // Bright neon lemon
  const secondaryColor = "#E6FF33" // Lighter neon lemon

  useEffect(() => {
    // Don't render on touch devices
    if (typeof window !== "undefined" && "ontouchstart" in window) {
      return
    }

    const updatePosition = (e: MouseEvent) => {
      const newPosition = { x: e.clientX, y: e.clientY }
      setPosition(newPosition)

      // Update trail positions with a delay
      setTrailPositions((prev) => {
        const updated = [newPosition, ...prev.slice(0, 8)]
        return updated
      })

      if (!visible) setVisible(true)
    }

    const handleMouseDown = () => setClicked(true)
    const handleMouseUp = () => setClicked(false)

    const handleMouseEnter = () => setVisible(true)
    const handleMouseLeave = () => setVisible(false)

    // Track interactive elements for hover state
    const handleElementMouseEnter = () => setHovered(true)
    const handleElementMouseLeave = () => setHovered(false)

    window.addEventListener("mousemove", updatePosition)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    window.addEventListener("mouseenter", handleMouseEnter)
    window.addEventListener("mouseleave", handleMouseLeave)

    // Add event listeners to all interactive elements
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll("a, button, input, textarea, select, [role='button']")
      interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", handleElementMouseEnter)
        element.addEventListener("mouseleave", handleElementMouseLeave)
      })
    }

    // Initial setup
    addHoverListeners()

    // Setup again after a delay to catch dynamically loaded elements
    const timeoutId = setTimeout(addHoverListeners, 1000)
    const secondTimeoutId = setTimeout(addHoverListeners, 3000)

    return () => {
      window.removeEventListener("mousemove", updatePosition)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      window.removeEventListener("mouseenter", handleMouseEnter)
      window.removeEventListener("mouseleave", handleMouseLeave)

      const interactiveElements = document.querySelectorAll("a, button, input, textarea, select, [role='button']")
      interactiveElements.forEach((element) => {
        element.removeEventListener("mouseenter", handleElementMouseEnter)
        element.removeEventListener("mouseleave", handleElementMouseLeave)
      })

      clearTimeout(timeoutId)
      clearTimeout(secondTimeoutId)
    }
  }, [visible])

  // Don't render on server or touch devices
  if (typeof window === "undefined" || (typeof window !== "undefined" && "ontouchstart" in window)) {
    return null
  }

  return (
    <>
      {/* Hide the default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Trail dots */}
      {trailPositions.map((pos, index) => (
        <motion.div
          key={index}
          className="fixed pointer-events-none z-[9998]"
          style={{
            position: "fixed",
            left: pos.x,
            top: pos.y,
            opacity: visible ? 0.45 - index * 0.05 : 0,
            scale: 1 - index * 0.08,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: visible ? 0.45 - index * 0.05 : 0,
            x: -index * 3,
            y: -index * 3,
          }}
          transition={{ duration: 0.18 }}
        >
          <div
            className="rounded-full"
            style={{
              width: 20,
              height: 20,
              backgroundColor: secondaryColor,
              transform: `translate(-50%, -50%)`,
              boxShadow: `0 0 10px ${secondaryColor}60`,
            }}
          />
        </motion.div>
      ))}

      {/* Main cursor - outer ring */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: position.x,
          y: position.y,
          scale: clicked ? 0.65 : hovered ? 1.35 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 240,
          damping: 18,
          mass: 0.25,
        }}
      >
        <motion.div
          className="rounded-full border-5"
          style={{
            width: hovered ? 140 : 120,
            height: hovered ? 140 : 120,
            borderColor: primaryColor,
            backgroundColor: "transparent",
            borderWidth: "5px",
            transform: "translate(-50%, -50%)",
            boxShadow: `0 0 30px ${primaryColor}30, inset 0 0 20px ${primaryColor}10`,
          }}
          animate={{
            width: hovered ? 140 : 120,
            height: hovered ? 140 : 120,
            borderColor: clicked ? secondaryColor : primaryColor,
          }}
          transition={{ duration: 0.35 }}
        />
      </motion.div>

      {/* Main cursor - inner dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: position.x,
          y: position.y,
          scale: clicked ? 1.5 : hovered ? 0.3 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          mass: 0.4,
        }}
      >
        <motion.div
          className="rounded-full"
          style={{
            width: 36,
            height: 36,
            backgroundColor: primaryColor,
            transform: "translate(-50%, -50%)",
            boxShadow: `0 0 25px ${primaryColor}50, 0 0 50px ${primaryColor}20`,
          }}
          animate={{
            backgroundColor: clicked ? secondaryColor : primaryColor,
          }}
          transition={{ duration: 0.35 }}
        />
      </motion.div>

      {/* Hover indicator for interactive elements */}
      {hovered && (
        <motion.div
          className="fixed pointer-events-none z-[9997]"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: 0.08,
            scale: 1,
            x: position.x,
            y: position.y,
          }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="rounded-full"
            style={{
              width: 200,
              height: 200,
              backgroundColor: primaryColor,
              transform: "translate(-50%, -50%)",
              mixBlendMode: "multiply",
              opacity: 0.1,
            }}
          />
        </motion.div>
      )}

      {/* Primary glow effect for maximum visibility */}
      <motion.div
        className="fixed pointer-events-none z-[9996]"
        animate={{
          x: position.x,
          y: position.y,
          opacity: visible ? 0.12 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 160,
          damping: 22,
        }}
      >
        <div
          className="rounded-full"
          style={{
            width: 240,
            height: 240,
            background: `radial-gradient(circle, ${primaryColor} 0%, transparent 70%)`,
            transform: "translate(-50%, -50%)",
            filter: "blur(30px)",
          }}
        />
      </motion.div>

      {/* Secondary glow for ultra visibility */}
      <motion.div
        className="fixed pointer-events-none z-[9995]"
        animate={{
          x: position.x,
          y: position.y,
          opacity: visible ? 0.06 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 28,
        }}
      >
        <div
          className="rounded-full"
          style={{
            width: 300,
            height: 300,
            background: `radial-gradient(circle, ${primaryColor} 0%, transparent 80%)`,
            transform: "translate(-50%, -50%)",
            filter: "blur(45px)",
          }}
        />
      </motion.div>

      {/* Outer ambient glow */}
      <motion.div
        className="fixed pointer-events-none z-[9994]"
        animate={{
          x: position.x,
          y: position.y,
          opacity: visible ? 0.03 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 35,
        }}
      >
        <div
          className="rounded-full"
          style={{
            width: 380,
            height: 380,
            background: `radial-gradient(circle, ${primaryColor} 0%, transparent 85%)`,
            transform: "translate(-50%, -50%)",
            filter: "blur(60px)",
          }}
        />
      </motion.div>
    </>
  )
}
