'use client'
import {useEffect,useRef,useState} from 'react'
import Globe from './Globe'
import {Testimonials,Partners} from './Proof'
import {SITE,OFFICES,DIVISIONS,SERVICES,INDUSTRIES,STEPS,AI_CAPS,WHY} from '@/content/site'
const NAV:[string,string][]=[['Home','#top'],['About Us','#about'],['Services','#services'],['Industries','#industries'],['Global Presence','#presence'],['AI & Innovation','#ai'],['Careers','#careers'],['Contact Us','#contact']]
export const btn='inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition duration-300'
export const solid=`${btn} bg-navy text-white hover:bg-blue`,line=`${btn} border border-navy/25 text-navy hover:border-navy hover:bg-white`
export const enquire=(s:string)=>dispatchEvent(new CustomEvent('enquire',{detail:s}))
export const Tbc=({children='Pending confirmation'}:{children?:string})=><span className="ml-2 inline-block whitespace-nowrap rounded-full border border-violet/50 bg-violet/10 px-2 py-0.5 align-middle font-sans text-[11px] font-medium text-[#5a3fc0]">{children}</span>

const SVC_MENU=[...Object.values(DIVISIONS).map(d=>({t:d.name,d:d.tagline,p:false,href:`/${d.slug}/`,e:''})),...SERVICES.map(s=>({...s,href:'#contact',e:s.t}))]
const HIDE_ON_SCROLL_DOWN=true // set false to reverse: hide on scroll up, show on scroll down
export function Nav({home=true,items,cta='Partner With Us',parent=false}:{home?:boolean;items?:[string,string][];cta?:string;parent?:boolean}){
 const links=items||NAV
 const [open,setOpen]=useState(false),[sc,setSc]=useState(false),[hide,setHide]=useState(false),[mega,setMega]=useState<string|null>(null)
 useEffect(()=>{let last=scrollY;const f=()=>{const y=scrollY,down=y>last;setSc(y>10);if(Math.abs(y-last)>4){setHide(y>120&&(down===HIDE_ON_SCROLL_DOWN));last=y}};f();addEventListener('scroll',f,{passive:true});const k=(e:KeyboardEvent)=>e.key==='Escape'&&setMega(null);addEventListener('keydown',k);return()=>{removeEventListener('scroll',f);removeEventListener('keydown',k)}},[])
 const hf=(h:string)=>home||h==='#contact'?h:'/'+h
 const go=(t?:string)=>{setMega(null);setOpen(false);if(t)enquire(t)}
 return <header onMouseLeave={()=>setMega(null)} className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${(hide&&!open&&!mega)?'-translate-y-full':''} ${sc||open||mega?'glass !shadow-sm':''}`}>
  <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
   <a href={home?'#top':'/'} aria-label="QntmLogic home"><img src="/logo.png" alt="QntmLogic" className="h-14 w-auto mix-blend-multiply"/></a>
   <ul className="hidden items-center gap-6 text-sm xl:flex">{links.map(([n,h])=><li key={h}>{n==='Services'||n==='Industries'?
    <button aria-expanded={mega===n} aria-haspopup="true" onMouseEnter={()=>setMega(n)} onClick={()=>setMega(mega===n?null:n)} className={`flex items-center gap-1 py-2 transition hover:text-blue ${mega===n?'text-blue':'text-ink/80'}`}>{n}<svg width="10" height="10" viewBox="0 0 10 10" className={`transition ${mega===n?'rotate-180':''}`} aria-hidden><path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5"/></svg></button>
    :<a className="py-2 text-ink/80 transition hover:text-blue" href={hf(h)} onMouseEnter={()=>setMega(null)}>{n}</a>}</li>)}</ul>
   <div className="flex items-center gap-3">{parent&&<a href="/" className="hidden text-sm text-ink/70 hover:text-blue lg:inline">← QntmLogic</a>}<a href="#contact" onClick={()=>parent&&enquire(cta)} className={`${solid} hidden !py-2 sm:inline-flex`}>{cta}</a>
    <button className="grid h-10 w-10 place-items-center rounded-full border border-navy/20 xl:hidden" aria-expanded={open} aria-controls="m" aria-label="Menu" onClick={()=>setOpen(!open)}>
     <span className="relative block h-3 w-5"><i className={`absolute left-0 h-0.5 w-5 bg-navy transition ${open?'top-1 rotate-45':'top-0'}`}/><i className={`absolute left-0 top-2.5 h-0.5 w-5 bg-navy transition ${open?'top-1 -rotate-45':''}`}/></span></button></div></nav>
  {mega&&<div className="hidden border-t border-navy/10 xl:block"><div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
   <div className="col-span-3"><p className="font-serif text-2xl text-navy">{mega==='Services'?'Hiring models and solutions':'Industries we recruit for'}</p><p className="mt-2 text-sm text-ink/70">{mega==='Services'?'Items marked Proposed are awaiting company confirmation.':'Tell us your field and we will match the right recruiters.'}</p><a href={hf(mega==='Services'?'#services':'#industries')} onClick={()=>go()} className="mt-4 inline-block border-b border-navy pb-0.5 text-sm font-medium text-navy hover:text-blue">View all {mega.toLowerCase()}</a></div>
   <ul className="col-span-9 grid grid-cols-3 gap-x-6 gap-y-1">{mega==='Services'?SVC_MENU.map(s=><li key={s.t}><a href={s.href} onClick={()=>go(s.e)} className="block rounded-xl px-3 py-2.5 transition hover:bg-mist"><span className="font-medium text-navy">{s.t}</span>{s.p&&<Tbc>Proposed</Tbc>}<span className="mt-0.5 block text-xs text-ink/60">{s.d}</span></a></li>):INDUSTRIES.map(([n,d])=><li key={n}><a href="#contact" onClick={()=>go(n+' hiring')} className="block rounded-xl px-3 py-2.5 transition hover:bg-mist"><span className="font-medium text-navy">{n}</span><span className="mt-0.5 block text-xs text-ink/60">{d}</span></a></li>)}</ul></div></div>}
  {open&&<div id="m" className="max-h-[80vh] overflow-y-auto border-t border-navy/10 px-5 pb-6 xl:hidden"><ul className="py-2">{links.map(([n,h])=><li key={h}><a onClick={()=>go()} className="block border-b border-navy/5 py-3 font-serif text-2xl text-navy" href={hf(h)}>{n}</a></li>)}</ul><a onClick={()=>go()} href="#contact" className={`${solid} mt-4 w-full`}>{cta}</a>{parent&&<a href="/" className="mt-3 block text-center text-sm text-ink/70">← QntmLogic main site</a>}</div>}
 </header>}

function MatchVisual(){
 const el=useRef<HTMLDivElement>(null)
 const move=(e:React.PointerEvent)=>{const r=el.current!.getBoundingClientRect();el.current!.style.setProperty('--px',String((e.clientX-r.left)/r.width-.5));el.current!.style.setProperty('--py',String((e.clientY-r.top)/r.height-.5))}
 const L=(n:number)=>({transform:`translate(calc(var(--px,0)*${n}px),calc(var(--py,0)*${n}px))`,transition:'transform .25s ease-out'})
 const person=(x:number,y:number,r:number,hi:boolean)=><g key={y} opacity={hi?1:.55}><circle cx={x} cy={y} r={r} fill="#fff" stroke={hi?'url(#g)':'#B9C9E4'} strokeWidth={hi?3:1.5}/><circle cx={x} cy={y-r*.22} r={r*.28} fill={hi?'#5B8DEF':'#9DB3D8'}/><path d={`M${x-r*.5} ${y+r*.6}a${r*.5} ${r*.45} 0 0 1 ${r} 0`} fill={hi?'#5B8DEF':'#9DB3D8'}/></g>
 return <div ref={el} onPointerMove={move} className="relative mx-auto aspect-[5/4] w-full max-w-xl" role="img" aria-label="Illustration: a role brief matched to the best-fit candidate from a shortlist">
  <div className="absolute inset-[3%] rounded-[2rem] bg-[linear-gradient(140deg,#EEF3FF,#F1ECFF)]" style={L(-6)}/>
  <svg viewBox="0 0 500 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden style={L(8)}><defs><linearGradient id="g" x1="0" x2="1"><stop stopColor="#6485FF"/><stop offset="1" stopColor="#9C7BFF"/></linearGradient></defs>
   {[70,330].map(y=><path key={y} d={`M190 185C260 185 260 ${y} 326 ${y}`} stroke="#B9C9E4" strokeWidth="1.5" className="flow"/>)}<path d="M190 185C250 185 270 200 316 200" stroke="url(#g)" strokeWidth="3" className="flow"/>
   {person(360,70,32,false)}{person(360,330,32,false)}{person(360,200,44,true)}</svg>
  <div className="glass absolute left-[4%] top-[20%] w-[36%] rounded-2xl p-4" style={L(16)}><p className="font-serif text-lg text-navy">Role brief</p><div className="mt-3 space-y-2"><i className="block h-2 w-full rounded bg-navy/15"/><i className="block h-2 w-4/5 rounded bg-navy/15"/><i className="block h-2 w-3/5 rounded bg-navy/15"/></div><div className="mt-4 flex flex-wrap gap-1.5">{['Skills','Team fit','Timeline'].map(t=><span key={t} className="rounded-full bg-white px-2 py-0.5 text-[11px] text-navy">{t}</span>)}</div></div>
  <div className="glass absolute right-[2%] top-[56%] rounded-xl px-3 py-2 text-xs font-medium text-navy" style={L(22)}><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gradient-to-br from-accent to-violet"/>Best fit</div>
  <div className="glass absolute bottom-[6%] left-[8%] flex items-center gap-3 rounded-2xl px-4 py-3" style={L(24)}><span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-white" aria-hidden>✓</span><span className="text-sm text-navy">Shortlist ready</span></div></div>}

function Hero(){
 return <section id="top" className="relative overflow-hidden bg-[radial-gradient(60%_50%_at_75%_30%,#EEF3FF,transparent)] pt-28 lg:pt-32">
  <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-24">
   <div className="lg:col-span-7 lg:pr-6">
    <h1 className="text-[2.9rem] leading-[1.02] sm:text-7xl lg:text-[5.4rem]"><span className="mask"><span>Connecting</span></span><span className="mask"><span style={{'--d':'.12s'} as any}>global talent.</span></span><span className="mask"><span style={{'--d':'.24s'} as any}>Empowering</span></span><span className="mask pb-2"><span style={{'--d':'.36s'} as any}>business growth.</span></span></h1>
    <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink/75">QntmLogic brings together exceptional people, intelligent technology and industry expertise to help organizations build stronger, future-ready teams.</p>
    <div className="mt-9 flex flex-wrap gap-3"><a href="#divisions" className={solid}>Explore Our Solutions</a><a href="#contact" className={line}>Let’s Work Together</a></div></div>
   <div className="lg:col-span-5"><MatchVisual/></div></div></section>}

function Divisions(){
 return <section id="divisions" className="py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8">
  <div className="grid gap-6 lg:grid-cols-12"><h2 className="text-4xl sm:text-6xl lg:col-span-7">Two specialist teams. One QntmLogic.</h2><p className="self-end text-ink/75 lg:col-span-5">Whatever you are hiring for, you will find a team that knows the field. Choose the site that fits, or talk to us about both.</p></div>
  <div className="mt-12 grid gap-5 lg:grid-cols-2">{Object.values(DIVISIONS).map(D=><a key={D.slug} href={`/${D.slug}/`} className="group relative flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-[linear-gradient(140deg,#F5F8FC,#EFEBFF)] p-8 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-2xl sm:p-10">
   <p className="font-serif text-4xl text-navy sm:text-5xl">{D.name}</p><p className="mt-3 max-w-sm text-ink/75">{D.tagline}</p>
   <ul className="mt-8 flex flex-wrap gap-2">{D.cats.slice(0,5).map(c=><li key={c.t} className="rounded-full border border-navy/15 bg-white/70 px-3 py-1 text-xs text-navy">{c.t}</li>)}<li className="rounded-full px-3 py-1 text-xs text-ink/60">and more</li></ul>
   <span className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-navy">Visit {D.name} <i className="transition group-hover:translate-x-1 not-italic">→</i></span></a>)}</div></div></section>}

function Presence(){
 return <section id="presence" className="bg-mist py-20 lg:py-28"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
  <div className="mx-auto w-full max-w-2xl lg:order-2 lg:-mr-8"><Globe/></div>
  <div><h2 className="text-4xl leading-tight sm:text-5xl">Talent has no border. Our network is growing the same way.</h2>
   <p className="mt-5 max-w-lg text-ink/75">We connect organizations with professionals across borders and time zones. Our office and market details will appear here once they are confirmed.</p>
   <div className="mt-8 divide-y divide-navy/10 border-y border-navy/10">{[['Global talent network','Professionals across technology and business functions.'],['Regional delivery','Recruitment support matched to where your team works.'],['One point of contact','A single team coordinating every step of your hiring.']].map(([t,d])=><div key={t} className="py-5"><p className="font-serif text-2xl text-navy">{t}</p><p className="mt-1 text-sm text-ink/70">{d}</p></div>)}</div></div></div></section>}

function About(){
 return <section id="about" className="py-20 lg:py-32"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8">
  <div className="lg:col-span-3"><p className="text-sm font-medium text-blue">About QntmLogic</p><a href="#contact" className="mt-4 inline-block border-b border-navy pb-0.5 text-sm font-medium text-navy hover:text-blue">Discover our story</a></div>
  <div className="lg:col-span-9"><p className="font-serif text-3xl leading-snug text-navy sm:text-5xl sm:leading-[1.15]">We are a staffing and recruitment company that closes the gap between talent and opportunity.</p>
   <div className="mt-12 grid gap-8 text-ink/80 sm:grid-cols-2 sm:gap-12"><p className="leading-relaxed">Organizations come to us with a role to fill. We start with the team behind it: what it needs to deliver, how it works and who will thrive in it. That is how we recommend people for technology and non-technology roles alike.</p><p className="leading-relaxed">Candidates are people first. We tell them honestly about the role, keep them informed and treat their time with respect. Technology helps us move faster, and people make every hiring decision.</p></div>
   <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 sm:grid-cols-3">{WHY.slice(0,3).map(w=><li key={w} className="bg-white p-5 font-serif text-xl text-navy">{w}</li>)}</ul></div></div></section>}

function Services(){
 const [o,setO]=useState(0)
 return <section id="services" className="bg-navy py-20 text-white lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8">
  <div className="grid gap-6 lg:grid-cols-12"><h2 className="text-4xl text-white sm:text-6xl lg:col-span-7">However you hire, we have a model for it.</h2><p className="self-end text-white/70 lg:col-span-5">These models work for both IT and non-IT roles. Items marked Proposed are awaiting company confirmation.</p></div>
  <ul className="mt-12 border-t border-white/15">{SERVICES.map((s,i)=><li key={s.t} className="border-b border-white/15">
   <button aria-expanded={o===i} onClick={()=>setO(i)} onMouseEnter={()=>setO(i)} className="flex w-full items-center justify-between gap-4 py-5 text-left">
    <span className={`font-serif text-2xl transition-all duration-300 sm:text-4xl ${o===i?'translate-x-2 text-white':'text-white/60'}`}>{s.t}{s.p&&<span className="ml-3 rounded-full border border-white/30 px-2 py-0.5 align-middle font-sans text-[11px] text-white/80">Proposed</span>}</span>
    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/30 transition ${o===i?'rotate-45 bg-white text-navy':''}`} aria-hidden>+</span></button>
   <div className={`grid transition-all duration-500 ${o===i?'grid-rows-[1fr] pb-6':'grid-rows-[0fr]'}`}><div className="overflow-hidden"><div className="flex flex-wrap items-center justify-between gap-4"><p className="max-w-xl text-white/75">{s.d}</p><a href="#contact" onClick={()=>enquire(s.t)} className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-navy hover:bg-accent hover:text-white">Learn more</a></div></div></div></li>)}</ul></div></section>}

