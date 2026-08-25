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
          <div className="flex items-center gap-4">
            {/* Back Button (Only on non-home pages) */}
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

            {/* Wordmark */}
            <Link href="/" className="flex items-baseline gap-2" aria-label="Electrosapiens 3.0 home">
              <span className="font-sora font-semibold text-lg text-text tracking-tight hidden sm:block">
                Electrosapiens
              </span>
              <span className="font-sora font-semibold text-lg text-text tracking-tight sm:hidden">
                ES
              </span>
              <span className="font-mono text-accent text-sm">3.0</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className={`${pathname === "/" ? "text-accent" : "text-muted hover:text-text"} transition-colors`}>Home</Link>
            <Link href="/tracks" className={`${pathname.startsWith("/tracks") ? "text-accent" : "text-muted hover:text-text"} transition-colors`}>Tracks</Link>
            
            {/* Simple dropdown via hover for Rules */}
            <div className="relative group py-2">
              <span className={`${pathname.startsWith("/rules") ? "text-accent" : "text-muted group-hover:text-text"} transition-colors cursor-pointer flex items-center gap-1`}>
                Rules
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5"><path d="m6 9 6 6 6-6"/></svg>
              </span>
              <div className="absolute top-full right-0 mt-0 w-48 bg-surface border border-border rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col overflow-hidden">
                <Link href="/rules/safety" className="px-4 py-2.5 hover:bg-surface2 text-muted hover:text-text transition-colors">Safety Protocol</Link>
                <Link href="/rules/general" className="px-4 py-2.5 hover:bg-surface2 text-muted hover:text-text transition-colors border-t border-border/50">General Policies</Link>
                <Link href="/rules/bom" className="px-4 py-2.5 hover:bg-surface2 text-muted hover:text-text transition-colors border-t border-border/50">BOM &amp; Sourcing</Link>
                <Link href="/rules/judging" className="px-4 py-2.5 hover:bg-surface2 text-muted hover:text-text transition-colors border-t border-border/50">Judging &amp; Evaluation</Link>
              </div>
            </div>

            <Link href="/timeline" className={`${pathname === "/timeline" ? "text-accent" : "text-muted hover:text-text"} transition-colors`}>Timeline</Link>
            <Link href="/contact" className={`${pathname === "/contact" ? "text-accent" : "text-muted hover:text-text"} transition-colors`}>Contact</Link>
            
            <a href="[GOOGLE_DRIVE_LINK]" target="_blank" rel="noopener noreferrer" className="ml-2 px-4 py-2 bg-surface2 border border-border hover:border-accent text-text rounded-md transition-colors">
              Rulebook PDF
            </a>
          </nav>

          {/* Mobile Hamburger button (hidden on desktop) */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            className="md:hidden flex flex-col gap-[5px] p-2 group"
          >
            <span className="block w-6 h-[2px] bg-muted group-hover:bg-text transition-colors rounded-full" />
            <span className="block w-6 h-[2px] bg-muted group-hover:bg-text transition-colors rounded-full" />
            <span className="block w-6 h-[2px] bg-muted group-hover:bg-text transition-colors rounded-full" />
          </button>
        </div>
      </header>

      <div className="h-16" aria-hidden="true" />

      {/* NavDrawer is now only used on Mobile */}
      <NavDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}