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

### Problem Statement S1 — Edge-AI Predictive Maintenance Node

**Scenario:** Industrial motors fail unexpectedly due to bearing wear;
cloud analysis is too slow to catch fast mechanical failures.

**Objective:** Build an edge monitoring node with on-device FFT or
anomaly-detection logic that classifies motor health and triggers a
local alarm without cloud latency.

**System requirements:**
1. Acquire live vibration and thermal data from sensor breakouts.
2. Implement genuine on-device signal processing — FFT or an
   equivalent method — to classify motor health; a cloud pass-through
   does not satisfy this requirement.
3. Trigger a local hardware alarm the instant an anomaly is
   classified.
4. Be able to explain and live-modify the core detection logic on
   request.

---

### Problem Statement S2 — Secure CAN-Bus Intrusion Detection & Isolation

**Scenario:** Software-defined vehicles are vulnerable to spoofing
attacks on their internal CAN networks.

**Objective:** Build an inline guard node that analyzes CAN frame IDs
in real time and isolates the bus on detecting an unauthorized frame.

**System requirements:**
1. Establish two-node CAN communication with correct transceivers and
   bus termination.
2. Build an inline guard node that analyzes frame IDs and timing in
   real time.
3. Actuate a physical isolation output on detecting an unauthorized
   frame or injection attack.
4. Stream a security log over Wi-Fi or Bluetooth Low Energy.

---

### Problem Statement S3 — Off-Grid Mesh Emergency Communications & Sensor Relay

**Scenario:** Substation disasters or natural hazards frequently
destroy cellular and internet infrastructure.

**Objective:** Build a self-healing wireless mesh network that routes
telemetry across nodes to a base station without Wi-Fi routers or
internet access.

**System requirements:**
1. Deploy three or more nodes forming a genuine multi-hop wireless
   mesh; a single direct link relabeled as a mesh does not satisfy this
   requirement.
2. Route live sensor telemetry across intermediate nodes to a central
   base station display.
3. Demonstrate self-healing behaviour when a node is powered down
   mid-operation.
4. Operate entirely without Wi-Fi routers or internet connectivity.

---

### Problem Statement S4 — Hardware-Authenticated Smart Energy Gateway

**Scenario:** Renewable microgrids face cyber-physical threats where
spoofed power meters send fake data to utilities.

**Objective:** Build an energy metering gateway that signs power
telemetry with hardware cryptography before transmission.

**System requirements:**
1. Acquire live power (current and voltage) telemetry from sensor
   breakouts.
2. Sign each telemetry reading using hardware cryptography — an ESP32
   crypto accelerator or HMAC, for example — before transmission.
3. Reject and flag a spoofed or unsigned reading injected live by a
   judge.
4. Display verification status, accepted or rejected, for each
   reading.
