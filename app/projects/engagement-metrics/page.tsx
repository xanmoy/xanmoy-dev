import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = pageMetadata("Engagement Metrics Pipeline", "A batch analytics pipeline that consolidates multi-channel activity exports into consistent, validated engagement metrics.", "/projects/engagement-metrics")

export default function CaseStudy(){return <main className="pf-home pf-subpage">
  <Link className="pf-project-nav-back" href="/projects"><ArrowLeft size={16}/> All projects</Link>
  <section className="pf-subhero"><span className="pf-kicker">PROFESSIONAL WORK / ANONYMIZED CASE STUDY</span><h1 className="pf-subtitle">Engagement Metrics Pipeline.</h1><p className="pf-subintro">A batch analytics pipeline that consolidates multi-channel activity exports into consistent, validated engagement metrics.</p></section>
  <div className="pf-databridge-body"><div className="pf-cover"><img src="/projects/engagement-metrics.svg" alt="Conceptual workflow: Ingest, Normalize, Aggregate, Validate" width={1200} height={720}/></div>
  <h2>Problem</h2><p>Activity exports arrive as separate files with inconsistent structures. A repeatable pipeline is needed to consolidate them and produce reliable reporting datasets.</p>
  <h2>Engineering approach</h2><p>Normalize input schemas, validate reporting periods, aggregate records at a consistent reporting grain and reconcile consolidated metrics against the input files.</p>
  <h2>Reliability</h2><p>Apply explicit validation checks, automated tests and reproducible exports to detect inconsistent counts and malformed inputs before delivery.</p>
  <h2>Technology</h2><p>Python, SQLite, CSV processing, SQL aggregation and automated testing.</p>
  <h2>Confidentiality</h2><p>This is a high-level, anonymized description of professional work. The project name is generic. Employer-owned source code, data, internal identifiers, infrastructure details and performance figures are not disclosed.</p></div>
</main>}
