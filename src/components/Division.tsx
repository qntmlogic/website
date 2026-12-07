'use client'
import {DIVISIONS,SERVICES,SITE,OFFICES} from '@/content/site'
import {Testimonials,Partners} from './Proof'
import {Nav,Contact,Process,Form,Tbc,solid,line,enquire} from './Home'
const MENU:[string,string][]=[['Overview','#top'],['Categories','#categories'],['Hiring Models','#models'],['Process','#process'],['Careers','#careers'],['Contact Us','#contact']]
export default function Division({d}:{d:'it'|'nonit'}){
 const D=DIVISIONS[d],cta=`Hire ${D.short} Talent`
 return <><Nav items={MENU} cta={cta} parent/><main>
  <section id="top" className="relative overflow-hidden bg-[radial-gradient(60%_50%_at_75%_30%,#EEF3FF,transparent)] pt-28 lg:pt-36"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 lg:grid-cols-12 lg:px-8 lg:pb-24">
   <div className="lg:col-span-7"><p className="text-sm text-ink/60"><a className="hover:text-blue" href="/">QntmLogic</a> / {D.name}</p>
    <h1 className="mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl">{D.headline}</h1><p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{D.intro}</p>
    <div className="mt-8 flex flex-wrap gap-3"><a href="#contact" onClick={()=>enquire(D.name)} className={solid}>{cta}</a><a href="#categories" className={line}>Explore categories</a></div></div>
   <div className="lg:col-span-5"><div className="rounded-[2rem] bg-[linear-gradient(140deg,#EEF3FF,#F1ECFF)] p-7 sm:p-9"><p className="font-serif text-xl text-navy">What we cover</p><ul className="mt-4 flex flex-wrap gap-2">{D.cats.map(c=><li key={c.t}><a href="#categories" className="glass inline-block rounded-full px-3.5 py-1.5 text-sm text-navy transition hover:bg-white">{c.t}</a></li>)}</ul></div></div></div></section>
  <section id="categories" className="py-16 lg:py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><h2 className="max-w-2xl text-4xl sm:text-5xl">Categories we recruit for</h2>
   <ul className="mt-10 border-t border-navy/15">{D.cats.map(c=><li key={c.t} className="grid gap-4 border-b border-navy/15 py-8 lg:grid-cols-12 lg:gap-8">
    <h3 className="text-3xl lg:col-span-5">{c.t}{c.p&&<Tbc>Proposed</Tbc>}</h3>
    <div className="lg:col-span-7"><p className="max-w-xl text-ink/75">{c.d}</p><ul className="mt-4 flex flex-wrap gap-2">{c.roles.map(r=><li key={r} className="rounded-full border border-navy/15 px-3 py-1 text-xs text-navy">{r}</li>)}</ul>
     <a href="#contact" onClick={()=>enquire(`${D.name}: ${c.t}`)} className="mt-4 inline-block border-b border-navy pb-0.5 text-sm font-medium text-navy hover:text-blue">Discuss {c.t.toLowerCase()} hiring</a></div></li>)}</ul></div></section>
  <section id="models" className="bg-mist py-16 lg:py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><h2 className="text-4xl sm:text-5xl">Hiring models</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{SERVICES.filter(s=>!s.p).map(s=><div key={s.t} className="border-t-2 border-navy pt-4"><p className="font-serif text-2xl text-navy">{s.t}</p><p className="mt-2 text-sm text-ink/75">{s.d}</p></div>)}</div></div></section>
  <Process/>
  <Testimonials division={d}/><Partners division={d}/>
  <section id="careers" className="py-16 lg:py-24"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:px-8"><div><h2 className="text-4xl sm:text-5xl">Build your career with {D.name.toLowerCase()} roles.</h2><p className="mt-5 max-w-lg text-ink/75">Send us your details and we will contact you when a role in your field opens.</p></div>
   <div className="rounded-3xl bg-mist p-7 sm:p-10"><h3 className="text-3xl">Submit your resume</h3><p className="mb-6 mt-2 text-sm text-ink/70">Your email app will open with your details. Attach your resume and send.</p><Form kind={`${D.name} resume`} cta="Apply now" done="Your email draft is ready. Attach your resume and send it." fields={[['name','Full name'],['email','Email','email'],['role','Role you are interested in'],['message','Tell us about your experience','area']]}/></div></div></section>
  <Contact/></main>
  <footer className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><div className="grid gap-10 md:grid-cols-4"><div className="md:col-span-2"><img src="/logo.png" alt="QntmLogic" className="h-16 w-auto mix-blend-multiply"/><p className="mt-3 max-w-xs text-sm text-ink/70">{D.name} by QntmLogic. {D.tagline}</p><p className="mt-6 font-serif text-lg text-navy">Global presence</p><ul className="mt-2 space-y-1 text-sm text-ink/70">{OFFICES.length?OFFICES.map(o=><li key={o.name}>{o.name}: {o.role}</li>):<li>Office locations will be listed here once confirmed.</li>}</ul></div>
   <div><p className="font-serif text-lg text-navy">{D.name}</p><ul className="mt-3 space-y-2 text-sm text-ink/70">{MENU.slice(1).map(([n,h])=><li key={n}><a className="hover:text-blue" href={h}>{n}</a></li>)}<li><a className="hover:text-blue" href="/">QntmLogic main site</a></li></ul></div>
   <div><p className="font-serif text-lg text-navy">Connect</p><ul className="mt-3 space-y-2 text-sm text-ink/70">{[...SITE.social,['Privacy Policy','https://qntmlogic.com/privacy-policy'],['Terms & Conditions','https://qntmlogic.com/terms-conditions']].map(([n,u])=><li key={n}><a className="hover:text-blue" href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul></div></div>
   <p className="mt-12 border-t border-navy/10 pt-6 text-xs text-ink/55">© {new Date().getFullYear()} QntmLogic. All rights reserved.</p></footer></>}
