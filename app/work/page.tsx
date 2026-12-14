"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { projects, type Project } from "./projects-data"
import { AnimatedHeader } from "@/components/animated-header"
import { ImageWithFallback } from "@/components/image-with-fallback"

interface ProjectMeta {
  title: string
  subtitle: string
  category: "CAMPAIGNS" | "MOTION" | "BRAND SYSTEMS"
  label: string
  description: string
}

const DISPLAY_META: Record<string, ProjectMeta> = {
  "transit-experience": {
    title: "RIPPLE",
    subtitle: "Global Brand Awareness Campaign",
    category: "CAMPAIGNS",
    label: "OOH CAMPAIGN",
    description:
      "Large-format transit and architectural out-of-home campaign designed for high-speed legibility, bold typographic hierarchy, and unmistakable brand presence.",
  },
  tamatera: {
    title: "PAYPAL × VALERO",
    subtitle: "Animated Spots & Marketing Campaign",
    category: "MOTION",
    label: "MOTION",
    description:
      "Co-branded partnership film and motion campaign uniting two global brands through crisp geometric transitions and clear promotional storytelling.",
  },
  "leadership-articles": {
    title: "LEADERSHIP ARTICLES",
    subtitle: "Mixed Media Art & Editorial Blog",
    category: "CAMPAIGNS",
    label: "EDITORIAL",
    description:
      "Mixed-media editorial art direction combining high-contrast monochrome photography, hand-drawn linework, and vivid color accents.",
  },
  "monochrome-studies": {
    title: "MONOCHROME STUDIES",
    subtitle: "Hand-Drawn Surface Patterns & Visual Exploration",
    category: "BRAND SYSTEMS",
    label: "PATTERN DESIGN",
    description:
      "An ongoing series of hand-drawn black-and-white ink studies exploring rhythm, negative space, organic repetition, and geometric constraint.",
  },
  "paypal-google": {
    title: "PAYPAL × GOOGLE",
    subtitle: "Marketing Campaign & Web Experience",
    category: "CAMPAIGNS",
    label: "DIGITAL CAMPAIGN",
    description:
      "Co-branded digital marketing campaign and web experience built for seamless checkout storytelling across global markets.",
  },
  "type-conference": {
    title: "TYPE CONFERENCE",
    subtitle: "Identity, Stationery & Environmental Graphics",
    category: "BRAND SYSTEMS",
    label: "BRAND IDENTITY",
    description:
      "Comprehensive brand identity, stationery, signage, and environmental graphics system built for clarity across physical and digital spaces.",
  },
  "digital-innovation": {
    title: "OKHAI",
    subtitle: "Book Design & Infographics",
    category: "BRAND SYSTEMS",
    label: "BOOK DESIGN",
    description:
      "Editorial book design and infographic system celebrating handcrafted textile traditions with structured Swiss grids.",
  },
}

