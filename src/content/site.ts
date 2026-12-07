// Central content config. Unverified facts live here so they can be confirmed and updated in one place.
export const SITE={name:'QntmLogic',email:'hr@qntmlogic.com',phone:'+1 (214) 764 1897',hours:'Mon–Fri, 9am–6pm (time zone to be confirmed)',
 careersUrl:'https://qntmlogic.com/current-jobs/',url:process.env.NEXT_PUBLIC_SITE_URL||'https://qntmlogic.com',
 founded:'TBC', // Founding year to be confirmed (current site says both 2010 and 2022)
 social:[['LinkedIn','https://www.linkedin.com/company/qntmlogic-llc/'],['X','https://x.com/qntmlogic'],['Instagram','https://www.instagram.com/qntmlogic/'],['Facebook','https://www.facebook.com/profile.php?id=61566570733663']] as [string,string][]}
// Verified offices go here once the company confirms them. Nothing location-specific is shown on the site until then.
export const OFFICES:{name:string;role:string}[]=[]
// Hiring models and solutions that apply to BOTH divisions (p = proposed, pending company confirmation)
export const SERVICES=[
 {t:'Permanent Placement',d:'We help you hire the right person, at the right time, for a lasting role.',p:false},
 {t:'Contract Staffing',d:'Fill seasonal demand, cover absences or staff a project quickly.',p:false},
 {t:'Contract-to-Hire',d:'Work with a professional for a set period before making the hire permanent.',p:false},
 {t:'Executive Search',d:'Confidential search for senior leadership roles.',p:true},
 {t:'Recruitment Process Outsourcing',d:'Run part or all of your hiring process with a dedicated recruitment team.',p:true},
 {t:'Managed Services Programs',d:'One coordinated program for managing contingent workforce suppliers.',p:true},
 {t:'Technology Consulting',d:'Advice on teams, skills and delivery for technology initiatives.',p:true},
 {t:'Workforce Solutions',d:'Blended models of contract, permanent and project-based talent.',p:true}]
// Division sites. Category and role lists are DRAFTS for company review (only Healthcare is marked proposed).
export type Cat={t:string;d:string;roles:string[];p?:boolean}
export const DIVISIONS:Record<'it'|'nonit',{slug:string;name:string;short:string;tagline:string;headline:string;intro:string;cats:Cat[]}>={
 it:{slug:'it-staffing',name:'IT Staffing',short:'IT',tagline:'Technology talent, matched to how your team builds.',headline:'IT staffing, built around how technology teams work.',
  intro:'From product engineering to infrastructure and security, we recruit technology professionals for permanent, contract and contract-to-hire roles.',
  cats:[{t:'Software Development',d:'Engineers who build and maintain the products your business runs on.',roles:['Full-stack','Backend','Frontend','Mobile']},
   {t:'Data, Analytics & AI',d:'People who turn data into decisions and put models into production.',roles:['Data engineer','Data analyst','ML engineer','BI developer']},
   {t:'Cloud & DevOps',d:'Specialists who keep delivery fast and platforms reliable.',roles:['Cloud engineer','DevOps engineer','SRE','Platform engineer']},
   {t:'Cybersecurity',d:'Professionals who protect systems, data and compliance posture.',roles:['Security analyst','Security engineer','GRC specialist']},
   {t:'Quality & Test Engineering',d:'Testers and automation engineers who protect release quality.',roles:['QA analyst','Automation engineer','Performance tester']},
   {t:'Enterprise Applications',d:'Consultants and developers for business platforms and integrations.',roles:['ERP consultant','CRM developer','Integration specialist']},
   {t:'IT Infrastructure & Support',d:'Teams that run networks, systems and the service desk.',roles:['Network engineer','Systems administrator','Service desk']},
   {t:'Product & Project Delivery',d:'People who plan, coordinate and ship technology work.',roles:['Project manager','Scrum master','Business analyst','Product owner']}]},
 nonit:{slug:'non-it-staffing',name:'Non-IT Staffing',short:'Non-IT',tagline:'Professionals for every function that keeps a business moving.',headline:'Non-IT staffing for every function that keeps a business moving.',
  intro:'Finance, people, sales, operations, legal and more. We recruit business professionals for permanent, contract and contract-to-hire roles.',
  cats:[{t:'Finance & Accounting',d:'Professionals who manage the numbers behind the business.',roles:['Accountant','Financial analyst','Payroll specialist','Auditor']},
   {t:'Human Resources',d:'People who hire, develop and support your workforce.',roles:['HR generalist','Talent acquisition','Benefits administrator']},
   {t:'Sales & Marketing',d:'Revenue and brand professionals who grow the business.',roles:['Business development','Account executive','Marketing manager','Content specialist']},
   {t:'Operations & Supply Chain',d:'Planners and coordinators who keep goods and processes moving.',roles:['Operations manager','Procurement','Logistics coordinator']},
   {t:'Administration & Customer Support',d:'The front line of your organization.',roles:['Executive assistant','Office administrator','Customer service']},
   {t:'Legal & Compliance',d:'Legal and regulatory professionals matched to the work your team does.',roles:['Paralegal','Contracts specialist','Compliance analyst']},
   {t:'Engineering & Manufacturing',d:'Engineering and production roles for plants, labs and workshops.',roles:['Mechanical engineer','Electrical engineer','Quality engineer','Production supervisor']},
   {t:'Healthcare',d:'Healthcare administration and support professionals.',roles:['Healthcare administration','Clinical support'],p:true},
   {t:'Education',d:'Academic and administrative professionals.',roles:['Instructional designer','Academic administrator']}]}}
