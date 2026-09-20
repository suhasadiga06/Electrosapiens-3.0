import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Timeline",
  description: "Key dates and event-day schedule for Electrosapiens 3.0.",
}

export default function TimelinePage() {
  return (
    <>
      <section className="pt-20 pb-10 border-b border-border bg-surface2/50">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Event Schedule</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            Timeline
          </h1>
        </div>
      </section>

      <section className="py-10 md:py-12 border-b border-border">
        <div className="section-wrap max-w-3xl">
          <h2 className="text-2xl font-sora font-semibold text-text mb-4">Key dates</h2>

          <div className="overflow-hidden border border-border rounded-lg bg-surface text-sm md:text-base">
            <div className="flex flex-col sm:flex-row border-b border-border last:border-b-0">
              <div className="p-4 sm:w-1/2 font-medium text-text bg-surface2/50 sm:bg-transparent sm:border-r border-border">Registration closes</div>
              <div className="p-4 sm:w-1/2 text-text font-semibold">18 September 2026</div>
            </div>
            <div className="flex flex-col sm:flex-row border-b border-border last:border-b-0">
              <div className="p-4 sm:w-1/2 font-medium text-text bg-surface2/50 sm:bg-transparent sm:border-r border-border">Screening presentation</div>
              <div className="p-4 sm:w-1/2 text-text font-semibold">Details provided in their respective WhatsApp groups</div>
            </div>
            <div className="flex flex-col sm:flex-row border-b border-border last:border-b-0">
              <div className="p-4 sm:w-1/2 font-medium text-text bg-surface2/50 sm:bg-transparent sm:border-r border-border">Screening results</div>
              <div className="p-4 sm:w-1/2 text-text font-semibold">20 September 2026</div>
            </div>
            <div className="flex flex-col sm:flex-row border-b border-border last:border-b-0">
              <div className="p-4 sm:w-1/2 font-medium text-text bg-surface2/50 sm:bg-transparent sm:border-r border-border">Final event</div>
              <div className="p-4 sm:w-1/2 text-text font-semibold">25–26 September 2026</div>
            </div>
          </div>

          <div className="mt-8 border-l-2 border-accent pl-5">
            <h3 className="text-lg font-sora font-semibold text-text mb-2">Screening presentation</h3>
            <p className="text-muted leading-relaxed">
              After registration closes, every registered team presents its chosen problem statement and proposed solution approach in a live online screening presentation. Registrations are expected to exceed the capacity of the on-site build, so this round is selective: a panel shortlists around 50 teams across both tracks to advance to the 24-hour hackathon, ranked within each track. Every team that presents receives written feedback on its screening, whether shortlisted or not.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="section-wrap max-w-3xl">
          <h2 className="text-2xl font-sora font-semibold text-text mb-4">Event-day schedule (skeleton)</h2>
          <p className="text-muted mb-6">
            Exact clock times will be announced closer to the event, once the venue and start time are confirmed. The structure below is the relative timeline participants should plan around.
          </p>

          <div className="relative border-l border-border ml-4 md:ml-6 space-y-8 pb-4">
            
            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-accent rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-accent mb-1">Hour 0</p>
              <p className="text-text">Check-in, BOM verification, Workstation Entry Pass issued.</p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-border rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-muted mb-1">Hour 0&ndash;1</p>
              <p className="text-text">Kickoff briefing, safety walkthrough, zone assignment.</p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-border rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-muted mb-1">Hour 1</p>
              <p className="text-text">Build begins.</p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-warn rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-warn mb-1">Hour 6</p>
              <p className="text-text">
                Checkpoint gate (Breadboard Clearance Gate for Track 1, Communication &amp; Sensor Gate for Track 2) &mdash; mandatory mentor sign-off before proceeding.
              </p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-border rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-muted mb-1">~Hour 12</p>
              <p className="text-text">Meal break; optional mentor check-in round.</p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-border rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-muted mb-1">~Hour 18</p>
              <p className="text-text">Second mentor touchpoint &mdash; any team significantly behind schedule is flagged.</p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-warn rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-warn mb-1">Hour 22</p>
              <p className="text-text">Submission deadline &mdash; builds must be in their final state.</p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-border rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-muted mb-1">Hour 22&ndash;24</p>
              <p className="text-text">Live Bench Demo (Track 1) or Live Edge Demo (Track 2), and Technical Viva, per team.</p>
            </div>

            <div className="relative pl-8 md:pl-10">
              <div className="absolute w-3 h-3 bg-accent rounded-full -left-[1.5px] top-1.5 -translate-x-1/2 ring-4 ring-surface"></div>
              <p className="font-mono text-sm text-accent mb-1">Hour 24</p>
              <p className="text-text">Results and closing.</p>
            </div>

          </div>
          

        </div>
      </section>
    </>
  )
}