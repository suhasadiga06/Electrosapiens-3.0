import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Judging & Evaluation",
  description: "Rubrics and evaluation criteria for Phase 1 and the final event at Electrosapiens 3.0.",
}

export default function JudgingPage() {
  return (
    <>
      <section className="pt-24 pb-12 border-b border-border bg-surface2/30">
        <div className="section-wrap max-w-4xl">
          <p className="mono-label mb-4 text-accent">Rules &amp; Regulations</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            Judging &amp; Evaluation
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-4xl space-y-16">
          
          {/* Phase 1 */}
          <div>
            <h2 className="text-2xl font-sora font-semibold text-text mb-6">Phase 1 screening</h2>
            <p className="text-muted mb-8">
              Both tracks are scored on a published 100-point screening rubric that combines the presentation deck and the live online defense; these two components are not scored separately.
            </p>

            <h3 className="text-xl font-sora font-semibold text-text mb-4">Track 1 screening rubric</h3>
            <div className="overflow-x-auto mb-8 border border-border rounded-lg">
              <table className="w-full text-left text-sm whitespace-nowrap md:whitespace-normal">
                <thead className="bg-surface2 text-text font-medium border-b border-border">
                  <tr>
                    <th className="p-4 w-1/4">Category</th>
                    <th className="p-4 w-24 text-center">Points</th>
                    <th className="p-4">Evaluation metric</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted">
                  <tr>
                    <td className="p-4 font-medium text-text">Concept Feasibility &amp; Problem Fit</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Is the hardware challenge correctly understood, and realistic within the &#8377;3,000 cap and 24-hour build window?</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Block Diagram &amp; System Understanding</td>
                    <td className="p-4 text-center text-accent font-mono">15</td>
                    <td className="p-4">Correct sensing &rarr; logic &rarr; power signal flow with clearly separated stages.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Circuit Schematic Depth</td>
                    <td className="p-4 text-center text-accent font-mono">25</td>
                    <td className="p-4">The drafted schematic shows real discrete/analog design, not generic IC placeholders.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Component &amp; Calculation Justification</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Voltage/current sizing, safety isolation reasoning, genuine justification for any microcontroller use.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Live Defense</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">The team, not just one member, can answer live technical questions accurately.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-sora font-semibold text-text mb-4">Track 2 screening rubric</h3>
            <div className="overflow-x-auto mb-6 border border-border rounded-lg">
              <table className="w-full text-left text-sm whitespace-nowrap md:whitespace-normal">
                <thead className="bg-surface2 text-text font-medium border-b border-border">
                  <tr>
                    <th className="p-4 w-1/4">Category</th>
                    <th className="p-4 w-24 text-center">Points</th>
                    <th className="p-4">Evaluation metric</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted">
                  <tr>
                    <td className="p-4 font-medium text-text">Real-World Problem Grounding</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Genuinely different from a sensor-to-dashboard IoT demo, with a real on-device decision at its core.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">System Architecture &amp; Data-Flow Diagram</td>
                    <td className="p-4 text-center text-accent font-mono">15</td>
                    <td className="p-4">Clarity of the sensor &rarr; edge-compute &rarr; action pipeline.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Technical Depth of Approach</td>
                    <td className="p-4 text-center text-accent font-mono">25</td>
                    <td className="p-4">The on-device logic approach is technically sound and specific, not hand-waved.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Hardware &amp; Framework Justification</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Correct board choice and credible framework plan, with no Arduino-abstraction dependency.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Live Defense</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">The team, not just one member, can answer live technical questions accurately.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <p className="text-muted italic text-sm">
              Teams are ranked within their own track only. Score sheets are shared back with every team after Phase 1, regardless of shortlisting outcome.
            </p>
          </div>

          {/* Final Event Expectations */}
          <div>
            <h2 className="text-2xl font-sora font-semibold text-text mb-6">Final event &mdash; what teams present and what judges expect</h2>
            
            <h3 className="text-xl font-sora font-semibold text-text mb-4">Track 1 &mdash; PowerCrafters</h3>
            <div className="overflow-x-auto mb-8 border border-border rounded-lg">
              <table className="w-full text-left text-sm whitespace-nowrap md:whitespace-normal">
                <thead className="bg-surface2 text-text font-medium border-b border-border">
                  <tr>
                    <th className="p-4 w-1/4">Segment</th>
                    <th className="p-4 w-32">Duration</th>
                    <th className="p-4">What judges expect to see</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted">
                  <tr>
                    <td className="p-4 font-medium text-text">Breadboard Clearance Gate</td>
                    <td className="p-4 font-mono text-sm">~10 min</td>
                    <td className="p-4">Working logic verified on a breadboard before soldering onto the perf board begins.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Live Bench Demo</td>
                    <td className="p-4 font-mono text-sm">~10 min</td>
                    <td className="p-4">The finished circuit running from a bench supply, performing its objective, with waveforms shown live on the oscilloscope. A judge injects a live fault using an organizer-built test rig, and the circuit must respond correctly in real time.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Technical Viva</td>
                    <td className="p-4 font-mono text-sm">~5-7 min</td>
                    <td className="p-4">Any team member can be asked to explain any part of the schematic. Debug Logbook and BOM sheet checked against physical parts and invoices.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-sora font-semibold text-text mb-4">Track 2 &mdash; GridMinds</h3>
            <div className="overflow-x-auto mb-8 border border-border rounded-lg">
              <table className="w-full text-left text-sm whitespace-nowrap md:whitespace-normal">
                <thead className="bg-surface2 text-text font-medium border-b border-border">
                  <tr>
                    <th className="p-4 w-1/4">Segment</th>
                    <th className="p-4 w-32">Duration</th>
                    <th className="p-4">What judges expect to see</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted">
                  <tr>
                    <td className="p-4 font-medium text-text">Communication &amp; Sensor Gate</td>
                    <td className="p-4 font-mono text-sm">~10 min</td>
                    <td className="p-4">Raw sensor acquisition and board or framework initialization verified by a mentor before deeper integration.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Live Edge Demo</td>
                    <td className="p-4 font-mono text-sm">~10 min</td>
                    <td className="p-4">The system running end-to-end on real sensor input, with the on-device decision visible in real time. A judge injects a live fault or edge case, and the system must respond appropriately.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Technical Viva</td>
                    <td className="p-4 font-mono text-sm">~5-7 min</td>
                    <td className="p-4">A code walkthrough confirming the framework and the core-logic rule, with the full source repository submitted ahead of judging. BOM sheet checked; any team member can be questioned on architecture or security reasoning.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Final Judging Rubrics */}
          <div>
            <h2 className="text-2xl font-sora font-semibold text-text mb-6">Final judging rubrics</h2>

            <h3 className="text-xl font-sora font-semibold text-text mb-4">Track 1 judging rubric</h3>
            <div className="overflow-x-auto mb-8 border border-border rounded-lg">
              <table className="w-full text-left text-sm whitespace-nowrap md:whitespace-normal">
                <thead className="bg-surface2 text-text font-medium border-b border-border">
                  <tr>
                    <th className="p-4 w-1/4">Category</th>
                    <th className="p-4 w-24 text-center">Points</th>
                    <th className="p-4">Evaluation metric</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted">
                  <tr>
                    <td className="p-4 font-medium text-text">Circuit Architecture &amp; Hardware Integration</td>
                    <td className="p-4 text-center text-accent font-mono">25</td>
                    <td className="p-4">Correct sizing of passive components, gate-driver design, and analog signal conditioning without software shortcuts.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Physical Craftsmanship</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Soldering quality, wire routing neatness, thermal management, mechanical stability.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Live Performance &amp; Output Integrity</td>
                    <td className="p-4 text-center text-accent font-mono">25</td>
                    <td className="p-4">Performance under bench power tests; clean, noise-free waveforms on the oscilloscope.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Troubleshooting &amp; Resilience</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Quality of the physical Fault &amp; Debug Logbook &mdash; root-cause identification and fix quality.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Budget Compliance &amp; Viva Defense</td>
                    <td className="p-4 text-center text-accent font-mono">10</td>
                    <td className="p-4">Adherence to the &#8377;3,000 cap; every member must defend component choices during questioning.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-sora font-semibold text-text mb-4">Track 2 judging rubric</h3>
            <div className="overflow-x-auto border border-border rounded-lg">
              <table className="w-full text-left text-sm whitespace-nowrap md:whitespace-normal">
                <thead className="bg-surface2 text-text font-medium border-b border-border">
                  <tr>
                    <th className="p-4 w-1/4">Category</th>
                    <th className="p-4 w-24 text-center">Points</th>
                    <th className="p-4">Evaluation metric</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted">
                  <tr>
                    <td className="p-4 font-medium text-text">System Architecture &amp; Edge Integration</td>
                    <td className="p-4 text-center text-accent font-mono">25</td>
                    <td className="p-4">Practicality of the hardware-software bridge; genuine on-device processing rather than a cloud pass-through.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Real-World Problem Impact</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Does the system solve a genuine industrial, energy, or security problem beyond a basic demo?</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Live Demo &amp; Edge Stability</td>
                    <td className="p-4 text-center text-accent font-mono">25</td>
                    <td className="p-4">Real-time response under the judge-injected fault or edge-case test; communication robustness.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Code Rigor &amp; Firmware Quality</td>
                    <td className="p-4 text-center text-accent font-mono">20</td>
                    <td className="p-4">Non-blocking execution, correct interrupt or RTOS usage, and confirmed absence of Arduino-abstraction or unmodified core-logic libraries, verified against the pre-submitted source repository.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text">Budget Compliance &amp; System Defense</td>
                    <td className="p-4 text-center text-accent font-mono">10</td>
                    <td className="p-4">Adherence to the &#8377;5,000 cap; clear defense of cyber-physical design decisions during the viva.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Process and Disqualification */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8 border-t border-border">
            <div>
              <h2 className="text-2xl font-sora font-semibold text-text mb-6">Judging process and fairness</h2>
              <ul className="space-y-4 text-muted list-disc ml-4 marker:text-border">
                <li><strong>Conflict of interest:</strong> A judge recuses from scoring any team they are directly affiliated with &mdash; same college, department, or advisor.</li>
                <li><strong>Tie-break:</strong> Ties are broken first by the higher Live Performance or Live Demo sub-score, then by the Troubleshooting or Code Rigor sub-score if still tied.</li>
                <li><strong>Appeals:</strong> A team may request a rubric review within one hour of scores being posted. The faculty panel's review decision is final.</li>
                <li>Track 2 teams submit their full source repository ahead of final judging, so that the framework and core-logic rule can be verified in advance rather than assessed by impression alone during the live viva.</li>
              </ul>
            </div>
            
            <div>
              <h2 className="text-2xl font-sora font-semibold text-text mb-6">Disqualification criteria</h2>
              <p className="text-muted mb-4">
                BOM mismatches are a rubric deduction, not an automatic disqualification, as stated in the BOM &amp; Sourcing rules. The following are grounds for disqualification:
              </p>
              <ol className="space-y-2 text-muted list-decimal ml-4 marker:text-warn">
                <li>Any attempt at a live mains or wall-power connection, at any stage, for any reason.</li>
                <li>Any safety-protocol violation that endangers the team or others.</li>
                <li>Presenting a pre-built or purchased solution product as original work.</li>
                <li>Missing a mandatory checkpoint &mdash; the Breadboard Clearance Gate or the Communication &amp; Sensor Gate &mdash; without organizer approval.</li>
                <li>Plagiarizing another team's design or submission.</li>
              </ol>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}