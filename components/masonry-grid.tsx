"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Play, ExternalLink } from "lucide-react"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { HoverGlowEffect } from "@/components/hover-glow-effect"
import type { Project } from "@/app/work/projects-data"

interface MasonryGridProps {
  projects: Project[]
  columns?: {
    mobile: number
    tablet: number
    desktop: number
  }
  gap?: number
}

interface MasonryItem {
  project: Project
  height: number
  aspectRatio: number
}

export function MasonryGrid({ projects, columns = { mobile: 1, tablet: 2, desktop: 3 }, gap = 20 }: MasonryGridProps) {
  const [mounted, setMounted] = useState(false)
  const [masonryItems, setMasonryItems] = useState<MasonryItem[]>([])
  const [currentColumns, setCurrentColumns] = useState(columns.desktop)
  const containerRef = useRef<HTMLDivElement>(null)

  // Define various aspect ratios for Pinterest-style variety
  const aspectRatios = [
    { ratio: 4 / 3, weight: 0.3 }, // Standard landscape
    { ratio: 3 / 4, weight: 0.25 }, // Portrait
    { ratio: 16 / 9, weight: 0.2 }, // Wide landscape
    { ratio: 1 / 1, weight: 0.15 }, // Square
    { ratio: 9 / 16, weight: 0.1 }, // Tall portrait
  ]

  // Generate random heights for masonry effect
  const generateMasonryItems = useCallback(() => {
    const items: MasonryItem[] = projects.map((project, index) => {
      // Use a seeded random based on project slug for consistency
      const seed = project.slug.split("").reduce((a, b) => a + b.charCodeAt(0), 0)
      const random = ((seed * 9301 + 49297) % 233280) / 233280

      // Select aspect ratio based on weighted random
      let selectedRatio = aspectRatios[0].ratio
      let cumulativeWeight = 0

      for (const { ratio, weight } of aspectRatios) {
        cumulativeWeight += weight
        if (random <= cumulativeWeight) {
          selectedRatio = ratio
          break
        }
      }

      // Add some variation to the selected ratio
      const variation = 0.1 + random * 0.2 // 10-30% variation
      const finalRatio = selectedRatio * (0.9 + variation)

      // Calculate height based on a base width of 300px
      const baseWidth = 300
      const calculatedHeight = baseWidth / finalRatio

      // Add extra height for content (title, description, meta)
      const contentHeight = 120 + random * 60 // 120-180px for content
      const totalHeight = calculatedHeight + contentHeight

      return {
        project,
        height: Math.max(280, Math.min(600, totalHeight)), // Clamp between 280-600px
        aspectRatio: finalRatio,
      }
    })

    setMasonryItems(items)
  }, [projects])

  // Handle responsive columns
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 768) {
        setCurrentColumns(columns.mobile)
      } else if (width < 1024) {
        setCurrentColumns(columns.tablet)
      } else {
        setCurrentColumns(columns.desktop)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [columns])

  useEffect(() => {
    setMounted(true)
    generateMasonryItems()
  }, [generateMasonryItems])

  // Calculate column positions for masonry layout
  const calculateMasonryLayout = () => {
    if (!containerRef.current || masonryItems.length === 0) return []

    const containerWidth = containerRef.current.offsetWidth
    const columnWidth = (containerWidth - gap * (currentColumns - 1)) / currentColumns
    const columnHeights = new Array(currentColumns).fill(0)

    return masonryItems.map((item, index) => {
      // Find the shortest column
      const shortestColumnIndex = columnHeights.indexOf(Math.min(...columnHeights))

      const x = shortestColumnIndex * (columnWidth + gap)
      const y = columnHeights[shortestColumnIndex]

      // Update column height
      columnHeights[shortestColumnIndex] += item.height + gap

      return {
        ...item,
        x,
        y,
        width: columnWidth,
        index,
      }
    })
  }

  const layoutItems = calculateMasonryLayout()

  if (!mounted) {
    return <div className="h-96 animate-pulse bg-black/5 rounded-lg" />
  }

  const containerHeight =
    layoutItems.length > 0 ? Math.max(...layoutItems.map((item) => item.y + item.height)) + gap : 400

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: `${containerHeight}px` }}>
      {layoutItems.map((item) => {
        const { project, x, y, width, height, aspectRatio, index } = item
        const isVideo = project.hasVideo && project.videoUrl
        const mediaHeight = width / aspectRatio

        return (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            viewport={{ once: true }}
            className="absolute group"
            style={{
              left: `${x}px`,
              top: `${y}px`,
              width: `${width}px`,
              height: `${height}px`,
            }}
          >
            <HoverGlowEffect
              className="block h-full w-full"
              glowColor="#7F5FA7"
              glowSize={Math.min(300, width * 1.2)}
              glowOpacity={0.4}
            >
              <div className="h-full bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group-hover:-translate-y-2">
                <Link href={`/work/${project.slug}`} className="block h-full">
                  {/* Media Container */}
                  <div className="relative overflow-hidden" style={{ height: `${mediaHeight}px` }}>
                    {isVideo ? (
                      /* Video Embed */
                      <>
                        <iframe
                          src={project.videoUrl}
                          className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                          frameBorder="0"
                          allow="autoplay; fullscreen; picture-in-picture"
                          allowFullScreen
                          title={`${project.title} Video`}
                          style={{ border: "none" }}
                        />
                        {/* Video Play Indicator */}
                        <div className="absolute top-3 right-3 w-8 h-8 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </div>
                      </>
                    ) : (
                      /* Static Image */
                      <ImageWithFallback
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover transition-all duration-500 group-hover:scale-105"
                      />
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                      <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-md border border-white/30">
                        {project.category}
                      </span>
                    </div>

                    {/* Quick View Button */}
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                        <ExternalLink className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div
                    className="p-4 flex-1 flex flex-col justify-between"
                    style={{ height: `${height - mediaHeight}px` }}
                  >
                    <div>
                      <h3 className="font-bold text-black mb-2 text-lg leading-tight line-clamp-2">{project.title}</h3>
                      <p className="text-black/60 text-sm leading-relaxed line-clamp-3 mb-3">{project.description}</p>
                    </div>

                    {/* Project Meta */}
                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-black/40 font-medium uppercase tracking-wide">
                          {project.category}
                        </span>
                        {isVideo && (
                          <div className="flex items-center text-xs text-black/40">
                            <Play className="w-3 h-3 mr-1 fill-current" />
                            Video
                          </div>
                        )}
                      </div>

                      {/* View Project CTA */}
                      <div className="flex items-center text-black/70 text-sm font-medium group-hover:text-black transition-colors">
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </HoverGlowEffect>
          </motion.div>
        )
      })}
    </div>
  )
}
