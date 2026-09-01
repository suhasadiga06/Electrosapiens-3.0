"use client"

import { useState } from "react"

interface CopyPhoneProps {
  /** Full number in E.164 form, e.g. "+919071694160". This exact string is what gets copied. */
  number: string
  /** Tighter sizing and no inline "Copied" label — for narrow columns. */
  compact?: boolean
}

/** "+919071694160" -> "+91 90716 94160" for on-screen display. */
function formatDisplay(e164: string): string {
  const match = e164.match(/^(\+\d{1,3})(\d{5})(\d{5})$/)
  return match ? `${match[1]} ${match[2]} ${match[3]}` : e164
}

/** Synchronous fallback for browsers without the async clipboard API (older/non-secure contexts). */
function legacyCopy(value: string): boolean {
  try {
    const el = document.createElement("textarea")
    el.value = value
    el.setAttribute("readonly", "")
    el.style.position = "fixed"
    el.style.top = "-9999px"
    document.body.appendChild(el)
    el.select()
    el.setSelectionRange(0, value.length) // iOS Safari needs an explicit range to select in a hidden field
    const ok = document.execCommand("copy")
    document.body.removeChild(el)
    return ok
  } catch {
    return false
  }
}

export default function CopyPhone({ number, compact = false }: CopyPhoneProps) {
  const [copied, setCopied] = useState(false)
  const display = formatDisplay(number)

  const confirm = () => {
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(number).then(confirm, () => {
        if (legacyCopy(number)) confirm()
      })
      return
    }
    if (legacyCopy(number)) confirm()
  }

  const iconSize = compact ? 12 : 14

  return (
    <div className={`flex items-center ${compact ? "gap-1.5" : "gap-2"}`}>
      <a
        href={`tel:${number}`}
        className={`inline-block -my-1.5 py-1.5 font-mono tracking-tight text-muted hover:text-accent active:text-accent transition-colors ${
          compact ? "text-xs" : ""
        }`}
      >
        {display}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Phone number copied" : `Copy ${display}`}
        className={`relative flex-shrink-0 touch-manipulation rounded-md border border-border flex items-center justify-center text-muted hover:text-text hover:bg-surface2 active:bg-surface2 transition-colors before:absolute before:-inset-2.5 before:content-[''] ${
          compact ? "w-6 h-6" : "w-8 h-8"
        }`}
      >
        {copied ? (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
      </button>
      {!compact && (
        <span className="font-mono text-xs text-accent" role="status" aria-live="polite">
          {copied ? "Copied" : ""}
        </span>
      )}
      {compact && (
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Copied" : ""}
        </span>
      )}
    </div>
  )
}
