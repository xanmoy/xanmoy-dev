import { getResumeUrl } from "@/lib/resume"
import { pageMetadata } from "@/lib/seo"
export const metadata = pageMetadata("Tanmoy Ganguly | Data Engineer", "Data engineering portfolio of Tanmoy Ganguly: reliable ETL pipelines, Python, SQL, ClickHouse, data integration, projects and technical writing.", "/")
import { CorporateExperience, VolunteeringExperience } from "@/components/experience-list"
import Link from "next/link"
import { TechMarquee } from "@/components/tech-marquee"
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Database, CheckCircle2, Layers3, Workflow, FileCode2, Terminal, BookOpen } from "lucide-react"

const projects = [
  { title: "DataBridge", label: "01 / OPEN SOURCE IN DEVELOPMENT", description: "A modular toolkit for building repeatable data extraction, transformation and validation workflows.", href: "/projects/databridge", kind: "bridge", tags: "Python · ETL · Data quality" },
  { title: "Data Extraction Portal", label: "02 / PROFESSIONAL PROJECT", description: "An internal platform that makes bulk analytical data exports accessible through a simple interface.", href: "/about", kind: "portal", tags: "ClickHouse · FastAPI · Streamlit" },
  { title: "MediNova AI", label: "03 / APPLIED AI", description: "A document-grounded medical information prototype using Llama 2, FAISS retrieval and a Chainlit chat interface.", href: "/projects/medinova-ai", kind: "retrieval", tags: "RAG · Llama 2 · FAISS · Chainlit" },
]