function Industries(){
 const [i,setI]=useState(0)
 return <section id="industries" className="py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8">
  <h2 className="max-w-3xl text-4xl sm:text-6xl">Where we recruit.</h2>
  <div className="mt-10 grid gap-8 lg:grid-cols-12"><div className="flex gap-2 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:overflow-visible" role="tablist" aria-label="Industries">{INDUSTRIES.map(([n],k)=><button key={n} role="tab" aria-selected={i===k} onClick={()=>setI(k)} className={`shrink-0 rounded-full border px-4 py-2 text-left text-sm transition lg:rounded-xl lg:px-5 lg:py-3 lg:text-base ${i===k?'border-navy bg-navy text-white':'border-navy/15 hover:border-navy/50'}`}>{n}</button>)}</div>
   <div role="tabpanel" className="relative min-h-[18rem] overflow-hidden rounded-3xl p-8 text-white lg:col-span-7 lg:p-12" style={{background:`linear-gradient(${130+i*28}deg,#102B50,#1769AA 60%,${i%2?'#9C7BFF':'#5B8DEF'})`}}>
    <svg className="absolute -right-10 -top-10 h-80 w-80 opacity-30" viewBox="0 0 200 200" fill="none" stroke="#fff" aria-hidden>{Array.from({length:6},(_,k)=><circle key={k} cx="100" cy="100" r={20+k*16} strokeDasharray={`${2+i} ${6+k}`} transform={`rotate(${i*36+k*12} 100 100)`}/>)}</svg>
    <h3 className="relative max-w-md text-4xl text-white sm:text-5xl">{INDUSTRIES[i][0]}</h3><p className="relative mt-4 max-w-md text-lg text-white/85">{INDUSTRIES[i][1]}</p>
    <a href="#contact" onClick={()=>enquire(INDUSTRIES[i][0]+' hiring')} className="relative mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-navy hover:bg-mist">Discuss {INDUSTRIES[i][0]} hiring</a></div></div></div></section>}

