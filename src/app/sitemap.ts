import {SITE} from '@/content/site'
export const dynamic='force-static'
export default function sitemap(){return['','/it-staffing/','/non-it-staffing/'].map(p=>({url:SITE.url+p,lastModified:new Date()}))}
