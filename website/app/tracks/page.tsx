import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Tracks Overview",
  description: "Electrosapiens 3.0 features two tracks: PowerCrafters and GridMinds.",
}

export default function TracksPage() {
  return (
    <>
      <section className="pt-24 pb-16 border-b border-border bg-surface2/30">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Hackathon Tracks</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            Tracks Overview
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Electrosapiens 3.0 is organized into two tracks. Every team selects one track and works within its constraints for the full duration of the event.
          </p>
        </div>
      </section>

      <section className="py-16 border-b border-border">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-6">Which track is for you</h2>
          <div className="prose prose-invert max-w-none text-muted">
            <p>
              Track 1 corresponds to participants building power and analog hardware directly, from discrete components, with no pre-assembled modules involved. Track 2 corresponds to participants building the intelligence and security layer on top of a permitted development board, interfaced to real sensors.
            </p>
            <p className="p-4 bg-surface border border-border rounded-md text-text">
              <strong>As a general rule:</strong> if the core of a proposed idea is the physical circuit itself, it belongs in Track 1. If the core of the idea is the decision a board makes based on sensor data, it belongs in Track 2.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-border bg-surface/30">
        <div className="section-wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Track 1 Card */}
            <div className="bg-surface2 border border-border p-8 rounded-xl flex flex-col h-full">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-wider rounded-full mb-4">
                  Track 1
                </span>
                <h2 className="text-2xl font-sora font-semibold text-text mb-2">PowerCrafters</h2>
                <p className="text-muted font-medium">Theme: Hardwiring the Future of Energy</p>
              </div>
              <p className="text-muted mb-8 flex-1">
                Track 1 is a discrete-hardware track. Fifteen problem statements are available, including a three-statement Aerospace &amp; Avionics extension. Full technical constraints and the complete list of problem statements are provided on the Track 1 page.
              </p>
              <Link 
                href="/tracks/powercrafters"
                className="inline-flex items-center justify-center w-full py-3 bg-accent hover:bg-accent-h text-white rounded-md font-medium transition-colors"
              >
                View Track 1 Details
              </Link>
            </div>

            {/* Track 2 Card */}
            <div className="bg-surface2 border border-border p-8 rounded-xl flex flex-col h-full">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent font-mono text-xs uppercase tracking-wider rounded-full mb-4">
                  Track 2
                </span>
                <h2 className="text-2xl font-sora font-semibold text-text mb-2">GridMinds</h2>
                <p className="text-muted font-medium">Theme: Applied Intelligence for Power Systems</p>
              </div>
              <p className="text-muted mb-8 flex-1">
                Track 2 is an embedded-intelligence track built on a permitted development board. Four problem statements are available. Full technical constraints and the complete list of problem statements are provided on the Track 2 page.
              </p>
              <Link 
                href="/tracks/gridminds"
                className="inline-flex items-center justify-center w-full py-3 bg-accent hover:bg-accent-h text-white rounded-md font-medium transition-colors"
              >
                View Track 2 Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-6">Selecting a problem statement</h2>
          <div className="prose prose-invert max-w-none text-muted">
            <p>
              To prevent mentor time and bench equipment from bottlenecking around the same two or three popular problem statements, teams submit their top three preferred problem statements within their chosen track during Phase 2. 
            </p>
            <p>
              Organizers then assign each team its final problem statement to balance load across mentors and equipment. A per-statement team cap will be announced alongside the Phase 2 shortlist results.
            </p>
            <p>
              See the <Link href="/timeline" className="text-accent hover:underline">Timeline page</Link> for where this falls in the overall event schedule, and the <Link href="/rules/judging" className="text-accent hover:underline">Judging &amp; Evaluation page</Link> for how Phase 1 and Phase 2 are scored.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}