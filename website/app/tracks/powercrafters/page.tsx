import type { Metadata } from "next"
import Link from "next/link"
import Accordion from "@/components/Accordion"

export const metadata: Metadata = {
  title: "Track 1 &mdash; PowerCrafters",
  description: "PowerCrafters: Hardwiring the Future of Energy. Discrete hardware challenges for Electrosapiens 3.0.",
}

export default function PowerCraftersPage() {
  return (
    <>
      <section className="pt-24 pb-16 border-b border-border bg-surface2/30">
        <div className="section-wrap max-w-4xl">
          <p className="mono-label mb-4 text-accent">Track 1</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-4">
            PowerCrafters
          </h1>
          <p className="text-xl text-muted font-medium mb-8">
            Theme: Hardwiring the Future of Energy
          </p>
          
          <div className="prose max-w-none text-muted mb-8">
            <p className="text-lg leading-relaxed">
              Track 1 concerns the hardware itself &mdash; the converters, protection stages, precision signal chains, and load management circuitry that determine whether an energy system performs or fails. Five problem statements are offered. Each is scoped to be achievable within a 24-hour window by a team of three to four, and each has room for a build that is considerably more than achievable.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-8">Problem Statements</h2>
          
          <div className="space-y-4">
            <Accordion title="Theme 1 &mdash; The Airborne Signal Conditioner">
              <p><strong>Scenario:</strong> Flight vibration sensors produce noisy, micro-volt signals that corrupt flight control algorithms if fed in raw. In an aerospace or motorsport context, that margin for error is minimal, making the raw signal chain a safety concern rather than a cosmetic one.</p>
              <p><strong>Objective:</strong> Build a precision active filtering and amplification board that conditions the signal to a safe 0&ndash;3.3V level. The board should reject noise without introducing new noise of its own, preserving the true shape of the underlying signal.</p>
            </Accordion>

            <Accordion title="Theme 2 &mdash; The Peak-Power Harvester (MPPT)">
              <p><strong>Scenario:</strong> Solar panels are inefficient unless operated at their exact optimal voltage/current point, which shifts constantly. A system that simply connects a load directly to the panel leaves real energy unharvested as conditions change through the day.</p>
              <p><strong>Objective:</strong> Build a synchronous buck converter and program continuous maximum-power-point tracking. The converter should track genuine changes in irradiance, including sudden shading, without losing stability.</p>
            </Accordion>

            <Accordion title="Theme 3 &mdash; The Active Power Conditioner (PFC)">
              <p><strong>Scenario:</strong> Heavy industrial loads distort the grid, causing inefficiency and power-factor penalties. This distortion places additional stress on upstream transformers and wiring as more non-linear loads share a supply.</p>
              <p><strong>Objective:</strong> Build a hardware boost converter, dynamically controlled to shape input current toward near-unity power factor. The correction should hold up under a varying load, with the improvement demonstrable through direct measurement.</p>
            </Accordion>

            <Accordion title="Theme 4 &mdash; The Autonomous Battery Cell Harmonizer">
              <p><strong>Scenario:</strong> Multi-cell energy storage packs fail prematurely if individual cell voltages become unbalanced. Left unmanaged, the imbalance tends to worsen with every cycle, capping the pack's usable capacity.</p>
              <p><strong>Objective:</strong> Build a hardware-driven BMS cell balancing circuit. The circuit should detect a developing imbalance early and restore parity before it shortens the pack's service life.</p>
            </Accordion>

            <Accordion title="Theme 5 &mdash; The Smart Microgrid Load Scheduler">
              <p><strong>Scenario:</strong> Off-grid renewable installations face fluctuating generation. When input power dips, the system must prioritize essential facilities over non-essential loads. Handled poorly, the switching itself can destabilize the very supply it's meant to protect.</p>
              <p><strong>Objective:</strong> Build an autonomous, hardware-only load distribution manager. The system should shed and restore load channels in a stable sequence, with a clear indication of its current state.</p>
            </Accordion>
          </div>
        </div>
      </section>
    </>
  )
}