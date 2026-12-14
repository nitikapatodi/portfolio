"use client"

import { useEffect, useState } from "react"

export function ElegantCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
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

  // Don't render on touch devices
  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) {
      setVisible(false)
    }
  }, [])

  // Cursor size based on state
  const cursorSize = hovered ? 40 : 20
  const cursorScale = clicked ? 0.8 : 1

  return (
    <>
      {/* Hide the default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Main cursor dot */}
      <div
        className={`fixed pointer-events-none z-[9999] rounded-full transition-all duration-200 ease-out bg-black ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          left: position.x - cursorSize / 2,
          top: position.y - cursorSize / 2,
          width: cursorSize,
          height: cursorSize,
          transform: `scale(${cursorScale})`,
        }}
      />

      {/* Subtle trailing dot */}
      <div
        className={`fixed pointer-events-none z-[9998] rounded-full transition-all duration-300 ease-out bg-black ${
          visible ? "opacity-30" : "opacity-0"
        }`}
        style={{
          left: position.x - 4,
          top: position.y - 4,
          width: 8,
          height: 8,
        }}
      />
    </>
  )
}
