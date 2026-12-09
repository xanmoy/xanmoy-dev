import { Resend } from "resend"
import { resolveMx } from "node:dns/promises"
import { createHmac } from "node:crypto"

export const runtime = "nodejs"
const reply=(status:number,error:string)=>Response.json({success:false,error},{status,headers:{"Cache-Control":"no-store"}})
const hosts=new Set(["www.xanmoy.dev","xanmoy.dev"])
const origins=new Set(["https://www.xanmoy.dev","https://xanmoy.dev"])
const blocked=new Set(["example.com","example.org","example.net","test.com","xyz.com","xzy.com","mailinator.com","guerrillamail.com","tempmail.com","10minutemail.com","yopmail.com"])
const lua=`for i=1,#KEYS do
 if tonumber(redis.call('GET',KEYS[i]) or '0') >= tonumber(ARGV[i*2-1]) then return 0 end
end
for i=1,#KEYS do
 local n=redis.call('INCR',KEYS[i])
 if n==1 then redis.call('EXPIRE',KEYS[i],tonumber(ARGV[i*2])) end
end
return 1`
async function limit(keys:string[],limits:number[]){
 const res=await fetch(process.env.UPSTASH_REDIS_REST_URL!,{method:"POST",headers:{Authorization:"Bearer "+process.env.UPSTASH_REDIS_REST_TOKEN,"Content-Type":"application/json"},body:JSON.stringify(["EVAL",lua,keys.length,...keys,...limits]),cache:"no-store",signal:AbortSignal.timeout(5000)})
 const data=await res.json()
 if(!res.ok||data.error||![0,1].includes(data.result))throw Error("Rate limiter unavailable")
 return data.result===1
}

// Archive successful deliveries and explicitly report whether persistence succeeded.
// Production credentials are injected by Vercel at deployment time.
// The archive is private and never queried by the public contact form.
async function archiveContact(name:string,email:string,message:string,resendId:string){
 const url=process.env.SUPABASE_URL?.trim()
 const key=process.env.SUPABASE_SECRET_KEY?.trim()
 if(!url||!key){console.warn("Supabase archive: missing server environment variables",{hasUrl:!!url,hasKey:!!key});return false}
 try{
  const legacy=key.startsWith("eyJ")
  if(!key.startsWith("sb_secret_")&&!legacy){console.error("Supabase archive: expected a secret or legacy service-role key");return false}
  const endpoint=new URL("/rest/v1/contact_messages",url)
  if(endpoint.protocol!=="https:"||!endpoint.hostname.endsWith(".supabase.co")){console.error("Supabase archive: invalid project URL");return false}
  const headers:Record<string,string>={apikey:key,"Content-Type":"application/json",Prefer:"return=minimal"}
  headers.Authorization="Bearer "+key
  const res=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify({name,email,message,resend_id:resendId}),cache:"no-store",signal:AbortSignal.timeout(5000)})
  if(!res.ok){
   const error=await res.json().catch(()=>null)
   const code=typeof error?.code==="string"&&/^[A-Z0-9_]{1,20}$/.test(error.code)?error.code:"unknown"
   console.error("Supabase archive: insert rejected",{status:res.status,code})
   return false
  }
  console.info("Supabase archive: insert successful")
  return true
 }catch{console.error("Supabase archive: connection or configuration failure");return false}
}

export async function POST(req:Request){
 try{
  if(!origins.has(req.headers.get("origin")||""))return reply(403,"Request origin not allowed.")
  if(!process.env.RESEND_API_KEY||!process.env.TURNSTILE_SECRET_KEY||!process.env.UPSTASH_REDIS_REST_URL||!process.env.UPSTASH_REDIS_REST_TOKEN||!process.env.CONTACT_RATE_SECRET)return reply(503,"Contact form temporarily unavailable. Please use the direct contact links.")
  if(!req.headers.get("content-type")?.startsWith("application/json"))return reply(415,"Invalid request.")
  const length=Number(req.headers.get("content-length")||0)
  if(length>24000)return reply(413,"Message too large.")
  const reader=req.body?.getReader()
  if(!reader)return reply(400,"Invalid request.")
  const chunks:Uint8Array[]=[];let size=0
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>24000){await reader.cancel();return reply(413,"Message too large.")}chunks.push(value)}
  let body:any
  try{body=JSON.parse(Buffer.concat(chunks).toString("utf8"))}catch{return reply(400,"Invalid request.")}
  const {name,email:rawEmail,message,token,website}=body??{}
  if(typeof name!=="string"||typeof rawEmail!=="string"||typeof message!=="string"||typeof token!=="string"||website!==""||!name.trim()||name.length>120||rawEmail.length>254||!message.trim()||message.length>5000||/[\r\n]/.test(rawEmail)||token.length>2048||!token)return reply(400,"Invalid contact details or verification.")
  const email=rawEmail.trim().toLowerCase()
  if(!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(email))return reply(400,"Please enter a valid email address.")
  const domain=email.split("@")[1]
  if(blocked.has(domain)||domain.endsWith(".example")||domain.endsWith(".invalid"))return reply(400,"Please use a real, non-disposable email address.")
  const verified=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY,response:token}),signal:AbortSignal.timeout(6000),cache:"no-store"})
  const check=await verified.json()
  if(!verified.ok||check.success!==true||!hosts.has(check.hostname)||check.action!=="contact")return reply(403,"Human verification failed. Please try again.")
  const hash=(s:string)=>createHmac("sha256",process.env.CONTACT_RATE_SECRET!).update(s).digest("hex")
  const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"unknown"
  if(!await limit(["contact:v2:ip:"+hash(ip),"contact:v2:email:"+hash(email),"contact:v2:global"],[15,3600,10,3600,60,86400]))return reply(429,"Too many messages in a short time. Please try again later or contact Tanmoy directly.")
  try{const mx=await resolveMx(domain);if(!mx.some(r=>r.exchange&&r.exchange!=="."))return reply(400,"Email domain cannot receive mail.")}catch(e:any){return reply(e?.code==="ENOTFOUND"||e?.code==="ENODATA"?400:503,"Email domain could not be verified. Please check your address.")}
  const result=await new Resend(process.env.RESEND_API_KEY).emails.send({from:"JARVIS Assistant <onboarding@resend.dev>",to:["xanmoy.tsx@gmail.com"],subject:"New portfolio message",replyTo:email,text:"Name: "+name.trim()+"\nEmail (unverified ownership): "+email+"\n\n"+message.trim()})
  if(result.error)return reply(502,"Delivery failed.")
  const archived=result.data?.id?await archiveContact(name.trim(),email,message.trim(),result.data.id):false
  return Response.json({success:true,archived},{headers:{"Cache-Control":"no-store"}})
 }catch{return reply(503,"Contact form temporarily unavailable. Please use the direct contact links.")}
}
