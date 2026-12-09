import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = pageMetadata("Messaging Data Reconciliation Pipeline", "A batch ETL pipeline for consolidating messaging exports, harmonizing schemas, independently reconciling source records and generating precise usage and cost reports.", "/projects/messaging-reconciliation")

function TechnicalTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="overflow-x-auto rounded-xl border border-border my-6"><table className="w-full min-w-[420px] text-left text-sm"><thead className="bg-muted/40"><tr>{headers.map(h => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row[0]} className="border-t border-border">{row.map((cell, i) => i === 0 ? <th key={i} scope="row" className="p-3 align-top font-medium">{cell}</th> : <td key={i} className="p-3 align-top">{cell}</td>)}</tr>)}</tbody></table></div>
}

export default function CaseStudy(){return <main className="pf-home pf-subpage">
<Link className="pf-project-nav-back" href="/projects"><ArrowLeft size={16}/> All projects</Link>
<section className="pf-subhero"><span className="pf-kicker">PROFESSIONAL WORK / ANONYMIZED CASE STUDY</span><h1 className="pf-subtitle">Messaging Data Reconciliation Pipeline.</h1><p className="pf-subintro">A batch ETL pipeline for consolidating messaging exports, harmonizing schemas, independently reconciling source records and generating precise usage and cost reports.</p></section>
<div className="pf-databridge-body"><div className="pf-cover"><img src="/projects/messaging-reconciliation.svg" alt="Conceptual pipeline: ingest, normalize, reconcile and report" width={1200} height={720}/></div>
<h2>Engineering problem</h2><p>Messaging exports arrive as separate CSV datasets with heterogeneous schemas. Combining them for reporting requires consistent filtering, lossless schema alignment, traceable record counts and accurate decimal arithmetic. The pipeline automates these steps without silently dropping duplicate or unsuccessful events.</p>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">{[["Batch ETL","Multiple source exports"],["Independent QA","Cell-level reconciliation"],["Exact arithmetic","Decimal-based aggregation"]].map(([t,d])=><div key={t} className="rounded-xl border border-border p-4"><strong>{t}</strong><p className="text-sm text-muted-foreground">{d}</p></div>)}</div>
<h2>Architecture &amp; processing lifecycle</h2><ol className="pf-workflow" role="list">
<li><strong>Source discovery</strong> Discover CSV files in separate source categories and verify required inputs.</li>
<li><strong>Extraction</strong> Read values as strings to preserve identifiers and formatting.</li>
<li><strong>Selection</strong> Apply a case-insensitive sender-prefix criterion, trimming whitespace for matching only.</li>
<li><strong>Consolidation</strong> Combine each source category separately while preserving its original schema, record order and duplicates.</li>
<li><strong>Schema harmonization</strong> Align equivalent fields, populate unavailable fields with empty values and append standardized records into a common schema.</li>
<li><strong>Independent reconciliation</strong> Reconstruct expected datasets directly from source exports and verify output integrity.</li>
<li><strong>Reporting</strong> Generate deduction-frequency and amount summaries only after the validation gate passes.</li></ol>
<h2>Technology stack</h2><TechnicalTable headers={["Layer","Technology","Responsibility"]} rows={[
["Processing","Python","Pipeline logic and execution"],["Transformation","Pandas","CSV ingestion, filtering, schema alignment and aggregation"],["Arithmetic","Decimal","Exact decimal deduction calculations"],["File management","pathlib","Source discovery and path handling"],["Data exchange","CSV","Source, intermediate and final datasets"],["Environment","venv","Dependency isolation"],["Orchestration","PowerShell","Sequential execution and nonzero-exit handling"],["Quality assurance","Python","Independent cell-level reconciliation"]
]}/>
<h2>Data contracts &amp; transformation</h2><p>The reporting grain is a source messaging record, not a unique recipient or request. Identifiers remain strings, and original values are retained. Matching normalization does not modify the exported sender values. Equivalent fields are mapped explicitly, while absent fields are represented as empty strings. Zero-credit, unsuccessful and duplicate records are preserved; no additional business filters are applied.</p>
<h2>Independent data quality gate</h2><TechnicalTable headers={["Control","Acceptance criterion"]} rows={[
["Source conservation","Original records equal selected plus excluded records"],
["Export cardinality","Selected records equal exported records"],
["Schema integrity","Expected column names and order match exactly"],
["Cell-level fidelity","Retained cell values and record order match source reconstruction"],
["Selection integrity","All retained records satisfy the selection criterion"],
["Schema mappings","Equivalent and unavailable fields are mapped correctly"],
["Distribution checks","Sender, status, request frequency and credit distributions reconcile"],
["Duplicate preservation","Repeated source records remain represented"],
["Amount reconciliation","Deduction totals match the expected source-derived totals"]
]}/><p>Validation runs independently of the transformation stage. A nonzero exit status stops orchestration before reporting. This establishes consistency with supplied exports, rather than completeness or correctness of the upstream platform.</p>
<h2>Reporting &amp; output contracts</h2><TechnicalTable headers={["Artifact","Purpose"]} rows={[
["Category-specific datasets","Retain filtered records in their original schemas"],["Unified dataset","Standardized record-level reporting input"],["Validation results","Detailed integrity check evidence"],["Source reconciliation","File-level original, selected and excluded counts"],["Deduction summary","Frequency, amount by deduction value and grand total"]
]}/><p>Amount equals deduction value multiplied by record count; the grand total is the sum of these amounts. Decimal arithmetic avoids binary floating-point rounding errors. Zero-credit records remain in counts and blank deductions contribute zero to the amount. Results represent deductions recorded in exports, not independently verified invoices or message segment counts.</p>
<h2>Engineering decisions</h2><TechnicalTable headers={["Decision","Rationale"]} rows={[
["String-based ingestion","Preserve identifiers and original formatting"],["Separate consolidation before alignment","Maintain source-specific traceability"],["Independent verification","Avoid treating successful execution as proof of accuracy"],["Decimal arithmetic","Maintain accurate financial aggregation"],["Fail-fast orchestration","Prevent reporting after failed validation"],["Duplicate preservation","Avoid unapproved loss of source records"]
]}/>
<h2>Operational scope &amp; limitations</h2><p>The pipeline is local and file-based, with no direct provider API integration or automatic reporting-period filter. Operators verify export coverage before processing. Output files are overwritten on rerun, and failed runs can leave partially updated artifacts; only successfully validated outputs should be used. Pandas-based processing materializes datasets in memory. Controlled source archives, atomic publication and automated period validation are potential future improvements, not implemented features.</p>
<h2>Confidentiality</h2><p>This case study presents generic architecture and engineering decisions only. Employer and product identities, provider details, filtering values, private schemas, source code, recipient information and operational figures are excluded.</p>
</div></main>}
