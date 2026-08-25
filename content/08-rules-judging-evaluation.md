# Rules & Regulations — Judging & Evaluation

## Phase 1 screening

Both tracks are scored on a published 100-point screening rubric that
combines the presentation deck and the live online defense; these two
components are not scored separately.

### Track 1 screening rubric

| Category | Points | Evaluation metric |
|---|---|---|
| Concept Feasibility & Problem Fit | 20 | Is the hardware challenge correctly understood, and realistic within the ₹3,000 cap and 24-hour build window? |
| Block Diagram & System Understanding | 15 | Correct sensing → logic → power signal flow with clearly separated stages. |
| Circuit Schematic Depth | 25 | The drafted schematic shows real discrete/analog design, not generic IC placeholders. |
| Component & Calculation Justification | 20 | Voltage/current sizing, safety isolation reasoning, genuine justification for any microcontroller use. |
| Live Defense | 20 | The team, not just one member, can answer live technical questions accurately. |

### Track 2 screening rubric

| Category | Points | Evaluation metric |
|---|---|---|
| Real-World Problem Grounding | 20 | Genuinely different from a sensor-to-dashboard IoT demo, with a real on-device decision at its core. |
| System Architecture & Data-Flow Diagram | 15 | Clarity of the sensor → edge-compute → action pipeline. |
| Technical Depth of Approach | 25 | The on-device logic approach is technically sound and specific, not hand-waved. |
| Hardware & Framework Justification | 20 | Correct board choice and credible framework plan, with no Arduino-abstraction dependency. |
| Live Defense | 20 | The team, not just one member, can answer live technical questions accurately. |

Teams are ranked within their own track only. Score sheets are shared
back with every team after Phase 1, regardless of shortlisting outcome.

## Final event — what teams present and what judges expect

### Track 1 — PowerCrafters

| Segment | Duration | What judges expect to see |
|---|---|---|
| Breadboard Clearance Gate | ~10 min | Working logic verified on a breadboard before soldering onto the perf board begins. |
| Live Bench Demo | ~10 min | The finished circuit running from a bench supply, performing its objective, with waveforms shown live on the oscilloscope. A judge injects a live fault using an organizer-built test rig, and the circuit must respond correctly in real time. |
| Technical Viva | ~5–7 min | Any team member can be asked to explain any part of the schematic. Debug Logbook and BOM sheet checked against physical parts and invoices. |

### Track 2 — GridMinds

| Segment | Duration | What judges expect to see |
|---|---|---|
| Communication & Sensor Gate | ~10 min | Raw sensor acquisition and board or framework initialization verified by a mentor before deeper integration. |
| Live Edge Demo | ~10 min | The system running end-to-end on real sensor input, with the on-device decision visible in real time. A judge injects a live fault or edge case, and the system must respond appropriately. |
| Technical Viva | ~5–7 min | A code walkthrough confirming the framework and the core-logic rule, with the full source repository submitted ahead of judging. BOM sheet checked; any team member can be questioned on architecture or security reasoning. |

## Final judging rubrics

### Track 1 judging rubric

| Category | Points | Evaluation metric |
|---|---|---|
| Circuit Architecture & Hardware Integration | 25 | Correct sizing of passive components, gate-driver design, and analog signal conditioning without software shortcuts. |
| Physical Craftsmanship | 20 | Soldering quality, wire routing neatness, thermal management, mechanical stability. |
| Live Performance & Output Integrity | 25 | Performance under bench power tests; clean, noise-free waveforms on the oscilloscope. |
| Troubleshooting & Resilience | 20 | Quality of the physical Fault & Debug Logbook — root-cause identification and fix quality. |
| Budget Compliance & Viva Defense | 10 | Adherence to the ₹3,000 cap; every member must defend component choices during questioning. |

### Track 2 judging rubric

| Category | Points | Evaluation metric |
|---|---|---|
| System Architecture & Edge Integration | 25 | Practicality of the hardware-software bridge; genuine on-device processing rather than a cloud pass-through. |
| Real-World Problem Impact | 20 | Does the system solve a genuine industrial, energy, or security problem beyond a basic demo? |
| Live Demo & Edge Stability | 25 | Real-time response under the judge-injected fault or edge-case test; communication robustness. |
| Code Rigor & Firmware Quality | 20 | Non-blocking execution, correct interrupt or RTOS usage, and confirmed absence of Arduino-abstraction or unmodified core-logic libraries, verified against the pre-submitted source repository. |
| Budget Compliance & System Defense | 10 | Adherence to the ₹5,000 cap; clear defense of cyber-physical design decisions during the viva. |

## Judging process and fairness

- **Conflict of interest:** A judge recuses from scoring any team they
  are directly affiliated with — same college, department, or advisor.
- **Tie-break:** Ties are broken first by the higher Live
  Performance or Live Demo sub-score, then by the Troubleshooting or
  Code Rigor sub-score if still tied.
- **Appeals:** A team may request a rubric review within one hour of
  scores being posted. The faculty panel's review decision is final.
- Track 2 teams submit their full source repository ahead of final
  judging, so that the framework and core-logic rule can be verified
  in advance rather than assessed by impression alone during the live
  viva.

## Disqualification criteria

BOM mismatches are a rubric deduction, not an automatic
disqualification, as stated in the BOM & Sourcing rules. The following
are grounds for disqualification:

1. Any attempt at a live mains or wall-power connection, at any stage,
   for any reason.
2. Any safety-protocol violation that endangers the team or others.
3. Presenting a pre-built or purchased solution product as original
   work.
4. Missing a mandatory checkpoint — the Breadboard Clearance Gate or
   the Communication & Sensor Gate — without organizer approval.
5. Plagiarizing another team's design or submission.
