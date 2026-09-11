import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import CopyPhone from "@/components/CopyPhone"
import EventCountdown from "@/components/EventCountdown"

export const metadata: Metadata = {
  title: "Home",
  description: "Electrosapiens 3.0 &mdash; A 24-hour hardware hackathon by IEEE PES, GAT.",
}

export default function HomePage() {
  return (
    <>
      {/* 1. Hero / Masthead */}
      <section className="pt-10 pb-10 md:pt-14 md:pb-14 relative overflow-hidden">
        <div className="section-wrap text-center relative z-10 flex flex-col items-center">
          
          {/* Sponsor/Organizer Logos */}
          <div className="flex flex-row flex-nowrap items-center justify-center gap-2 sm:gap-6 md:gap-12 mb-10 w-full max-w-6xl mx-auto">
            {/* 1. PELS GAT */}
            <div className="h-10 sm:h-16 md:h-24 min-w-0 flex-shrink mix-blend-multiply">
              <img src="/logos/PELS GAT.jpeg" alt="PELS GAT" className="h-full w-auto max-w-full object-contain" />
            </div>
            {/* 2. PES */}
            <div className="h-10 sm:h-16 md:h-24 min-w-0 flex-shrink mix-blend-multiply">
              <img src="/logos/PES.jpeg" alt="PES" className="h-full w-auto max-w-full object-contain" />
            </div>
            {/* 3. GAT (Center, Larger) */}
            <div className="h-14 sm:h-24 md:h-36 min-w-0 flex-shrink mix-blend-multiply px-1 sm:px-4">
              <img src="/logos/GAT.jpeg" alt="GAT" className="h-full w-auto max-w-full object-contain" />
            </div>
            {/* 4. PES GAT */}
            <div className="h-10 sm:h-16 md:h-24 min-w-0 flex-shrink mix-blend-multiply">
              <img src="/logos/PES GAT.jpeg" alt="PES GAT" className="h-full w-auto max-w-full object-contain" />
            </div>
            {/* 5. PELS */}
            <div className="h-8 sm:h-12 md:h-20 min-w-0 flex-shrink mix-blend-multiply">
              <img src="/logos/PELS.jpeg" alt="PELS" className="h-full w-auto max-w-full object-contain" />
            </div>
          </div>

          <p className="font-mono text-sm sm:text-base md:text-lg uppercase tracking-[0.15em] font-extrabold text-slate-700 mb-4 leading-relaxed max-w-3xl mx-auto">
            IEEE PES BANGALORE CHAPTER &mdash; FLAGSHIP EVENT<br />
            DEPARTMENT OF ELECTRICAL AND ELECTRONICS ENGINEERING, GAT
          </p>

          {/* Heading block + countdown burst */}
          <div className="relative flex w-full flex-col items-center">
            <div className="relative flex w-full flex-col items-center">
              <h1 className="font-sora text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1E293B] mb-4 px-2">
                {/* keep "3.0" on its own line on phones so the badge has a clean slot beside it */}
                <span className="block sm:inline">Electrosapiens</span>{" "}
                <span className="block sm:inline">3.0</span>
              </h1>
              {/* mobile / tablet: compact burst tucked into the whitespace right of the "3.0" line */}
              <div className="pointer-events-none absolute bottom-1 right-1 sm:translate-x-3 md:translate-x-5 lg:translate-x-0 xl:hidden">
                <EventCountdown size="sm" />
              </div>
            </div>

            <p className="text-base sm:text-lg md:text-xl font-bold uppercase tracking-wide text-slate-800 mb-6 max-w-2xl mx-auto px-4">
              A 24 HOUR HARDWARE HACKATHON
            </p>

            {/* desktop: full burst pinned to the empty space above-right of the heading */}
            <div className="pointer-events-none absolute right-0 -top-20 hidden xl:block 2xl:-right-12">
              <EventCountdown />
            </div>
          </div>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScITFB4fsYR3AZVr44ayIux9RFROXciMh0seuIJa9i_y8fXzw/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#1E293B] hover:bg-slate-800 text-white font-medium rounded-md transition-colors"
          >
            Register your team
          </a>
        </div>
      </section>

      {/* Registration deadline sticker — animated ticker */}
      <section className="bg-[#B91C1C] text-white py-2.5 border-b border-border overflow-hidden">
        <span className="sr-only">Registrations close on 14 September 2026 — register your team now.</span>
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((i) => (
            <span key={i} className="flex items-center">
              {[
                "Registrations close on 14 September 2026",
                "Register your team now",
              ].map((item) => (
                <span key={item} className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest px-8">
                  {item}
                  <span className="mx-6 opacity-60">&#9733;</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </section>

      {/* Track Cards directly below hero */}
      <section className="py-10 md:py-12 border-b-2 border-slate-200">
        <div className="section-wrap max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Track 1 */}
            <Link href="/tracks/powercrafters" className="block group">
              <div className="relative bg-white border border-border rounded-xl shadow-sm h-full overflow-hidden transition-all duration-200 group-hover:shadow-md group-hover:border-[#1E3A8A]/40">
                {/* Accent top bar */}
                <div className="h-1 w-full bg-[#1E3A8A]" />
                <div className="p-8">
                  {/* Track badge */}
                  <span className="inline-block font-sora text-[11px] font-semibold uppercase tracking-widest text-[#1E3A8A] bg-[#EEF2FF] px-2.5 py-1 rounded mb-4">
                    Track 01
                  </span>
                  <h3 className="text-xl font-sora font-semibold text-[#1E293B] mb-3">
                    PowerCrafters
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-base mb-6">
                    Hardwiring the Future of Energy — power electronics and analog design, built from discrete components.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[#1E3A8A] text-sm font-medium group-hover:gap-3 transition-all duration-200">
                    View problem statements
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4"/>
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Track 2 */}
            <Link href="/tracks/gridminds" className="block group">
              <div className="relative bg-white border border-border rounded-xl shadow-sm h-full overflow-hidden transition-all duration-200 group-hover:shadow-md group-hover:border-[#1E3A8A]/40">
                {/* Accent top bar */}
                <div className="h-1 w-full bg-[#1E3A8A]" />
                <div className="p-8">
                  {/* Track badge */}
                  <span className="inline-block font-sora text-[11px] font-semibold uppercase tracking-widest text-[#1E3A8A] bg-[#EEF2FF] px-2.5 py-1 rounded mb-4">
                    Track 02
                  </span>
                  <h3 className="text-xl font-sora font-semibold text-[#1E293B] mb-3">
                    GridMinds
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-base mb-6">
                    Applied Intelligence for Power Systems — embedded intelligence and security on real hardware.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[#1E3A8A] text-sm font-medium group-hover:gap-3 transition-all duration-200">
                    View problem statements
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4"/>
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

          </div>
        </div>
      </section>


      {/* At-a-glance strip — animated ticker */}
      <section className="bg-accent text-white py-3 border-b border-border overflow-hidden">
        <div className="ticker-track">
          {[0, 1].map((i) => (
            <span key={i} className="flex items-center">
              {[
                "24 Hours Continuous Build",
                "₹35,000 Prize Pool",
                "2 Tracks",
                "10 Problem Statements",
                "3–4 Members Per Team",
              ].map((item) => (
                <span key={item} className="font-mono text-xs sm:text-sm uppercase tracking-widest px-8">
                  {item}
                  <span className="mx-6 opacity-50">·</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </section>

      {/* About the event */}
      <section className="py-10 md:py-12 border-b-2 border-slate-200">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-3xl font-sora font-semibold mb-6">About the event</h2>
          <h3 className="text-xl font-sora font-medium text-text mb-4">An engineering event, not a demonstration event</h3>
          <div className="prose max-w-none text-muted">
            <p>
              Electrosapiens 3.0 asks teams to design, build, and defend working hardware within a continuous 24-hour window. Problem statements are drawn from live concerns in power electronics, energy systems, and cyber-physical security: converter efficiency, fault isolation, sensor integrity, and communication that survives infrastructure failure.
            </p>
            <p>
              The distinguishing feature of this event is the standard of proof. Rather than a slide deck or a recorded demonstration, each project is assessed through a live bench demonstration and a technical viva, where team members present and walk through their component choices, circuit topology, and firmware design.
            </p>
            <p>
              The event is convened by the IEEE PES Student Branch Chapter at Global Academy of Technology, in association with the Department of Electrical &amp; Electronics Engineering, under the IEEE PES Bangalore Chapter.
            </p>
          </div>
        </div>
      </section>

      {/* What the event asks of participants */}
      <section className="py-10 md:py-12 border-b-2 border-slate-200 bg-surface2/50">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-3xl font-sora font-semibold mb-6">What the event asks of participants</h2>
          <h3 className="text-xl font-sora font-medium text-text mb-6">Three commitments</h3>

          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-text mb-2">Design decisions are yours, and are yours to defend.</h4>
              <p className="text-muted leading-relaxed">
                No problem statement prescribes an architecture. Two teams may approach the same statement from entirely different directions and both score well &mdash; provided each can account for why.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-text mb-2">Hardware is built, not assembled.</h4>
              <p className="text-muted leading-relaxed">
                The core circuit and control logic in your build are expected to be your team's own design and construction. Commercially pre-assembled modules that substitute for that core function fall outside the scope of both tracks.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-text mb-2">Failure is part of the record, not a penalty.</h4>
              <p className="text-muted leading-relaxed">
                Teams maintain a fault and debug logbook through the build. Diagnosing a problem correctly and documenting the fix is a scored criterion in its own right.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Structure of the event */}
      <section className="py-10 md:py-12 border-b-2 border-slate-200">
        <div className="section-wrap max-w-4xl">
          <h2 className="text-3xl font-sora font-semibold mb-6">Structure of the event</h2>
          <h3 className="text-xl font-sora font-medium text-text mb-6">From proposal to results</h3>

          <div className="space-y-6">
            <div className="border-l-2 border-accent pl-6 py-1">
              <h4 className="text-lg font-semibold text-text mb-2">Screening presentation</h4>
              <p className="text-muted leading-relaxed">
                After registration closes, teams choose their track and the problem statement they want to pursue, then present a proposed solution approach in a live online screening presentation. Registrations are expected to exceed the capacity of the on-site build, so this round is selective: a panel shortlists around 50 teams across both tracks to advance to the 24-hour hackathon. The problem statement remains the team's own choice throughout &mdash; organizers review and advise, they do not reassign it &mdash; and every team that presents receives feedback on its screening, whether shortlisted or not.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6 py-1">
              <h4 className="text-lg font-semibold text-text mb-2">The 24-hour build</h4>
              <p className="text-muted leading-relaxed">
                On-site build with mandatory checkpoint sign-offs, mentor touchpoints, and a supervised power desk.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6 py-1">
              <h4 className="text-lg font-semibold text-text mb-2">Bench evaluation</h4>
              <p className="text-muted leading-relaxed">
                Live demonstration of the finished build, followed by a technical viva.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Link href="/timeline" className="text-accent font-medium hover:underline">
              See the full event-day timeline &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Safety notice */}
      <section className="py-10 md:py-12 bg-surface2/50 border-b-2 border-slate-200">
        <div className="section-wrap max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-warn/15 text-warn mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>
          </div>
          <h2 className="text-2xl font-sora font-semibold mb-4 text-text">Mandatory safety protocol</h2>
          <p className="text-muted leading-relaxed mb-6">
            This event involves soldering, live power stages, and overnight work. Every participant is required to read the safety protocol before beginning any design work, and to sign a liability waiver before the build begins.
          </p>
          <p className="text-muted font-medium mb-8">
            Instructions from mentors and organizers at the power desk are followed without exception.
          </p>
          <Link 
            href="/rules/safety" 
            className="inline-flex items-center justify-center px-6 py-3 bg-surface2 border border-border hover:border-text text-text rounded-md font-medium transition-colors"
          >
            Read the safety protocol
          </Link>
        </div>
      </section>

      {/* Steering Committee */}
      <section className="py-10 md:py-12 border-b-2 border-slate-200">
        <div className="section-wrap max-w-6xl">
          <h2 className="text-3xl font-sora font-semibold mb-8 text-center md:text-left">Steering Committee</h2>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">

            {/* Left — Senior leadership */}
            <div className="lg:col-span-2 border-r-0 lg:border-r border-border pr-0 lg:pr-10">
              <h4 className="text-xl font-sora font-semibold text-text mb-5 pb-3 border-b border-border">Presided by</h4>
              <ul className="space-y-5">
                <li>
                  <p className="text-text font-semibold leading-snug">Ms. Aishwarya D K S Hegde</p>
                  <p className="text-muted text-sm mt-0.5">Trustee Secretary, NEF</p>
                </li>
                <li>
                  <p className="text-text font-semibold leading-snug">Dr. Nagamani Nagaraja</p>
                  <p className="text-muted text-sm mt-0.5">Chief of Strategy &amp; Systems, NEF</p>
                </li>
                <li>
                  <p className="text-text font-semibold leading-snug">Dr. H.B. Balakrishna</p>
                  <p className="text-muted text-sm mt-0.5">Principal, Global Academy of Technology</p>
                </li>
              </ul>
            </div>

            {/* Right — 3 sub-columns */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">

              {/* Driving Committee */}
              <div>
                <h4 className="text-xl font-sora font-semibold text-text mb-5 pb-3 border-b border-border">Driving Committee</h4>
                <ul className="space-y-3">
                  <li className="text-text font-medium leading-snug text-sm">Dr. Ruma Sinha</li>
                  <li className="text-text font-medium leading-snug text-sm">Dr. Jayachitra G</li>
                  <li className="text-text font-medium leading-snug text-sm">Dr. Srinivasan S</li>
                  <li className="text-text font-medium leading-snug text-sm">Prof. Balagopal Reddy G</li>
                  <li className="text-text font-medium leading-snug text-sm">Prof. Afroz Pasha</li>
                </ul>
              </div>

              {/* Programme Convenor */}
              <div>
                <h4 className="text-xl font-sora font-semibold text-text mb-5 pb-3 border-b border-border">Programme Convenor</h4>
                <p className="text-text font-medium leading-snug text-sm">
                  Dr. Deepika Masand
                </p>
                <p className="text-muted text-sm mt-0.5">Professor &amp; HOD, EEE, GAT</p>
              </div>

              {/* Student Coordinators */}
              <div>
                <h4 className="text-xl font-sora font-semibold text-text mb-5 pb-3 border-b border-border">Student Coordinators</h4>
                <ul className="space-y-3">
                  <li>
                    <p className="text-text font-medium leading-snug text-sm">Yashas Gowda P R</p>
                    <CopyPhone number="+919071694160" compact />
                  </li>
                  <li>
                    <p className="text-text font-medium leading-snug text-sm">Suhas Adiga</p>
                    <CopyPhone number="+919686642266" compact />
                  </li>
                  <li>
                    <p className="text-text font-medium leading-snug text-sm">Deeksha S</p>
                    <CopyPhone number="+917411287240" compact />
                  </li>
                  <li>
                    <p className="text-text font-medium leading-snug text-sm">Anusha KV</p>
                    <CopyPhone number="+917975027654" compact />
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>
      
      {/* 3. Registration Block */}
      <section id="registration" className="py-10 md:py-12 border-b-2 border-slate-200 scroll-mt-16 bg-surface2/50">
        <div className="section-wrap max-w-3xl">
          <h2 className="text-3xl font-sora font-semibold mb-6">Ready to build?</h2>
          <div className="prose prose-p:text-muted max-w-none mb-8">
            <p className="text-lg border-l-2 border-accent pl-4">
              Review both tracks, read the safety protocol, and register your team before 14 September 2026.
            </p>
            <p className="text-muted mt-4">
              Registration is the entry to the screening presentation, an online round held after registration closes. From it, a panel shortlists around 50 teams across both tracks for the 24-hour on-site build. See the <Link href="/timeline" className="text-accent hover:underline">timeline</Link> for how this fits into the schedule.
            </p>
          </div>
          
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

          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-lg overflow-hidden shadow-sm bg-[#1E293B] text-white divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScITFB4fsYR3AZVr44ayIux9RFROXciMh0seuIJa9i_y8fXzw/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-6 font-medium text-center hover:bg-slate-800 transition-colors"
            >
              Open Registration Form <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              href="https://drive.google.com/drive/folders/1r86zCmzlUfv9DKJ4g08agu_4qFrzapWI?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-6 font-medium text-center hover:bg-slate-800 transition-colors"
            >
              <svg className="w-5 h-5 text-white/70 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Open Official Rulebook &amp; Themes
            </a>
          </div>
        </div>
      </section>

      {/* SDG alignment */}
      <section className="py-10 md:py-12">
        <div className="section-wrap max-w-4xl">
          <div className="flex flex-wrap justify-center gap-5">
            <img
              src="/logos/sdg-9.svg"
              alt="UN Sustainable Development Goal 9"
              className="h-28 w-28 sm:h-32 sm:w-32 rounded-lg shadow-sm"
            />
            <img
              src="/logos/sdg-11.svg"
              alt="UN Sustainable Development Goal 11"
              className="h-28 w-28 sm:h-32 sm:w-32 rounded-lg shadow-sm"
            />
          </div>
        </div>
      </section>
    </>
  )
}