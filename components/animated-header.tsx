"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"

interface AnimatedHeaderProps {
  scrolled?: boolean
}

export function AnimatedHeader({ scrolled: scrolledProp }: AnimatedHeaderProps) {
  const [internalScrolled, setInternalScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setInternalScrolled(window.scrollY > 40)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrolled = scrolledProp ?? internalScrolled

  const isActive = (path: string) => {
    if (path === "/work") {
      return pathname === "/work" || pathname.startsWith("/work/")
    }
    return pathname === path
  }

  const navItems = [
    { href: "/", label: "HOME", index: "01" },
    { href: "/work", label: "WORK", index: "02" },
    { href: "/about", label: "ABOUT", index: "03" },
    { href: "/contact", label: "CONTACT", index: "04" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-[#0E0E0E]/15 transition-colors duration-300 ${
        scrolled ? "bg-[#F4F3EE]/95 backdrop-blur-md" : "bg-[#F4F3EE]"
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-4 sm:px-10 md:px-14 py-4 sm:py-5">
        <Link href="/" className="group inline-flex items-center gap-2 shrink-0">
          <span
            className="inline-block w-[8px] h-[8px] sm:w-[9px] sm:h-[9px] bg-[#FF3B00] transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
          <span className="font-display font-bold tracking-[0.04em] text-[#0E0E0E] text-[13px] sm:text-[15px] uppercase whitespace-nowrap">
            Nitika Patodi
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-7 md:gap-9">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative pb-1 font-mono font-normal text-[10px] sm:text-[11px] tracking-[0.06em] sm:tracking-[0.08em] uppercase border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? "text-[#0E0E0E] border-[#FF3B00]"
                    : "text-[#0E0E0E]/75 border-transparent hover:text-[#0E0E0E] hover:border-[#FF3B00]"
                }`}
              >
                <span className="hidden sm:inline text-[#FF3B00] mr-1">{item.index}</span>
                {item.label}
              </Link>
            )
          })}
          <a
            href="/Nitika-Patodi-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="relative pb-1 font-mono font-normal text-[10px] sm:text-[11px] tracking-[0.06em] sm:tracking-[0.08em] uppercase border-b-2 border-transparent text-[#0E0E0E]/75 hover:text-[#0E0E0E] hover:border-[#FF3B00] transition-colors whitespace-nowrap"
          >
            <span className="hidden sm:inline text-[#FF3B00] mr-1">05</span>
            RESUME ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
