"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Play } from "lucide-react"
import { ImageWithFallback } from "@/components/image-with-fallback"
import type { Project } from "@/app/work/projects-data"

interface MixedMediaGridProps {
  projects: Project[]
  featuredFirst?: boolean
}

const DISPLAY_META: Record<string, { title: string; subtitle: string; label: string }> = {
  "transit-experience": {
    title: "RIPPLE",
    subtitle: "Global Brand Awareness Campaign",
    label: "OOH CAMPAIGN",
  },
  tamatera: {
    title: "PAYPAL × VALERO",
    subtitle: "Animated Spots & Marketing Campaign",
    label: "MOTION",
  },
  "leadership-articles": {
    title: "LEADERSHIP ARTICLES",
    subtitle: "Mixed Media Art & Editorial Blog",
    label: "EDITORIAL",
  },
  "monochrome-studies": {
    title: "MONOCHROME STUDIES",
    subtitle: "Hand-Drawn Surface Patterns & Visual Exploration",
    label: "PATTERN DESIGN",
  },
  "paypal-google": {
    title: "PAYPAL × GOOGLE",
    subtitle: "Marketing Campaign & Web Experience",
    label: "DIGITAL CAMPAIGN",
  },
  "type-conference": {
    title: "TYPE CONFERENCE",
    subtitle: "Identity, Stationery & Environmental Graphics",
    label: "BRAND IDENTITY",
  },
  "digital-innovation": {
    title: "OKHAI",
    subtitle: "Book Design & Infographics",
    label: "BOOK DESIGN",
  },
}

export function MixedMediaGrid({ projects }: MixedMediaGridProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-96 bg-[#EAE7DF]" />
  }

  return (
    <div>
      {projects.map((project, index) => {
        const isVideo = project.hasVideo && project.videoUrl
        const meta = DISPLAY_META[project.slug] ?? {
          title: project.title,
          subtitle: project.description,
          label: project.category.toUpperCase(),
        }
        const num = String(index + 1).padStart(2, "0")

        return (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="monograph-row group"
          >
            {/* Left 35%: Quiet Typography Column */}
            <div className="row-info">
              <div className="micro-meta text-[#FF3B00]">{num}</div>

              <div className="my-auto">
                <h3 className="row-title mb-3 text-[#0E0E0E]">{meta.title}</h3>
                <p className="font-sans font-normal text-[14px] sm:text-[16px] leading-[1.5] max-w-[28ch] text-[#0E0E0E]">
                  {meta.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 micro-meta text-[#0E0E0E]">
                <span>{meta.label}</span>
                <span className="row-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </div>

            {/* Right 65%: Single Gallery Visual with Warm-Paper Mat Board */}
            <div className="row-media-cell">
              <div className="row-media-frame relative">
                {isVideo ? (
                  <>
                    <iframe
                      src={project.videoUrl}
                      className="absolute inset-0 w-full h-full object-cover"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      title={`${meta.title} Video`}
                      style={{ border: "none", pointerEvents: "none" }}
                    />
                    <div className="absolute top-4 right-4 w-10 h-10 bg-[#0E0E0E] text-[#F4F3EE] flex items-center justify-center">
                      <Play className="w-4 h-4 fill-current" />
                    </div>
                  </>
                ) : (
                  <ImageWithFallback
                    src={project.image || "/placeholder.svg"}
                    alt={meta.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                )}
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
