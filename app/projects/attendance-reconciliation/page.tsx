import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = pageMetadata("Attendance Reconciliation System", "A batch data integration workflow that reconciles registration and attendance records into validated participation reports.", "/projects/attendance-reconciliation")

export default function CaseStudy(){return <main className="pf-home pf-subpage">
  <Link className="pf-project-nav-back" href="/projects"><ArrowLeft size={16}/> All projects</Link>
  <section className="pf-subhero"><span className="pf-kicker">PROFESSIONAL WORK / ANONYMIZED CASE STUDY</span><h1 className="pf-subtitle">Attendance Reconciliation System.</h1><p className="pf-subintro">A batch data integration workflow that reconciles registration and attendance records into validated participation reports.</p></section>
  <div className="pf-databridge-body"><div className="pf-cover"><img src="/projects/attendance-reconciliation.svg" alt="Conceptual workflow: Import, Match, Reconcile, Export" width={1200} height={720}/></div>
  <h2>Problem</h2><p>Registration and attendance exports can contain repeated join records, missing matches and inconsistent durations. Reliable reporting requires careful reconciliation.</p>
  <h2>Engineering approach</h2><p>Normalize input records, match registration and participation records, aggregate repeated attendance events and produce consistent per-event summaries.</p>
  <h2>Reliability</h2><p>Validate row counts, match outcomes, duplicate handling and duration calculations. Preserve the original source records and use automated tests to check reconciliation logic.</p>
  <h2>Technology</h2><p>Python, tabular data processing, Excel exports and automated testing.</p>
  <h2>Confidentiality</h2><p>This is a high-level, anonymized description of professional work. The project name is generic. Employer-owned source code, data, internal identifiers, infrastructure details and performance figures are not disclosed.</p></div>
</main>}
