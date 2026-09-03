import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Tracks Overview",
  description: "Electrosapiens 3.0 features two tracks: PowerCrafters and GridMinds.",
}

export default function TracksPage() {
  return (
    <>
      <section className="pt-20 pb-10 border-b border-border bg-surface2/50">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Hackathon Tracks</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            Tracks Overview
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Electrosapiens 3.0 is organized into two tracks. Every team selects one track and works within its scope for the full 24 hours.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-12 border-b border-border">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-6">Choosing your track</h2>
          <div className="prose max-w-none text-muted">
            <p>
              The distinction is one of emphasis, not difficulty. Both tracks are scored on equivalent rubrics and both are judged at the bench.
            </p>
            <p>
              <strong>Track 1 concerns the physical circuit.</strong> Your central engineering problem is a power or analog design question: how current is routed, how a fault is detected and cleared, how a noisy signal is conditioned, how a converter is controlled. The circuit itself is the contribution.
            </p>
            <p>
              <strong>Track 2 concerns the decision.</strong> Your central engineering problem is what a system concludes from sensor data and how reliably it acts on that conclusion &mdash; on-device, without a cloud round trip. The intelligence and its resilience are the contribution.
            </p>
            <p className="p-4 bg-surface border border-border rounded-md text-text">
              <strong>A useful test:</strong> if removing the microcontroller would remove the substance of your project, you are in Track 2. If removing it would leave a circuit that still does most of the work, you are in Track 1.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 border-b border-border bg-surface2/50">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-6">What each track expects</h2>
          <div className="prose max-w-none text-muted">
            <p>
              Across both tracks, the core function of your build &mdash; the circuit, the control logic, the decision-making &mdash; is expected to be your team's own design and construction. Commercially pre-assembled modules that substitute for that core function fall outside the scope of either track, regardless of cost.
            </p>
            <p>
              Specific permitted controllers, budget caps, and sourcing requirements for each track are detailed on the BOM &amp; Sourcing page.
            </p>
            <p className="mt-4">
              <Link href="/rules/bom" className="text-accent hover:underline font-medium">&rarr; BOM &amp; Sourcing</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 border-b border-border">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-6">A note on solutions</h2>
          <div className="prose max-w-none text-muted">
            <p>
              The problem statements that follow describe a condition and an objective. They do not describe a solution.
            </p>
            <p>
              Teams choose which of the five statements in their track to pursue, and that choice is entirely the team's own &mdash; organizers do not assign problem statements. This is deliberate throughout: there is no expected topology, no reference architecture, and no correct component list. Two teams solving the same statement by entirely different means may both score highly.
            </p>
            <p>
              That choice and the approach behind it are first put forward at the online screening presentation held after registration closes. A panel shortlists around 50 teams across both tracks from this round to take part in the 24-hour on-site build.
            </p>
            <p>
              What is assessed is whether your design works under observation, and whether your team can account for it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 border-b border-border bg-surface2/50">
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
                Five problem statements are offered. Each is scoped to be achievable within a 24-hour window by a team of three to four, and each has room for a build that is considerably more than achievable.
              </p>
              <Link 
                href="/tracks/powercrafters"
                className="inline-flex items-center justify-center w-full py-3 bg-accent hover:bg-accent-h text-white rounded-md font-medium transition-colors"
              >
                View Track 1 Problem Statements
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
                Five problem statements are offered. Each centres on a decision that must be made on the device itself. A sensor that forwards readings to a dashboard is not an answer to any of these statements.
              </p>
              <Link 
                href="/tracks/gridminds"
                className="inline-flex items-center justify-center w-full py-3 bg-accent hover:bg-accent-h text-white rounded-md font-medium transition-colors"
              >
                View Track 2 Problem Statements
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}