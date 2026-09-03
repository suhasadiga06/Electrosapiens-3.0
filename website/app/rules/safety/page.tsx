import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Safety Protocol",
  description: "Mandatory Safety Protocol for Electrosapiens 3.0 participants.",
}

export default function SafetyPage() {
  return (
    <>
      <section className="pt-20 pb-10 border-b border-border bg-surface2/50">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Rules &amp; Regulations</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            Safety Protocol
          </h1>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="section-wrap max-w-3xl">
          <div className="safety-notice">
            <div className="safety-notice__icon">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#B91C1C" strokeWidth="1.7">
                <circle cx="12" cy="12" r="9.5"/>
                <line x1="12" y1="7.5" x2="12" y2="13"/>
                <circle cx="12" cy="16.3" r="0.9" fill="#B91C1C" stroke="none"/>
              </svg>
            </div>
            <div className="safety-notice__label">Safety Notice</div>
            <p>This event includes hands-on work with live circuits and elevated voltages, carried out under mentor supervision and the safety protocol set out in this rulebook.</p>
            <p>Every participant is expected to stay alert, follow instructions, and take full responsibility for their own safety and their team's throughout the event.</p>
          </div>

          
          <div className="bg-warn/15 border border-warn/20 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-sora font-semibold text-warn mb-4 flex items-center gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>
              Read before you design anything
            </h2>
            <div className="prose max-w-none text-muted">
              <p className="text-text">
                This is a 24-hour hardware event involving soldering, live power stages, and overnight work. The rules below apply across both tracks; a few call out where a specific theme carries additional considerations.
              </p>
            </div>
          </div>

          <div className="prose prose-h3:font-sora prose-h3:text-xl prose-h3:font-bold prose-h3:text-text prose-p:text-muted max-w-none space-y-8">
            
            <div>
              <h3>Voltage &amp; power</h3>
              <ul className="list-disc pl-6 space-y-3 mt-4 text-muted marker:text-accent">
                <li>
                  Every DC line in this event is capped at <strong>24&ndash;48 V</strong>, delivered only from organizer-supplied, current-limited bench power supplies. Connecting any circuit to raw wall or mains power is not permitted, under any circumstance.
                </li>
                <li>
                  Track 1, Theme 3 (Active Power Conditioner) works with an AC reference as part of its design. In every case, that reference is an organizer-supplied, isolated low-voltage AC source &mdash; a function generator or an isolation-transformer-fed supply. <strong>A genuine mains connection remains off-limits here as everywhere else.</strong>
                </li>
                <li>
                  Before powering on a converter, a battery-balancing circuit, or a relay-based load stage for the first time, get a sign-off from a mentor at the power desk. This applies most directly to Track 1, Themes 2 through 5, and to Track 2, Theme 4, where a live power or metering interface is part of the build.
                </li>
                <li>
                  Where a live fault or edge case forms part of a demonstration, it is applied only through an organizer-built test rig. Teams do not improvise how a fault is introduced to a live circuit.
                </li>
              </ul>
            </div>

            <div>
              <h3>Personal safety &amp; equipment</h3>
              <ul className="list-disc pl-6 space-y-3 mt-4 text-muted marker:text-accent">
                <li>Safety glasses are required during any power-on testing.</li>
                <li>A fire extinguisher and a first-aid kit are stationed at every bay.</li>
                <li>Extra mentor supervision applies to all power-on testing between 12am and 6am &mdash; find a mentor before energizing anything during this window.</li>
              </ul>
            </div>
            
          </div>
        </div>
      </section>
    </>
  )
}