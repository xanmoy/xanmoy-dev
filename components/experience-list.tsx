"use client"
import { useState } from "react"
const jobs = [
 {name:"CLIRNET", role:"MIS Executive · Data engineering & analytics", description:"ETL workflows, analytical data systems, validation and automated extraction services.", date:"2026 — Present", logo:"https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/e2/8d/19/e28d19af-029b-1af3-a9b2-9f31fe9baacb/AppIcon-1x_U007emarketing-0-7-0-85-220.png/512x512bb.png", fallback:"CLIRNET"},
 {name:"PwC Acceleration Center India", role:"Digital Assurance & Transparency Associate", description:"Financial data transformation, reconciliation and audit automation.", date:"2025 — 2026", logo:"https://upload.wikimedia.org/wikipedia/commons/c/c3/PwC_Company_Logo.svg", fallback:"PwC"},
]
const volunteering = [
 {name:"Member", role:"International Association of Engineers (IAENG)", date:"Aug 2026 — Present", logo:"https://upload.wikimedia.org/wikipedia/commons/9/93/IAENG_logo.jpg", fallback:"IAENG"},
 {name:"Cloud Computing Lead", role:"Google Developer Groups", date:"Aug 2024 — Jul 2025", logo:"https://res.cloudinary.com/startup-grind/image/upload/c_fill%2Cdpr_2.0%2Cf_auto%2Cg_center%2Ch_1080%2Cq_100%2Cw_1080/v1/gcs/platform-data-goog/events/blob_G3meuTA", fallback:"GDG"},
 {name:"Core Committee Member – ICCSAI’25", role:"Dr. Sudhir Chandra Sur Institute of Technology & Sports Complex", date:"Jan 2025 — Jun 2025", logo:"https://www.rdamse.in/assets/SurTechlogo-C0PPbelH.png", fallback:"SurTech"},
 {name:"Binary Coders – Coding Club Core Team Member", role:"Dr. Sudhir Chandra Sur Institute of Technology & Sports Complex", date:"May 2024 — Jun 2025", logo:"https://www.rdamse.in/assets/SurTechlogo-C0PPbelH.png", fallback:"SurTech"},
 {name:"Campus Ambassador", role:"Indian Institute of Technology, Kharagpur", date:"Nov 2021 — Mar 2022", logo:"https://setu.iitkgp.ac.in/assets/iit-logo-Bar4S7lG.jpeg", fallback:"IIT"},
]
type Entry = {name:string;role:string;date:string;logo:string;fallback:string;description?:string}
function OrganizationLogo({entry}:{entry:Entry}) { const [failed,setFailed]=useState(false); return <div className="pf-org-logo">{failed?<span>{entry.fallback}</span>:<img src={entry.logo} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}</div> }
function Entries({entries}:{entries:Entry[]}) {return <div className="pf-entry-list">{entries.map(entry=><div className="pf-experience-row" key={entry.name}><OrganizationLogo entry={entry}/><div><h3>{entry.name}</h3><p>{entry.role}</p>{entry.description && <p>{entry.description}</p>}</div><span>{entry.date}</span></div>)}</div>}
export function CorporateExperience(){return <Entries entries={jobs}/>}
export function VolunteeringExperience(){return <Entries entries={volunteering}/>}
