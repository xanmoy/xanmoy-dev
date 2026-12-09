import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = pageMetadata("Financial Ledger Reconciliation Pipeline", "Client-specific financial ETL workflows that standardize General Ledger and Trial Balance datasets, reconcile account-level movements and prepare validated data for audit analytics.", "/projects/financial-ledger-reconciliation")

function TechnicalTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="overflow-x-auto rounded-xl border border-border my-6"><table className="w-full min-w-[420px] text-left text-sm"><thead className="bg-muted/40"><tr>{headers.map(h => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row[0]} className="border-t border-border">{row.map((cell, i) => i === 0 ? <th key={i} scope="row" className="p-3 align-top font-medium">{cell}</th> : <td key={i} className="p-3 align-top">{cell}</td>)}</tr>)}</tbody></table></div>
}

export default function CaseStudy(){return <main className="pf-home pf-subpage">
<Link className="pf-project-nav-back" href="/projects"><ArrowLeft size={16}/> All projects</Link>
<section className="pf-subhero"><span className="pf-kicker">PWC AC INDIA / PWC CANADA / PROFESSIONAL CASE STUDY</span><h1 className="pf-subtitle">Financial Ledger Reconciliation Pipeline.</h1><p className="pf-subintro">Client-specific financial ETL workflows that standardize General Ledger and Trial Balance datasets, reconcile account-level movements and prepare validated data for audit analytics.</p></section>
<div className="pf-databridge-body"><div className="pf-cover"><img src="/projects/financial-ledger-reconciliation.svg" alt="Conceptual workflow: financial sources, transformation, reconciliation and audit preparation" width={1200} height={720}/></div>
<h2>Engagement context</h2><p>During my time at PwC Acceleration Centers India (PwC AC India), I supported the PwC Canada team on financial data transformation and reconciliation for audit engagements. My work focused on preparing reliable General Ledger and Trial Balance datasets for downstream audit analytics.</p>
<h2>Engineering problem</h2><p>Financial exports vary substantially across client engagements: different source schemas, account identifiers, layouts and accounting conventions make direct comparison unreliable. General Ledger (GL) transactions and Trial Balance (TB) balances also represent different grains. The work involved building engagement-specific ETL workflows from scratch, standardizing both datasets and resolving account-level discrepancies before downstream audit use.</p>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">{[["Custom ETL","Engagement-specific workflows"],["Account-level QA","GL versus TB movement"],["Audit analytics","Validated financial datasets"]].map(([t,d])=><div key={t} className="rounded-xl border border-border p-4"><strong>{t}</strong><p className="text-sm text-muted-foreground">{d}</p></div>)}</div>
<h2>Architecture &amp; processing lifecycle</h2><ol className="pf-workflow" role="list">
<li><strong>Source profiling</strong> Examine CSV and Excel exports, worksheet layouts, financial periods, data types and account identifiers.</li>
<li><strong>Workflow development</strong> Build separate Alteryx transformation workflows tailored to the source structure of each engagement.</li>
<li><strong>Cleaning and normalization</strong> Resolve inconsistent headers, merged cells, subtotal rows, missing identifiers, date formats, nulls and debit/credit conventions.</li>
<li><strong>Schema harmonization</strong> Produce standardized ledger and balance datasets through field selection, type conversion, derived expressions, joins, unions and reshaping.</li>
<li><strong>Field mapping</strong> Manually map mandatory financial fields in a secured internal validation platform. Mapping requirements vary by engagement.</li>
<li><strong>Account-level reconciliation</strong> Aggregate ledger movements and compare against corresponding trial balance movements for the applicable reporting scope.</li>
<li><strong>Exception investigation</strong> Trace mismatches to source records and transformations, correct identified processing errors and escalate genuine or unresolved discrepancies to the audit team.</li>
<li><strong>Delivery</strong> Prepare reconciled datasets for downstream audit analytics, including journal entry testing and financial analysis.</li></ol>
<h2>Logical data model</h2><TechnicalTable headers={["Dataset","Grain","Illustrative financial fields"]} rows={[
["General Ledger","Journal transaction line","Account identifier and description, journal reference, transaction amount, effective or posting date"],
["Trial Balance","Account balance within reporting scope","Account identifier and description, opening and closing balances"],
["Reconciliation","Account within comparable reporting scope","Aggregated ledger movement, trial balance movement, difference and investigation outcome"]
]}/><p>These are generic examples rather than an exact mandatory field list. Reporting periods, entities and currencies must be aligned before comparing balances. Account identifiers are treated as business keys; formatting differences and embedded identifiers require investigation rather than unsupported assumptions.</p>
<h2>Financial reconciliation</h2><p>The primary comparison was net GL movement against corresponding TB movement at account level. In a simplified, consistently signed reporting scope, TB movement can be represented as closing balance minus opening balance; the exact accounting conventions and field mappings depend on the engagement. Differences were investigated rather than accepted under an assumed tolerance.</p>
<TechnicalTable headers={["Control","Purpose"]} rows={[
["Account correspondence","Identify missing or inconsistent keys between source datasets"],
["Aggregation","Compare transactional movement at the account grain rather than directly joining journal rows to balances"],
["Balance reconciliation","Check opening, movement and closing balance relationships"],
["Scope alignment","Compare relevant periods, entities and currencies consistently"],
["Exception resolution","Distinguish transformation defects from source discrepancies; seek clarification when evidence is insufficient"]
]}/>
<h2>Technology stack</h2><TechnicalTable headers={["Technology","Responsibility"]} rows={[
["Alteryx Designer","Primary visual ETL development and workflow execution"],
["Python","Supplementary financial data transformations"],
["SQL","Relational transformations and aggregation"],
["Microsoft Excel","Source profiling, supplementary reconciliation and discrepancy investigation"],
["Power Query","Exploratory data preparation and normalization"],
["CSV / XLSX","Financial data exchange formats"],
["Internal validation platform","Manual mandatory-field mapping and reconciliation"]
]}/>
<h2>Alteryx engineering toolkit</h2><TechnicalTable headers={["Tool group","Application"]} rows={[
["Input Data / Select","Source ingestion, schema selection and type conversion"],
["Formula / Multi-Row Formula","Derived fields and row-dependent transformations"],
["Data Cleansing / RegEx / Filter","Text normalization, pattern extraction and record selection"],
["Join / Union","Dataset integration and schema alignment"],
["Summarize","Account-level aggregation"],
["Cross Tab","Reshaping datasets into the required structure"],
["Macros","Reusable processing logic for selected recurring cases"]
]}/>
<h2>Engineering decisions &amp; trade-offs</h2><p>Client-specific workflows were necessary because sources differed materially in structure and quality. Reusable macros supported selected recurring patterns, while engagement-specific mappings retained the flexibility needed for unusual source layouts. Processing included datasets with millions of transaction records across multiple reporting periods, entities and currencies. No unverified runtime or performance claims are made.</p>
<h2>My contribution</h2><p>Developed bespoke transformation workflows, profiled and cleaned inconsistent financial data, performed account-level reconciliation, investigated mismatches, corrected transformation defects and coordinated unresolved issues with the PwC Canada team. The resulting datasets supported subsequent audit procedures; this case study does not claim an independent audit opinion.</p>
<h2>Confidentiality</h2><p>This anonymized case study describes general engineering work only. Client identities, proprietary PwC platform details, internal schemas, actual account numbers, financial records, source code and engagement-specific methodology are not disclosed.</p>
</div></main>}
