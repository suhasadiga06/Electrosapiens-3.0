import type { Metadata } from "next"
import Link from "next/link"
import Accordion from "@/components/Accordion"

export const metadata: Metadata = {
  title: "Track 2 &mdash; GridMinds",
  description: "GridMinds: Applied Intelligence for Power Systems. Embedded intelligence challenges for Electrosapiens 3.0.",
}

export default function GridMindsPage() {
  return (
    <>
      <section className="pt-24 pb-16 border-b border-border bg-surface2/30">
        <div className="section-wrap max-w-4xl">
          <p className="mono-label mb-4 text-accent">Track 2</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-4">
            GridMinds
          </h1>
          <p className="text-xl text-muted font-medium mb-8">
            Theme: Applied Intelligence for Power Systems
          </p>
          
          <div className="bg-surface border border-border p-6 rounded-lg">
            <h2 className="text-lg font-sora font-semibold text-text mb-4">Technical constraints</h2>
            <div className="prose prose-invert prose-sm max-w-none text-muted">
              <p>These constraints apply to every problem statement in this track and are mandatory.</p>
              <p>
                ESP32, STM32, and Raspberry Pi boards are permitted as the system brain. <strong>Arduino boards and Arduino-abstraction libraries are strictly prohibited.</strong>
              </p>
              <p>
                Any library implementing a challenge's core intelligence &mdash; mesh routing, anomaly detection, or cryptographic verification, for example &mdash; may be used only as a reference; each team must be able to explain and live-modify the core logic on request. Pre-assembled motor drivers, relay modules, and converter shields are not permitted.
              </p>
              <p className="border-t border-border pt-4 mt-4 text-sm">
                Every problem statement in this track is also subject to the <Link href="/rules/safety" className="text-accent hover:underline">Mandatory Safety Protocol</Link> in full. Budget for every build in this track is capped under the <Link href="/rules/bom" className="text-accent hover:underline">BOM &amp; Sourcing rules</Link>, with an additional spares allowance specific to this track.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-8">Problem Statements</h2>
          
          <div className="space-y-4">
            <Accordion title="S1 &mdash; Edge-AI Predictive Maintenance Node">
              <p><strong>Scenario:</strong> Industrial motors fail unexpectedly due to bearing wear; cloud analysis is too slow to catch fast mechanical failures.</p>
              <p><strong>Objective:</strong> Build an edge monitoring node with on-device FFT or anomaly-detection logic that classifies motor health and triggers a local alarm without cloud latency.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Acquire live vibration and thermal data from sensor breakouts.</li>
                <li>Implement genuine on-device signal processing &mdash; FFT or an equivalent method &mdash; to classify motor health; a cloud pass-through does not satisfy this requirement.</li>
                <li>Trigger a local hardware alarm the instant an anomaly is classified.</li>
                <li>Be able to explain and live-modify the core detection logic on request.</li>
              </ul>
            </Accordion>

            <Accordion title="S2 &mdash; Secure CAN-Bus Intrusion Detection &amp; Isolation">
              <p><strong>Scenario:</strong> Software-defined vehicles are vulnerable to spoofing attacks on their internal CAN networks.</p>
              <p><strong>Objective:</strong> Build an inline guard node that analyzes CAN frame IDs in real time and isolates the bus on detecting an unauthorized frame.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Establish two-node CAN communication with correct transceivers and bus termination.</li>
                <li>Build an inline guard node that analyzes frame IDs and timing in real time.</li>
                <li>Actuate a physical isolation output on detecting an unauthorized frame or injection attack.</li>
                <li>Stream a security log over Wi-Fi or Bluetooth Low Energy.</li>
              </ul>
            </Accordion>

            <Accordion title="S3 &mdash; Off-Grid Mesh Emergency Communications &amp; Sensor Relay">
              <p><strong>Scenario:</strong> Substation disasters or natural hazards frequently destroy cellular and internet infrastructure.</p>
              <p><strong>Objective:</strong> Build a self-healing wireless mesh network that routes telemetry across nodes to a base station without Wi-Fi routers or internet access.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Deploy three or more nodes forming a genuine multi-hop wireless mesh; a single direct link relabeled as a mesh does not satisfy this requirement.</li>
                <li>Route live sensor telemetry across intermediate nodes to a central base station display.</li>
                <li>Demonstrate self-healing behaviour when a node is powered down mid-operation.</li>
                <li>Operate entirely without Wi-Fi routers or internet connectivity.</li>
              </ul>
            </Accordion>

            <Accordion title="S4 &mdash; Hardware-Authenticated Smart Energy Gateway">
              <p><strong>Scenario:</strong> Renewable microgrids face cyber-physical threats where spoofed power meters send fake data to utilities.</p>
              <p><strong>Objective:</strong> Build an energy metering gateway that signs power telemetry with hardware cryptography before transmission.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Acquire live power (current and voltage) telemetry from sensor breakouts.</li>
                <li>Sign each telemetry reading using hardware cryptography &mdash; an ESP32 crypto accelerator or HMAC, for example &mdash; before transmission.</li>
                <li>Reject and flag a spoofed or unsigned reading injected live by a judge.</li>
                <li>Display verification status, accepted or rejected, for each reading.</li>
              </ul>
            </Accordion>
          </div>
        </div>
      </section>
    </>
  )
}