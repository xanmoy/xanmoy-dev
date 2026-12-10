import { getResumeUrl } from "@/lib/resume"
import { media } from "@/lib/media"
import { CloudinaryPortrait } from "@/components/cloudinary-portrait"
import { getCloudinaryPortrait } from "@/lib/cloudinary-server"
import { pageMetadata } from "@/lib/seo"
export const metadata = pageMetadata("About", "Learn about Tanmoy Ganguly’s data engineering experience, education, technical skills, certifications and community work in Kolkata.", "/about")
import Link from "next/link"
import { Github, Linkedin, Mail, Twitter, FileDown, ArrowUpRight } from "lucide-react"
import { CorporateExperience, VolunteeringExperience } from "@/components/experience-list"

const skills = [
  {title:"Data engineering",items:["ETL/ELT", "Data Integration", "Data Modeling", "Batch Processing", "Data Quality", "Python", "Java", "SQL", "Apache Airflow", "Airbyte", "Alteryx", "KNIME"]},
  {title:"Databases & cloud",items:["ClickHouse", "MySQL", "PostgreSQL", "SQL Server", "AWS"]},
  {title:"Development & analytics",items:["Pandas", "NumPy", "FastAPI", "pytest", "OpenPyXL", "Docker", "Git", "Power BI", "REST APIs", "Parquet", "JSON", "CSV"]},
  {title:"Currently learning",items:["Apache Spark", "Apache Kafka", "Databricks", "Microsoft Fabric"]},
]
const credentials = [
  ["SQL (Advanced) Certificate","HackerRank","https://www.hackerrank.com/certificates/2daa4dc0f412"],
  ["Alteryx Designer Core Certification","Alteryx","https://www.credly.com/badges/52216bf0-4e45-44c7-b523-0681d793d6b7/public_url"],
  ["Becoming an SAP Data Architect","SAP","https://badger.learning.sap.com/verify/xahot-dityl-pipuf-syref-banok"],
  ["Databricks Fundamentals Accreditation","Databricks","https://credentials.databricks.com/f75c1b86-e619-4873-a2d9-3cfcb4a1a003#acc.CQ24psP8"],
  ["AWS Databricks Platform Architect","Databricks","https://credentials.databricks.com/889f6dbf-c5d3-40f4-b43b-15cf3f19d114#acc.ivS8IoKd"],
]
export const revalidate = 3600
export default async function AboutPage(){
 const [resume, portrait] = await Promise.all([getResumeUrl(), getCloudinaryPortrait()])
 return <main className="pf-home pf-about">
  <section className="pf-about-intro">
    <div className="pf-about-copy">
      <div className="pf-eyebrow"><span className="pf-dot"/> A LITTLE ABOUT ME</div>
      <h1>Curiosity.<br/><em>And a love for data.</em></h1>
      <p>I’m Tanmoy, a data engineering professional based in Kolkata, India. I enjoy building reliable data systems and turning complex data into something useful.</p>
      <p>At CLIRNET, I develop Python and SQL workflows, reusable ETL and validation frameworks, and automated extraction services. Previously, at PwC Acceleration Center India, I worked on enterprise financial data transformation, reconciliation and audit analytics for PwC Canada engagement teams.</p>
      <p>I’m interested in data infrastructure, distributed processing, lakehouse architectures and AI-ready pipelines. Outside of work, I explore open-source projects and share what I learn.</p>
      <div className="pf-about-resume"><a className="pf-resume-cta" href={resume} target="_blank" rel="noopener noreferrer"><FileDown size={16}/> View CV <span className="pf-resume-format">PDF</span></a></div>
      <div className="pf-about-socials">
        <a href="mailto:xanmoy.sh@gmail.com" aria-label="Email"><Mail size={19}/> Email</a>
        <a href="https://github.com/xanmoy" target="_blank" rel="noopener noreferrer"><Github size={19}/> GitHub</a>
        <a href="https://linkedin.com/in/xanmoy" target="_blank" rel="noopener noreferrer"><Linkedin size={19}/> LinkedIn</a>
        <a href="https://twitter.com/xanmoy" target="_blank" rel="noopener noreferrer"><Twitter size={19}/> X</a>
      </div>
    </div>
    <figure className="pf-about-portrait">
      <CloudinaryPortrait src={portrait ?? media.portrait} fallback={media.portrait}/>
      <figcaption><strong>Tanmoy Ganguly</strong><span>Data engineering · Kolkata, India</span></figcaption>
    </figure>
  </section>
  <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">PROFESSIONAL JOURNEY</span><h2>Where I’ve worked.</h2></div></div><CorporateExperience/></section>
  <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">ACADEMIC BACKGROUND</span><h2>Education.</h2></div></div>
    <div className="pf-experience-row"><div className="pf-org-logo"><img src="https://phd.makautwb.ac.in/images/img-2.png" alt="MAKAUT university logo" width={48} height={48} loading="lazy" referrerPolicy="no-referrer"/></div><div><h3>B.Tech – Computer Science &amp; Engineering</h3><p>Maulana Abul Kalam Azad University of Technology</p></div><span>2021 — 2025</span></div>
  </section>
  <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">MY TOOLKIT</span><h2>What I work with.</h2></div></div>
    <div className="pf-skill-grid">{skills.map(group=><div className="pf-skill-group" key={group.title}><h3>{group.title}</h3><div className="pf-skill-items">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
  </section>
  <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">CONTINUOUS LEARNING</span><h2>Certifications.</h2></div></div>
    <div className="pf-credential-list">{credentials.map(([name,issuer,url])=><div className="pf-credential" key={name}><h3>{url?<a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline underline-offset-4">{name}<ArrowUpRight size={15} aria-hidden="true"/></a>:name}</h3><span>{issuer}</span></div>)}</div>
  </section>
  <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">BEYOND THE WORKPLACE</span><h2>Volunteering &amp; community.</h2></div></div><VolunteeringExperience/></section>
  <section className="pf-contact"><span className="pf-kicker">LET’S CONNECT</span><h2>Always curious about what’s next.</h2><p>Have an interesting idea or want to talk about data engineering?</p><Link href="/contact" className="pf-primary">Say hi</Link></section>
 </main>
}