function ProjectVisual({kind}: {kind: string}) {
  if (kind === "bridge") return <div className="pf-art pf-art-mint" aria-hidden="true"><div className="pf-window"><div className="pf-window-bar"><i/><i/><i/><span>pipeline.py</span></div><div className="pf-pipeline"><div><Database/><small>Extract</small></div><ArrowRight/><div><Workflow/><small>Transform</small></div><ArrowRight/><div><CheckCircle2/><small>Validate</small></div></div><div className="pf-console"><span>✓</span> pipeline completed</div></div></div>
  if (kind === "portal") return <div className="pf-art pf-art-peach" aria-hidden="true"><div className="pf-window"><div className="pf-window-bar"><i/><i/><i/><span>Data portal</span></div><div className="pf-mini-dashboard"><div><small>Dataset</small><strong>User records</strong></div><div><small>Format</small><strong>CSV / ZIP</strong></div><div className="pf-mini-action"><ArrowRight size={15}/> Export data</div></div><div className="pf-console"><span>✓</span> validation passed</div></div></div>
  if (kind === "research") return <div className="pf-art pf-art-lilac" aria-hidden="true"><div className="pf-window pf-paper"><BookOpen size={30}/><small>RESEARCH / 2025</small><strong>Personalization<br/> & decision support.</strong><div className="pf-paper-lines"><i/><i/><i/></div></div></div>
  return <div className="pf-art pf-art-blue" aria-hidden="true"><div className="pf-window"><div className="pf-window-bar"><i/><i/><i/><span>Retrieval pipeline</span></div><div className="pf-pipeline"><div><FileCode2/><small>Documents</small></div><ArrowRight/><div><Layers3/><small>Vectors</small></div><ArrowRight/><div><Database/><small>Retrieve</small></div></div><div className="pf-console"><span>✓</span> context retrieved</div></div></div>
}
export const revalidate = 3600
export default async function Home() {
 const resume = await getResumeUrl()
 return <main className="pf-home">
   <section className="pf-hero"><div className="pf-hero-copy">
     <div className="pf-eyebrow"><span className="pf-dot"/> KOLKATA, INDIA <span className="pf-eyebrow-divider"/> DATA ENGINEERING</div>
     <h1>Hi, I’m Tanmoy.<br/><em>I build with data.</em></h1>
     <p>I’m a data engineering professional focused on reliable systems, scalable pipelines, and solving real-world problems. I enjoy making complex data feel a little simpler.</p>
     <div className="pf-hero-links"><Link className="pf-primary" href="/#projects">Explore my work <ArrowRight size={18}/></Link><div className="pf-hero-secondary"><a className="pf-resume-cta" href={resume} target="_blank" rel="noopener noreferrer">View CV <ArrowUpRight size={15}/></a><Link className="pf-text-link" href="/about">More about me <ArrowUpRight size={15}/></Link></div></div>
     </div>
     <div className="pf-hero-decoration !rotate-0 !top-1/3 !rounded-2xl !text-xs !shadow-none !p-4 !gap-3 max-[1200px]:!hidden !bg-muted/40 !text-foreground !border-border" aria-hidden="true">
       <div className="flex items-center justify-between gap-6 border-b border-border pb-2 text-muted-foreground"><span className="flex items-center gap-1.5"><Terminal size={13}/> pipeline.py</span><span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> ETL</span></div>
       <div className="grid gap-2">
         {[{ Icon: Database, label: "extract", note: "source data" }, { Icon: Workflow, label: "transform", note: "clean & validate" }, { Icon: Layers3, label: "load", note: "data warehouse" }].map(({Icon,label,note})=><div key={label} className="flex items-center gap-2.5"><span className="grid h-7 w-7 place-items-center rounded-lg border border-border bg-background"><Icon size={14}/></span><span className="flex-1">{label}()</span><span className="text-[10px] text-muted-foreground">{note}</span></div>)}
       </div>
       <div className="flex items-center gap-1.5 border-t border-border pt-2 text-[10px] text-emerald-600 dark:text-emerald-300"><CheckCircle2 size={12}/> Pipeline complete</div>
     </div>
   </section>
   <section id="projects" className="pf-section">
     <div className="pf-section-title"><div><span className="pf-kicker">THINGS I’VE BUILT</span><h2>Selected work.</h2></div><Link href="/projects" className="pf-text-link">All projects <ArrowUpRight size={16}/></Link></div>
     <div className="pf-project-grid">{projects.map(p=><Link key={p.title} href={p.href} className="pf-project" {...(p.href.startsWith("https") ? {target:"_blank", rel:"noopener noreferrer"} : {})}><ProjectVisual kind={p.kind}/><div className="pf-project-info"><div><small>{p.label}</small><h3>{p.title}</h3></div><ArrowUpRight size={22}/></div><p>{p.description}</p><span className="pf-tags">{p.tags}</span></Link>)}</div>
     <Link className="pf-text-link pf-all-work" href="/projects">More projects <ArrowUpRight size={16}/></Link>
   </section>
   <section className="pf-section pf-experience">
      <div className="pf-section-title"><div><span className="pf-kicker">THE JOURNEY SO FAR</span><h2>Where I’ve worked.</h2></div><Link className="pf-text-link" href="/about">About me <ArrowUpRight size={16}/></Link></div>
      <CorporateExperience/>
   </section>
   <TechMarquee />
   <section className="pf-section pf-experience"><div className="pf-section-title"><div><span className="pf-kicker">BEYOND THE WORKPLACE</span><h2>Volunteering &amp; community.</h2></div></div><VolunteeringExperience/>
   </section>
   <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">NOTES FROM THE FIELD</span><h2>Things I write.</h2></div><Link className="pf-text-link" href="/blog">All writing <ArrowUpRight size={16}/></Link></div><a className="pf-writing" href="https://www.linkedin.com/pulse/five-data-quality-checks-i-add-every-etl-job-tanmoy-ganguly-ab6bf" target="_blank" rel="noopener noreferrer"><BookOpen size={24}/><div><small>DATA ENGINEERING / LINKEDIN</small><h3>Five Data Quality Checks I Add to Every ETL Job</h3></div><ArrowUpRight size={22}/></a></section>
   <section className="pf-contact"><span className="pf-kicker">LET’S CONNECT</span><h2>Have something in mind?</h2><p>I’d love to talk about data, engineering, and interesting ideas.</p><Link href="/contact" className="pf-primary">Say hi</Link><div className="pf-socials"><a href="https://github.com/xanmoy" aria-label="GitHub"><Github size={20}/></a><a href="https://linkedin.com/in/xanmoy" aria-label="LinkedIn"><Linkedin size={20}/></a><Link href="/terminal" aria-label="Terminal"><Terminal size={20}/></Link></div></section>
 </main>
}
