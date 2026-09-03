import type { Metadata } from "next"
import { Sora, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Analytics } from "@vercel/analytics/next"

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    template: "%s | Electrosapiens 3.0",
    default: "Electrosapiens 3.0 — IEEE PES Hardware Hackathon",
  },
  description:
    "A 24-hour hardware hackathon organised by IEEE PES Student Branch Chapter, GAT. Two tracks: PowerCrafters and GridMinds. Prize pool: Rs. 35,000.",
  openGraph: {
    title: "Electrosapiens 3.0",
    description: "24-hour hardware hackathon | IEEE PES, GAT | Rs. 35,000 prize pool",
    locale: "en_IN",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} ${mono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-bg text-text font-inter">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}