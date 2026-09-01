"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface Props {
  open: boolean
  onClose: () => void
}

interface NavItem {
  label: string
  href?: string
  children?: { label: string; href: string }[]
}

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Tracks",
    href: "/tracks",
    children: [
      { label: "PowerCrafters", href: "/tracks/powercrafters" },
      { label: "GridMinds",     href: "/tracks/gridminds" },
    ],
  },
  {
    label: "Rules & Regulations",
    children: [
      { label: "Safety Protocol",      href: "/rules/safety" },
      { label: "General Policies",     href: "/rules/general" },
      { label: "BOM & Sourcing",       href: "/rules/bom" },
      { label: "Judging & Evaluation", href: "/rules/judging" },
    ],
  },
  { label: "Timeline", href: "/timeline" },
  { label: "Contact",  href: "/contact" },
]

export default function NavDrawer({ open, onClose }: Props) {
  const pathname = usePathname()
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-neutral-800/30 backdrop-blur-sm transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-surface border-l border-border flex flex-col
          transform transition-transform duration-200 ease-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <span className="font-mono text-xs tracking-widest uppercase text-accent">Menu</span>
          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="w-8 h-8 flex items-center justify-center text-muted hover:text-text transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="2" y1="2" x2="16" y2="16" />
              <line x1="16" y1="2" x2="2" y2="16" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
          {NAV.map((item) => (
            <div key={item.label}>
              {item.href ? (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={`block py-2.5 text-sm font-medium transition-colors ${
                    pathname === item.href ? "text-text" : "text-muted hover:text-text"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <p className="pt-4 pb-1 text-xs font-mono tracking-widest uppercase text-accent">
                  {item.label}
                </p>
              )}
              {item.children && (
                <div className="pl-3 border-l border-border space-y-0.5 mt-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onClose}
                      className={`block py-2 text-sm transition-colors ${
                        pathname === child.href ? "text-text" : "text-muted hover:text-text"
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="px-6 py-5 border-t border-border">
          <a
            href="[GOOGLE_DRIVE_LINK]"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted hover:text-text transition-colors"
          >
            Download Official Rulebook (PDF)
          </a>
        </div>
      </div>
    </>
  )
}