"use client"

import { useEffect, useState } from "react"

// Electrosapiens 3.0 kicks off 25 September 2026, 00:00 IST
const EVENT_START = new Date("2026-09-25T00:00:00+05:30").getTime()
const DAY_MS = 86_400_000

// 12-point poster starburst (outer radius 50%, inner 34%)
const BURST =
  "polygon(100% 50%,82.84% 58.81%,93.3% 75%,74.04% 74.04%,75% 93.3%,58.81% 82.84%,50% 100%,41.19% 82.84%,25% 93.3%,25.96% 74.04%,6.7% 75%,17.16% 58.81%,0% 50%,17.16% 41.19%,6.7% 25%,25.96% 25.96%,25% 6.7%,41.19% 17.16%,50% 0%,58.81% 17.16%,75% 6.7%,74.04% 25.96%,93.3% 25%,82.84% 41.19%)"

export default function EventCountdown({ size = "lg" }: { size?: "sm" | "lg" }) {
  const [days, setDays] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setDays(Math.ceil((EVENT_START - Date.now()) / DAY_MS))
    update()
    const id = setInterval(update, 60 * 60 * 1000)
    return () => clearInterval(id)
  }, [])

  // Nothing until the client has computed a value; hide once the event is over.
  if (days === null || days < -1) return null

  const showNumber = days >= 1
  const big = showNumber ? String(days) : "⚡"
  const sm = size === "sm"
  const bottom = sm
    ? (days >= 2 ? "days" : days === 1 ? "day" : days === 0 ? "today" : "live")
    : (days >= 2 ? "days to go" : days === 1 ? "day to go" : days === 0 ? "today" : "live now")
  const fullBottom = days >= 2 ? `${days} days to go` : days === 1 ? "1 day to go" : days === 0 ? "starts today" : "live now"

  return (
    <a
      href="#registration"
      aria-label={`Electrosapiens 3.0 starts 25 September — ${fullBottom}`}
      className={`countdown-burst pointer-events-auto grid place-items-center text-white ${
        sm ? "h-16 w-16" : "h-24 w-24 sm:h-28 sm:w-28 lg:h-36 lg:w-36"
      }`}
    >
      {/* back + front starburst layers */}
      <span aria-hidden className="absolute inset-0 bg-[#7F1D1D]" style={{ clipPath: BURST, transform: "rotate(15deg)" }} />
      <span aria-hidden className="absolute inset-0 bg-[#B91C1C]" style={{ clipPath: BURST }} />

      <span className="relative z-10 flex flex-col items-center leading-none">
        <span
          className={`font-mono font-semibold uppercase text-white/80 ${
            sm ? "text-[6px] tracking-[0.06em]" : "text-[8px] tracking-[0.12em] sm:text-[9px] lg:text-[11px]"
          }`}
        >
          25 Sep
        </span>
        <span
          className={`font-sora font-extrabold tabular-nums ${
            sm ? "text-lg" : "my-0.5 text-2xl sm:text-3xl lg:text-[2.75rem]"
          }`}
        >
          {big}
        </span>
        <span
          className={`font-sora font-bold uppercase tracking-wide ${
            sm ? "text-[6px]" : "text-[8px] sm:text-[9px] lg:text-[11px]"
          }`}
        >
          {bottom}
        </span>
      </span>
    </a>
  )
}
