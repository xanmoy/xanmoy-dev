import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/seo"
import { researchProjects } from "@/lib/data/research-data"
import { blogPosts } from "@/lib/data/blog-data"
export default function sitemap(): MetadataRoute.Sitemap {
 const paths=["/","/about","/projects","/projects/databridge","/projects/medinova-ai","/projects/engagement-metrics","/projects/attendance-reconciliation","/research","/blog","/contact","/terminal",...researchProjects.map(p=>"/research/"+p.slug),...blogPosts.filter(p=>!p.externalUrl).map(p=>"/blog/"+p.slug)]
 return [...new Set(paths)].map(path=>({url:new URL(path,siteUrl).href}))
}
