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
      <section className="pt-20 pb-10 border-b border-border bg-surface2/50">
        <div className="section-wrap max-w-4xl">
          <p className="mono-label mb-4 text-accent">Track 2</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-4">
            GridMinds
          </h1>
          <p className="text-xl text-muted font-medium mb-8">
            Theme: Applied Intelligence for Power Systems
          </p>
          
          <div className="prose max-w-none text-muted mb-8">
            <p className="text-lg leading-relaxed">
              Track 2 concerns what a system decides and how dependably it acts. Each statement centres on a decision that must be made on the device itself &mdash; because the latency, the connectivity, or the trust model does not permit sending the question elsewhere. Five problem statements are offered. A recurring standard across this track: a sensor that forwards readings to a dashboard is not an answer to any of these statements. The device must reach a conclusion.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-6">Problem Statements</h2>
          
          <div className="space-y-4">
            <Accordion title="Theme 1 &mdash; Edge-AI Predictive Maintenance Node">
              <p><strong>Scenario:</strong> Industrial motors fail unexpectedly due to bearing wear; cloud analysis is too slow to catch fast mechanical failures. A network outage removes monitoring entirely at the exact moment it may be needed most.</p>
              <p><strong>Objective:</strong> Build an edge monitoring node with on-device FFT or anomaly-detection logic that classifies motor health and triggers a local alarm without cloud latency. The node should distinguish a genuinely developing fault from ordinary variation in how the motor runs.</p>
            </Accordion>

            <Accordion title="Theme 2 &mdash; Secure CAN-Bus Intrusion Detection &amp; Isolation">
              <p><strong>Scenario:</strong> Software-defined vehicles are vulnerable to spoofing attacks on their internal CAN networks. Because the protocol was designed for reliability rather than authentication, any connected node can transmit any frame identifier on the bus.</p>
              <p><strong>Objective:</strong> Build an inline Guard Node that analyzes CAN frame IDs in real time and isolates the bus on detecting an unauthorized frame. The node needs to make this call within the timing budget the bus itself operates on, since a slow response defeats the purpose.</p>
            </Accordion>

            <Accordion title="Theme 3 &mdash; Off-Grid Mesh Emergency Communications &amp; Sensor Relay">
              <p><strong>Scenario:</strong> Substation disasters or natural hazards frequently destroy cellular and internet infrastructure. This tends to happen precisely when coordination and telemetry are needed most.</p>
              <p><strong>Objective:</strong> Build a self-healing wireless mesh network that routes telemetry across nodes to a base station without Wi-Fi routers or internet. The network should keep functioning as individual nodes drop out, rerouting around failures automatically.</p>
            </Accordion>

            <Accordion title="Theme 4 &mdash; Hardware-Authenticated Smart Energy Gateway">
              <p><strong>Scenario:</strong> Renewable microgrids face cyber-physical threats where spoofed power meters send fake data to utilities. Because financial settlements are made directly from this data, a convincingly faked reading can cause real operational harm.</p>
              <p><strong>Objective:</strong> Build an energy metering gateway that signs power telemetry with hardware cryptography before transmission. The gateway should manage its keys securely and handle a failed verification in a well-defined way.</p>
            </Accordion>

            <Accordion title="Theme 5 &mdash; Off-Grid Flash Flood Early Warning Systems">
              <p><strong>Scenario:</strong> In disasters such as Nepal's August 2026 glacial lake outburst flood, a flood wave can reach downstream villages within minutes of the triggering event upstream, leaving very little time to react. The same event that causes the flood frequently destroys the roads, bridges, and cell towers a warning would normally travel through &mdash; disabling the very infrastructure a warning system would depend on.</p>
              <p><strong>Objective:</strong> Build a hardware early-warning node that detects a rapid rise in water level or ground vibration consistent with an upstream debris flow, and relays that alert downstream over a communication path that survives the same event that disables cellular infrastructure. The system needs to reach a decision and transmit its alert within a short time window, and to keep operating reliably on its own power over long unattended periods.</p>
            </Accordion>
          </div>
        </div>
      </section>
    </>
  )
}