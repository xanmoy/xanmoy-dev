import { pageMetadata } from "@/lib/seo"
import type { Metadata } from "next"
import { OpenSourceProjects } from "@/components/projects"
export const metadata = pageMetadata("Data Engineering & Software Projects", "Explore DataBridge, MediNova AI, enterprise data extraction, engagement analytics, attendance reconciliation and earlier software projects by Tanmoy Ganguly.", "/projects")
export default function ProjectsPage(){return <main className="pf-home pf-subpage"><section className="pf-subhero"><span className="pf-kicker">THINGS I’VE BUILT</span><h1 className="pf-subtitle">Projects.<br/><em>Engineering in practice.</em></h1><p className="pf-subintro">From data integration and reliable pipelines to applied AI and software experiments. A collection of the systems I build and the problems I explore.</p></section><OpenSourceProjects/></main>}
