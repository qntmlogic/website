'use client'
import {useEffect,useRef} from 'react'
import {LAND} from '@/content/land'
// Decorative, unlabeled network nodes. They do not represent offices or markets.
const LOCATIONS=[{id:'a',lat:48,lon:10,name:''},{id:'b',lat:20,lon:78,name:''},{id:'c',lat:38,lon:-97,name:''},{id:'d',lat:-24,lon:135,name:''},{id:'e',lat:-12,lon:-52,name:''}]
const R=Math.PI/180
type Props={active?:string;onSelect?:(id:string)=>void;className?:string}
export default function Globe({active,onSelect,className=''}:Props){
 const ref=useRef<HTMLCanvasElement>(null)
 const act=useRef(active);act.current=active
 const cb=useRef(onSelect);cb.current=onSelect
 useEffect(()=>{
  const c=ref.current!,g=c.getContext('2d')!
  const s={lon:60,lat:18,drag:false,moved:0,x:0,y:0,hit:[] as {id:string,x:number,y:number}[]}
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  let w=0,raf=0,t=0
  const fit=()=>{const r=c.getBoundingClientRect(),d=devicePixelRatio||1;w=r.width;c.width=r.width*d;c.height=r.width*d;g.setTransform(d,0,0,d,0,0)}
  fit();const ro=new ResizeObserver(fit);ro.observe(c)
  const P=(la:number,lo:number,h=0)=>{const a=la*R,b=(lo-s.lon)*R,l=s.lat*R,k=1+h
   return{x:k*Math.cos(a)*Math.sin(b),y:k*(Math.cos(l)*Math.sin(a)-Math.sin(l)*Math.cos(a)*Math.cos(b)),z:k*(Math.sin(l)*Math.sin(a)+Math.cos(l)*Math.cos(a)*Math.cos(b))}}
  const vec=(la:number,lo:number)=>[Math.cos(la*R)*Math.cos(lo*R),Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R)]
 const mk=(a:{lat:number,lon:number},b:{lat:number,lon:number})=>{const va=vec(a.lat,a.lon),vb=vec(b.lat,b.lon),om=Math.acos(Math.min(1,va[0]*vb[0]+va[1]*vb[1]+va[2]*vb[2]));return(f:number)=>{const k1=Math.sin((1-f)*om)/Math.sin(om),k2=Math.sin(f*om)/Math.sin(om),v=va.map((x,i)=>k1*x+k2*vb[i]);return P(Math.asin(v[2])/R,Math.atan2(v[1],v[0])/R,0.28*Math.sin(Math.PI*f))}}
 const ARCS=[[2,1],[1,0],[0,2],[1,3],[2,4]].map(([i,j])=>mk(LOCATIONS[i],LOCATIONS[j]))
 const draw=()=>{
   t+=1;const r=w*0.43,cx=w/2,cy=w/2,X=(p:{x:number})=>cx+p.x*r,Y=(p:{y:number})=>cy-p.y*r
   g.clearRect(0,0,w,w)
   const halo=g.createRadialGradient(cx,cy,r*0.9,cx,cy,r*1.16);halo.addColorStop(0,'rgba(100,133,255,.18)');halo.addColorStop(1,'rgba(100,133,255,0)')
   g.fillStyle=halo;g.beginPath();g.arc(cx,cy,r*1.16,0,7);g.fill()
   const body=g.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);body.addColorStop(0,'#ffffff');body.addColorStop(1,'#E3ECFA')
   g.fillStyle=body;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle='rgba(23,105,170,.35)';g.lineWidth=1;g.stroke()
   g.fillStyle='rgba(23,105,170,.62)'
   for(let i=0;i<LAND.length;i+=2){const p=P(LAND[i],LAND[i+1]);if(p.z>0.02){g.beginPath();g.arc(X(p),Y(p),.8+p.z*1.1,0,7);g.fill()}}
   g.strokeStyle='rgba(23,105,170,.12)'
   for(let la=-60;la<=60;la+=30){g.beginPath();let on=false;for(let lo=-180;lo<=180;lo+=4){const p=P(la,lo);if(p.z>0){on?g.lineTo(X(p),Y(p)):g.moveTo(X(p),Y(p));on=true}else on=false}g.stroke()}
   for(let lo=-180;lo<180;lo+=30){g.beginPath();let on=false;for(let la=-90;la<=90;la+=4){const p=P(la,lo);if(p.z>0){on?g.lineTo(X(p),Y(p)):g.moveTo(X(p),Y(p));on=true}else on=false}g.stroke()}
   const gr=g.createLinearGradient(cx-r,cy,cx+r,cy);gr.addColorStop(0,'#6485FF');gr.addColorStop(1,'#9C7BFF')
   g.strokeStyle=gr;g.lineWidth=2;g.setLineDash([6,8]);g.lineDashOffset=-t*.6
   ARCS.forEach(arc=>{g.beginPath();let on=false;for(let i=0;i<=60;i++){const p=arc(i/60);if(p.z>0.05&&Math.hypot(p.x,p.y)<1.03){on?g.lineTo(X(p),Y(p)):g.moveTo(X(p),Y(p));on=true}else on=false}g.stroke()})
   g.setLineDash([])
   s.hit=[]
   LOCATIONS.forEach((l,i)=>{const p=P(l.lat,l.lon);if(p.z<0.08)return;const x=X(p),y=Y(p),sel=act.current===l.id;s.hit.push({id:l.id,x,y})
    const pulse=(t/60+i*.5)%1;g.strokeStyle=`rgba(91,141,239,${.5*(1-pulse)})`;g.lineWidth=1.5;g.beginPath();g.arc(x,y,6+pulse*16,0,7);g.stroke()
    g.fillStyle=i?'#fff':'#102B50';g.strokeStyle=i?'#9C7BFF':'#5B8DEF';g.lineWidth=2.5;g.beginPath();g.arc(x,y,sel?8:5.5,0,7);g.fill();g.stroke()
    })
   if(!s.drag){const a=LOCATIONS.find(l=>l.id===act.current)
    if(a){s.lon+=(((a.lon-s.lon+540)%360)-180)*.06;s.lat+=(a.lat*.5+8-s.lat)*.06}else if(!reduce)s.lon+=.12}
   raf=requestAnimationFrame(draw)}
  draw()
  const dn=(e:PointerEvent)=>{s.drag=true;s.moved=0;s.x=e.clientX;s.y=e.clientY;c.setPointerCapture(e.pointerId)}
  const mv=(e:PointerEvent)=>{if(!s.drag)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;s.moved+=Math.abs(dx)+Math.abs(dy);s.lon-=dx*.4;s.lat=Math.max(-50,Math.min(60,s.lat+dy*.3));s.x=e.clientX;s.y=e.clientY}
  const up=(e:PointerEvent)=>{s.drag=false;if(s.moved<6){const b=c.getBoundingClientRect(),h=s.hit.find(k=>Math.hypot(k.x-(e.clientX-b.left),k.y-(e.clientY-b.top))<20);if(h)cb.current?.(h.id)}}
  c.addEventListener('pointerdown',dn);c.addEventListener('pointermove',mv);c.addEventListener('pointerup',up)
  return()=>{cancelAnimationFrame(raf);ro.disconnect();c.removeEventListener('pointerdown',dn);c.removeEventListener('pointermove',mv);c.removeEventListener('pointerup',up)}
 },[])
 return <canvas ref={ref} aria-hidden="true" className={`aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing ${className}`}/>
}
