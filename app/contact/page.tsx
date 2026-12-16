"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { AnimatedHeader } from "@/components/animated-header"
import { MaskedReveal } from "@/components/editorial-motion"

export default function ContactPage() {
  const [copyMessage, setCopyMessage] = useState<string | null>(null)
  const clickCountRef = useRef(0)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("nitikapatodi@gmail.com")
    clickCountRef.current += 1
    const count = clickCountRef.current

    if (count === 1) {
      setCopyMessage("[ COPIED ✓ ]")
    } else if (count === 2) {
      setCopyMessage("[ STILL COPIED ]")
    } else {
      setCopyMessage("[ OKAY, NOW ACTUALLY EMAIL ME ]")
    }

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    resetTimerRef.current = setTimeout(() => {
      setCopyMessage(null)
    }, 2800)
  }

  return (
    <div className="min-h-screen text-[#0E0E0E] flex flex-col relative">
      <AnimatedHeader />

      <main className="relative z-[1] flex-1 pt-[68px] sm:pt-[76px]">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 px-6 sm:px-10 md:px-14 py-4 border-b border-[#0E0E0E]/15">
          <Link
            href="/"
            className="inline-flex items-center gap-2 micro-meta text-[#0E0E0E] hover:text-[#FF3B00] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#FF3B00]" />
            <span>BACK TO HOME</span>
          </Link>

          <span className="micro-meta text-[#FF3B00]">04 / CONTACT</span>
        </div>

        {/* Full-Height 65% / 35% Split Grid */}
        <section className="contact-split">
          {/* Left 65%: Eyebrow + Display Headline + Intro Copy */}
          <div className="p-[clamp(36px,5vw,64px)] flex flex-col justify-between gap-12">
            <div>
              <p className="micro-meta text-[#FF3B00] mb-4">04 / CONTACT</p>
              <h1 className="font-display font-bold uppercase text-[clamp(38px,8vw,88px)] tracking-[-0.03em] leading-[0.92] text-[#0E0E0E] mb-8">
                <MaskedReveal>GOT AN IDEA?</MaskedReveal>
                <MaskedReveal>
                  LET&apos;S MAKE IT{" "}
                  <em className="editorial-accent text-[#FF3B00]">real</em>.
                </MaskedReveal>
              </h1>
              <p className="font-sans font-normal text-[16px] sm:text-[18px] leading-[1.55] max-w-[46ch] text-[#0E0E0E]/80">
                Ready to bring your vision to life? I&apos;d love to hear about your project and
                explore how we can work together across print, brand systems, and digital craft.
              </p>
            </div>
          </div>

          {/* Right 35%: Edge-to-Edge 1px-Bordered Ledger Cells */}
          <div className="contact-right">
            {/* Cell 1: DIRECT EMAIL */}
            <div className="p-[clamp(28px,3.5vw,44px)] border-b border-[#0E0E0E]/15 space-y-4">
              <div className="micro-meta text-[#FF3B00]">DIRECT EMAIL</div>
              <a
                href="mailto:nitikapatodi@gmail.com"
                className="group inline-flex items-center gap-2 font-sans text-lg sm:text-xl font-medium text-[#0E0E0E] hover:text-[#FF3B00] transition-colors break-all"
              >
                <span>nitikapatodi@gmail.com</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#FF3B00]" />
              </a>
              <div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`micro-meta transition-colors ${
                    copyMessage
                      ? "text-[#FF3B00]"
                      : "text-[#0E0E0E]/65 hover:text-[#FF3B00]"
                  }`}
                >
                  {copyMessage ?? "[ COPY ]"}
                </button>
              </div>
            </div>

            {/* Cell 2: AVAILABILITY */}
            <div className="p-[clamp(28px,3.5vw,44px)] border-b border-[#0E0E0E]/15 space-y-3">
              <div className="micro-meta text-[#FF3B00]">AVAILABILITY</div>
              <p className="font-sans text-[15px] sm:text-[16px] leading-[1.55] text-[#0E0E0E]">
                Open for Select Projects — Print, Brand &amp; Digital.
              </p>
            </div>

            {/* Cell 3: ELSEWHERE */}
            <div className="p-[clamp(28px,3.5vw,44px)] flex-1 space-y-4">
              <div className="micro-meta text-[#FF3B00]">ELSEWHERE</div>
              <ul className="space-y-3 font-mono text-[12px] tracking-[0.08em] uppercase">
                <li>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0E0E0E] hover:text-[#FF3B00] transition-colors"
                  >
                    <span>LinkedIn ↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0E0E0E] hover:text-[#FF3B00] transition-colors"
                  >
                    <span>Instagram ↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/Nitika-Patodi-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0E0E0E] hover:text-[#FF3B00] transition-colors"
                  >
                    <span>Resume ↗</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
