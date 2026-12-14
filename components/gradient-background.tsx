"use client"

import { useEffect, useRef } from "react"
import { useScroll } from "framer-motion"

interface GradientBackgroundProps {
  isDark?: boolean
}

export function GradientBackground({ isDark = false }: GradientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { scrollY } = useScroll()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let targetMouseX = window.innerWidth / 2
    let targetMouseY = window.innerHeight / 2
    let scrollOffset = 0

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX
      targetMouseY = e.clientY
    }

    const handleScroll = () => {
      scrollOffset = window.scrollY
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight * 4 // Make canvas taller to cover entire website
    }

    const createScrollingGradient = (time: number) => {
      // Smooth mouse movement with easing
      mouseX += (targetMouseX - mouseX) * 0.02
      mouseY += (targetMouseY - mouseY) * 0.02

      // Create animated scroll-based gradient positions
      const scrollFactor = scrollOffset * 0.0005
      const timeFactor = time * 0.0001

      // Primary radial gradient that follows mouse and scroll - lighter grays
      const gradientX = mouseX / window.innerWidth + Math.sin(timeFactor) * 0.1
      const gradientY = mouseY / window.innerHeight + scrollFactor + Math.cos(timeFactor * 0.8) * 0.05

      const primaryGradient = ctx.createRadialGradient(
        canvas.width * gradientX,
        canvas.height * gradientY * 0.25,
        0,
        canvas.width * gradientX,
        canvas.height * gradientY * 0.25,
        canvas.width * 0.8,
      )

      primaryGradient.addColorStop(0, "rgba(255, 255, 255, 1)") // Pure white center
      primaryGradient.addColorStop(0.15, "rgba(250, 250, 250, 0.98)") // Very light gray
      primaryGradient.addColorStop(0.3, "rgba(235, 235, 235, 0.95)") // Light gray
      primaryGradient.addColorStop(0.45, "rgba(200, 200, 200, 0.9)") // Medium-light gray
      primaryGradient.addColorStop(0.6, "rgba(150, 150, 150, 0.85)") // Medium gray
      primaryGradient.addColorStop(0.75, "rgba(100, 100, 100, 0.8)") // Dark gray
      primaryGradient.addColorStop(0.9, "rgba(60, 60, 60, 0.85)") // Very dark gray
      primaryGradient.addColorStop(1, "rgba(20, 20, 20, 0.9)") // Deep black

      // Secondary animated gradient for depth - lighter colors
      const secondaryGradient = ctx.createLinearGradient(
        0,
        -scrollOffset * 0.3,
        canvas.width,
        canvas.height + scrollOffset * 0.2,
      )

      secondaryGradient.addColorStop(0, `rgba(255, 255, 255, ${0.1 + Math.sin(timeFactor) * 0.05})`)
      secondaryGradient.addColorStop(0.3, `rgba(220, 220, 220, ${0.05 + Math.cos(timeFactor * 1.2) * 0.03})`)
      secondaryGradient.addColorStop(0.7, `rgba(130, 130, 130, ${0.03 + Math.sin(timeFactor * 0.8) * 0.02})`)
      secondaryGradient.addColorStop(1, `rgba(30, 30, 30, ${0.15 + Math.cos(timeFactor * 0.6) * 0.05})`)

      // Tertiary scrolling gradient for movement - lighter colors
      const tertiaryGradient = ctx.createLinearGradient(
        Math.sin(timeFactor * 0.5) * canvas.width * 0.1,
        scrollOffset * 0.1,
        canvas.width + Math.cos(timeFactor * 0.3) * canvas.width * 0.1,
        canvas.height - scrollOffset * 0.1,
      )

      tertiaryGradient.addColorStop(0, "rgba(245, 245, 245, 0.08)") // was 240
      tertiaryGradient.addColorStop(0.5, "rgba(160, 160, 160, 0.04)") // was 128
      tertiaryGradient.addColorStop(1, "rgba(50, 50, 50, 0.08)") // was 20

      return { primaryGradient, secondaryGradient, tertiaryGradient }
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const { primaryGradient, secondaryGradient, tertiaryGradient } = createScrollingGradient(time)

      // Fill with primary gradient
      ctx.fillStyle = primaryGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add secondary gradient for depth
      ctx.fillStyle = secondaryGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add tertiary gradient for movement
      ctx.fillStyle = tertiaryGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add animated vignette effect - lighter colors
      const vignette = ctx.createRadialGradient(
        canvas.width / 2 + Math.sin(time * 0.0001) * 50,
        canvas.height / 8 + scrollOffset * 0.05,
        0,
        canvas.width / 2,
        canvas.height / 8,
        canvas.width * 0.9,
      )

      vignette.addColorStop(0.6, "rgba(30, 30, 30, 0)") // was 0
      vignette.addColorStop(0.8, `rgba(30, 30, 30, ${0.1 + Math.sin(time * 0.0002) * 0.05})`) // was 0
      vignette.addColorStop(1, `rgba(30, 30, 30, ${0.4 + Math.cos(time * 0.0001) * 0.1})`) // was 0

      ctx.fillStyle = vignette
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add sophisticated animated texture
      addAnimatedTexture(ctx, canvas.width, canvas.height, time)
    }

    const addAnimatedTexture = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
      // Create sophisticated animated noise texture
      const visibleHeight = Math.min(height, window.innerHeight * 2)
      const imageData = ctx.getImageData(0, 0, width, visibleHeight)
      const data = imageData.data

      // Animated noise pattern
      const noiseOffset = time * 0.001

      for (let i = 0; i < data.length; i += 48) {
        const x = (i / 4) % width
        const y = Math.floor(i / 4 / width)

        // Create animated noise based on position and time
        const noise = (Math.sin(x * 0.01 + noiseOffset) + Math.cos(y * 0.01 + noiseOffset * 0.8)) * 2
        const scrollNoise = Math.sin((y + scrollOffset * 0.1) * 0.005 + time * 0.0005) * 1.5
        const combinedNoise = (noise + scrollNoise) * 0.5

        const intensity = 0.4 + Math.sin(time * 0.0003 + x * 0.001) * 0.2

        data[i] = Math.min(255, Math.max(0, data[i] + combinedNoise * intensity))
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + combinedNoise * intensity))
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + combinedNoise * intensity))
      }

      ctx.putImageData(imageData, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("scroll", handleScroll)

    // Start animation
    const startTime = Date.now()
    const animateWithTime = () => {
      animate(Date.now() - startTime)
    }
    animateWithTime()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isDark])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0" style={{ height: "400vh" }} />
}
