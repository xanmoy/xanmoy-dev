"use client"

import { ContactVerification } from "@/components/contact-verification"
import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { ArrowUpRight, ArrowRight, Check, Github, Linkedin, Mail, ShieldCheck, Sparkles, Loader2, RotateCcw, MapPin, Send, CheckCircle2 } from "lucide-react"

const empty = { name: "", email: "" }
const topics = ["Recruit Tanmoy", "Project collaboration", "Technical discussion", "Just saying hi"]
type Step = "topic" | "name" | "email" | "message" | "complete"
type Message = { role: "assistant" | "visitor"; text: string }
const greeting: Message = { role: "assistant", text: "Hey! I’m JARVIS, Tanmoy’s personal contact assistant. What brings you here today?" }
const links = [
  { label: "Email", detail: "xanmoy.sh@gmail.com", href: "mailto:xanmoy.sh@gmail.com", Icon: Mail },
  { label: "LinkedIn", detail: "Connect professionally", href: "https://linkedin.com/in/xanmoy", Icon: Linkedin },
  { label: "GitHub", detail: "Explore my repositories", href: "https://github.com/xanmoy", Icon: Github },
]
const responses: Record<string,string> = {
  "Recruit Tanmoy": "Hiring for a role? Great! I’ll connect you with Tanmoy. What’s your name?",
  "Project collaboration": "Love a good collaboration. First, what’s your name?",
  "Technical discussion": "Always up for a conversation about technology. What’s your name?",
  "Just saying hi": "Glad you stopped by! What should I call you?",
}
export default function ContactPage() {
  const [step,setStep] = useState<Step>("topic")
  const [messages,setMessages] = useState<Message[]>([greeting])
  const [data,setData] = useState(empty)
  const [topic,setTopic] = useState("")
  const [input,setInput] = useState("")
  const [token,setToken] = useState("")
  const [attempt,setAttempt] = useState(0)
  const [website,setWebsite] = useState("")
  const [sending,setSending] = useState(false)
  const [error,setError] = useState("")
  const busy = useRef(false)
  const log = useRef<HTMLDivElement>(null)
  const messageLimit = 5000 - (topic ? topic.length + 9 : 0)
  const index = ["topic","name","email","message","complete"].indexOf(step)
  useEffect(()=>{if(log.current) log.current.scrollTop=log.current.scrollHeight},[messages,sending,step,error])

  function exchange(visitor:string, assistant:string) {
    setMessages(m=>[...m,{role:"visitor",text:visitor},{role:"assistant",text:assistant}])
    setInput("");setError("")
  }
  function choose(t:string) {
    if(step!=="topic")return
    setTopic(t)
    exchange(t||"Something else",responses[t]||"Of course. First, what should I call you?")
    setStep("name")
  }
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const value=input.trim()
    if(!value||busy.current||step==="topic"||step==="complete")return
    setError("")
    if(step==="name"){
      if(value.length>120)return
      setData(d=>({...d,name:value}))
      exchange(value,"Nice to meet you, "+value.split(/\s+/)[0]+"! What email address should Tanmoy use to reply?")
      setStep("email");return
    }
    if(step==="email"){
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){setError("Please enter a valid email address.");return}
      setData(d=>({...d,email:value}))
      exchange(value,topic==="Recruit Tanmoy"?"Thanks! Tell me about your company, the role and how Tanmoy can follow up. Complete the human verification below.":"Perfect. Tell me what you’d like to discuss. Complete the human verification below, and I’ll pass your message along.")
      setStep("message");return
    }
    if(!token||value.length>messageLimit)return
    busy.current=true;setSending(true)
    try{
      const message=(topic?"Topic: "+topic+"\n\n":"")+value
      const response=await fetch("/api/send-email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,message,token,website})})
      const result=await response.json()
      if(!response.ok||result.success!==true)throw new Error(result.error||"Unable to send your message.")
      exchange(value,result.archived===false?"Your message was emailed to Tanmoy, but the inbox archive is temporarily unavailable. No need to resend.":"Message sent! Thanks for reaching out. Your note has been submitted to Tanmoy.")
      setStep("complete");setToken("");setData(empty)
    }catch(e){setError(e instanceof Error?e.message:"Unable to send your message. Please try again.");setToken("");setAttempt(a=>a+1)}
    finally{busy.current=false;setSending(false)}
  }
  function reset(){
    if(busy.current)return
    setStep("topic");setMessages([greeting]);setData(empty);setTopic("");setInput("");setToken("");setWebsite("");setError("");setAttempt(a=>a+1)
  }
  return (
    <main className="pf-home pf-contact-page pf-contact-v2">
      <section className="pf-contact-intro">
        <div className="pf-contact-availability"><i/> OPEN TO CONVERSATION</div>
        <h1 className="pf-subtitle">Good things start<br/>with a <em>hello.</em></h1>
        <p className="pf-subintro">Building something interesting? Have a question about data engineering, a role, or an idea worth exploring? Drop me a note.</p>
      </section>
      <section className="pf-contact-layout">
        <div className="pf-contact-card pf-jarvis">
          <header className="pf-contact-card-head">
            <div className="pf-contact-mark pf-jarvis-mark"><Sparkles size={24} strokeWidth={1.6}/></div>
            <div><h2>JARVIS<span className="pf-jarvis-online"/></h2><p>Guided contact assistant</p></div>
            <button type="button" className="pf-jarvis-reset" onClick={reset} disabled={sending} aria-label="Restart conversation" title="Restart conversation"><RotateCcw size={17}/></button>
          </header>
          <div className="pf-jarvis-progress">
            {["Topic","Name","Email","Message"].map((s,i)=><div key={s} data-state={index>i?"done":index===i?"current":"pending"}><i/>{s}</div>)}
          </div>
          <div className="pf-jarvis-log" ref={log} role="log" aria-live="polite" aria-label="Conversation with JARVIS">
            <div className="pf-jarvis-date">LET’S GET CONNECTED</div>
            {messages.map((m,i)=><div key={i} className={"pf-jarvis-line "+m.role}>
              {m.role==="assistant"&&<div className="pf-jarvis-avatar"><Sparkles size={15} strokeWidth={1.6}/></div>}
              <div className="pf-jarvis-bubble">{m.text}</div>
            </div>)}
            {sending&&<div className="pf-jarvis-line assistant"><div className="pf-jarvis-avatar"><Sparkles size={15}/></div><div className="pf-jarvis-bubble"><span className="pf-jarvis-dots"><i/><i/><i/></span><span className="sr-only">Sending your message</span></div></div>}
          </div>
          {step==="topic"?<div className="pf-jarvis-composer">
            <span className="pf-jarvis-hint">Choose a conversation starter</span>
            <div className="pf-contact-chips pf-jarvis-topics">{topics.map(t=><button key={t} type="button" onClick={()=>choose(t)}>{t}<ArrowUpRight size={13}/></button>)}</div>
            <button type="button" className="pf-jarvis-skip" onClick={()=>choose("")}>Something else <ArrowRight size={14}/></button>
          </div>:step==="complete"?<div className="pf-jarvis-composer">
            <div className="pf-jarvis-confirm"><CheckCircle2 size={19}/> Message submitted successfully</div>
            <button type="button" className="pf-contact-submit" onClick={reset}>Start a new conversation <RotateCcw size={16}/></button>
          </div>:<form className="pf-jarvis-composer" onSubmit={submit}>
            <label className="pf-jarvis-hint" htmlFor="jarvis-input">{step==="name"?"Your name":step==="email"?"Your email":"Your message"}</label>
            <div className="pf-jarvis-input">
              {step==="message"?<textarea key={step} id="jarvis-input" rows={4} required maxLength={messageLimit} placeholder="Tell JARVIS what’s on your mind…" value={input} disabled={sending} onChange={e=>setInput(e.target.value)}/>:<input key={step} id="jarvis-input" type={step==="email"?"email":"text"} autoComplete={step==="email"?"email":"name"} required maxLength={step==="name"?120:254} placeholder={step==="name"?"Type your name…":"you@company.com"} value={input} onChange={e=>setInput(e.target.value)}/>}
              <button type="submit" disabled={sending||!input.trim()||(step==="message"&&!token)} aria-label={step==="message"?"Send message":"Continue"}>{sending?<Loader2 size={19} className="animate-spin"/>:step==="message"?<Send size={19}/>:<ArrowRight size={21}/>}</button>
            </div>
            {step==="message"&&<>
              <div className="pf-jarvis-count">{input.length} / {messageLimit}</div>
              <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></div>
              <div className="pf-contact-verification"><div className="pf-contact-verification-label"><ShieldCheck size={17}/><span>Human verification</span>{token&&<span className="pf-contact-verified"><Check size={13}/> Verified</span>}</div><ContactVerification onToken={setToken} attempt={attempt}/></div>
            </>}
            {error&&<p className="pf-contact-feedback" role="alert">{error}</p>}
          </form>}
          <div className="pf-jarvis-footer"><ShieldCheck size={13}/> Secure message delivery <span>·</span> Guided assistant</div>
        </div>
        <aside className="pf-contact-aside">
          <span className="pf-kicker">ELSEWHERE</span><h2>Find me online.</h2><p>Prefer a direct conversation? Reach out through any of these channels.</p>
          <div className="pf-contact-social-list">{links.map(({label,detail,href,Icon})=><a key={label} href={href} {...(href.startsWith("https")?{target:"_blank",rel:"noopener noreferrer"}:{})}><div className="pf-contact-social-icon"><Icon size={21} strokeWidth={1.7}/></div><div><strong>{label}</strong><small>{detail}</small></div><ArrowUpRight size={17}/></a>)}</div>
          <div className="pf-contact-location"><MapPin size={17}/><div><strong>Kolkata, India</strong><small>Open to working across borders.</small></div></div>
        </aside>
      </section>
    </main>
  )
}
