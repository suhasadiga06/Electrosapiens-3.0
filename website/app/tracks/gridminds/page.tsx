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
          
          <div className="prose max-w-none text-muted mb-8">
            <p className="text-lg leading-relaxed">
              Track 2 concerns what a system decides and how dependably it acts. Each statement centres on a decision that must be made on the device itself &mdash; because the latency, the connectivity, or the trust model does not permit sending the question elsewhere. Five problem statements are offered. A recurring standard across this track: a sensor that forwards readings to a dashboard is not an answer to any of these statements. The device must reach a conclusion.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-8">Problem Statements</h2>
          
          <div className="space-y-4">
            <Accordion title="Theme 1 &mdash; Edge-AI Predictive Maintenance Node">
              <p><strong>Scenario:</strong> Industrial motors often fail from bearing wear that develops gradually over weeks but manifests as a fast mechanical failure within milliseconds. Sending sensor data to the cloud for analysis introduces latency far too slow to catch this kind of fast-developing fault, and a network outage removes monitoring entirely at the moment it may be needed most.</p>
              <p><strong>Objective:</strong> Build an edge monitoring node that performs on-device signal analysis to continuously assess motor health and raise a local alarm the moment a developing fault is detected, without relying on a cloud connection. The node should distinguish a genuinely developing fault from ordinary variation in how the motor runs. The resulting alert should arrive quickly enough to be actionable.</p>
            </Accordion>

            <Accordion title="Theme 2 &mdash; Secure CAN-Bus Intrusion Detection &amp; Isolation">
              <p><strong>Scenario:</strong> Software-defined vehicles rely on internal CAN networks designed for reliability rather than authentication, which means any connected node can transmit any frame identifier on the bus. This makes it practically possible for an unauthorized device to inject spoofed messages into a vehicle's internal communication, with real safety implications if left undetected.</p>
              <p><strong>Objective:</strong> Build an inline guard node that monitors CAN frame traffic in real time and isolates the bus the moment it detects an unauthorized or spoofed frame. The node needs to make this call within the timing budget the bus itself operates on, since a slow response defeats the purpose of the protection. The system should reliably distinguish a genuine intrusion from ordinary bus traffic.</p>
            </Accordion>

            <Accordion title="Theme 3 &mdash; Off-Grid Mesh Emergency Communications &amp; Sensor Relay">
              <p><strong>Scenario:</strong> Substation failures and natural hazards routinely damage or destroy cellular and internet infrastructure across a wide area, precisely when coordination and telemetry are most needed. Relying on conventional networks in this kind of scenario is unreliable by design, since the same event that creates the emergency often takes down the infrastructure meant to report on it.</p>
              <p><strong>Objective:</strong> Build a self-healing wireless mesh network that routes telemetry across multiple nodes to a base station without depending on Wi-Fi routers or internet connectivity. The network should continue functioning as individual nodes drop out or link quality degrades, rerouting around failures automatically. The resulting mesh should scale to a meaningful number of nodes while remaining functional under real-world radio conditions.</p>
            </Accordion>

            <Accordion title="Theme 4 &mdash; Hardware-Authenticated Smart Energy Gateway">
              <p><strong>Scenario:</strong> Renewable microgrids are increasingly exposed to cyber-physical attacks in which a compromised or spoofed meter reports fabricated consumption or generation data to a utility. Because financial settlements and operational decisions are made directly from this data, an attacker who can convincingly fake a reading can cause real financial and operational harm.</p>
              <p><strong>Objective:</strong> Build an energy metering gateway that signs power telemetry using hardware-based cryptography before it is transmitted onward, so a receiving system can verify the data actually originated from a trusted device. The gateway should manage its cryptographic keys securely and handle verification failures in a well-defined way. The result should be a metering system a downstream utility can trust with confidence.</p>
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