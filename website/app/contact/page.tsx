import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact",
  description: "Organizer contact details and venue information for Electrosapiens 3.0.",
}

export default function ContactPage() {
  return (
    <>
      <section className="pt-24 pb-12 border-b border-border bg-surface2/30">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Get in Touch</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            Contact
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="section-wrap max-w-3xl space-y-16">
          
          <div>
            <h2 className="text-2xl font-sora font-semibold text-text mb-6">Organizing body</h2>
            <div className="bg-surface border border-border p-6 rounded-lg text-muted">
              <p className="text-lg text-text font-medium mb-1">IEEE PES Student Branch Chapter, GAT</p>
              <p>in association with the Department of Electrical &amp; Electronics Engineering</p>
              <p>Global Academy of Technology, Bengaluru</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-sora font-semibold text-text mb-6">Event queries</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Card 1 */}
              <div className="bg-surface border border-border p-6 rounded-lg flex flex-col">
                <span className="text-xs font-mono text-accent uppercase tracking-wider mb-2">Organizing Team</span>
                <p className="text-lg font-medium text-text mb-1">Yashas Gowda P R</p>
                <a href="tel:+919071694160" className="text-muted hover:text-accent transition-colors">
                  +91 90716 94160
                </a>
              </div>

              {/* Card 2 */}
              <div className="bg-surface border border-border p-6 rounded-lg flex flex-col">
                <span className="text-xs font-mono text-accent uppercase tracking-wider mb-2">Organizing Team</span>
                <p className="text-lg font-medium text-text mb-1">Suhas Adiga</p>
                <a href="tel:+919686642266" className="text-muted hover:text-accent transition-colors">
                  +91 96866 42266
                </a>
              </div>

              {/* Card 3 */}
              <div className="bg-surface border border-border p-6 rounded-lg flex flex-col md:col-span-2">
                <span className="text-xs font-mono text-accent uppercase tracking-wider mb-2">Faculty Coordinator</span>
                <p className="text-lg font-medium text-text mb-1">Dr. Ruma Sinha</p>
                <a href="tel:+919886098120" className="text-muted hover:text-accent transition-colors">
                  +91 98860 98120
                </a>
              </div>

            </div>
          </div>

          <div>
            <h2 className="text-2xl font-sora font-semibold text-text mb-6">Venue</h2>
            <div className="bg-surface2 border border-border p-6 rounded-lg flex items-start gap-4">
              <div className="text-accent mt-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div>
                <p className="text-lg font-medium text-text mb-1">Global Academy of Technology, Bengaluru</p>
                <p className="text-muted">Specific block or hall details to be announced.</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}