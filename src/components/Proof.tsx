'use client'
import {useState} from 'react'
import {TESTIMONIALS,PARTNERS} from '@/content/site'
type D=undefined|'it'|'nonit'
const SHOW=process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS!=='false' // set to "false" for launch so empty sections hide
const mine=<T extends {division:string}>(a:T[],d:D)=>a.filter(x=>!d||x.division==='both'||x.division===d)
const ini=(n:string)=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase()
const Note=({what}:{what:string})=><p className="mx-auto mt-4 w-fit rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs text-[#5a3fc0]">Preview placeholders. Add verified {what} in src/content/site.ts.</p>

function Card({t}:{t:typeof TESTIMONIALS[0]|null}){
 const [open,setOpen]=useState(false)
 if(!t)return <li className="mx-2.5 w-[300px] shrink-0 rounded-2xl border border-dashed border-navy/25 bg-white/60 p-6 sm:w-[360px]" aria-hidden><p className="text-xs font-medium text-navy/60">Testimonial placeholder</p><div className="mt-4 space-y-2"><i className="block h-2.5 rounded bg-navy/10"/><i className="block h-2.5 w-11/12 rounded bg-navy/10"/><i className="block h-2.5 w-3/5 rounded bg-navy/10"/></div><div className="mt-6 flex items-center gap-3"><i className="block h-10 w-10 rounded-full bg-navy/10"/><i className="block h-2.5 w-28 rounded bg-navy/10"/></div></li>
 const long=t.quote.length>200
 return <li className="mx-2.5 flex w-[300px] shrink-0 flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:w-[360px]">
  <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden><path d="M0 22V11C0 4 4 .5 11 0v4C7.5 4.6 6 6.5 6 9h5v13H0zm16 0V11c0-7 4-10.500 11-11v4c-3.500.600-5 2.500-5 5h5v13H16z" fill="url(#qg)"/><defs><linearGradient id="qg"><stop stopColor="#6485FF"/><stop offset="1" stopColor="#9C7BFF"/></linearGradient></defs></svg>
  <blockquote className={`mt-3 text-[15px] leading-relaxed text-ink/85 ${long&&!open?'line-clamp-5':''}`}>“{t.quote}”</blockquote>
  {long&&<button onClick={()=>setOpen(!open)} aria-expanded={open} className="mt-2 w-fit text-sm font-medium text-blue hover:underline">{open?'Show less':'Read full review'}</button>}
  <div className="mt-auto flex items-center gap-3 pt-5"><span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-accent to-violet text-sm font-medium text-white" aria-hidden>{ini(t.name)}</span><span><span className="block text-sm font-medium text-navy">{t.name}</span><span className="block text-xs text-ink/60">{t.role} · {t.kind}</span></span></div></li>}

export function Testimonials({division}:{division?:'it'|'nonit'}){
 const real=mine(TESTIMONIALS,division),ph=!real.length
 if(ph&&!SHOW)return null
 const items:(typeof TESTIMONIALS[0]|null)[]=ph?[null,null,null,null,null]:real,loop=items.length>=3
 return <section aria-labelledby="tt" className="bg-mist py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 text-center lg:px-8"><p className="text-sm font-medium text-blue">Testimonials</p><h2 id="tt" className="mx-auto mt-3 max-w-2xl text-4xl sm:text-5xl">In their words.</h2><p className="mx-auto mt-4 max-w-xl text-ink/75">Feedback from the clients and candidates we work with, shared with their permission.</p>{ph&&<Note what="testimonials"/>}</div>
  <div className={`mt-12 ${loop?'marq':'overflow-x-auto'}`} style={{'--dur':`${Math.max(40,items.length*9)}s`} as any} tabIndex={loop?undefined:0}>
   <div className={loop?'track':'mx-auto flex w-max px-5'}><ul className="flex items-stretch" aria-label="Testimonials">{items.map((t,i)=><Card key={i} t={t}/>)}</ul>{loop&&<ul className="flex items-stretch" aria-hidden>{items.map((t,i)=><Card key={i} t={t}/>)}</ul>}</div></div></section>}

export function Partners({division}:{division?:'it'|'nonit'}){
 const real=mine(PARTNERS,division),ph=!real.length
 if(ph&&!SHOW)return null
 const items:({name:string;logo?:string}|null)[]=ph?Array(8).fill(null):real,loop=items.length>=5
 const tile=(p:{name:string;logo?:string}|null,i:number)=><li key={i} className={`mx-2.5 grid h-20 w-44 shrink-0 place-items-center rounded-2xl px-5 ${p?'border border-navy/10 bg-white':'border border-dashed border-navy/25 bg-white/60'}`}>{p?(p.logo?<img src={p.logo} alt={p.name} className="max-h-10 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"/>:<span className="font-serif text-lg text-navy">{p.name}</span>):<span className="text-xs text-navy/50">Partner logo</span>}</li>
 return <section aria-labelledby="tp" className="py-16 lg:py-20"><div className="mx-auto max-w-7xl px-5 text-center lg:px-8"><h2 id="tp" className="font-serif text-2xl text-navy sm:text-3xl">Trusted partners</h2>{ph&&<Note what="partner logos (with permission)"/>}</div>
  <div className={`mt-8 ${loop?'marq':'overflow-x-auto'}`} style={{'--dur':'45s'} as any}><div className={loop?'track':'mx-auto flex w-max px-5'}><ul className="flex" aria-label="Trusted partners">{items.map(tile)}</ul>{loop&&<ul className="flex" aria-hidden>{items.map(tile)}</ul>}</div></div></section>}
