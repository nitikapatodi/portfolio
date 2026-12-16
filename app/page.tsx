"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { projects } from "@/app/work/projects-data"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { MixedMediaGrid } from "@/components/mixed-media-grid"
import { ScrollingTextBand } from "@/components/scrolling-text-band"
import { AnimatedHeader } from "@/components/animated-header"
import { OrigamiCrane } from "@/components/origami-crane"
import { HairlineRule, MaskedReveal, RollText } from "@/components/editorial-motion"

export default function Portfolio() {
  const shouldReduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const featuredProjects = projects

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("nitikapatodi@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const capabilities = [
    { name: "UI Design", sub: "Interfaces & systems" },
    { name: "Visual Design", sub: "Art direction & craft" },
    { name: "Brand Identity", sub: "Marks & architecture" },
    { name: "Typography", sub: "Editorial hierarchy" },
    { name: "Design Systems", sub: "Scalable foundations" },
    { name: "Prototyping", sub: "Interactive clarity" },
  ]

  return (
    <div className="min-h-screen text-[#0E0E0E] relative">
      {/* Swiss Editorial Header */}
      <AnimatedHeader />

      <main className="relative z-[1] pt-[68px] sm:pt-[76px]">
        {/* Continuous 65% / 35% Swiss Hero */}
        <section aria-label="Introduction" className="hero-grid">
          {/* Left 65%: Hero Headline + CTA */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="hero-left-cell"
          >
            <h1 className="hero-headline text-[#0E0E0E]">
              Minimal by
              <span className="block mt-1">
                <em className="text-[#0E0E0E]">NATURE</em>,
              </span>
              <span className="block mt-1">creative by</span>
              <span className="block mt-1">
                <em className="text-[#FF3B00]">INSTINCT</em>
                <span className="text-[#0E0E0E]">.</span>
              </span>
            </h1>

            <div>
              <Link
                href="/work"
                className="roll-trigger inline-flex items-center gap-3 px-[26px] py-[16px] bg-[#0E0E0E] text-[#F4F3EE] hover:bg-[#FF3B00] font-mono text-[11px] tracking-[0.1em] uppercase transition-colors"
              >
                <RollText>View Selected Work</RollText>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right 35%: Continuous vertical rail, split into 2 edge-to-edge cells */}
          <div className="right-col flex flex-col">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="hero-right-top flex-1 flex items-center justify-center"
            >
              <OrigamiCrane />
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="hero-right-bottom"
            >
              <p className="micro-meta text-[#FF3B00] mb-3">00 / Manifesto</p>
              <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[1.55] max-w-[42ch] text-[#0E0E0E]/85">
                Like paper folded with intent, great design creates maximum form from minimal
                means. I craft visual identities and brand systems where quiet precision meets
                human warmth.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Selected Work Section Header */}
        <section id="work">
          <div className="flex items-end justify-between flex-wrap gap-4 px-6 sm:px-10 md:px-14 py-8 md:py-12">
            <div>
              <p className="micro-meta text-[#FF3B00] mb-2">01 / Archive</p>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] leading-[0.96] text-[#0E0E0E]">
                <MaskedReveal>
                  Selected <em className="editorial-accent text-[#FF3B00] ml-1">Work</em>
                </MaskedReveal>
              </h2>
            </div>
            <Link
              href="/work"
              className="micro-meta text-[#0E0E0E] pb-1 border-b border-transparent hover:text-[#FF3B00] hover:border-[#FF3B00] transition-colors"
            >
              View All Projects →
            </Link>
          </div>
          <HairlineRule />

          {/* 35% / 65% Editorial Monograph Project Rows */}
          <MixedMediaGrid projects={featuredProjects} featuredFirst={true} />

          {/* Bottom Archive CTA Bar */}
          <Link href="/work" className="archive-cta-bar micro-meta">
            <span>Explore Full Selected Archive ({String(featuredProjects.length).padStart(2, "0")})</span>
            <span>VIEW ALL WORK ↗</span>
          </Link>
        </section>

        {/* Scrolling Discipline Band */}
        <ScrollingTextBand />

        {/* About / Profile Section (35% / 65% Locked Axis) */}
        <section id="about" className="about-section">
          {/* Left 35%: Title + Cropped Portrait Plate */}
          <div className="about-left">
            <div>
              <p className="micro-meta text-[#FF3B00] mb-2">02 / Profile</p>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] leading-[0.96] text-[#0E0E0E]">
                <MaskedReveal>
                  About <em className="editorial-accent text-[#FF3B00] ml-1">Me</em>
                </MaskedReveal>
              </h2>
            </div>

            <figure className="m-0">
              <div className="portrait-frame group">
                <span className="crop-mark tl" aria-hidden="true" />
                <span className="crop-mark tr" aria-hidden="true" />
                <span className="crop-mark bl" aria-hidden="true" />
                <span className="crop-mark br" aria-hidden="true" />
                <div className="relative w-full aspect-[4/5] overflow-hidden border border-[#0E0E0E]/15 bg-[#E7E5DE]">
                  <ImageWithFallback
                    src="/images/nitika-about.jpg"
                    alt="Nitika Patodi holding a hand-lettered You Make Today Better sign"
                    fill
                    className="object-cover object-[72%_0%] transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                </div>
              </div>
              <figcaption className="mt-3.5 micro-meta text-[#0E0E0E]/58">
                FIG. 02 — HAND-LETTERED CRAFT
              </figcaption>
            </figure>
          </div>

          {/* Right 65%: Bio Quote + 3-Column Capabilities Grid + Footer Cell */}
          <div className="about-right">
            <div className="px-6 sm:px-10 md:px-16 py-10 md:py-16 border-b border-[#0E0E0E]/15">
              <p className="font-sans font-normal text-[22px] sm:text-[26px] md:text-[32px] leading-[1.3] tracking-[-0.015em] max-w-[38ch] text-[#0E0E0E]">
                I&apos;m a Visual Designer crafting cohesive brand worlds across{" "}
                <em className="font-serif italic font-normal text-[1.14em]">print</em> and{" "}
                <em className="font-serif italic font-normal text-[1.14em]">digital</em> —
                blending{" "}
                <em className="font-serif italic font-normal text-[1.14em]">
                  strategic clarity
                </em>{" "}
                with tactile, playful craft.
              </p>
            </div>

            <div className="px-6 sm:px-10 md:px-16 py-5 border-b border-[#0E0E0E]/15">
              <h3 className="micro-meta text-[#0E0E0E]/60">Capabilities &amp; Disciplines</h3>
            </div>

            <div className="capabilities-grid">
              {capabilities.map((cap, idx) => (
                <div key={cap.name} className="cap-cell">
                  <span className="micro-meta text-[#FF3B00]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="font-display font-bold text-[14px] tracking-[0.04em] uppercase mt-1">
                      {cap.name}
                    </div>
                    <div className="cap-sub font-serif italic text-[16px] text-[#0E0E0E]/58 mt-0.5 transition-colors">
                      {cap.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 sm:px-10 md:px-16 py-7 md:py-9 flex items-center justify-between flex-wrap gap-4">
              <Link
                href="/about"
                className="roll-trigger group inline-flex items-center gap-3 px-6 py-3.5 border border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#F4F3EE] micro-meta transition-colors"
              >
                <RollText>Learn More About Me</RollText>
                <ArrowRight className="w-4 h-4 text-[#FF3B00] transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="micro-meta text-[#0E0E0E]/58">
                AVAILABLE FOR SELECT PROJECTS
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Inverted Obsidian Footer (35% / 65% Locked Axis) */}
      <footer className="relative z-[1] overflow-hidden bg-[#0E0E0E] text-[#F4F3EE]" id="contact">
        <div className="inverted-footer-inner">
          {/* Left 35%: Crane top, BACK TO TOP bottom */}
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

          {/* Right 65%: Inquiries + Email/Copy + 2-Column Index & Connect */}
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

            {/* 1px dark divider + 2-column INDEX & CONNECT links */}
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