const FILTERS = ["ALL", "CAMPAIGNS", "MOTION", "BRAND SYSTEMS"] as const

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("ALL")
  const [selectedProject, setSelectedProject] = useState<{
    project: Project
    meta: ProjectMeta
    num: string
  } | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return projects
    return projects.filter((p) => {
      const cat = DISPLAY_META[p.slug]?.category ?? "BRAND SYSTEMS"
      return cat === activeFilter
    })
  }, [activeFilter])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen text-[#0E0E0E] relative">
      <AnimatedHeader />

      <main className="relative z-[1] pt-[68px] sm:pt-[76px]">
        {/* Minimal Filter Strip */}
        <div className="flex items-center justify-between flex-wrap gap-4 px-6 sm:px-10 md:px-14 py-4 border-b border-[#0E0E0E]/15">
          <div className="flex items-center flex-wrap gap-5 sm:gap-8" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter
              const label =
                filter === "ALL" ? `ALL (${String(projects.length).padStart(2, "0")})` : filter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`micro-meta pb-1 border-b-[1.5px] transition-colors ${
                    isActive
                      ? "text-[#0E0E0E] border-[#FF4F00]"
                      : "text-[#0E0E0E]/60 border-transparent hover:text-[#0E0E0E] hover:border-[#FF4F00]"
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <span className="micro-meta text-[#0E0E0E]/60">SELECTED ARCHIVE</span>
        </div>

        {/* Editorial Monograph Rows (35% / 65% Locked Axis) */}
        <div id="work">
          {filteredProjects.map((project, index) => {
            const isVideo = project.hasVideo && project.videoUrl
            const meta: ProjectMeta = DISPLAY_META[project.slug] ?? {
              title: project.title,
              subtitle: project.category,
              category: "BRAND SYSTEMS",
              label: project.category.toUpperCase(),
              description: project.description,
            }
            const num = String(index + 1).padStart(2, "0")

            return (
              <article
                key={project.slug}
                onClick={() => setSelectedProject({ project, meta, num })}
                className="monograph-row group cursor-pointer"
              >
                {/* Left 35%: Quiet Typography Column */}
                <div className="row-info">
                  <div className="micro-meta text-[#FF4F00]">{num}</div>

                  <div className="my-auto">
                    <h2 className="row-title mb-3 text-[#0E0E0E]">{meta.title}</h2>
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
              </article>
            )
          })}
        </div>
      </main>

      {/* Slide-Over Case Study Drawer */}
      <div
        onClick={() => setSelectedProject(null)}
        className={`fixed inset-0 bg-[#0E0E0E]/40 z-[80] transition-opacity duration-300 ${
          selectedProject ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!selectedProject}
      />

      <aside
        aria-hidden={!selectedProject}
        className={`fixed top-0 right-0 w-full max-w-[620px] h-screen bg-[#F4F3EE] border-l border-[#0E0E0E] z-[90] flex flex-col overflow-y-auto transition-transform duration-400 ${
          selectedProject ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {selectedProject && (
          <>
            <div className="flex items-center justify-between px-8 py-5 border-b border-[#0E0E0E]/15">
              <span className="micro-meta text-[#FF4F00]">{selectedProject.num}</span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="micro-meta px-3 py-1.5 border border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#F4F3EE] transition-colors"
              >
                CLOSE ×
              </button>
            </div>

            <div className="p-8 flex flex-col gap-6">
              <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl leading-[1.02] text-[#0E0E0E]">
                {selectedProject.meta.title}
              </h2>

              <div className="relative w-full aspect-video border border-[#0E0E0E]/15 bg-white overflow-hidden">
                {selectedProject.project.hasVideo && selectedProject.project.videoUrl ? (
                  <iframe
                    src={selectedProject.project.videoUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title={`${selectedProject.meta.title} Video`}
                    style={{ border: "none" }}
                  />
                ) : (
                  <ImageWithFallback
                    src={selectedProject.project.image || "/placeholder.svg"}
                    alt={selectedProject.meta.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              <div className="border-y border-[#0E0E0E]/15 py-3.5">
                <div className="micro-meta text-[#FF4F00]">DISCIPLINE</div>
                <div className="micro-meta text-[#0E0E0E] mt-1.5">
                  {selectedProject.meta.label}
                </div>
              </div>

              <p className="font-sans font-normal text-[16px] leading-[1.6] text-[#0E0E0E]">
                {selectedProject.meta.description}
              </p>

              <div className="pt-2">
                <Link
                  href={`/work/${selectedProject.project.slug}`}
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#0E0E0E] text-[#F4F3EE] hover:bg-[#FF4F00] micro-meta transition-colors"
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>

      {/* Inverted Obsidian Footer (35% / 65% Locked Axis) */}
      <footer className="relative z-[1] overflow-hidden bg-[#0E0E0E] text-[#F4F3EE]" id="contact">
        <div className="inverted-footer-inner">
          <div className="px-6 sm:px-10 md:px-14 py-12 md:py-16 flex flex-col items-start justify-center">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex flex-col items-start gap-3 text-[#F4F3EE]"
            >
              <svg
                className="footer-crane-glide w-[60px] h-[60px]"
                viewBox="0 0 100 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              >
                <polygon points="15,44 26,38 30,42" />
                <polygon points="26,38 40,62 34,68 22,42" />
                <polygon points="40,62 66,54 58,72 34,68" />
                <polygon points="40,62 56,28 60,44" />
                <polygon points="45,54 84,26 66,54" stroke="#FF4F00" />
                <polygon points="66,54 88,68 58,72" />
              </svg>
              <span className="micro-meta">BACK TO TOP ↑</span>
            </button>
          </div>

          <div className="inverted-footer-right px-6 sm:px-10 md:px-16 py-12 md:py-16">
            <div className="micro-meta text-[#FF4F00] mb-3.5">04 / INQUIRIES</div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] text-[#F4F3EE] mb-5">
              LET&apos;S CRAFT SOMETHING{" "}
              <em className="editorial-accent text-[#FF4F00]">Distinct.</em>
            </h2>
            <a
              href="mailto:nitikapatodi@gmail.com"
              className="micro-meta border-b border-[#FF4F00] pb-1 hover:text-[#FF4F00] transition-colors"
            >
              NITIKAPATODI@GMAIL.COM ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 px-6 sm:px-10 md:px-14 py-5 micro-meta text-[#F4F3EE]/55">
          <span>© {new Date().getFullYear()} NITIKA PATODI</span>
          <span>QUIET PRECISION × TACTILE CRAFT</span>
        </div>
      </footer>
    </div>
  )
}
