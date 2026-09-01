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
              <p><strong>Scenario:</strong> Flight vibration sensors typically output very small, microvolt-level signals that are highly susceptible to noise. When fed directly into a flight control algorithm, that noise corrupts the control loop and can destabilize the very system the sensor was meant to protect. In an aerospace or motorsport context this margin for error is minimal, which makes the quality of the raw signal chain a safety concern rather than a cosmetic one.</p>
              <p><strong>Objective:</strong> Build a precision active filtering and amplification circuit that takes this raw microvolt-level signal and conditions it into a clean, safe 0&ndash;3.3 V range suitable for digitization. The board should reject noise without introducing new noise of its own, preserving the true shape and timing of the underlying signal. The result should be a signal chain reliable enough to feed directly into a downstream control or logging system.</p>
            </Accordion>

            <Accordion title="Theme 2 &mdash; The Peak-Power Harvester (MPPT)">
              <p><strong>Scenario:</strong> A solar panel only delivers its maximum available power at one specific voltage-current operating point, and that point shifts continuously with changes in sunlight and temperature through the day. A system that simply connects a load directly to the panel leaves a real fraction of available energy unharvested, and that inefficiency compounds over the life of an installation.</p>
              <p><strong>Objective:</strong> Build a synchronous buck converter paired with continuous maximum-power-point tracking logic that actively hunts for and holds the panel at its optimal operating point. The converter should respond to genuine changes in irradiance, including sudden shading, without losing stability. The overall system should demonstrably harvest more usable energy than a fixed-point connection under the same conditions.</p>
            </Accordion>

            <Accordion title="Theme 3 &mdash; The Active Power Conditioner (PFC)">
              <p><strong>Scenario:</strong> Heavy industrial loads often draw current in a way that no longer follows the shape of the supply voltage, distorting the waveform seen by the rest of the grid. This distortion reduces overall system efficiency, places additional stress on upstream transformers and wiring, and can result in power-factor penalties from utilities &mdash; an effect that compounds as more non-linear loads share a supply.</p>
              <p><strong>Objective:</strong> Build a hardware boost converter, dynamically controlled to reshape the input current so it tracks the supply voltage more closely, pushing the system toward a near-unity power factor. The correction should hold up under a varying load rather than working only at one fixed operating point. The improvement in power factor should be demonstrable through direct measurement.</p>
            </Accordion>

            <Accordion title="Theme 4 &mdash; The Autonomous Battery Cell Harmonizer">
              <p><strong>Scenario:</strong> Multi-cell energy storage packs degrade well before their rated life when individual cell voltages drift apart during charge and discharge cycles. Once this happens, the weakest cell effectively caps the usable capacity of the entire pack, and the imbalance tends to worsen with every subsequent cycle. Left unmanaged, this shortens the pack's service life and reduces the energy actually available to the system it powers.</p>
              <p><strong>Objective:</strong> Build a hardware-driven battery management circuit that continuously monitors the relative state of series-connected cells and actively balances them to restore parity. The circuit should detect a developing imbalance early rather than waiting for a large voltage gap to appear. The outcome should be a pack that holds its balance and its usable capacity over repeated cycles.</p>
            </Accordion>

            <Accordion title="Theme 5 &mdash; The Smart Microgrid Load Scheduler">
              <p><strong>Scenario:</strong> Off-grid renewable installations experience fluctuating generation, and when available input power drops, an installation must decide which connected loads to keep running and which to temporarily shed. This matters as much for restoring load sensibly when generation recovers as it does for shedding it responsibly in the first place &mdash; handled poorly, the switching itself can destabilize the supply it's meant to protect.</p>
              <p><strong>Objective:</strong> Build a hardware-driven load distribution management system that prioritizes and manages multiple load channels based on the health of the incoming supply. The system should shed and restore loads in a stable, sensible sequence rather than reacting to every small fluctuation. A clear indication of the system's current state should be part of the build.</p>
            </Accordion>
          </div>
        </div>
      </section>
    </>
  )
}