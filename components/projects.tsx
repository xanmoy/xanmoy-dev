import { media } from "@/lib/media"
import Link from "next/link"
import { ArrowUpRight, Code2, Github } from "lucide-react"

type Project = {id:number;title:string;authors:string;conference:string;year:string;abstract:string;link?:string;source?:string;tags?:string[];image?:string;status?:string;detail?:string}
const featured:Project[]=[
 {id:18,title:"Vector",authors:"Tanmoy Ganguly",conference:"OPEN SOURCE / DEVELOPER TOOLS",year:"2026",status:"In active development",abstract:"A native Linux terminal emulator designed for everyday command-line workflows, with GTK4 and Libadwaita desktop integration, VTE-powered PTY sessions, tabs, scrollback and keyboard-first interaction. Licensed GPL-3.0-or-later.",image:"/projects/vector.svg",detail:"/projects/vector",link:"https://vector.xanmoy.dev/",source:"https://github.com/xanmoy/vector",tags:["C","GTK4","Libadwaita","VTE","Meson","Linux"]},
 {id:10,title:"DataBridge",authors:"Tanmoy Ganguly",conference:"DATA ENGINEERING",year:"2026",status:"In development",abstract:"An independent open-source data integration framework in early development. Designed around configuration-driven pipelines, reusable connectors, Arrow batches, transformations and explicit data quality gates.",image:media.databridge,link:"https://github.com/databridge-labs/docs",detail:"/projects/databridge",tags:["Python","Polars","Apache Arrow","YAML","Pydantic","Typer"]},
 {id:12,title:"MediNova AI",authors:"Tanmoy Ganguly",conference:"APPLIED AI / RAG",year:"2025",status:"Open source",abstract:"A document-grounded medical information prototype using Llama 2 7B, FAISS retrieval, Sentence Transformers and a Chainlit conversational interface.",image:media.medinova,link:"https://github.com/xanmoy/medinova",detail:"/projects/medinova-ai",tags:["Python","LangChain","FAISS","Llama 2","Chainlit"]},
 {id:11,title:"Enterprise Data Extraction Portal",authors:"Tanmoy Ganguly",conference:"DATA ENGINEERING / PROFESSIONAL",year:"2026",status:"Internal project",abstract:"An internal platform for on-demand bulk analytical data exports with tenant and date filters, validation and compressed file delivery. Source code and employer data are not public.",image:media.portal,tags:["ClickHouse","Python","FastAPI","Streamlit"]},
 {id:14,title:"Engagement Metrics Pipeline",authors:"Tanmoy Ganguly",conference:"DATA ENGINEERING / PROFESSIONAL",year:"2026",status:"Confidential professional work",abstract:"A streaming CSV batch analytics platform with disk-backed aggregation, independent validation, Excel dashboards and containerized deployment.",image:"/projects/engagement-metrics.svg",detail:"/projects/engagement-metrics",tags:["Python","SQLite","SQL","Streamlit","OpenPyXL","Docker","GitHub Actions","ETL"]},
 {id:15,title:"Attendance Reconciliation System",authors:"Tanmoy Ganguly",conference:"DATA ENGINEERING / PROFESSIONAL",year:"2026",status:"Confidential professional work",abstract:"A deterministic, session-scoped batch ETL pipeline that aggregates attendance events into registration-level Excel reports with independent reconciliation.",image:"/projects/attendance-reconciliation.svg",detail:"/projects/attendance-reconciliation",tags:["Python","OpenPyXL","Batch ETL","Data reconciliation","CLI","unittest"]},
 {id:16,title:"Messaging Data Reconciliation Pipeline",authors:"Tanmoy Ganguly",conference:"DATA ENGINEERING / PROFESSIONAL",year:"2026",status:"Confidential professional work",abstract:"A batch ETL pipeline for consolidating messaging exports, harmonizing schemas, independently reconciling source records and generating precise usage and cost reports.",image:"/projects/messaging-reconciliation.svg",detail:"/projects/messaging-reconciliation",tags:["Python","Pandas","Batch ETL","Decimal","PowerShell","Data Quality","CSV"]},
 {id:17,title:"Financial Ledger Reconciliation Pipeline",authors:"Tanmoy Ganguly",conference:"DATA ENGINEERING / PWC AC INDIA",year:"2025",status:"PwC Canada engagements · anonymized",abstract:"Developed at PwC AC India for the PwC Canada team. Client-specific financial ETL workflows that standardize General Ledger and Trial Balance datasets, reconcile account-level movements and prepare validated data for audit analytics.",image:"/projects/financial-ledger-reconciliation.svg",detail:"/projects/financial-ledger-reconciliation",tags:["Alteryx","Python","SQL","Power Query","Excel","ETL","Financial Reconciliation"]},
]
const archive:Project[]=[
    {
        id: 1,
        title: "WhatsApp Desktop for Linux",
        authors: "Tanmoy Ganguly and Team",
        conference: "WhatsApp",
        year: "2024",
        abstract:
            "A native Linux desktop app built with Electron and React for messaging, voice/video calls, and file sharing. It offers end-to-end encryption, group chats, and media sharing, providing a seamless communication experience.",
        link: "https://github.com/xanmoy/whatsapp-desktop-client",
        tags: ["Electron", "React", "JavaScript", "Linux", "Secure Messaging"]
    },
    {
        id: 2,
        title: "ICCSAI Website",
        authors: "Tanmoy Ganguly",
        conference: "ICCSAI",
        year: "2025",
        abstract:
            "The official website for Dr. Sudhir Chandra Sur Institute, built with Next.js and featuring a responsive design. It provides information on courses, faculty, admission, and events for prospective students.",
        link: "https://iccsai.org/",
        tags: ["Next.js", "React", "TypeScript", "TailwindCSS", "Web Development", "Radix UI"]
    },
    {
        id: 3,
        title: "Surotsav Website",
        authors: "Tanmoy Ganguly",
        conference: "Surotsav",
        year: "2025",
        abstract:
            "The official festival website for the institute, built using Next.js. It includes event information, news, and contact details with a modern, responsive design for easy navigation.",
        link: "https://surotsav.xanmoy.in/",
        tags: ["Next.js", "React", "TypeScript", "TailwindCSS", "Web Development", "Radix UI", "Framer Motion"]
    },
    {
        id: 4,
        title: "Notion Desktop for Linux",
        authors: "Tanmoy Ganguly and Team",
        conference: "Notion",
        year: "2024",
        abstract:
            "A powerful workspace app built with Electron and React for note-taking, project management, and collaboration. It includes templates, databases, and real-time collaboration features.",
        link: "https://github.com/xanmoy/notion-desktop.git",
        tags: ["Electron", "React", "JavaScript", "Linux", "Productivity"]
    },
    {
        id: 5,
        title: "Xeoly AI Search Engine",
        authors: "Tanmoy Ganguly",
        conference: "Xeoly",
        year: "2023",
        abstract:
            "An AI-powered search engine that uses machine learning to deliver relevant search results based on user intent. It includes personalized recommendations and real-time updates.",
        link: "https://github.com/xanmoy/xeoly.git",
        tags: ["AI", "Search Engine", "Next.js", "TailwindCSS", "TypeScript", "DuckDuck Go", "Gemini"]
    },
    {
        id: 6,
        title: "ChatGPT Desktop Client",
        authors: "Tanmoy Ganguly and Team",
        conference: "OpenAI",
        year: "2024",
        abstract:
            "A native desktop app built with Electron and React for interacting with OpenAI’s ChatGPT. It includes conversation history, customizable settings, and offline access.",
        link: "https://github.com/xanmoy/chatgpt-desktop-client.git",
        tags: ["Electron", "React", "JavaScript", "Linux", "AI", "Chatbot"]
    },
    {
        id: 7,
        title: "Glamour Threads Ecommerce Platform",
        authors: "Tanmoy Ganguly and Team",
        conference: "Glamour Threads",
        year: "2024",
        abstract:
            "An ecommerce platform for fashion and apparel built with React and Remix. It includes product browsing, user reviews, secure payment processing, and order tracking.",
        link: "https://github.com/xanmoy/glamourthreads-remix.git",
        tags: ["Ecommerce", "React", "TypeScript", "TailwindCSS", "Remix", "Sanity", "Web Development"]
    },
    {
        id: 8,
        title: "Ether Gallery NFT Marketplace",
        authors: "Tanmoy Ganguly and Team",
        conference: "Ether Gallery",
        year: "2024",
        abstract:
            "An NFT marketplace built on Ethereum for buying, selling, and trading tokens. Features include auctions, wallet integration, and tools for artists to showcase their work.",
        link: "https://github.com/xanmoy/ethergallery.git",
        tags: ["NFT", "Ethereum", "Blockchain", "Web3", "React", "TypeScript", "TailwindCSS"]
    },
    {
        id: 9,
        title: "DrawFlow",
        authors: "Tanmoy Ganguly",
        conference: "Ether Gallery",
        year: "2024",
        abstract:
            "A web app for creating and sharing flowcharts and diagrams. It includes real-time collaboration, intuitive design, and export options, built with Next.js and Convex.",
        link: "https://github.com/xanmoy/drawflow.git",
        tags: ["Next.js", "Convex", "Kinde.r", "Flowcharts", "Web Development"]
    },
]
function ProjectCard({project:p}:{project:Project}){
 return <article className="pf-catalog-card">
 {p.image?<div className="pf-cover"><img src={p.image} alt="" width={1200} height={720} loading="lazy"/></div>:<div className="pf-archive-art"><Code2 size={30}/><span>SOFTWARE PROJECT / {p.year}</span></div>}
 <div className="pf-catalog-copy"><span className="pf-kicker">{p.conference} · {p.year}</span><h3>{p.title}</h3>{p.status&&<span className="pf-catalog-status">{p.status}</span>}<p>{p.abstract}</p><div className="pf-catalog-tags">{p.tags?.map(tag=><span key={tag}>{tag}</span>)}</div><div className="pf-catalog-links">{p.detail&&<Link href={p.detail} className="pf-text-link">Case study <ArrowUpRight size={16}/></Link>}{p.link&&<a href={p.link} target="_blank" rel="noopener noreferrer" className="pf-text-link">{p.id===10?"Documentation":p.id===13?"Publication":p.link.includes("github.com")?"GitHub":"Website"} <ArrowUpRight size={16}/></a>}{p.source&&<a href={p.source} target="_blank" rel="noopener noreferrer" className="pf-text-link"><Github size={16}/> GitHub <ArrowUpRight size={16}/></a>}</div></div></article>
}
export function OpenSourceProjects(){return <><section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">SELECTED ENGINEERING WORK</span><h2>Featured projects.</h2></div><a className="pf-text-link" href="https://github.com/xanmoy" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={16}/></a></div><div className="pf-project-grid">{featured.map(p=><ProjectCard key={p.id} project={p}/>)}</div></section><section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">EARLIER WORK</span><h2>Software archive.</h2></div></div><div className="pf-project-grid pf-catalog-archive">{archive.map(p=><ProjectCard key={p.id} project={p}/>)}</div></section></>}
