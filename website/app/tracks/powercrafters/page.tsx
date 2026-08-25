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
          
          <div className="bg-surface border border-border p-6 rounded-lg">
            <h2 className="text-lg font-sora font-semibold text-text mb-4">Technical constraints</h2>
            <div className="prose prose-invert prose-sm max-w-none text-muted">
              <p>These constraints apply to every problem statement in this track and are mandatory.</p>
              <p>
                <strong>For Challenges 1 through 4</strong>, microcontrollers, microprocessors, FPGAs, and pre-built module boards are strictly prohibited. All circuitry must be built from scratch on perforated board using discrete analog and digital integrated circuits, transistors, MOSFETs, passive components, and raw displays.
              </p>
              <p>
                <strong>For Challenges 5 through 15</strong>, an STM32 or ESP32 is permitted strictly as the system brain. All power routing and signal conditioning must still be built from scratch; the microcontroller may not be used to perform work that these constraints require to be implemented in discrete hardware.
              </p>
              <p className="border-t border-border pt-4 mt-4 text-sm">
                Every problem statement in this track is also subject to the <Link href="/rules/safety" className="text-accent hover:underline">Mandatory Safety Protocol</Link> in full. Budget for every build in this track is capped under the <Link href="/rules/bom" className="text-accent hover:underline">BOM &amp; Sourcing rules</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-2xl font-sora font-semibold mb-8">Problem Statements</h2>
          
          <div className="space-y-4">
            <Accordion title="1 &mdash; The Smart Microgrid Load Prioritizer">
              <p><strong>Scenario:</strong> Off-grid renewable installations face fluctuating generation. When input power dips, the system must prioritize essential facilities over non-essential loads.</p>
              <p><strong>Objective:</strong> Build an autonomous, hardware-only load distribution manager.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Continuously monitor a varying DC supply line.</li>
                <li>Implement hardware priority logic to connect or disconnect three load channels based on input health.</li>
                <li>Feature a hardware-driven seven-segment display of current priority state.</li>
                <li>Include protection against relay chattering or rapid oscillations.</li>
                <li>Provide a hardware-debounced manual reset button.</li>
              </ul>
            </Accordion>

            <Accordion title="2 &mdash; The Solid-State Sentinel &amp; Fault Memory">
              <p><strong>Scenario:</strong> Mechanical circuit breakers are too slow to protect sensitive semiconductor power stages from catastrophic surges.</p>
              <p><strong>Objective:</strong> Design an ultra-fast electronic circuit breaker with hardware trip logging.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Detect both overcurrent and overvoltage faults on a live DC line.</li>
                <li>Isolate the load electronically in under 10 milliseconds.</li>
                <li>Latch and store the fault state using discrete logic integrated circuits.</li>
                <li>Display the fault code and cumulative trip count.</li>
              </ul>
            </Accordion>

            <Accordion title="3 &mdash; The Autonomous Battery Cell Harmonizer">
              <p><strong>Scenario:</strong> Multi-cell energy storage packs fail prematurely if individual cell voltages become unbalanced.</p>
              <p><strong>Objective:</strong> Build a hardware-driven battery management system cell-balancing circuit.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Continuously monitor differential voltage between two series-connected cells.</li>
                <li>Automatically activate balancing when imbalance exceeds a preset threshold.</li>
                <li>Safely bleed or transfer excess energy to restore parity.</li>
                <li>Visually display real-time cell state and balancing status.</li>
              </ul>
              <p><strong>Optional stretch goal:</strong> Implement active (switched-capacitor or inductor) balancing instead of passive resistor bleed.</p>
            </Accordion>

            <Accordion title="4 &mdash; The Digital Pulse Energy Meter &amp; Cutoff Controller">
              <p><strong>Scenario:</strong> Prepaid microgrids require non-programmable energy metering that physically cuts power when credits deplete.</p>
              <p><strong>Objective:</strong> Design a pure discrete-hardware prepaid energy meter.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Convert live power consumption into a proportional pulse or frequency stream.</li>
                <li>Count down remaining credits using discrete counter integrated circuits.</li>
                <li>Display remaining credits live on a seven-segment interface.</li>
                <li>Physically trip an isolation switch at zero credit.</li>
              </ul>
            </Accordion>

            <Accordion title="5 &mdash; The High-Speed Telemetry &amp; Safety Logger">
              <p><strong>Scenario:</strong> Electric vehicles and motorsports require real-time wireless monitoring of high-voltage systems and thermal states.</p>
              <p><strong>Objective:</strong> Build a telemetry node that scales, filters, and logs high-voltage and high-current signals, streaming them wirelessly to a live dashboard.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Continuously scale and condition high-voltage and current signals into a safe ADC input range using hardware signal conditioning.</li>
                <li>Filter the conditioned signal to remove switching and electromagnetic-interference noise before digitization.</li>
                <li>Log and transmit sensor data wirelessly to a live dashboard in real time.</li>
                <li>Indicate link and connection health via a physical status LED.</li>
              </ul>
              <p><strong>Optional stretch goal:</strong> Fuse a second sensor channel (for example, temperature alongside voltage or current) with basic on-device sensor fusion before transmission.</p>
            </Accordion>

            <Accordion title="6 &mdash; The 3-Phase Silicon Drive (Motor Control)">
              <p><strong>Scenario:</strong> Industrial automation relies on precise BLDC motor control, but the power electronics are where systems most often fail.</p>
              <p><strong>Objective:</strong> Design and solder a complete three-phase MOSFET inverter bridge and gate drive circuit from scratch, commutated by an STM32 or ESP32.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Build a complete three-phase MOSFET inverter bridge and gate driver circuit entirely from discrete components.</li>
                <li>Decode motor Hall-effect sensors and generate correct six-step commutation timing.</li>
                <li>Insert proper dead time to prevent high-side and low-side shoot-through.</li>
                <li>Demonstrate smooth, continuous motor rotation under load.</li>
              </ul>
            </Accordion>

            <Accordion title="7 &mdash; The Grid-Sync Oscillator">
              <p><strong>Scenario:</strong> Renewable inverters must match the frequency and phase of the grid before connecting to it.</p>
              <p><strong>Objective:</strong> Build an analog zero-crossing detector feeding a microcontroller that generates a phase-locked Sine-PWM output.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Build a hardware zero-crossing detector reading only the organizer-supplied isolated low-voltage AC reference.</li>
                <li>Generate a sine-weighted PWM output phase-locked to the detected zero-crossing.</li>
                <li>Demonstrate phase-lock accuracy on the oscilloscope against the reference signal.</li>
                <li>Under no circumstance attempt a connection to real mains power. See Rules &amp; Regulations &mdash; Safety Protocol.</li>
              </ul>
            </Accordion>

            <Accordion title="8 &mdash; The Active Power Purifier (PFC)">
              <p><strong>Scenario:</strong> Heavy industrial loads distort the grid, causing inefficiency and power-factor penalties.</p>
              <p><strong>Objective:</strong> Build a hardware boost converter dynamically controlled to shape input current toward near-unity power factor.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Build a discrete boost converter from scratch, using an inductor, MOSFET, and diode.</li>
                <li>Dynamically adjust the boost duty cycle in real time to shape input current toward the voltage waveform.</li>
                <li>Demonstrate a measurable power-factor improvement on the bench.</li>
                <li>Use only the organizer-supplied isolated low-voltage AC source; never raw mains. See Rules &amp; Regulations &mdash; Safety Protocol.</li>
              </ul>
            </Accordion>

            <Accordion title="9 &mdash; The Automotive Network Guardian">
              <p><strong>Scenario:</strong> Software-defined vehicles rely on CAN networks that must detect and isolate a physical short instantly.</p>
              <p><strong>Objective:</strong> Establish two-node CAN communication with a custom fault-injection board, and firmware that detects, isolates, and logs the fault.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Establish two-node CAN communication using proper transceivers and bus termination.</li>
                <li>Build a custom fault-injection board capable of simulating a short or open-circuit fault.</li>
                <li>Detect, isolate, and log the injected fault in real time.</li>
                <li>Display the fault type and recovery status.</li>
              </ul>
            </Accordion>

            <Accordion title="10 &mdash; The Edge-Compute Smart Meter">
              <p><strong>Scenario:</strong> Smart grid nodes increasingly need to analyze waveforms locally before sending data to the cloud.</p>
              <p><strong>Objective:</strong> Build a signal conditioning board and use the microcontroller's ADC to calculate True RMS power, streaming analytics wirelessly.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Build a custom AC current and voltage sensing front end using current transformers or potential transformers and an op-amp offset circuit.</li>
                <li>Calculate True RMS power on-device from the sampled waveform.</li>
                <li>Stream live analytics wirelessly to a dashboard.</li>
                <li>Use only the organizer-supplied isolated low-voltage AC source; never raw mains. See Rules &amp; Regulations &mdash; Safety Protocol.</li>
              </ul>
              <p><strong>Optional stretch goal:</strong> Add a load-signature classifier that distinguishes two load types from the RMS waveform shape, instead of reporting a single aggregate value.</p>
            </Accordion>

            <Accordion title="11 &mdash; The Peak-Power Harvester (MPPT)">
              <p><strong>Scenario:</strong> Solar panels are inefficient unless operated at their exact optimal voltage and current point, which shifts constantly.</p>
              <p><strong>Objective:</strong> Build a synchronous buck converter and program continuous maximum-power-point tracking.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Build a discrete synchronous buck converter from scratch.</li>
                <li>Implement a Perturb and Observe algorithm, or an equivalent method, for maximum-power-point tracking.</li>
                <li>Continuously adjust the converter to track the panel's optimal operating point as source conditions change.</li>
                <li>Demonstrate stable tracking and thermal stability under sustained load.</li>
              </ul>
            </Accordion>

            <Accordion title="12 &mdash; The Wireless Substation Sentinel">
              <p><strong>Scenario:</strong> Substations are prone to arc faults and thermal runaways; hardwiring sensors across a high-voltage yard is dangerous.</p>
              <p><strong>Objective:</strong> Design an edge sensor node that detects thermal and arc anomalies and wirelessly commands a separate isolation hardware board.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Build a sensor node detecting both thermal anomalies and simulated arc-flash events.</li>
                <li>Wirelessly command a separate, custom-built isolation hardware board.</li>
                <li>Default to a safe, isolated state if the wireless link is lost.</li>
                <li>Display current sensor status and isolation state.</li>
              </ul>
              <p><strong>Optional stretch goal:</strong> Add a second independent sensing modality (for example, acoustic or ultrasonic partial-discharge detection alongside UV arc detection) for cross-validated fault confidence.</p>
            </Accordion>

            <h3 className="text-xl font-sora font-semibold text-text mt-12 mb-6 border-b border-border pb-2">Aerospace &amp; Avionics Extension</h3>

            <Accordion title="13 &mdash; The Avionics Power Guardian">
              <p><strong>Scenario:</strong> Flight computers rely on dual-redundant power buses that must fail over instantaneously without rebooting hardware.</p>
              <p><strong>Objective:</strong> Build a solid-state power distribution unit that monitors dual DC buses and executes sub-2-millisecond failover without a microcontroller in the critical path.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Continuously monitor two independent DC buses for overvoltage and undervoltage faults.</li>
                <li>Execute failover to the healthy bus in under 2 milliseconds using hardware logic only.</li>
                <li>Latch and visually indicate which bus faulted.</li>
                <li>Prevent any cross-feeding current between buses at any point.</li>
              </ul>
            </Accordion>

            <Accordion title="14 &mdash; The Flight Surface Actuator Driver">
              <p><strong>Scenario:</strong> UAV control-surface actuators can jam and cause overcurrent fires if not caught immediately.</p>
              <p><strong>Objective:</strong> Build a custom MOSFET H-bridge drive stage with hardware current-sensing to detect and isolate jamming.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Drive a small BLDC or PMDC actuator using a custom-built H-bridge stage.</li>
                <li>Sense actuator current in hardware and detect a stall or jam in real time.</li>
                <li>Automatically cut drive power on jam detection.</li>
                <li>Use the STM32 or ESP32 only for PWM position control, not for core protection logic.</li>
              </ul>
            </Accordion>

            <Accordion title="15 &mdash; The Airborne Signal Conditioner">
              <p><strong>Scenario:</strong> Flight vibration sensors produce noisy, microvolt signals that corrupt flight control algorithms if fed in raw.</p>
              <p><strong>Objective:</strong> Build a precision active filtering and amplification board that conditions the signal to a safe 0 to 3.3 volt level.</p>
              <p><strong>System requirements:</strong></p>
              <ul>
                <li>Amplify a microvolt piezo or strain-gauge signal using a discrete instrumentation amplifier stage.</li>
                <li>Filter high-frequency noise using an active low-pass filter design.</li>
                <li>Output a clean, scaled 0 to 3.3 volt signal safe for direct ADC input.</li>
                <li>Demonstrate the frequency response on an oscilloscope during evaluation.</li>
              </ul>
              <p><strong>Optional stretch goal:</strong> Add a live frequency-response or mini-FFT display for additional depth.</p>
            </Accordion>
          </div>
        </div>
      </section>
    </>
  )
}