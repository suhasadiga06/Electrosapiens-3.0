import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "BOM & Sourcing",
  description: "Bill of materials and component sourcing rules for Electrosapiens 3.0.",
}

export default function BomPage() {
  return (
    <>
      <section className="pt-20 pb-10 border-b border-border bg-surface2/50">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Rules &amp; Regulations</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            BOM &amp; Sourcing
          </h1>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="section-wrap max-w-3xl">
          <div className="prose prose-h2:font-sora prose-h2:text-2xl prose-h2:font-semibold prose-h2:text-text prose-p:text-muted prose-li:text-muted max-w-none space-y-8">
            
            <div>
              <h2>What goes on the sheet</h2>
              <p>
                Every component in your build is logged on the BOM sheet &mdash; purchased or already owned, and regardless of value. For a purchased item, that means the source, quantity, unit cost, and an attached invoice. For an item your team already owned, an honest estimated value stands in for an invoice. Partial disclosure isn't sufficient &mdash; the sheet is expected to reflect everything on the board, not just the items you think will be checked.
              </p>
            </div>

            <div>
              <h2>Budget caps</h2>
              <ul className="space-y-3 mt-6">
                <li>
                  <strong className="text-text">Track 1</strong> &mdash; &#8377;3,000 total component value.
                </li>
                <li>
                  <strong className="text-text">Track 2</strong> &mdash; &#8377;5,000 total component value, plus a separate &#8377;500 spares allowance for antennas, connectors, and replacement passives, which does not count against the scored cap.
                </li>
              </ul>
              <p className="mt-4">
                A development board your team already owns is treated as reusable lab equipment and doesn't count toward either cap &mdash; log it, but its value isn't counted.
              </p>
            </div>

            <div>
              <h2>What falls outside the scope</h2>
              <p>
                The core function of your build &mdash; the circuit, the control logic, the decision-making &mdash; is expected to be your team's own design and construction. A commercially pre-assembled module that performs that core function in place of your own design falls outside the scope of both tracks, regardless of its cost.
              </p>
            </div>

            <div>
              <h2>Process</h2>
              <p>
                One week before the event, the teams shortlisted from the screening presentation receive a BOM sheet template. Teams submit the completed sheet before arrival, and volunteers check physical components against it at the registration desk. A mismatch &mdash; an unlisted purchase, or a total that exceeds the cap &mdash; is treated as a rubric deduction rather than an automatic disqualification.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}