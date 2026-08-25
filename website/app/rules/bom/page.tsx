import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "BOM & Sourcing",
  description: "Bill of materials and component sourcing rules for Electrosapiens 3.0.",
}

export default function BomPage() {
  return (
    <>
      <section className="pt-24 pb-12 border-b border-border bg-surface2/30">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Rules &amp; Regulations</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            BOM &amp; Sourcing
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-3xl">
          <div className="prose prose-invert prose-h2:font-sora prose-h2:text-2xl prose-h2:font-semibold prose-h2:text-text prose-p:text-muted prose-li:text-muted max-w-none space-y-12">
            
            <div>
              <h2>Bill of materials and sourcing rule &mdash; one flat cap per track</h2>
              <ul className="space-y-3 mt-6">
                <li>
                  <strong className="text-text">Track 1:</strong> Total component value must not exceed <strong>&#8377;3,000</strong>.
                </li>
                <li>
                  <strong className="text-text">Track 2:</strong> Total component value must not exceed <strong>&#8377;5,000</strong>, plus a separate <strong>&#8377;500 spares allowance</strong> for items such as antennas, connectors, and replacement passives. This allowance does not count against the scored cap. It exists because a LoRa module transmitting without a connected antenna can fail instantly, and Track 2 builds carry less natural cost margin than Track 1 builds.
                </li>
                <li>
                  A development board a team already owns &mdash; an ESP32, STM32, or Raspberry Pi &mdash; does not count toward either cap. It is treated as reusable lab equipment: log it on the BOM sheet, but its value is not counted against the cap.
                </li>
                <li>
                  Every other component, whether owned or freshly purchased, is entered on the BOM sheet at its fair value and counts toward the cap.
                </li>
                <li>
                  Invoices are required only for freshly purchased items. Owned items are listed with an honest estimated value.
                </li>
              </ul>
            </div>

            <div>
              <h2>BOM sheet process</h2>
              <ol className="space-y-3 mt-6 ml-6 list-decimal marker:text-muted">
                <li>
                  One week before the event, shortlisted teams receive a BOM sheet template covering: Component, Source, Quantity, Unit Cost, Total Cost, Owned or Purchased, and Invoice Attached (Yes or No).
                </li>
                <li>
                  Teams submit the completed sheet before arrival.
                </li>
                <li>
                  At the registration desk, volunteers tick physical components against the submitted sheet.
                </li>
                <li>
                  Any mismatch &mdash; an unlisted purchase, or a total exceeding the cap &mdash; is flagged for the Budget Compliance rubric criterion. It is a rubric deduction, not an automatic disqualification. See <Link href="/rules/judging" className="text-accent hover:underline">Rules &amp; Regulations &mdash; Judging &amp; Evaluation</Link> for how this affects scoring.
                </li>
              </ol>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}