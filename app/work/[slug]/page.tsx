"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams, notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { projects } from "@/app/work/projects-data"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { AnimatedHeader } from "@/components/animated-header"
import { MaskedReveal, RollText } from "@/components/editorial-motion"

const DISPLAY_TITLES: Record<string, { title: string; discipline: string }> = {
  "transit-experience": { title: "RIPPLE", discipline: "OOH CAMPAIGN" },
  tamatera: { title: "PAYPAL × VALERO", discipline: "MOTION" },
  "leadership-articles": { title: "LEADERSHIP ARTICLES", discipline: "EDITORIAL" },
  "monochrome-studies": { title: "MONOCHROME STUDIES", discipline: "PATTERN DESIGN" },
  "paypal-google": { title: "PAYPAL × GOOGLE", discipline: "DIGITAL CAMPAIGN" },
  "type-conference": { title: "TYPE CONFERENCE", discipline: "BRAND IDENTITY" },
  "digital-innovation": { title: "OKHAI", discipline: "BOOK DESIGN" },
}

const LEADERSHIP_CHAPTERS = [
  {
    eyebrow: "ARTICLE 01",
    headline: "Building Distinctive Character",
    image: "/images/leadership-articles-collage.jpeg",
  },
  {
    eyebrow: "ARTICLE 02",
    headline: "The Power of Participation: How to Treat the B2B Audience as People",
    image: "/images/leadership-b2b-brands.jpeg",
  },
  {
    eyebrow: "ARTICLE 03",
    headline: "Putting Passion into Purpose",
    image: "/images/leadership-passion-purpose.jpeg",
  },
  {
    eyebrow: "ARTICLE 04",
    headline:
      "From Boring to Brilliant: The Importance of Customer Centricity in B2B Sales Experiences",
    image: "/images/leadership-innovation.png",
  },
  {
    eyebrow: "ARTICLE 05",
    headline: "5 Programmatic Health Pillars to Prevent 6-Figure Ad Fraud",
    image: "/images/leadership-ad-fraud.jpeg",
  },
]

const MONOCHROME_STUDIES = [
  { num: "STUDY 01", title: "DRIFT", image: "/images/monochrome/study-01.jpg" },
  { num: "STUDY 02", title: "CONTOUR", image: "/images/monochrome/study-02.jpg" },
  { num: "STUDY 03", title: "CONCENTRIC", image: "/images/monochrome/study-03.jpg" },
  { num: "STUDY 04", title: "CONVERGENCE", image: "/images/monochrome/study-04.jpg" },
  { num: "STUDY 05", title: "WEAVE", image: "/images/monochrome/study-05.jpg" },
  { num: "STUDY 06", title: "RADIAL", image: "/images/monochrome/study-06.jpg" },
  { num: "STUDY 07", title: "FOLIAGE", image: "/images/monochrome/study-07.jpg" },
  { num: "STUDY 08", title: "CADENCE", image: "/images/monochrome/study-08.png" },
]

