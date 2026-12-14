"use client"

import { useEffect, useRef } from "react"
import { useScroll, useTransform, motion } from "framer-motion"

export function ScrollAnimation() {
  const { scrollYProgress } = useScroll()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Transform values for scroll animations
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.4, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []
    let time = 0

    class Particle {
      x: number
      y: number
      size: number
      speedY: number
      speedX: number
      opacity: number
      life: number
      maxLife: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedY = Math.random() * 0.5 - 0.25
        this.speedX = Math.random() * 0.3 - 0.15
        this.opacity = Math.random() * 0.1 + 0.02
        this.life = 0
        this.maxLife = Math.random() * 1000 + 500
      }

      update(scrollSpeed: number) {
        this.life++

        // Add scroll-based movement
        this.y += this.speedY + scrollSpeed * 0.1
        this.x += this.speedX + Math.sin(time * 0.001 + this.x * 0.001) * 0.1

        // Fade in and out based on life
        const lifeFactor = Math.sin((this.life / this.maxLife) * Math.PI)
        this.opacity = (Math.random() * 0.08 + 0.02) * lifeFactor

        // Wrap around edges
        if (this.y < -10) this.y = canvas.height + 10
        if (this.y > canvas.height + 10) this.y = -10
        if (this.x < -10) this.x = canvas.width + 10
        if (this.x > canvas.width + 10) this.x = -10

        // Reset particle if life is over
        if (this.life > this.maxLife) {
          this.life = 0
          this.x = Math.random() * canvas.width
          this.y = Math.random() * canvas.height
        }
      }

      draw() {
        ctx!.beginPath()
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2)

        // Create gradient for each particle
        const gradient = ctx!.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3)
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`)
        gradient.addColorStop(0.5, `rgba(128, 128, 128, ${this.opacity * 0.5})`)
        gradient.addColorStop(1, `rgba(0, 0, 0, 0)`)

        ctx!.fillStyle = gradient
        ctx!.fill()
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      particles = []
      const particleCount = Math.min(Math.floor((canvas.width * canvas.height) / 20000), 60)

      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle())
      }
    }

    let lastScrollY = 0
    const animate = () => {
      time++
      const currentScrollY = window.scrollY
      const scrollSpeed = currentScrollY - lastScrollY
      lastScrollY = currentScrollY

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create subtle animated background patterns
      drawAnimatedPatterns(ctx, canvas.width, canvas.height, time, scrollSpeed)

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update(scrollSpeed)
        particle.draw()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    const drawAnimatedPatterns = (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      time: number,
      scrollSpeed: number,
    ) => {
      // Draw subtle animated lines that respond to scroll
      ctx.strokeStyle = `rgba(200, 200, 200, ${0.03 + Math.sin(time * 0.01) * 0.02})`
      ctx.lineWidth = 1

      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        const y = (height / 6) * (i + 1) + Math.sin(time * 0.005 + i) * 20 + scrollSpeed * 2
        const startX = Math.sin(time * 0.003 + i * 0.5) * 100
        const endX = width + Math.cos(time * 0.004 + i * 0.3) * 100

        ctx.moveTo(startX, y)
        ctx.lineTo(endX, y)
        ctx.stroke()
      }

      // Draw animated dots pattern
      ctx.fillStyle = `rgba(150, 150, 150, ${0.02 + Math.cos(time * 0.008) * 0.01})`

      for (let x = 0; x < width; x += 80) {
        for (let y = 0; y < height; y += 80) {
          const dotX = x + Math.sin(time * 0.002 + x * 0.01) * 10
          const dotY = y + Math.cos(time * 0.003 + y * 0.01) * 10 + scrollSpeed * 0.5
          const size = 1 + Math.sin(time * 0.004 + x * 0.001 + y * 0.001) * 0.5

          ctx.beginPath()
          ctx.arc(dotX, dotY, size, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    resize()
    window.addEventListener("resize", resize)
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <motion.canvas ref={canvasRef} style={{ opacity, scale }} className="fixed inset-0 z-[1] pointer-events-none" />
  )
}
