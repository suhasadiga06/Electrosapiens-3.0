import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Safety Protocol",
  description: "Mandatory Safety Protocol for Electrosapiens 3.0 participants.",
}

export default function SafetyPage() {
  return (
    <>
      <section className="pt-24 pb-12 border-b border-border bg-surface2/30">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Rules &amp; Regulations</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            Safety Protocol
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-3xl">
          
          <div className="bg-warn/10 border border-warn/20 rounded-lg p-6 mb-12">
            <h2 className="text-xl font-sora font-semibold text-warn mb-4 flex items-center gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>
              Mandatory &mdash; read before designing anything
            </h2>
            <div className="prose prose-invert max-w-none text-muted">
              <p className="text-text">
                This is a 24-hour hardware event involving soldering, live power stages, and overnight fatigue. The following rules are <strong>not optional</strong> and apply to every problem statement in both tracks.
              </p>
            </div>
          </div>

          <div className="prose prose-invert prose-h3:font-sora prose-h3:text-xl prose-h3:font-bold prose-h3:text-text prose-p:text-muted max-w-none space-y-10">
            
            <div>
              <h3>Voltage &amp; power rules</h3>
              <ul className="list-disc pl-6 space-y-3 mt-4 text-muted marker:text-accent">
                <li>
                  Every DC bus or DC line in this event is capped at <strong>24 to 48 volts</strong>, delivered only from organizer-supplied current-limited bench power supplies. Participants may never connect any circuit to raw wall or mains power.
                </li>
                <li>
                  Problem Statements 7, 8, and 10 reference AC or grid concepts. In every case, &quot;the grid&quot; refers to an organizer-supplied isolated low-voltage AC source, provided by a function generator or an isolation-transformer-fed supply. <strong>A real mains connection is banned outright, with no exceptions, for any reason.</strong>
                </li>
                <li>
                  The first power-on of any power stage &mdash; particularly for Problem Statements 6, 7, 8, 13, and 14 &mdash; must be approved by a mentor at the power desk before the team proceeds.
                </li>
                <li>
                  Fault injection during evaluation is performed only using organizer-built test rigs. Teams may not improvise how a fault is applied to a live circuit.
                </li>
              </ul>
            </div>

            <div>
              <h3>Personal safety &amp; equipment</h3>
              <ul className="list-disc pl-6 space-y-3 mt-4 text-muted marker:text-accent">
                <li>Safety glasses are required during any power-on testing.</li>
                <li>A fire extinguisher (CO2 or dry powder) and a first-aid kit are stationed at every bay, not only at the entrance.</li>
                <li>Increased mentor supervision applies to all power-on testing between 12 a.m. and 6 a.m. Participants must find a mentor before energizing anything during this window.</li>
              </ul>
            </div>

            <div>
              <h3>Battery handling (Problem Statement 3)</h3>
              <ul className="list-disc pl-6 space-y-3 mt-4 text-muted marker:text-accent">
                <li>Lithium cells used for Problem Statement 3 are organizer-supplied only, at a capped voltage and capacity. Participants may not bring their own cells.</li>
                <li>Cells must be stored and charged in fireproof pouches, provided at the battery desk.</li>
                <li>Unattended overnight charging is not permitted under any circumstance.</li>
              </ul>
            </div>

            <div>
              <h3>Liability and conduct</h3>
              <p className="mt-4">
                Before the event, every participant is required to sign a liability waiver. Every team is expected to follow all instructions from mentors and organizers at the power desk without exception.
              </p>
            </div>
            
          </div>
        </div>
      </section>
    </>
  )
}