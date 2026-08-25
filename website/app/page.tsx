import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Home",
  description: "Electrosapiens 3.0 &mdash; A 24-hour hardware hackathon by IEEE PES, GAT.",
}

export default function HomePage() {
  return (
    <>
      {/* 1. Hero / Masthead */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b border-border relative overflow-hidden">
        <div className="section-wrap text-center md:text-left relative z-10">
          
          {/* Sponsor/Organizer Logos */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10">
            {[
              "IEEE.jpeg", "PES.jpeg", "PELS.jpeg",
              "GAT.jpeg", "PES GAT.jpeg", "PELS GAT.jpeg"
            ].map((logo) => (
              <div key={logo} className="h-12 md:h-14 bg-white px-2 py-1 rounded-md flex items-center justify-center">
                <img 
                  src={`/logos/${logo}`} 
                  alt={logo.replace(".jpeg", "")} 
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>

          <p className="mono-label mb-6 text-muted">
            IEEE Bangalore Chapter &mdash; Flagship Engineering Event
          </p>
          <p className="text-sm md:text-base text-muted mb-8 max-w-2xl leading-relaxed">
            IEEE PES Student Branch Chapter, GAT, in association with the Department of
            Electrical &amp; Electronics Engineering, presents:
          </p>
          <h1 className="font-sora text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text mb-6">
            Electrosapiens 3.0
          </h1>
          <p className="text-xl md:text-2xl font-medium text-muted">
            A 24-hour hardware hackathon.
          </p>
        </div>
      </section>

      {/* 2. Key facts strip */}
      <section className="bg-surface2 border-b border-border">
        <div className="section-wrap py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="mono-label text-muted mb-1">Format</p>
              <p className="font-medium text-text">24-hour hardware hackathon</p>
            </div>
            <div>
              <p className="mono-label text-muted mb-1">Date</p>
              <p className="font-medium text-text">[Event date &mdash; to be announced]</p>
            </div>
            <div>
              <p className="mono-label text-muted mb-1">Prize pool</p>
              <p className="font-medium text-text text-accent text-lg">&#8377;35,000</p>
            </div>
            <div>
              <p className="mono-label text-muted mb-1">Team size</p>
              <p className="font-medium text-text">Up to 4 members per team</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border/50">
            <p className="mono-label text-muted mb-1">Eligibility</p>
            <p className="font-medium text-text text-sm">
              Open to currently enrolled students; cross-college teams permitted only with prior organizer approval
            </p>
          </div>
        </div>
      </section>

      {/* 3. Registration Block */}
      <section id="registration" className="py-20 border-b border-border scroll-mt-16">
        <div className="section-wrap max-w-3xl">
          <h2 className="text-3xl font-sora font-semibold mb-6">Team Registration</h2>
          <div className="prose prose-invert prose-p:text-muted max-w-none mb-10">
            <p className="text-lg border-l-2 border-accent pl-4">
              Registration is open to teams of up to four currently enrolled students. Cross-college teams are permitted only with prior organizer approval. Complete the form below to register a team. Registration closes on [date &mdash; to be announced].
            </p>
          </div>
          
          <div className="bg-surface border border-border rounded-lg overflow-hidden min-h-[600px] flex items-center justify-center">
            {/* 
              When form URL is ready, replace this placeholder with:
              <iframe src="[GOOGLE_FORM_URL]" width="100%" height="800" frameBorder="0" marginHeight={0} marginWidth={0}>Loading…</iframe>
            */}
            <div className="text-center p-8">
              <div className="w-12 h-12 rounded-full bg-surface2 border border-border flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
              </div>
              <p className="font-mono text-sm text-muted uppercase tracking-wider mb-2">Registration Form Embed</p>
              <p className="text-xs text-muted/70">Awaiting Google Form URL</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Tracks summary */}
      <section className="py-20 border-b border-border">
        <div className="section-wrap">
          <h2 className="text-3xl font-sora font-semibold mb-10">Tracks</h2>
          <p className="text-muted mb-8 max-w-2xl">
            Two tracks are offered this year. Every team selects one track and works within its constraints for the full duration of the event.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <Link href="/tracks/powercrafters" className="group block h-full">
              <div className="h-full bg-surface border border-border p-8 rounded-lg hover:border-accent transition-colors">
                <p className="mono-label mb-3">Track 1</p>
                <h3 className="text-xl font-sora font-semibold text-text mb-4 group-hover:text-accent transition-colors">
                  PowerCrafters: Hardwiring the Future of Energy
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Hardware and analog/digital circuit design, built from discrete components.
                </p>
              </div>
            </Link>
            
            <Link href="/tracks/gridminds" className="group block h-full">
              <div className="h-full bg-surface border border-border p-8 rounded-lg hover:border-accent transition-colors">
                <p className="mono-label mb-3">Track 2</p>
                <h3 className="text-xl font-sora font-semibold text-text mb-4 group-hover:text-accent transition-colors">
                  GridMinds: Applied Intelligence for Power Systems
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Embedded intelligence and security, built on a permitted development board.
                </p>
              </div>
            </Link>
          </div>
          
          <Link href="/tracks" className="inline-flex items-center gap-2 text-accent hover:text-accent-h font-medium transition-colors">
            View full track details &rarr;
          </Link>
        </div>
      </section>

      {/* 5. Safety notice */}
      <section className="py-20 bg-surface/50 border-b border-border">
        <div className="section-wrap max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-warn/10 text-warn mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>
          </div>
          <h2 className="text-2xl font-sora font-semibold mb-4 text-text">Mandatory Safety Protocol</h2>
          <p className="text-muted leading-relaxed mb-8">
            This is a 24-hour hardware event involving soldering, live power stages, and overnight work. 
            All participants are required to read the Safety Protocol before designing or building anything.
          </p>
          <Link 
            href="/rules/safety" 
            className="inline-flex items-center justify-center px-6 py-3 bg-surface2 border border-border hover:border-text text-text rounded-md font-medium transition-colors"
          >
            Read Safety Protocol
          </Link>
        </div>
      </section>
      
      {/* 6. Document Access */}
      <section className="py-24 text-center">
        <div className="section-wrap">
          <a
            href="[GOOGLE_DRIVE_LINK]"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-lg font-medium text-accent hover:text-text transition-colors"
          >
            Download the Official Rulebook (PDF)
          </a>
        </div>
      </section>
    </>
  )
}