# Track 2 — GridMinds

**Theme:** Applied Intelligence for Power Systems

## Technical constraints

These constraints apply to every problem statement in this track and
are mandatory.

ESP32, STM32, and Raspberry Pi boards are permitted as the system
brain. Arduino boards and Arduino-abstraction libraries are strictly
prohibited. Any library implementing a challenge's core intelligence —
mesh routing, anomaly detection, or cryptographic verification, for
example — may be used only as a reference; each team must be able to
explain and live-modify the core logic on request. Pre-assembled motor
drivers, relay modules, and converter shields are not permitted.

Every problem statement in this track is also subject to the Mandatory
Safety Protocol in full. See Rules & Regulations — Safety Protocol.
Budget for every build in this track is capped under the BOM &
Sourcing rules, with an additional spares allowance specific to this
track. See Rules & Regulations — BOM & Sourcing.

## Problem statements

Render each of the following as an individual card or accordion item.

---

### Theme 1 — Edge-AI Predictive Maintenance Node

**Scenario:** Industrial motors fail unexpectedly due to bearing wear; cloud analysis is too slow to catch fast mechanical failures. A network outage removes monitoring entirely at the exact moment it may be needed most.

**Objective:** Build an edge monitoring node with on-device FFT or anomaly-detection logic that classifies motor health and triggers a local alarm without cloud latency. The node should distinguish a genuinely developing fault from ordinary variation in how the motor runs.

---

### Theme 2 — Secure CAN-Bus Intrusion Detection & Isolation

**Scenario:** Software-defined vehicles are vulnerable to spoofing attacks on their internal CAN networks. Because the protocol was designed for reliability rather than authentication, any connected node can transmit any frame identifier on the bus.

**Objective:** Build an inline Guard Node that analyzes CAN frame IDs in real time and isolates the bus on detecting an unauthorized frame. The node needs to make this call within the timing budget the bus itself operates on, since a slow response defeats the purpose.

---

### Theme 3 — Off-Grid Mesh Emergency Communications & Sensor Relay

**Scenario:** Substation disasters or natural hazards frequently destroy cellular and internet infrastructure. This tends to happen precisely when coordination and telemetry are needed most.

**Objective:** Build a self-healing wireless mesh network that routes telemetry across nodes to a base station without Wi-Fi routers or internet. The network should keep functioning as individual nodes drop out, rerouting around failures automatically.

---

### Theme 4 — Hardware-Authenticated Smart Energy Gateway

**Scenario:** Renewable microgrids face cyber-physical threats where spoofed power meters send fake data to utilities. Because financial settlements are made directly from this data, a convincingly faked reading can cause real operational harm.

**Objective:** Build an energy metering gateway that signs power telemetry with hardware cryptography before transmission. The gateway should manage its keys securely and handle a failed verification in a well-defined way.

---

### Theme 5 — Off-Grid Flash Flood Early Warning Systems

**Scenario:** In disasters such as Nepal\'s August 2026 glacial lake outburst flood, a flood wave can reach downstream villages within minutes of the triggering event upstream, leaving very little time to react. The same event that causes the flood frequently destroys the roads, bridges, and cell towers a warning would normally travel through — disabling the very infrastructure a warning system would depend on.

**Objective:** Build a hardware early-warning node that detects a rapid rise in water level or ground vibration consistent with an upstream debris flow, and relays that alert downstream over a communication path that survives the same event that disables cellular infrastructure. The system needs to reach a decision and transmit its alert within a short time window, and to keep operating reliably on its own power over long unattended periods.