function AI(){
 return <section id="ai" className="px-3 py-6 sm:px-5"><div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#F5F8FC,#ECE9FF)] p-7 sm:p-14">
  <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden>{[[600,60,720,200],[720,200,640,330],[600,60,520,190],[520,190,640,330],[520,190,720,200],[400,300,520,190],[400,300,640,330]].map((p,k)=><line key={k} x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke="#6485FF" strokeWidth="1.5" className="flow"/>)}{[[600,60],[720,200],[640,330],[520,190],[400,300]].map((p,k)=><circle key={k} cx={p[0]} cy={p[1]} r="7" fill="#fff" stroke="#9C7BFF" strokeWidth="3"/>)}</svg>
  <div className="relative"><h2 className="max-w-2xl text-4xl sm:text-6xl">Human intelligence. AI acceleration.</h2>
   <p className="mt-5 max-w-xl text-ink/75">We use intelligent tools to move faster on the repetitive parts of recruitment so our recruiters can spend more time with people. Recruiters make every hiring decision.</p>
   <ul className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">{AI_CAPS.map(c=><li key={c} className="glass rounded-xl px-5 py-4 font-medium text-navy">{c}</li>)}</ul>
   <p className="mt-6 max-w-xl text-xs text-ink/55">This describes our innovation direction. It does not refer to a proprietary AI product.</p></div></div></section>}