export const INDUSTRIES=[
 ['Information Technology','Software, data, cloud, security and infrastructure roles.'],
 ['Healthcare & Life Sciences','Clinical, research and healthcare operations roles.'],
 ['Legal & Compliance','Legal, regulatory and risk professionals.'],
 ['Banking & Financial Services','Finance, risk, operations and technology roles.'],
 ['Engineering & Manufacturing','Design, production and quality engineering roles.'],
 ['Aerospace','Specialist engineering and program roles.'],
 ['Supply Chain & Logistics','Planning, procurement and operations roles.'],
 ['Education','Academic, administrative and ed-tech roles.'],
 ['Sales & Marketing','Revenue, brand and growth roles.'],
 ['Human Resources','HR, talent and people-operations roles.']]
export const STEPS=[
 ['Understand business requirements','We start with your goals, team and timeline, not just a job title.'],
 ['Talent discovery','We search our network and the market for people who fit the role and the team.'],
 ['Screening & evaluation','A recruiter reviews skills, experience and motivation.'],
 ['Candidate presentation','You receive a focused shortlist with clear reasons for each match.'],
 ['Interview coordination','We schedule, prepare candidates and gather feedback quickly.'],
 ['Successful placement','Offer, onboarding support and follow-up after the start date.']]
export const AI_CAPS=['Talent discovery','Candidate matching','Workflow optimization','Skills analysis','Workforce insights','Process efficiency']
export const WHY=['Industry-focused recruitment','Flexible hiring models','Talent acquisition expertise','A human-centric approach','Responsive recruitment support','Technology-enabled processes','Client-focused delivery']

// ---- Social proof. ONLY add entries that are real and approved in writing by the person or company.
// division: 'it' | 'nonit' | 'both'. Each division site shows only its own entries (plus 'both'); the main site shows all.
export type Division='it'|'nonit'|'both'
export const TESTIMONIALS:{quote:string;name:string;role:string;kind:'Client'|'Candidate';division:Division}[]=[
 // {quote:'...',name:'Jane Doe',role:'HR Director, Company',kind:'Client',division:'it'},
]
export const PARTNERS:{name:string;logo?:string;division:Division}[]=[
 // {name:'Company',logo:'/partners/company.svg',division:'both'},  // put logo files in /public/partners
]
