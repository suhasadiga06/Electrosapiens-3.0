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

### Problem Statement 1 — The Smart Microgrid Load Prioritizer

**Scenario:** Off-grid renewable installations face fluctuating
generation. When input power dips, the system must prioritize
essential facilities over non-essential loads.

**Objective:** Build an autonomous, hardware-only load distribution
manager.

**System requirements:**
1. Continuously monitor a varying DC supply line.
2. Implement hardware priority logic to connect or disconnect three
   load channels based on input health.
3. Feature a hardware-driven seven-segment display of current priority
   state.
4. Include protection against relay chattering or rapid oscillations.
5. Provide a hardware-debounced manual reset button.

---

### Problem Statement 2 — The Solid-State Sentinel & Fault Memory

**Scenario:** Mechanical circuit breakers are too slow to protect
sensitive semiconductor power stages from catastrophic surges.

**Objective:** Design an ultra-fast electronic circuit breaker with
hardware trip logging.

**System requirements:**
1. Detect both overcurrent and overvoltage faults on a live DC line.
2. Isolate the load electronically in under 10 milliseconds.
3. Latch and store the fault state using discrete logic integrated
   circuits.
4. Display the fault code and cumulative trip count.

---

### Problem Statement 3 — The Autonomous Battery Cell Harmonizer

**Scenario:** Multi-cell energy storage packs fail prematurely if
individual cell voltages become unbalanced.

**Objective:** Build a hardware-driven battery management system
cell-balancing circuit.

**System requirements:**
1. Continuously monitor differential voltage between two
   series-connected cells.
2. Automatically activate balancing when imbalance exceeds a preset
   threshold.
3. Safely bleed or transfer excess energy to restore parity.
4. Visually display real-time cell state and balancing status.

**Optional stretch goal:** Implement active (switched-capacitor or
inductor) balancing instead of passive resistor bleed.

---

### Problem Statement 4 — The Digital Pulse Energy Meter & Cutoff Controller

**Scenario:** Prepaid microgrids require non-programmable energy
metering that physically cuts power when credits deplete.

**Objective:** Design a pure discrete-hardware prepaid energy meter.

**System requirements:**
1. Convert live power consumption into a proportional pulse or
   frequency stream.
2. Count down remaining credits using discrete counter integrated
   circuits.
3. Display remaining credits live on a seven-segment interface.
4. Physically trip an isolation switch at zero credit.

---

### Problem Statement 5 — The High-Speed Telemetry & Safety Logger

**Scenario:** Electric vehicles and motorsports require real-time
wireless monitoring of high-voltage systems and thermal states.

**Objective:** Build a telemetry node that scales, filters, and logs
high-voltage and high-current signals, streaming them wirelessly to a
live dashboard.

**System requirements:**
1. Continuously scale and condition high-voltage and current signals
   into a safe ADC input range using hardware signal conditioning.
2. Filter the conditioned signal to remove switching and
   electromagnetic-interference noise before digitization.
3. Log and transmit sensor data wirelessly to a live dashboard in real
   time.
4. Indicate link and connection health via a physical status LED.

**Optional stretch goal:** Fuse a second sensor channel (for example,
temperature alongside voltage or current) with basic on-device sensor
fusion before transmission.

---

### Problem Statement 6 — The 3-Phase Silicon Drive (Motor Control)

**Scenario:** Industrial automation relies on precise BLDC motor
control, but the power electronics are where systems most often fail.

**Objective:** Design and solder a complete three-phase MOSFET
inverter bridge and gate drive circuit from scratch, commutated by an
STM32 or ESP32.

**System requirements:**
1. Build a complete three-phase MOSFET inverter bridge and gate driver
   circuit entirely from discrete components.
2. Decode motor Hall-effect sensors and generate correct six-step
   commutation timing.
3. Insert proper dead time to prevent high-side and low-side
   shoot-through.
4. Demonstrate smooth, continuous motor rotation under load.

---

### Problem Statement 7 — The Grid-Sync Oscillator

**Scenario:** Renewable inverters must match the frequency and phase
of the grid before connecting to it.

**Objective:** Build an analog zero-crossing detector feeding a
microcontroller that generates a phase-locked Sine-PWM output.

**System requirements:**
1. Build a hardware zero-crossing detector reading only the
   organizer-supplied isolated low-voltage AC reference.
2. Generate a sine-weighted PWM output phase-locked to the detected
   zero-crossing.
3. Demonstrate phase-lock accuracy on the oscilloscope against the
   reference signal.
4. Under no circumstance attempt a connection to real mains power. See
   Rules & Regulations — Safety Protocol.

---

### Problem Statement 8 — The Active Power Purifier (PFC)

**Scenario:** Heavy industrial loads distort the grid, causing
inefficiency and power-factor penalties.

**Objective:** Build a hardware boost converter dynamically controlled
to shape input current toward near-unity power factor.

**System requirements:**
1. Build a discrete boost converter from scratch, using an inductor,
   MOSFET, and diode.
2. Dynamically adjust the boost duty cycle in real time to shape input
   current toward the voltage waveform.
