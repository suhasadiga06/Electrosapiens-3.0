import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "General Policies",
  description: "General Policies for Electrosapiens 3.0.",
}

export default function GeneralPage() {
  return (
    <>
      <section className="pt-20 pb-10 border-b border-border bg-surface2/50">
        <div className="section-wrap max-w-3xl">
          <p className="mono-label mb-4 text-accent">Rules &amp; Regulations</p>
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-text mb-6">
            General Policies
          </h1>
          <p className="text-lg text-muted">
            These policies apply to every participant, mentor, and judge, across both tracks, for the full duration of the event.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="section-wrap max-w-3xl">
          <div className="prose prose-p:text-muted max-w-none space-y-8">
            
            <div>
              <h2 className="font-sora text-2xl font-bold text-text mb-4 border-l-4 border-accent pl-4">Team size</h2>
              <p>Three to four members per team.</p>
            </div>

            <div>
              <h2 className="font-sora text-2xl font-bold text-text mb-4 border-l-4 border-accent pl-4">Eligibility</h2>
              <p>Open to currently enrolled B.E. / B.Tech. students. Cross-college teams are permitted.</p>
            </div>

            <div>
              <h2 className="font-sora text-2xl font-bold text-text mb-4 border-l-4 border-accent pl-4">Selection and the screening presentation</h2>
              <p>Registration does not by itself confirm a place in the on-site hackathon. After registration closes, every registered team presents its chosen problem statement and proposed solution approach in a live online screening presentation before a panel.</p>
              <p>Because registrations are expected to exceed the capacity of the on-site build, this round is selective. The panel shortlists around 50 teams across both tracks, ranked within each track, to take part in the 24-hour hackathon. The panel's selection decision is final. Every team that presents receives written feedback on its screening, whether shortlisted or not.</p>
            </div>

            <div>
              <h2 className="font-sora text-2xl font-bold text-text mb-4 border-l-4 border-accent pl-4">Code of conduct</h2>
              <p>The IEEE Bangalore Chapter's standard code of conduct and anti-harassment policy applies to all participants, mentors, and judges for the full duration of the event.</p>
            </div>

            <div>
              <h2 className="font-sora text-2xl font-bold text-text mb-4 border-l-4 border-accent pl-4">Intellectual property</h2>
              <p>Teams retain ownership of what they build. By participating, teams grant the IEEE Bangalore Chapter and the organizing institution a non-exclusive right to photograph, document, and showcase the project for promotional purposes.</p>
            </div>

            <div>
              <h2 className="font-sora text-2xl font-bold text-text mb-4 border-l-4 border-accent pl-4">Catering</h2>
              <p>Meals and refreshments are provided to all participants for the duration of the event. No outside food arrangements are necessary.</p>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}