function Why(){
 return <section className="py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><h2 className="text-4xl sm:text-5xl">Why teams choose QntmLogic</h2>
  <ul className="mt-10">{WHY.map((w,i)=><li key={w} className="group flex items-baseline justify-between border-t border-navy/10 py-4 transition-all hover:pl-4" style={{marginLeft:`${(i%3)*4}%`}}><span className="font-serif text-2xl text-navy transition group-hover:text-blue sm:text-4xl">{w}</span><span className="hidden h-px w-24 bg-gradient-to-r from-accent to-violet sm:block"/></li>)}</ul></div></section>}

export function Process(){
 const [i,setI]=useState(0)
 return <section id="process" className="bg-mist py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><h2 className="text-4xl sm:text-5xl">How a hire happens</h2>
  <div className="relative mt-12"><div className="absolute left-0 right-0 top-5 hidden h-px bg-navy/15 lg:block"/><div className="absolute left-0 top-5 hidden h-px bg-gradient-to-r from-accent to-violet transition-all duration-700 lg:block" style={{width:`${(i/5)*100}%`}}/>
   <ol className="relative grid gap-3 lg:grid-cols-6">{STEPS.map(([t],k)=><li key={t}><button onClick={()=>setI(k)} aria-current={i===k} className="flex w-full items-center gap-4 text-left lg:block"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-sm font-medium transition ${k<=i?'border-transparent bg-gradient-to-br from-accent to-violet text-white':'border-navy/25 bg-white text-navy'}`}>{k+1}</span><span className={`block text-sm lg:mt-4 lg:pr-4 ${i===k?'font-semibold text-navy':'text-ink/70'}`}>{t}</span></button></li>)}</ol></div>
  <div className="glass mt-10 max-w-2xl rounded-2xl p-7" aria-live="polite"><h3 className="text-2xl">{STEPS[i][0]}</h3><p className="mt-2 text-ink/75">{STEPS[i][1]}</p><div className="mt-5 flex gap-2"><button disabled={i===0} onClick={()=>setI(i-1)} className={`${line} !py-2 disabled:opacity-40`}>Previous</button><button disabled={i===5} onClick={()=>setI(i+1)} className={`${solid} !py-2 disabled:opacity-40`}>Next step</button></div></div></div></section>}

type F=[string,string,string?][]
export function Form({kind,fields,cta,done}:{kind:string;fields:F;cta:string;done:string}){
 const [err,setErr]=useState<Record<string,string>>({}),[ok,setOk]=useState(false),[sub,setSub]=useState('')
 useEffect(()=>{const h=(e:Event)=>setSub((e as CustomEvent).detail);addEventListener('enquire',h);return()=>removeEventListener('enquire',h)},[])
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault()
  const d=Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>,er:Record<string,string>={}
  if(!d.name?.trim())er.name='Enter your name.'
  if(!/^\S+@\S+\.\S+$/.test(d.email||''))er.email='Enter a valid email address, like name@company.com.'
  if('message' in d&&d.message.trim().length<10)er.message='Add a few more details (at least 10 characters).'
  setErr(er);if(Object.keys(er).length)return
  const body=Object.entries(d).map(([k,v])=>`${k}: ${v}`).join('\n'),ep=process.env.NEXT_PUBLIC_FORM_ENDPOINT
  if(ep){try{const r=await fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,topic:sub,...d})});if(!r.ok)throw 0;setOk(true)}catch{setErr({form:`We could not send this. Try again or email ${SITE.email}.`})}return}
  location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(kind+(sub?': '+sub:''))}&body=${encodeURIComponent(body)}`;setOk(true)}
 if(ok)return <div role="status" className="rounded-2xl bg-white p-6 text-navy shadow-sm"><p className="font-serif text-2xl">{done}</p><button className="mt-3 text-sm underline" onClick={()=>setOk(false)}>Send another</button></div>
 const inp='mt-1 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30'
 return <form onSubmit={submit} noValidate className="grid gap-4">{sub&&<p className="text-sm text-ink/70">About: <b>{sub}</b> <button type="button" className="underline" onClick={()=>setSub('')}>clear</button></p>}
  {fields.map(([n,l,t])=><label key={n} className="block text-sm font-medium text-navy">{l}{t==='area'?<textarea name={n} rows={4} className={inp} aria-invalid={!!err[n]}/>:<input name={n} type={t||'text'} className={inp} aria-invalid={!!err[n]}/>}{err[n]&&<span role="alert" className="mt-1 block text-xs font-normal text-red-700">{err[n]}</span>}</label>)}
  {err.form&&<p role="alert" className="text-sm text-red-700">{err.form}</p>}<button className={`${solid} justify-self-start`}>{cta}</button></form>}

function Careers(){
 const [q,setQ]=useState({r:'',l:'',t:''})
 return <section id="careers" className="py-20 lg:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
  <div><h2 className="text-4xl sm:text-5xl">Your next role starts with a conversation.</h2><p className="mt-5 max-w-lg text-ink/75">Search current openings, or send your details and we will reach out when a role fits.</p>
   <form className="mt-8 grid gap-3 sm:grid-cols-2" onSubmit={e=>{e.preventDefault();open(SITE.careersUrl,'_blank','noopener')}}>
    <input aria-label="Search by role" placeholder="Role" value={q.r} onChange={e=>setQ({...q,r:e.target.value})} className="rounded-xl border border-navy/20 px-4 py-3"/>
    <input aria-label="Search by location" placeholder="Location" value={q.l} onChange={e=>setQ({...q,l:e.target.value})} className="rounded-xl border border-navy/20 px-4 py-3"/>
    <select aria-label="Employment type" value={q.t} onChange={e=>setQ({...q,t:e.target.value})} className="rounded-xl border border-navy/20 bg-white px-4 py-3"><option value="">Any employment type</option><option>Permanent</option><option>Contract</option><option>Contract-to-hire</option></select><button className={solid}>Search openings</button></form>
   <div className="mt-6 rounded-2xl border border-dashed border-navy/25 p-6"><p className="font-serif text-xl text-navy">Latest job openings</p><p className="mt-1 text-sm text-ink/70">Live listings are on our current careers page until the new job feed is connected.</p><a className="mt-3 inline-block text-sm font-medium text-blue underline" href={SITE.careersUrl} target="_blank" rel="noopener noreferrer">View current openings</a></div></div>
  <div className="rounded-3xl bg-mist p-7 sm:p-10"><h3 className="text-3xl">Submit your resume</h3><p className="mb-6 mt-2 text-sm text-ink/70">Your email app will open with your details. Attach your resume and send.</p>
   <Form kind="Resume submission" cta="Apply now" done="Your email draft is ready. Attach your resume and send it." fields={[['name','Full name'],['email','Email','email'],['role','Role you are interested in'],['message','Tell us about your experience','area']]}/></div></div></section>}

export function Contact(){
 return <section id="contact" className="px-3 pb-6 sm:px-5"><div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy p-7 text-white sm:p-14">
  <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,#6485FF66,transparent_65%)]"/>
  <div className="relative grid gap-10 lg:grid-cols-2"><div><h2 className="text-4xl text-white sm:text-6xl">Let’s build what’s next, together.</h2><p className="mt-5 max-w-md text-white/75">Whether you are looking for exceptional talent or exploring your next career opportunity, QntmLogic is ready to connect.</p>
   <div className="mt-8 flex flex-wrap gap-3"><a href="#top" onClick={e=>{e.preventDefault();document.getElementById('hire')?.focus()}} className={`${btn} bg-white text-navy hover:bg-accent hover:text-white`}>Hire Talent</a><a href="#careers" className={`${btn} border border-white/40 hover:bg-white/10`}>Explore Careers</a></div>
   <p className="mt-8 text-sm text-white/70"><a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a><br/><a href={`tel:${SITE.phone.replace(/[^+\d]/g,'')}`}>{SITE.phone}</a><br/>{SITE.hours}</p></div>
   <div className="rounded-2xl bg-white p-6 sm:p-8"><h3 id="hire" tabIndex={-1} className="mb-4 text-2xl">Tell us what you need</h3><Form kind="Business enquiry" cta="Send enquiry" done="Your email draft is ready. Send it and we will reply." fields={[['name','Your name'],['email','Work email','email'],['company','Company'],['message','What roles or services do you need?','area']]}/></div></div></div></section>}

export function Footer(){
 const L=({h,items}:{h:string;items:[string,string][]})=><div><p className="font-serif text-lg text-navy">{h}</p><ul className="mt-3 space-y-2 text-sm text-ink/70">{items.map(([n,u])=><li key={n}><a className="hover:text-blue" href={u} {...(u.startsWith('http')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{n}</a></li>)}</ul></div>
 return <footer className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><div className="grid gap-10 md:grid-cols-5"><div className="md:col-span-2"><img src="/logo.png" alt="QntmLogic" className="h-16 w-auto mix-blend-multiply"/><p className="mt-3 max-w-xs text-sm text-ink/70">Staffing, recruitment and workforce solutions for organizations and professionals.</p><p className="mt-6 font-serif text-lg text-navy">Global presence</p><ul className="mt-2 space-y-1 text-sm text-ink/70">{OFFICES.length?OFFICES.map(o=><li key={o.name}>{o.name}: {o.role}</li>):<li>Office locations will be listed here once confirmed.</li>}</ul></div>
  <L h="Explore" items={NAV.slice(1).map(([n,h])=>[n,'/'+h])}/><L h="Services" items={[...Object.values(DIVISIONS).map(d=>[d.name,`/${d.slug}/`] as [string,string]),...SERVICES.slice(0,3).map(s=>[s.t,'/#services'] as [string,string])]}/>
  <div><L h="Connect" items={[...SITE.social,['Privacy Policy','https://qntmlogic.com/privacy-policy'],['Terms & Conditions','https://qntmlogic.com/terms-conditions']]}/></div></div>
  <p className="mt-12 border-t border-navy/10 pt-6 text-xs text-ink/55">© {new Date().getFullYear()} QntmLogic. All rights reserved.</p></footer>}

export default function Home(){return <><Nav/><main><Hero/><Divisions/><Presence/><About/><Services/><Industries/><AI/><Why/><Process/><Testimonials/><Partners/><Careers/><Contact/></main><Footer/></>}
