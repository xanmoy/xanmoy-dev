import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = pageMetadata("Engagement Metrics Pipeline", "A memory-conscious batch analytics system with streaming CSV ingestion, SQLite aggregation, independent reconciliation, Excel reporting and Docker deployment.", "/projects/engagement-metrics")

const capabilities = [
  [
    "Streaming ingestion",
    "Processes large CSV exports incrementally rather than loading all source rows into memory."
  ],
  [
    "SQLite aggregation",
    "Consolidates activity at campaign and recipient level using disk-backed SQL processing."
  ],
  [
    "Configurable campaigns",
    "Editable campaign assignments, reporting periods and channel minimums."
  ],
  [
    "Multiple CSV uploads",
    "Accepts multiple source exports that satisfy the expected schema."
  ],
  [
    "Source validation",
    "Checks schemas, counts, file identity and duplicate content."
  ],
  [
    "Independent reconciliation",
    "Separately verifies source and reporting calculations."
  ],
  [
    "Excel reporting",
    "Generates formatted management dashboards and reconciliation workbooks."
  ],
  [
    "Recipient analytics",
    "Calculates engagement frequencies and target compliance."
  ],
  [
    "Streamlit interface",
    "Supports reporting, configuration, execution monitoring and downloads."
  ],
  [
    "Live execution monitoring",
    "Displays processing stages and log updates."
  ],
  [
    "Docker deployment",
    "Packages the application in an isolated container environment."
  ],
  [
    "Persistent storage",
    "Preserves generated reports across container restarts."
  ],
  [
    "Automatic retention",
    "Removes expired Streamlit reporting runs after three days."
  ],
  [
    "Automated testing",
    "Includes unit, integration and interface smoke tests."
  ],
  [
    "GitHub Actions",
    "Automates validation across supported Python versions."
  ]
]
const stack = [
  [
    "Core processing",
    "Python",
    "CSV ingestion, transformations and orchestration"
  ],
  [
    "Aggregation",
    "SQLite / SQL",
    "Disk-backed recipient consolidation"
  ],
  [
    "Application",
    "Streamlit",
    "Web-based internal reporting interface"
  ],
  [
    "Excel generation",
    "OpenPyXL",
    "Management dashboards and report formatting"
  ],
  [
    "Data formats",
    "CSV / JSON",
    "Source data, configuration and audit results"
  ],
  [
    "Testing",
    "unittest",
    "Unit, integration and regression checks"
  ],
  [
    "Containerization",
    "Docker",
    "Application packaging and runtime isolation"
  ],
  [
    "Service management",
    "Docker Compose",
    "Application and cleanup services"
  ],
  [
    "Authentication",
    "PBKDF2-SHA256",
    "Password verification for the internal pilot"
  ],
  [
    "Version control",
    "Git / GitHub",
    "Development, review and release management"
  ],
  [
    "CI/CD",
    "GitHub Actions",
    "Automated tests and synthetic report validation"
  ],
  [
    "Local development",
    "Windows / PowerShell",
    "Development and operational commands"
  ]
]
const stages = [
  [
    "Campaign configuration",
    "Load campaign definitions, employee assignments, reporting period and minimum engagement targets from configuration. Actual assignments and thresholds are not published."
  ],
  [
    "Source discovery",
    "Discover uploaded CSV exports and prepare them for validation and processing."
  ],
  [
    "Source integrity",
    "Validate schemas, filenames, file identity and declared reporting periods where applicable. SHA-256 fingerprints support duplicate-file detection and source traceability."
  ],
  [
    "Data processing and reconciliation",
    "Stream source records, apply campaign filters, aggregate recipient activity in SQLite and calculate reporting metrics. Reconcile selected source counts and enforce logical constraints."
  ],
  [
    "Excel generation",
    "Generate formatted workbooks with management dashboards, engagement frequencies and reconciliation information using OpenPyXL."
  ],
  [
    "Independent validation",
    "Reopen generated workbooks and independently verify source totals, recipient metrics, frequencies and workbook calculations."
  ],
  [
    "Final validation status",
    "Consolidate execution and validation evidence into a machine-readable result. Mandatory checks must pass before validated report downloads are offered."
  ]
]
const decisions = [
  [
    "Streaming + SQLite",
    "Incremental CSV processing and disk-backed SQL aggregation are designed for multi-million-row workloads without distributed infrastructure. This is streaming file ingestion within a batch job, not a real-time event streaming system."
  ],
  [
    "Independent validation",
    "Separate production calculations from verification; successful execution alone is not proof of report accuracy."
  ],
  [
    "Configuration-driven analytics",
    "Keep assignments, reporting periods and minimum frequency targets separate from core processing logic."
  ],
  [
    "Excel-first reporting",
    "Support management workflows without requiring a separate BI server."
  ],
  [
    "Docker-based execution",
    "Package runtime dependencies consistently and isolate application and cleanup services. Persist report outputs separately from the container lifecycle."
  ]
]

function TechnicalTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="my-5 overflow-x-auto rounded-xl border border-border">
    <table className="w-full min-w-[420px] border-collapse text-left text-sm">
      <thead className="bg-muted/50"><tr>{headers.map(header => <th key={header} scope="col" className="px-4 py-3 font-semibold text-foreground">{header}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row[0]} className="border-t border-border">{row.map((value,i) => i===0 ? <th key={i} scope="row" className="px-4 py-3 align-top font-medium text-foreground">{value}</th> : <td key={i} className="px-4 py-3 align-top text-muted-foreground">{value}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

export default function CaseStudy(){return <main className="pf-home pf-subpage">
  <Link className="pf-project-nav-back" href="/projects"><ArrowLeft size={16}/> All projects</Link>
  <section className="pf-subhero"><span className="pf-kicker">PROFESSIONAL WORK / ANONYMIZED CASE STUDY</span><h1 className="pf-subtitle">Engagement Metrics Pipeline.</h1><p className="pf-subintro">A configuration-driven batch analytics platform that turns fragmented activity exports into independently validated management reports.</p></section>
  <div className="pf-databridge-body">
    <div className="pf-cover"><img src="/projects/engagement-metrics.svg" alt="Conceptual workflow: Ingest, Normalize, Aggregate, Validate" width={1200} height={720}/></div>
    <h2>Engineering problem</h2><p>Recurring activity exports need consistent reporting grains, reliable aggregation and traceable validation without loading complete datasets into memory. The system combines a streaming file-processing engine, disk-backed aggregation, a reporting interface and independent verification.</p>
    <h2>System architecture</h2>
    <div className="my-5 grid gap-3 sm:grid-cols-2">{[["Application layer","Streamlit — configuration, CSV uploads, execution progress and validated downloads"],["Processing layer","Python — incremental CSV ingestion, normalization, campaign filtering and orchestration"],["Aggregation layer","SQLite / SQL — persistent-on-disk analytical staging during processing and recipient-level consolidation"],["Reporting & validation","OpenPyXL workbooks, CSV outputs, independent reconciliation and JSON audit results"],["Runtime & storage","Docker Compose — application and cleanup services, persistent report storage"],["Quality & delivery","unittest and GitHub Actions — regression checks and synthetic report validation"]].map(([title,description])=><div key={title} className="rounded-xl border border-border bg-muted/20 p-4"><strong className="text-sm text-foreground">{title}</strong><p className="mt-2 text-sm leading-relaxed">{description}</p></div>)}</div>
    <h2>Core capabilities</h2><TechnicalTable headers={["Feature","Implementation"]} rows={capabilities}/>
    <h2>Technology stack</h2><TechnicalTable headers={["Layer","Technology","Purpose"]} rows={stack}/>
    <h2>Processing pipeline</h2><p>Each execution follows seven ordered stages, from configuration through independent verification and release of validated outputs.</p>
    <div className="my-5 space-y-3">{stages.map(([title,description],i)=><section key={title} className="flex items-start gap-4 rounded-xl border border-border p-4"><span className="shrink-0 rounded-md bg-muted px-2 py-1 font-mono text-xs text-foreground">{String(i+1).padStart(2,"0")}</span><div><strong className="text-foreground">{title}</strong><p className="mt-2 text-sm leading-relaxed">{description}</p></div></section>)}</div>
    <h2>Engineering decisions</h2><div className="space-y-4">{decisions.map(([title,description])=><div key={title}><strong className="text-foreground">{title}</strong><p>{description}</p></div>)}</div>
    <h2>Data quality &amp; correctness</h2><ul><li>Validate source schema, reporting dates, file identity and duplicate content.</li><li>Check that counts are non-negative and delivered totals do not exceed sent totals.</li><li>Reconcile aggregation across input batches and reporting dimensions.</li><li>Independently verify generated workbook calculations and output metrics.</li><li>Require mandatory validation to pass before offering validated downloads.</li></ul>
    <h2>Deployment &amp; operations</h2><p>The Streamlit application provides a controlled reporting workflow with password verification, live progress, logs and report downloads. Docker Compose manages application and cleanup services; persistent storage retains generated reports across restarts. A three-day retention policy removes expired reporting runs. Automated CI checks exercise supported Python versions using synthetic data.</p>
    <h2>Engineering outcome</h2><p>The platform replaces manual consolidation with a repeatable, configuration-driven workflow, producing formatted reports and independent evidence of reporting correctness.</p>
    <h2>Confidentiality</h2><p>This is an anonymized technical case study. No employer-owned source code, production data, employee or recipient identifiers, campaign names, target values, credentials, private URLs, business metrics or internal deployment details are disclosed.</p>
  </div>
</main>}
