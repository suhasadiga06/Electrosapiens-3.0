"use client"

import { useState } from "react"

interface AccordionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

export default function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border border-border rounded-lg bg-surface overflow-hidden transition-colors hover:border-border/80">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:bg-surface2"
        aria-expanded={isOpen}
      >
        <span className="font-sora font-semibold text-lg text-text pr-4">{title}</span>
        <span className={`flex-shrink-0 w-6 h-6 rounded-full border border-border flex items-center justify-center transition-transform duration-200 ${isOpen ? "rotate-180 bg-surface2 text-text" : "text-muted"}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </span>
      </button>
      
      <div 
        className={`px-6 overflow-hidden transition-all duration-200 ease-in-out ${
          isOpen ? "max-h-[1000px] py-5 border-t border-border opacity-100" : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="prose prose-invert prose-p:text-muted prose-strong:text-text max-w-none">
          {children}
        </div>
      </div>
    </div>
  )
}