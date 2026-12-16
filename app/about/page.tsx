"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { AnimatedHeader } from "@/components/animated-header"
import { MaskedReveal, RollText } from "@/components/editorial-motion"

const APPROACH_ITEMS = [
  {
    num: "01",
    title: "START WITH INTENT",
    desc: "Good design shouldn't need a loud explanation. I spend time understanding the story first, so every typographic choice and layout decision has a clear reason to be there.",
  },
  {
    num: "02",
    title: "PAPER & PRINT",
    desc: "There's something irreplaceable about holding a finished piece of work. From editorial books to large-scale transit campaigns, I love designing for the physical world—where scale, texture, and proportion matter.",
  },
  {
    num: "03",
    title: "DIGITAL WITH WARMTH",
    desc: "Screens can easily feel cold or repetitive. I build websites and digital campaigns that stay clean and structured, while still carrying the pacing and personality of editorial print.",
  },
  {
    num: "04",
    title: "MADE BY HAND",
    desc: "Away from the screen, I fold origami, draw black-and-white ink patterns, and experiment with hand-lettering. That slower, hands-on instinct always finds its way back into my studio work.",
  },
]

export default function AboutPage() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("nitikapatodi@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen text-[#0E0E0E] relative">
      <AnimatedHeader />

      <main className="relative z-[1] pt-[68px] sm:pt-[76px]">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 px-6 sm:px-10 md:px-14 py-4 border-b border-[#0E0E0E]/15">
          <Link
            href="/"
            className="inline-flex items-center gap-2 micro-meta text-[#0E0E0E] hover:text-[#FF3B00] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#FF3B00]" />
            <span>BACK TO HOME</span>
          </Link>

          <span className="micro-meta text-[#0E0E0E]/65">PRINT &amp; DIGITAL</span>
        </div>

        {/* Body Split (35% / 65% Locked Axis) */}
        <section className="about-section">
          {/* Left 35%: Sticky Header + B&W Portrait with Swiss Crop Marks */}
          <div className="about-left">
            <div className="md:sticky md:top-[96px] flex flex-col gap-9">
              <div>
                <p className="micro-meta text-[#FF3B00] mb-2">03 / PROFILE</p>
                <h1 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] leading-[0.96] text-[#0E0E0E]">
                  <MaskedReveal>
                    ABOUT <em className="editorial-accent text-[#FF3B00] ml-1">Me</em>
                  </MaskedReveal>
                </h1>
              </div>

              <figure className="m-0">
                <div className="portrait-frame group">
                  <span className="crop-mark tl" aria-hidden="true" />
                  <span className="crop-mark tr" aria-hidden="true" />
                  <span className="crop-mark bl" aria-hidden="true" />
                  <span className="crop-mark br" aria-hidden="true" />
                  <div className="portrait-wipe-frame relative w-full aspect-[3/4] bg-[#E7E5DE]">
                    <ImageWithFallback
                      src="/images/nitika-portrait.jpg"
                      alt="Portrait of Nitika Patodi, visual designer"
                      fill
                      className="portrait-wipe-img object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3.5 micro-meta text-[#0E0E0E]/58">
                  FIG. 01 — NITIKA PATODI
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right 65%: Bio + 01 / APPROACH 2-Column Grid + Action Bar */}
          <div className="about-right">
            <div className="px-6 sm:px-10 md:px-16 py-[clamp(36px,5vw,64px)] border-b border-[#0E0E0E]/15">
              <p className="font-sans font-normal text-[20px] sm:text-[24px] md:text-[28px] leading-[1.35] tracking-[-0.015em] max-w-[44ch] text-[#0E0E0E]">
                I&apos;m a visual designer drawn to the space where{" "}
                <em className="font-serif italic font-normal text-[1.12em]">structure</em> meets{" "}
                <em className="font-serif italic font-normal text-[1.12em]">tactile craft</em>.
                Whether I&apos;m laying out a print book, drawing monochrome patterns by hand, or
                shaping a digital campaign, I care about the small, quiet details that make a brand
                feel human.
              </p>
            </div>

            <div className="px-6 sm:px-10 md:px-16 py-5 border-b border-[#0E0E0E]/15">
              <h2 className="micro-meta text-[#FF3B00]">01 / APPROACH</h2>
            </div>

            {/* 2-Column 1px-Bordered Approach Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[#0E0E0E]/[0.14] border-b border-[#0E0E0E]/15 flex-1">
              {APPROACH_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="bg-[#F4F3EE] px-6 sm:px-8 md:px-10 py-8 flex flex-col justify-between gap-4"
                >
                  <span className="micro-meta text-[#FF3B00]">{item.num}</span>
                  <div>
                    <h3 className="font-display font-bold uppercase text-base sm:text-lg tracking-[-0.01em] text-[#0E0E0E] mb-2">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-[#0E0E0E]/75">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom 1px-Bordered Action Bar */}
            <div className="px-6 sm:px-10 md:px-16 py-7 md:py-9 flex items-center flex-wrap gap-4">
              <Link
                href="/work"
                className="roll-trigger inline-flex items-center gap-3 px-6 py-3.5 bg-[#0E0E0E] text-[#F4F3EE] hover:bg-[#FF3B00] micro-meta transition-colors"
              >
                <RollText>VIEW SELECTED WORK</RollText>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="roll-trigger inline-flex items-center gap-3 px-6 py-3.5 border border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#F4F3EE] micro-meta transition-colors"
              >
                <RollText>GET IN TOUCH</RollText>
              </Link>
            </div>
          </div>
        </section>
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