export default function ProjectDetail() {
  const params = useParams()
  const slug = params.slug as string
  const [copied, setCopied] = useState(false)

  const currentIndex = projects.findIndex((p) => p.slug === slug)
  const project = projects[currentIndex]

  if (!project) {
    notFound()
  }

  const nextProject = projects[(currentIndex + 1) % projects.length]
  const num = String(currentIndex + 1).padStart(2, "0")
  const meta = DISPLAY_TITLES[project.slug] ?? {
    title: project.title,
    discipline: project.category.toUpperCase(),
  }
  const nextMeta = DISPLAY_TITLES[nextProject.slug] ?? {
    title: nextProject.title,
    discipline: nextProject.category.toUpperCase(),
  }

  // Only include metadata ledger rows that apply to this project
  const ledgerRows = [
    project.client ? { label: "CLIENT", value: project.client } : null,
    project.agency ? { label: "AGENCY", value: project.agency } : null,
    project.role ? { label: "ROLE", value: project.role } : null,
    project.year ? { label: "YEAR", value: project.year } : null,
  ].filter((row): row is { label: string; value: string } => Boolean(row))

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("nitikapatodi@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen text-[#0E0E0E] relative">
      {/* Identical Top Navbar (02 WORK active) */}
      <AnimatedHeader />

      <main className="relative z-[1] pt-[68px] sm:pt-[76px]">
        {/* Utility Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 px-6 sm:px-10 md:px-14 py-4 border-b border-[#0E0E0E]/15">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 micro-meta text-[#0E0E0E] hover:text-[#FF3B00] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#FF3B00]" />
            <span>BACK TO ALL PROJECTS</span>
          </Link>

          <span className="micro-meta text-[#0E0E0E]/65">
            <span className="text-[#FF3B00]">{num}</span> / {meta.discipline}
          </span>
        </div>

        {/* Hero Split (35% Sticky Left / 65% Editorial Right) */}
        <section className="case-study-split">
          {/* Left 35%: Sticky Title, Italic Subtitle & Metadata Ledger */}
          <aside className="case-study-left flex flex-col gap-8">
            <div>
              <h1 className="font-display font-bold uppercase text-[clamp(34px,5.5vw,52px)] tracking-[-0.03em] leading-[0.94] text-[#0E0E0E]">
                <MaskedReveal>{meta.title}</MaskedReveal>
              </h1>
              {project.tagline && (
                <p className="mt-4 font-serif italic font-normal text-xl sm:text-2xl leading-[1.25] text-[#0E0E0E]/80">
                  {project.tagline}
                </p>
              )}
            </div>

            {ledgerRows.length > 0 && (
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-x-6 border-t border-[#0E0E0E]/15">
                {ledgerRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1 lg:gap-4 py-3.5 border-b border-[#0E0E0E]/15"
                  >
                    <dt className="micro-meta text-[#0E0E0E]/55">{row.label}</dt>
                    <dd className="font-sans text-sm font-medium lg:text-right text-[#0E0E0E]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </aside>

          {/* Right 65%: Concise Intro + Hero Media + Framed Gallery */}
          <div className="case-study-right space-y-12">
            {/* Editorial Intro */}
            <div className="space-y-5 max-w-[56ch]">
              <p className="font-sans font-normal text-[17px] sm:text-[19px] leading-[1.6] text-[#0E0E0E]">
                {project.description}
              </p>

              {(project.challenge || project.solution || project.outcome) && (
                <div className="pt-4 space-y-5 border-t border-[#0E0E0E]/15">
                  {project.challenge && (
                    <div>
                      <h2 className="micro-meta text-[#FF3B00] mb-1.5">CHALLENGE</h2>
                      <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-[#0E0E0E]/80">
                        {project.challenge}
                      </p>
                    </div>
                  )}
                  {project.solution && (
                    <div>
                      <h2 className="micro-meta text-[#FF3B00] mb-1.5">APPROACH</h2>
                      <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-[#0E0E0E]/80">
                        {project.solution}
                      </p>
                    </div>
                  )}
                  {project.outcome && (
                    <div>
                      <h2 className="micro-meta text-[#FF3B00] mb-1.5">OUTCOME</h2>
                      <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-[#0E0E0E]/80">
                        {project.outcome}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Leadership Articles: Open Editorial Chapter Headers */}
            {project.slug === "leadership-articles" ? (
              <div className="pt-2">
                {LEADERSHIP_CHAPTERS.map((chapter) => (
                  <article key={chapter.eyebrow} className="article-chapter">
                    <div className="article-chapter-eyebrow">{chapter.eyebrow}</div>
                    <h2 className="article-chapter-headline">{chapter.headline}</h2>
                    <div className="relative w-full aspect-[16/10] border border-[#0E0E0E]/15 bg-white overflow-hidden">
                      <ImageWithFallback
                        src={chapter.image}
                        alt={chapter.headline}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </article>
                ))}
              </div>
            ) : project.slug === "monochrome-studies" ? (
              /* Monochrome Studies: 2-Column Swiss-Editorial Specimen Grid */
              <div className="monochrome-grid">
                {MONOCHROME_STUDIES.map((study) => (
                  <figure key={study.num} className="m-0 group">
                    <div className="relative w-full aspect-[3/4] border border-[#0E0E0E]/15 bg-white overflow-hidden">
                      <ImageWithFallback
                        src={study.image}
                        alt={`${study.num} — ${study.title}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em]">
                      <span className="text-[#FF3B00]">{study.num}</span>
                      <span className="text-[#0E0E0E]"> — {study.title}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <>
                {/* Hero Media Frame */}
                <figure className="m-0">
                  <div className="relative w-full aspect-[16/10] border border-[#0E0E0E]/15 bg-white overflow-hidden">
                    {project.hasVideo && project.videoUrl ? (
                      <iframe
                        src={project.videoUrl}
                        className="absolute inset-0 w-full h-full object-cover"
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                        title={`${meta.title} Hero Video`}
                        style={{ border: "none" }}
                      />
                    ) : (
                      <ImageWithFallback
                        src={project.image || "/placeholder.svg"}
                        alt={meta.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <figcaption className="mt-3 micro-meta text-[#0E0E0E]/55">
                    FIG. 01 — {meta.title}
                  </figcaption>
                </figure>

                {/* Project Gallery */}
                {project.gallery && project.gallery.length > 0 && (
                  <div className="space-y-12">
                    {project.gallery.map((item, idx) => {
                      const figNum = String(idx + 2).padStart(2, "0")
                      return (
                        <figure key={`${item.image}-${idx}`} className="m-0">
                          <div className="relative w-full aspect-[16/10] border border-[#0E0E0E]/15 bg-white overflow-hidden">
                            <ImageWithFallback
                              src={item.image || "/placeholder.svg"}
                              alt={item.caption || `${meta.title} visual ${figNum}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <figcaption className="mt-3 micro-meta text-[#0E0E0E]/55">
                            FIG. {figNum}
                            {item.caption ? ` — ${item.caption}` : ""}
                          </figcaption>
                        </figure>
                      )
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Next Project Bar */}
        <Link href={`/work/${nextProject.slug}`} className="next-project-bar roll-trigger group">
          <div>
            <span className="block micro-meta text-[#FF3B00] mb-1.5">NEXT PROJECT</span>
            <span className="font-display font-bold uppercase text-2xl sm:text-4xl tracking-[-0.02em]">
              {nextMeta.title}
            </span>
          </div>
          <span className="inline-flex items-center gap-2 micro-meta">
            <span className="hidden sm:inline">
              <RollText>VIEW CASE STUDY</RollText>
            </span>
            <ArrowRight className="w-4 h-4 text-[#FF3B00] transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </main>

      {/* Inverted Obsidian Footer (Consistent with Homepage) */}
      <footer className="relative z-[1] overflow-hidden bg-[#0E0E0E] text-[#F4F3EE]" id="contact">
        <div className="inverted-footer-inner">
          <div className="px-6 sm:px-10 md:px-14 py-12 md:py-16 flex flex-col items-start justify-between gap-12">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group flex flex-col items-start justify-between h-full w-full gap-12 text-[#F4F3EE]"
            >
              <svg
                className="footer-crane-glide w-[76px] h-[76px]"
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
                <polygon points="45,54 84,26 66,54" stroke="#FF3B00" />
                <polygon points="66,54 88,68 58,72" />
              </svg>
              <span className="micro-meta group-hover:text-[#FF3B00] transition-colors">
                BACK TO TOP ↑
              </span>
            </button>
          </div>

          <div className="inverted-footer-right flex flex-col">
            <div className="px-6 sm:px-10 md:px-16 py-12 md:py-16">
              <div className="micro-meta text-[#FF3B00] mb-3.5">04 / INQUIRIES</div>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] text-[#F4F3EE] mb-7">
                LET&apos;S CRAFT
                <br />
                SOMETHING <em className="editorial-accent text-[#FF3B00]">Distinct.</em>
              </h2>

              <div className="flex items-center flex-wrap gap-4">
                <a
                  href="mailto:nitikapatodi@gmail.com"
                  className="font-sans font-normal text-[clamp(18px,1.8vw,24px)] text-[#F4F3EE] border-b border-[#FF3B00] pb-1 hover:text-[#FF3B00] transition-colors"
                >
                  nitikapatodi@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`micro-meta px-3 py-1.5 border transition-colors ${
                    copied
                      ? "border-[#FF3B00] bg-[#FF3B00] text-[#F4F3EE]"
                      : "border-[#F4F3EE]/30 text-[#F4F3EE]/85 hover:border-[#FF3B00] hover:text-[#FF3B00]"
                  }`}
                >
                  {copied ? "COPIED ✓" : "COPY"}
                </button>
              </div>
            </div>

            <div className="border-t border-[#F4F3EE]/[0.18] px-6 sm:px-10 md:px-16 py-8 md:py-10 grid grid-cols-2 gap-8">
              <div>
                <div className="micro-meta text-[#F4F3EE]/45 mb-4">INDEX</div>
                <ul className="space-y-2.5 font-mono text-[11px] sm:text-[12px] tracking-[0.08em] uppercase">
                  <li>
                    <Link href="/" className="text-[#F4F3EE]/85 hover:text-[#FF3B00] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/work" className="text-[#F4F3EE]/85 hover:text-[#FF3B00] transition-colors">
                      Work
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="text-[#F4F3EE]/85 hover:text-[#FF3B00] transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <a
                      href="/Nitika-Patodi-Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F4F3EE]/85 hover:text-[#FF3B00] transition-colors"
                    >
                      Resume ↗
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="micro-meta text-[#F4F3EE]/45 mb-4">CONNECT</div>
                <ul className="space-y-2.5 font-mono text-[11px] sm:text-[12px] tracking-[0.08em] uppercase">
                  <li>
                    <a
                      href="https://www.linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F4F3EE]/85 hover:text-[#FF3B00] transition-colors"
                    >
                      LinkedIn ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F4F3EE]/85 hover:text-[#FF3B00] transition-colors"
                    >
                      Instagram ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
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
