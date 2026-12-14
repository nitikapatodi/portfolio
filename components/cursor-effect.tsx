"use client"

import { useEffect, useState } from "react"

export function CursorEffect() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [linkHovered, setLinkHovered] = useState(false)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }

    const handleMouseDown = () => setClicked(true)
    const handleMouseUp = () => setClicked(false)

    const handleLinkHoverStart = () => setLinkHovered(true)
    const handleLinkHoverEnd = () => setLinkHovered(false)

    window.addEventListener("mousemove", updatePosition)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    window.addEventListener("mouseleave", () => setVisible(false))
    window.addEventListener("mouseenter", () => setVisible(true))

    // Add event listeners to all links and buttons
    const links = document.querySelectorAll("a, button")
    links.forEach((link) => {
      link.addEventListener("mouseenter", handleLinkHoverStart)
      link.addEventListener("mouseleave", handleLinkHoverEnd)
    })

    return () => {
      window.removeEventListener("mousemove", updatePosition)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      window.removeEventListener("mouseleave", () => setVisible(false))
      window.removeEventListener("mouseenter", () => setVisible(true))

      links.forEach((link) => {
        link.removeEventListener("mouseenter", handleLinkHoverStart)
        link.removeEventListener("mouseleave", handleLinkHoverEnd)
      })
    }
  }, [])

  useEffect(() => {
    // Add event listeners to all links and buttons after component mounts and DOM is ready
    const handleLinkHoverStart = () => setLinkHovered(true)
    const handleLinkHoverEnd = () => setLinkHovered(false)

    const refreshLinkListeners = () => {
      const links = document.querySelectorAll("a, button, .hover-trigger")
      links.forEach((link) => {
        link.addEventListener("mouseenter", handleLinkHoverStart)
        link.addEventListener("mouseleave", handleLinkHoverEnd)
      })
    }

    refreshLinkListeners()
    // Refresh listeners after a short delay to ensure all DOM elements are loaded
    const timeoutId = setTimeout(refreshLinkListeners, 1000)
    // Refresh listeners again after more content might have loaded
    const secondTimeoutId = setTimeout(refreshLinkListeners, 3000)

    return () => {
      clearTimeout(timeoutId)
      clearTimeout(secondTimeoutId)
      const links = document.querySelectorAll("a, button, .hover-trigger")
      links.forEach((link) => {
        link.removeEventListener("mouseenter", handleLinkHoverStart)
        link.removeEventListener("mouseleave", handleLinkHoverEnd)
      })
    }
  }, [])

  const cursorSize = linkHovered ? 70 : 35
  const cursorScale = clicked ? 0.8 : 1
  const cursorColor = linkHovered ? "rgba(216, 167, 177, 0.7)" : "rgba(255, 255, 255, 0.5)"
  const pulseAnimation = linkHovered ? "animate-pulse-subtle" : ""

  return (
    <div
      className={`fixed pointer-events-none z-50 rounded-full transition-transform duration-150 mix-blend-difference ${visible ? "opacity-100" : "opacity-0"} ${pulseAnimation}`}
      style={{
        width: `${cursorSize}px`,
        height: `${cursorSize}px`,
        transform: `translate(${position.x - cursorSize / 2}px, ${position.y - cursorSize / 2}px) scale(${cursorScale})`,
        backgroundColor: cursorColor,
        boxShadow: `0 0 20px 5px ${cursorColor}`,
        transition: "width 0.2s, height 0.2s, transform 0.1s, background-color 0.2s, box-shadow 0.2s",
      }}
    />
  )
}
