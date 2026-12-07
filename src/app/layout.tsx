import './globals.css'
import type {Metadata} from 'next'
import {SITE} from '@/content/site'
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:'QntmLogic | Global staffing, recruitment and workforce solutions',
 description:'QntmLogic connects organizations with IT, non-IT and legal professionals through permanent, contract and contract-to-hire recruitment.',
 alternates:{canonical:'/'},openGraph:{title:'QntmLogic',description:'Connecting global talent. Empowering business growth.',type:'website',url:SITE.url}}
export default function Root({children}:{children:React.ReactNode}){
 const ld={'@context':'https://schema.org','@type':'Organization',name:SITE.name,url:SITE.url,email:SITE.email,telephone:SITE.phone,sameAs:SITE.social.map(s=>s[1])}
 return <html lang="en"><head>
  <link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Inter:wght@400;500;600&display=swap"/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/></head><body>{children}</body></html>}
