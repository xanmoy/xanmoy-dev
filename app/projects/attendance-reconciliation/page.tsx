import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = pageMetadata("Attendance Reconciliation System", "A deterministic, session-scoped batch ETL pipeline that aggregates attendance events into registration-level Excel reports with independent reconciliation.", "/projects/attendance-reconciliation")

function TechnicalTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="overflow-x-auto rounded-xl border border-border my-6"><table className="w-full min-w-[420px] text-left text-sm"><thead className="bg-muted/40"><tr>{headers.map(h => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row[0]} className="border-t border-border">{row.map((cell, i) => i === 0 ? <th key={i} scope="row" className="p-3 align-top font-medium">{cell}</th> : <td key={i} className="p-3 align-top">{cell}</td>)}</tr>)}</tbody></table></div>
}

export default function CaseStudy(){return <main className="pf-home pf-subpage">
  <Link className="pf-project-nav-back" href="/projects"><ArrowLeft size={16}/> All projects</Link>
  <section className="pf-subhero"><span className="pf-kicker">PROFESSIONAL WORK / ANONYMIZED CASE STUDY</span><h1 className="pf-subtitle">Attendance Reconciliation System.</h1><p className="pf-subintro">A deterministic, session-scoped batch ETL pipeline that aggregates attendance events into registration-level Excel reports with independent reconciliation.</p></section>
  <div className="pf-databridge-body"><div className="pf-cover"><img src="/projects/attendance-reconciliation.svg" alt="Conceptual workflow: Import, Match, Reconcile, Export" width={1200} height={720}/></div>
  <h2>Engineering problem</h2><p>Registrations and attendance events have different data grains. A registered participant may never attend, join once, or reconnect multiple times. Joining raw events directly to registrations creates duplicate reporting rows and misleading totals. This pipeline aggregates events before enrichment, preserves non-attendees, and verifies the resulting report independently.</p>
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">{[["Batch ETL","Deterministic processing"],["Registration grain","One row per entity"],["21 controls","Independent reconciliation"]].map(([title, detail]) => <div key={title} className="rounded-xl border border-border p-4"><strong>{title}</strong><p className="text-sm text-muted-foreground">{detail}</p></div>)}</div>
  <h2>System architecture &amp; processing lifecycle</h2><p>Local, on-demand execution processes one session partition at a time, using two CSV exports and producing an XLSX workbook. No database or distributed infrastructure is required.</p>
  <ol className="pf-workflow" role="list">
    <li><strong>Resolve inputs</strong> Select the matching source pair using a session partition supplied through the command line. Confirm both exports refer to the same session.</li>
    <li><strong>Extract and validate</strong> Parse UTF-8 CSV, including optional BOM; enforce required fields, row widths, key constraints, valid durations and timestamps.</li>
    <li><strong>Aggregate events</strong> Group attendance by normalized string identifier; calculate event counts, summed durations and temporal boundaries; detect overlapping intervals.</li>
    <li><strong>Enrich registrations</strong> Left join aggregated events to registrations, retaining their original order and values, including participants with no attendance.</li>
    <li><strong>Serialize</strong> Write a temporary Excel workbook with detailed and summary worksheets.</li>
    <li><strong>Embedded quality gate</strong> Reopen and reconcile the temporary workbook against source records; abort on failure.</li>
    <li><strong>Publish output</strong> Replace only the selected partition’s report after embedded checks pass.</li>
    <li><strong>Independent reconciliation</strong> Recompute expected results from the original inputs and compare them against the final workbook before release.</li>
  </ol>
  <h2>Logical data model</h2>
  <TechnicalTable headers={["Dataset","Grain","Key / relationship"]} rows={[
    ["Registration","One registered participant per session","Unique, nonblank normalized identifier"],
    ["Attendance event","One recorded participation interval","Many events may reference one registration"],
    ["Report","One enriched registration per session","Same identifier set and order as registrations"]
  ]}/>
  <p>Identifiers are trimmed strings rather than numbers, preserving leading zeros. Unexpected duplicate headers, malformed records, blank or duplicate registration keys, unmatched events, exact duplicate events, negative or invalid durations, and reversed timestamps cause processing to fail rather than silently dropping records.</p>
  <h2>Transformation semantics</h2>
  <TechnicalTable headers={["Metric","Derivation"]} rows={[
    ["Attendance status","Attended when at least one valid event exists; otherwise not attended"],
    ["Join count","Number of matching events; zero if absent"],
    ["Recorded duration","Sum of source duration in seconds; zero if absent"],
    ["Watch time","Duration represented as Excel elapsed time ([h]:mm:ss)"],
    ["First join / last exit","Earliest join and latest exit; blank if absent"],
    ["Repeat attendance","More than one matching event"]
  ]}/>
  <p>Valid zero-duration events still establish attendance. Rejoins remain distinct events but are aggregated into a single report row. Recorded duration is not inferred from the first and last timestamps, so gaps are excluded from that inference. Overlapping positive-length intervals are flagged for review rather than silently corrected; summed source durations need not equal unique wall-clock viewing time.</p>
  <h2>Technology stack</h2>
  <TechnicalTable headers={["Layer","Technology","Responsibility"]} rows={[
    ["Runtime","Python 3.10+","Batch processing and orchestration"],
    ["Environment","venv","Dependency isolation"],
    ["Extraction","csv, pathlib","CSV parsing and source path resolution"],
    ["Transformation","collections, datetime","Keyed aggregation and temporal calculations"],
    ["Interface","argparse","Partition-specific CLI execution"],
    ["Serialization","OpenPyXL 3.1.5","Excel generation and workbook readback"],
    ["Observability","logging","Execution and validation diagnostics"],
    ["Testing","unittest","Synthetic regression and integration checks"],
    ["Version control","Git / GitHub","Versioned implementation and documentation"]
  ]}/>
  <h2>Output contract</h2><p>The workbook contains a detailed registration-level report with derived attendance metrics and a summary of registration totals, events, distinct attendees, non-attendees, repeat attendees, zero-duration events, duration totals and quality flags. Formatting, frozen headers and filters support manual review. Source strings are written as text to prevent spreadsheet formula interpretation.</p>
  <h2>Data quality &amp; independent validation</h2><p><strong>Gate 1 — Embedded verification.</strong> Reopen the temporary workbook and compare headers, registration count and order, original values, per-entity status, counts, duration, watch time and total duration. A failed gate prevents output replacement.</p>
  <p><strong>Gate 2 — Independent reconciliation.</strong> A read-only validator parses both raw inputs and the final report without importing the transformation logic. Its 21 controls cover the following categories:</p>
  <TechnicalTable headers={["Control group","Independent checks"]} rows={[
    ["Schema and cardinality (2)","Exact header sequence; source and output registration row counts"],
    ["Key integrity (6)","Blank and duplicate registration keys; duplicate output keys; missing and unexpected output keys; unmatched attendance keys"],
    ["Event integrity (2)","Invalid events; duplicate raw events"],
    ["Aggregate reconciliation (4)","Event count, distinct attendee count, non-attendee count and total recorded duration"],
    ["Row-level reconciliation (7)","Original field values, attendance status, join count, duration, decoded watch time, first join and last exit"]
  ]}/>
  <p>Core invariants: output keys equal registration keys; attendee keys are a subset of registration keys; attended plus non-attended equals total registrations; summed join counts equal raw event count; summed durations equal raw recorded duration. Passing these checks establishes source-to-report consistency, not correctness of the upstream system.</p>
  <h2>Testing &amp; operational reliability</h2><p>Synthetic regression tests exercise repeated joins, non-attendance, workbook generation, independent verification and duplicate registration rejection. Execution logs report processing and quality outcomes; unsuccessful runs return a nonzero exit status. Raw inputs remain unchanged, and successful reruns replace only the selected report. Identical valid inputs produce logically reproducible reports, though XLSX binary metadata may differ. A previous output may remain after failure, so its presence alone is not evidence of a successful run.</p>
  <h2>Engineering decisions &amp; trade-offs</h2>
  <TechnicalTable headers={["Decision","Rationale"]} rows={[
    ["Aggregate before joining","Avoid row multiplication and preserve the registration grain"],
    ["Independent validator","Separate transformation correctness from execution success"],
    ["Temporary workbook gate","Prevent replacement by an invalid report"],
    ["Source-defined durations","Avoid inventing watch time from disconnected intervals"],
    ["Local Python + Excel","Keep deployment simple and reporting accessible without additional services"]
  ]}/>
  <p>Keyed matching and aggregation are linear in registration and event counts, excluding interval sorting and workbook operations. Interval sorting can reach O(A log A) for A events. Source rows and workbook data are materialized in memory; this is not a streaming or distributed system.</p>
  <h2>Limitations &amp; future improvements</h2>
  <TechnicalTable headers={["Current limitation","Potential enhancement (not implemented)"]} rows={[
    ["One partition per invocation","Automated input discovery and batch orchestration"],
    ["In-memory execution","Streaming or spill-to-disk aggregation if scale requires"],
    ["Source duration semantics","Approved interval-union policy and discrepancy diagnostics"],
    ["Console-only logs","Persistent audit logs, checksums and run manifests"],
    ["Limited regression coverage","Parameterized edge cases and corruption tests"],
    ["Independent detail-sheet checks","Extend checks to summary cells and display formats"],
    ["Manual execution","CI and release automation"],
    ["No concurrent-write locking","Unique temporary paths and partition-level locking"]
  ]}/>
  <h2>Confidentiality</h2><p>This anonymized case study describes technical architecture and engineering decisions only. No employer identity, operational records, real session identifiers, performance results, private repository links or proprietary source code are disclosed.</p>
  </div>
</main>}
