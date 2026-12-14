"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      // Hide the indicator after scrolling down a bit
      if (window.scrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToContent = () => {
    // Scroll to the work section
    const workSection = document.getElementById("work")
    if (workSection) {
      workSection.scrollIntoView({ behavior: "smooth" })
    } else {
      // Fallback if section not found
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      })
    }
  }

  return (
    <motion.div
      className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer"
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : 20,
      }}
      transition={{ duration: 0.5 }}
      onClick={scrollToContent}
    >
      <div
        className="w-6 h-12 rounded-full border-2 flex items-center justify-center relative"
        style={{
          borderColor: "#CCFF00", // Neon lemon border
          boxShadow: `0 0 15px #CCFF0040, inset 0 0 10px #CCFF0020`,
        }}
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full absolute"
          style={{
            backgroundColor: "#CCFF00", // Neon lemon dot
            boxShadow: `0 0 8px #CCFF0060`,
          }}
          animate={{
            y: [0, 4, 0],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 1.5,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  )
}
