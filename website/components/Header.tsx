"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import NavDrawer from "./NavDrawer"

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isHome = pathname === "/"

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-200 ${
          scrolled
            ? "bg-surface/95 backdrop-blur border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="section-wrap flex items-center justify-between h-16">

          {/* Left: Back button + Wordmark */}
          <div className="flex items-center gap-3">
            {!isHome && (
              <button
                onClick={() => router.back()}
                className="flex items-center justify-center p-2 -ml-2 text-muted hover:text-text hover:bg-surface2 rounded-md transition-colors"
                aria-label="Go back"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}

            <Link href="/" className="flex items-center gap-2" aria-label="Electrosapiens 3.0 home">
              <img
                src="/logos/Electrosapiens_logo.jpeg"
                alt="Electrosapiens Logo"
                className="h-8 w-auto object-contain mix-blend-multiply"
              />
              <span className="font-sora font-semibold text-lg text-text tracking-tight">
                Electrosapiens
              </span>
              <span className="font-mono text-accent text-sm">3.0</span>
            </Link>
          </div>

          {/* Right: Hamburger — same on all screen sizes */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            className="flex flex-col gap-[5px] p-2 group"
          >
            <span className="block w-6 h-[2px] bg-muted group-hover:bg-text transition-colors rounded-full" />
            <span className="block w-6 h-[2px] bg-muted group-hover:bg-text transition-colors rounded-full" />
            <span className="block w-6 h-[2px] bg-muted group-hover:bg-text transition-colors rounded-full" />
          </button>
        </div>
      </header>

      <div className="h-16" aria-hidden="true" />

      <NavDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}