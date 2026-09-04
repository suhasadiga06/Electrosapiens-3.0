import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="section-wrap py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-sora font-semibold text-text text-sm">Electrosapiens 3.0</p>
            <p className="text-xs text-muted leading-relaxed">
              IEEE PES Student Branch Chapter, GAT<br />
              Department of Electrical &amp; Electronics Engineering<br />
              Global Academy of Technology, Bengaluru
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-col gap-1.5 text-xs text-muted">
            <Link href="/rules/safety"  className="hover:text-text transition-colors">Safety Protocol</Link>
            <Link href="/rules/general" className="hover:text-text transition-colors">General Policies</Link>
            <Link href="/rules/bom"     className="hover:text-text transition-colors">BOM &amp; Sourcing</Link>
            <Link href="/contact"       className="hover:text-text transition-colors">Contact</Link>
            <a
              href="https://drive.google.com/drive/folders/1r86zCmzlUfv9DKJ4g08agu_4qFrzapWI?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text transition-colors"
            >
              Download Official Rulebook (PDF)
            </a>
          </nav>
        </div>
        <div className="mt-8 pt-6 border-t border-border flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-xs text-muted font-mono">
            Electrosapiens 3.0 &mdash; IEEE PES Bangalore Chapter Flagship Event | Department of Electrical and Electronics Engineering GAT
          </p>
          <p className="text-xs font-mono text-muted text-right whitespace-nowrap">
            Designed &amp; built by <span className="text-text font-medium">Suhas Adiga</span>
          </p>
        </div>
      </div>
    </footer>
  )
}