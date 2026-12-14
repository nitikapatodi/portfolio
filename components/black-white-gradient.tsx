"use client"

import { useEffect, useRef } from "react"

export function BlackWhiteGradient() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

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

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX
      targetMouseY = e.clientY
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight * 2 // Make canvas taller to cover scrolling
    }

    const createGradient = () => {
      // Smooth mouse movement with easing
      mouseX += (targetMouseX - mouseX) * 0.02
      mouseY += (targetMouseY - mouseY) * 0.02

      // Create multiple gradient layers for depth
      const gradientX = mouseX / window.innerWidth
      const gradientY = mouseY / window.innerHeight

      // Primary radial gradient
      const primaryGradient = ctx.createRadialGradient(
        canvas.width * gradientX,
        canvas.height * gradientY * 0.5,
        0,
        canvas.width * gradientX,
        canvas.height * gradientY * 0.5,
        canvas.width * 0.8,
      )

      primaryGradient.addColorStop(0, "rgba(255, 255, 255, 0.95)")
      primaryGradient.addColorStop(0.3, "rgba(200, 200, 200, 0.8)")
      primaryGradient.addColorStop(0.6, "rgba(100, 100, 100, 0.6)")
      primaryGradient.addColorStop(1, "rgba(0, 0, 0, 0.9)")

      // Secondary gradient for depth
      const secondaryGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      secondaryGradient.addColorStop(0, "rgba(255, 255, 255, 0.1)")
      secondaryGradient.addColorStop(0.5, "rgba(128, 128, 128, 0.05)")
      secondaryGradient.addColorStop(1, "rgba(0, 0, 0, 0.2)")

      return { primaryGradient, secondaryGradient }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const { primaryGradient, secondaryGradient } = createGradient()

      // Fill with primary gradient
      ctx.fillStyle = primaryGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add secondary gradient for depth
      ctx.fillStyle = secondaryGradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add subtle noise texture
      addSubtleTexture(ctx, canvas.width, canvas.height)

      animationFrameId = requestAnimationFrame(animate)
    }

    const addSubtleTexture = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const visibleHeight = Math.min(height, window.innerHeight * 1.5)
      const imageData = ctx.getImageData(0, 0, width, visibleHeight)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 80) {
        const noise = Math.random() * 4 - 2
        data[i] = Math.min(255, Math.max(0, data[i] + noise))
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise))
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise))
      }

      ctx.putImageData(imageData, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove)
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0" style={{ height: "200vh" }} />
}
