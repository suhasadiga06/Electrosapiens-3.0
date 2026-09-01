# Track 1 — PowerCrafters

**Theme:** Hardwiring the Future of Energy

## Technical constraints

These constraints apply to every problem statement in this track and
are mandatory.

For Challenges 1 through 4, microcontrollers, microprocessors, FPGAs,
and pre-built module boards are strictly prohibited. All circuitry must
be built from scratch on perforated board using discrete analog and
digital integrated circuits, transistors, MOSFETs, passive components,
and raw displays.

For Challenges 5 through 15, an STM32 or ESP32 is permitted strictly as
the system brain. All power routing and signal conditioning must still
be built from scratch; the microcontroller may not be used to perform
work that these constraints require to be implemented in discrete
hardware.

Every problem statement in this track is also subject to the Mandatory
Safety Protocol in full. See Rules & Regulations — Safety Protocol.
Budget for every build in this track is capped under the BOM &
Sourcing rules. See Rules & Regulations — BOM & Sourcing.

## Problem statements

Render each of the following as an individual card or accordion item.

---

### Theme 1 — The Airborne Signal Conditioner

**Scenario:** Flight vibration sensors produce noisy, micro-volt signals that corrupt flight control algorithms if fed in raw. In an aerospace or motorsport context, that margin for error is minimal, making the raw signal chain a safety concern rather than a cosmetic one.

**Objective:** Build a precision active filtering and amplification board that conditions the signal to a safe 0–3.3V level. The board should reject noise without introducing new noise of its own, preserving the true shape of the underlying signal.

---

### Theme 2 — The Peak-Power Harvester (MPPT)

**Scenario:** Solar panels are inefficient unless operated at their exact optimal voltage/current point, which shifts constantly. A system that simply connects a load directly to the panel leaves real energy unharvested as conditions change through the day.

**Objective:** Build a synchronous buck converter and program continuous maximum-power-point tracking. The converter should track genuine changes in irradiance, including sudden shading, without losing stability.

---

### Theme 3 — The Active Power Conditioner (PFC)

**Scenario:** Heavy industrial loads distort the grid, causing inefficiency and power-factor penalties. This distortion places additional stress on upstream transformers and wiring as more non-linear loads share a supply.

**Objective:** Build a hardware boost converter, dynamically controlled to shape input current toward near-unity power factor. The correction should hold up under a varying load, with the improvement demonstrable through direct measurement.

---

### Theme 4 — The Autonomous Battery Cell Harmonizer

**Scenario:** Multi-cell energy storage packs fail prematurely if individual cell voltages become unbalanced. Left unmanaged, the imbalance tends to worsen with every cycle, capping the pack\'s usable capacity.

**Objective:** Build a hardware-driven BMS cell balancing circuit. The circuit should detect a developing imbalance early and restore parity before it shortens the pack\'s service life.

---

### Theme 5 — The Smart Microgrid Load Scheduler

**Scenario:** Off-grid renewable installations face fluctuating generation. When input power dips, the system must prioritize essential facilities over non-essential loads. Handled poorly, the switching itself can destabilize the very supply it\'s meant to protect.

**Objective:** Build an autonomous, hardware-only load distribution manager. The system should shed and restore load channels in a stable sequence, with a clear indication of its current state.
