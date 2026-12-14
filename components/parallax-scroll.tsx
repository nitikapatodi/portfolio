"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export function ParallaxScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Create multiple parallax layers with different speeds
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -300])
  const opacity1 = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.3, 0.1])
  const opacity2 = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.05, 0.2, 0.2, 0.05])

  return (
    <div ref={containerRef} className="fixed inset-0 z-[0] pointer-events-none overflow-hidden">
      {/* Layer 1 - Slowest moving elements */}
      <motion.div style={{ y: y1, opacity: opacity1 }} className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-white/5 to-black/5 blur-3xl" />
        <div className="absolute top-3/4 right-1/4 w-64 h-64 rounded-full bg-gradient-to-tl from-gray-300/3 to-gray-700/3 blur-2xl" />
      </motion.div>

      {/* Layer 2 - Medium speed elements */}
      <motion.div style={{ y: y2, opacity: opacity2 }} className="absolute inset-0">
        <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-gradient-to-r from-gray-200/4 to-gray-600/4 blur-xl" />
        <div className="absolute top-1/6 right-1/3 w-32 h-32 rounded-full bg-gradient-to-l from-white/6 to-black/6 blur-lg" />
      </motion.div>

      {/* Layer 3 - Fastest moving elements */}
      <motion.div style={{ y: y3, opacity: opacity1 }} className="absolute inset-0">
        <div className="absolute top-2/3 left-1/6 w-24 h-24 rounded-full bg-gradient-to-br from-gray-400/5 to-gray-800/5 blur-md" />
        <div className="absolute top-1/3 right-1/6 w-16 h-16 rounded-full bg-gradient-to-tl from-white/8 to-gray-500/8 blur-sm" />
      </motion.div>

      {/* Animated grid overlay */}
      <motion.div
        style={{
          y: useTransform(scrollYProgress, [0, 1], [0, -50]),
          opacity: useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.02, 0.02, 0]),
        }}
        className="absolute inset-0"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(128,128,128,0.1)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </motion.div>
    </div>
  )
}