3. Demonstrate a measurable power-factor improvement on the bench.
4. Use only the organizer-supplied isolated low-voltage AC source;
   never raw mains. See Rules & Regulations — Safety Protocol.

---

### Problem Statement 9 — The Automotive Network Guardian

**Scenario:** Software-defined vehicles rely on CAN networks that
must detect and isolate a physical short instantly.

**Objective:** Establish two-node CAN communication with a custom
fault-injection board, and firmware that detects, isolates, and logs
the fault.

**System requirements:**
1. Establish two-node CAN communication using proper transceivers and
   bus termination.
2. Build a custom fault-injection board capable of simulating a short
   or open-circuit fault.
3. Detect, isolate, and log the injected fault in real time.
4. Display the fault type and recovery status.

---

### Problem Statement 10 — The Edge-Compute Smart Meter

**Scenario:** Smart grid nodes increasingly need to analyze
waveforms locally before sending data to the cloud.

**Objective:** Build a signal conditioning board and use the
microcontroller's ADC to calculate True RMS power, streaming analytics
wirelessly.

**System requirements:**
1. Build a custom AC current and voltage sensing front end using
   current transformers or potential transformers and an op-amp offset
   circuit.
2. Calculate True RMS power on-device from the sampled waveform.
3. Stream live analytics wirelessly to a dashboard.
4. Use only the organizer-supplied isolated low-voltage AC source;
   never raw mains. See Rules & Regulations — Safety Protocol.

**Optional stretch goal:** Add a load-signature classifier that
distinguishes two load types from the RMS waveform shape, instead of
reporting a single aggregate value.

---

### Problem Statement 11 — The Peak-Power Harvester (MPPT)

**Scenario:** Solar panels are inefficient unless operated at their
exact optimal voltage and current point, which shifts constantly.

**Objective:** Build a synchronous buck converter and program
continuous maximum-power-point tracking.

**System requirements:**
1. Build a discrete synchronous buck converter from scratch.
2. Implement a Perturb and Observe algorithm, or an equivalent method,
   for maximum-power-point tracking.
3. Continuously adjust the converter to track the panel's optimal
   operating point as source conditions change.
4. Demonstrate stable tracking and thermal stability under sustained
   load.

---

### Problem Statement 12 — The Wireless Substation Sentinel

**Scenario:** Substations are prone to arc faults and thermal
runaways; hardwiring sensors across a high-voltage yard is dangerous.

**Objective:** Design an edge sensor node that detects thermal and arc
anomalies and wirelessly commands a separate isolation hardware board.

**System requirements:**
1. Build a sensor node detecting both thermal anomalies and simulated
   arc-flash events.
2. Wirelessly command a separate, custom-built isolation hardware
   board.
3. Default to a safe, isolated state if the wireless link is lost.
4. Display current sensor status and isolation state.

**Optional stretch goal:** Add a second independent sensing modality
(for example, acoustic or ultrasonic partial-discharge detection
alongside UV arc detection) for cross-validated fault confidence.

---

## Track 1 Extension — Aerospace & Avionics (13–15)

### Problem Statement 13 — The Avionics Power Guardian

**Scenario:** Flight computers rely on dual-redundant power buses that
must fail over instantaneously without rebooting hardware.

**Objective:** Build a solid-state power distribution unit that
monitors dual DC buses and executes sub-2-millisecond failover without
a microcontroller in the critical path.

**System requirements:**
1. Continuously monitor two independent DC buses for overvoltage and
   undervoltage faults.
2. Execute failover to the healthy bus in under 2 milliseconds using
   hardware logic only.
3. Latch and visually indicate which bus faulted.
4. Prevent any cross-feeding current between buses at any point.

---

### Problem Statement 14 — The Flight Surface Actuator Driver

**Scenario:** UAV control-surface actuators can jam and cause
overcurrent fires if not caught immediately.

**Objective:** Build a custom MOSFET H-bridge drive stage with
hardware current-sensing to detect and isolate jamming.

**System requirements:**
1. Drive a small BLDC or PMDC actuator using a custom-built H-bridge
   stage.
2. Sense actuator current in hardware and detect a stall or jam in
   real time.
3. Automatically cut drive power on jam detection.
4. Use the STM32 or ESP32 only for PWM position control, not for core
   protection logic.

---

### Problem Statement 15 — The Airborne Signal Conditioner

**Scenario:** Flight vibration sensors produce noisy, microvolt
signals that corrupt flight control algorithms if fed in raw.

**Objective:** Build a precision active filtering and amplification
board that conditions the signal to a safe 0 to 3.3 volt level.

**System requirements:**
1. Amplify a microvolt piezo or strain-gauge signal using a discrete
   instrumentation amplifier stage.
2. Filter high-frequency noise using an active low-pass filter design.
3. Output a clean, scaled 0 to 3.3 volt signal safe for direct ADC
   input.
4. Demonstrate the frequency response on an oscilloscope during
   evaluation.

**Optional stretch goal:** Add a live frequency-response or mini-FFT
display for additional depth.
