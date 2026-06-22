const { useState, useEffect } = React;

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────
const C = {
  navy:    '#0A2342',
  mid:     '#0E2A4D',
  panel:   '#143D6B',
  gold:    '#C8A840',
  goldL:   '#D9BC6A',
  bg:      '#FAFAF8',
  card:    '#FFFFFF',
  border:  '#E2DDD8',
  muted:   '#6B7B8F',
  text:    '#0A1828',
  green:   '#166534',
  greenBg: '#F0FDF4',
  greenBd: '#86EFAC',
  red:     '#991B1B',
  redBg:   '#FEF2F2',
  redBd:   '#FCA5A5',
  amber:   '#92400E',
  amberBg: '#FFFBEB',
  amberBd: '#FCD34D',
  blue:    '#1D4ED8',
  blueBg:  '#EFF6FF',
  blueBd:  '#BFDBFE',
};
const F = { h: '"Cormorant Garamond", Georgia, serif', b: '"DM Sans", system-ui, sans-serif' };
const SW = 240;

function useViewport() {
  const [w,setW] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  useEffect(()=>{
    const onResize = () => setW(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  },[]);
  const isMobile = w < 768;
  const isTablet = w >= 768 && w < 1024;
  return { width: w, isMobile, isTablet };
}

// ─── PREMIUM SVG ICONS ─────────────────────────────────────────────────────
function Icon({ name, size = 20, color = 'currentColor' }) {
  const s = { width: size, height: size, display: 'inline-block', verticalAlign: 'middle' };
  const paths = {
    clipboard:       <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></>,
    clipboardList:   <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 14l2 2 4-4"/><line x1="9" y1="12" x2="9.01" y2="12"/><line x1="13" y1="12" x2="15" y2="12"/></>,
    graduationCap:   <><path d="M22 10l-10-5L2 10l10 5 10-5z"/><path d="M6 12v5c0 2 4 3 8 3s8-1 8-3v-5"/></>,
    shield:          <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
    layoutDashboard: <><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></>,
    settings:        <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    calendar:        <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    calendarCheck:   <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 16l2 2 4-4"/></>,
    dollarSign:      <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>,
    checkCircle:     <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
    loader:          <><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></>,
    fileText:        <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>,
    fileUp:          <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="12 12 12 18"/><polyline points="9 15 12 12 15 15"/></>,
    check:           <><polyline points="20 6 9 17 4 12"/></>,
    x:               <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    xCircle:         <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>,
    alertTriangle:   <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    users:           <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    uploadCloud:     <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29"/></>,
    eye:             <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    send:            <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    arrowLeft:       <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
    arrowRight:      <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={s}>
      {paths[name] || null}
    </svg>
  );
}

// ─── MODULES ────────────────────────────────────────────────────────────────
const MODULES = [
  { code:'DATA6211', name:'Database (Introduction)' },
  { code:'ISEC6321', name:'Information Security' },
  { code:'PROG6221', name:'Programming 2A' },
  { code:'SAND6221', name:'System Analysis & Design' },
  { code:'DATA6222', name:'Database (Intermediate)' },
  { code:'HCIN6222', name:'Human Computer Interaction' },
  { code:'IPMA6212', name:'IT Project Management' },
  { code:'PROG6212', name:'Programming 2B' },
  { code:'PROG1111', name:'Programming 1' },
  { code:'NETW1111', name:'Networking Fundamentals' },
  { code:'MATH1111', name:'Mathematics for IT' },
];

const PRED_RESP = [
  { id:1, label:'Role Already Filled',      text:'Thank you for your application. The tutor position for the selected module(s) has already been filled for this intake. We encourage you to apply again in the next cycle.' },
  { id:2, label:'Does Not Meet Standards',   text:'After reviewing your academic record, your application does not meet the required 75% threshold for the module(s) you selected. We encourage you to reapply once you have achieved the required academic standing.' },
  { id:3, label:'Application Incomplete',    text:'Your application could not be processed as required documentation appears to be incomplete. Please resubmit with a complete and verified Academic Statement of Results.' },
  { id:4, label:'Congratulations — Approved',text:'Congratulations! Your application to join the Rosebank Tutoring Programme has been approved. You will receive onboarding information within 2–3 business days. Welcome to the team.' },
];

// ─── DEMO DATA ───────────────────────────────────────────────────────────────
const DEMO_APPS = [
  {
    id:'app_001', name:'Dylan Lluigi Di-Caprio Gorrah',
    email:'dylan.gorrah@student.rosebank.ac.za', studentNumber:'ST10398445',
    programme:'Diploma in IT — Software Development',
    appliedModules:['ISEC6321','PROG6221','DATA6222','HCIN6222'],
    reportModules:[
      {code:'DATA6211',mark:17,result:'F'},  {code:'ISEC6321',mark:85,result:'PD'},
      {code:'PROG6221',mark:77,result:'PD'}, {code:'SAND6221',mark:76,result:'PD'},
      {code:'DATA6222',mark:81,result:'PD'}, {code:'HCIN6222',mark:92,result:'PD'},
      {code:'IPMA6212',mark:70,result:'P'},  {code:'PROG6212',mark:76,result:'PD'},
    ],
    submittedAt:'2026-05-01', status:'pending', backgroundChecked:false, responseMessage:'', processedAt:null,
  },
  {
    id:'app_002', name:'Achuma Welemtsha',
    email:'achuma.w@student.rosebank.ac.za', studentNumber:'ST10312345',
    programme:'Diploma in IT — Software Development',
    appliedModules:['PROG1111','MATH1111'],
    reportModules:[
      {code:'PROG1111',mark:82,result:'PD'}, {code:'MATH1111',mark:78,result:'PD'},
      {code:'NETW1111',mark:79,result:'PD'},
    ],
    submittedAt:'2026-04-28', status:'under_review', backgroundChecked:true, responseMessage:'', processedAt:null,
  },
  {
    id:'app_004', name:'Thandeka Mokoena',
    email:'thandeka.m@student.rosebank.ac.za', studentNumber:'ST10401872',
    programme:'Diploma in IT — Software Development',
    appliedModules:['DATA6211','IPMA6212'],
    reportModules:[
      {code:'DATA6211',mark:58,result:'P'},  {code:'IPMA6212',mark:62,result:'P'},
      {code:'PROG1111',mark:71,result:'P'},   {code:'NETW1111',mark:65,result:'P'},
    ],
    submittedAt:'2026-05-03', status:'pending', backgroundChecked:false, responseMessage:'', processedAt:null,
  },
  {
    id:'app_003', name:'Sipho Ndlovu',
    email:'sipho.n@student.rosebank.ac.za', studentNumber:'ST10289761',
    programme:'Diploma in IT — Software Development',
    appliedModules:['NETW1111','PROG1111'],
    reportModules:[
      {code:'NETW1111',mark:91,result:'PD'}, {code:'PROG1111',mark:88,result:'PD'},
    ],
    submittedAt:'2026-04-25', status:'approved', backgroundChecked:true,
    responseMessage:'Congratulations! Your application has been approved. Welcome to the Rosebank Tutoring Programme.',
    processedAt:'2026-04-30',
  },
];

const DEMO_TUTORS = [
  {
    id:'tutor_001', name:'Refiloe Matsau', studentNumber:'ST10312234',
    email:'refiloe.matsau@tutor.rosebank.ac.za', password:'refiloe123',
    modules:['PROG1111','NETW1111'], approvedAt:'2026-03-15',
    sessions:[
      {id:'s1',date:'2026-04-28',module:'PROG1111',students:8,confirmed:true},
      {id:'s2',date:'2026-05-02',module:'PROG1111',students:6,confirmed:true},
      {id:'s3',date:'2026-05-05',module:'NETW1111',students:10,confirmed:true},
      {id:'s4',date:'2026-05-09',module:'PROG1111',students:7,confirmed:false},
    ],
    attendanceDocs:[
      {id:'d1',name:'Attendance_April_Week4.pdf',uploadedAt:'2026-04-30',module:'PROG1111'},
      {id:'d2',name:'Attendance_May_Week1.pdf',  uploadedAt:'2026-05-06',module:'NETW1111'},
    ],
  },
  {
    id:'tutor_002', name:'Sipho Ndlovu', studentNumber:'ST10289761',
    email:'sipho.n@tutor.rosebank.ac.za', password:'sipho123',
    modules:['NETW1111','PROG1111'], approvedAt:'2026-04-30',
    sessions:[
      {id:'s5',date:'2026-05-07',module:'NETW1111',students:9,confirmed:true},
      {id:'s6',date:'2026-05-10',module:'PROG1111',students:5,confirmed:false},
    ],
    attendanceDocs:[
      {id:'d3',name:'Attendance_May_07.pdf',uploadedAt:'2026-05-08',module:'NETW1111'},
    ],
  },
];

const DEMO_SETTINGS = { ratePerSession:150, predefinedResponses:PRED_RESP };

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const mName = code => MODULES.find(m => m.code === code)?.name || code;
const fDate  = str  => str ? new Date(str).toLocaleDateString('en-ZA',{day:'numeric',month:'short',year:'numeric'}) : '—';

function autoFlag(app) {
  if (!app?.reportModules?.length) return null;
  for (const code of app.appliedModules) {
    const found = app.reportModules.find(m => m.code === code);
    if (!found || found.mark < 75) return 'fail';
  }
  return 'pass';
}

function sColor(status) {
  const m = {
    approved:    {bg:C.greenBg, color:C.green,  border:C.greenBd},
    rejected:    {bg:C.redBg,   color:C.red,    border:C.redBd},
    under_review:{bg:C.amberBg, color:C.amber,  border:C.amberBd},
    pending:     {bg:'#F1F5F9', color:'#475569', border:'#CBD5E1'},
  };
  return m[status] || m.pending;
}
const sLabel = s => ({approved:'Approved',rejected:'Rejected',under_review:'Under Review',pending:'Pending'}[s]||'Pending');

// ─── SHARED UI ───────────────────────────────────────────────────────────────
function Badge({color,bg,border,children}) {
  return <span style={{display:'inline-flex',alignItems:'center',gap:4,padding:'3px 10px',borderRadius:2,fontSize:11,fontWeight:600,letterSpacing:'0.06em',textTransform:'uppercase',background:bg,color,border:`1px solid ${border}`,fontFamily:F.b}}>{children}</span>;
}
function FlagBadge({flag}) {
  if (flag==='pass') return <Badge color={C.green} bg={C.greenBg} border={C.greenBd}>● Eligible</Badge>;
  if (flag==='fail') return <Badge color={C.red}   bg={C.redBg}   border={C.redBd}>● Ineligible</Badge>;
  return <Badge color={C.muted} bg='#F8F8F8' border={C.border}>Pending</Badge>;
}
function Btn({children,onClick,variant='primary',small,disabled,full,style:ex}) {
  const vs = {
    primary:{background:C.gold,color:C.navy,border:'none'},
    outline:{background:'transparent',color:C.text,border:`1.5px solid ${C.border}`},
    danger: {background:C.red,color:'#fff',border:'none'},
    ghost:  {background:'transparent',color:C.muted,border:'none'},
    dark:   {background:C.mid,color:C.gold,border:'none'},
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{display:'inline-flex',alignItems:'center',justifyContent:'center',gap:6,padding:small?'7px 14px':'10px 22px',borderRadius:2,fontSize:small?12:13,fontWeight:600,letterSpacing:'0.04em',cursor:disabled?'not-allowed':'pointer',opacity:disabled?0.5:1,transition:'all 0.15s',fontFamily:F.b,width:full?'100%':'auto',...vs[variant],...ex}}>
      {children}
    </button>
  );
}
function Card({children,style}) {
  return <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:2,padding:24,...style}}>{children}</div>;
}
function StatCard({icon,label,value,color}) {
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:2,padding:'20px 24px',borderLeft:`3px solid ${color||C.gold}`}}>
      <div style={{fontSize:24,marginBottom:6}}>{icon}</div>
      <div style={{fontSize:28,fontWeight:700,color:C.text,fontFamily:F.h}}>{value}</div>
      <div style={{fontSize:12,color:C.muted,fontFamily:F.b,marginTop:2}}>{label}</div>
    </div>
  );
}
function FInput({label,value,onChange,type='text',placeholder,required}) {
  return (
    <div style={{marginBottom:16}}>
      {label&&<label style={{display:'block',fontSize:11,fontWeight:600,letterSpacing:'0.06em',textTransform:'uppercase',color:C.muted,marginBottom:6,fontFamily:F.b}}>{label}{required?' *':''}</label>}
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{width:'100%',padding:'10px 12px',border:`1.5px solid ${C.border}`,borderRadius:2,fontSize:13,fontFamily:F.b,color:C.text,background:'#FAFAF8',outline:'none',boxSizing:'border-box'}}/>
    </div>
  );
}
function SecHead({title}) {
  return <div style={{fontSize:10,fontWeight:600,letterSpacing:'0.1em',textTransform:'uppercase',color:C.muted,marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${C.border}`,fontFamily:F.b}}>{title}</div>;
}

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
function MobileTopBar({title,onMenu,onLogout}) {
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 20px',background:C.card,borderBottom:`1px solid ${C.border}`}}>
      <button onClick={onMenu} style={{background:'none',border:'none',color:C.text,cursor:'pointer',padding:4}}><Icon name="layoutDashboard" size={22}/></button>
      <div style={{fontSize:14,fontWeight:600,color:C.text,fontFamily:F.h}}>{title}</div>
      <button onClick={onLogout} style={{background:'none',border:'none',color:C.muted,cursor:'pointer',padding:4,fontSize:11,fontFamily:F.b}}>Sign Out</button>
    </div>
  );
}
function Sidebar({items,active,onSelect,role,name,onLogout,isOpen,onClose,isMobile}) {
  if (isMobile) {
    return (
      <>
        {isOpen&&<div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.5)',zIndex:99}}/>}
        <div style={{width:SW,minHeight:'100vh',background:C.card,display:'flex',flexDirection:'column',position:'fixed',left:isOpen?0:-SW,top:0,bottom:0,zIndex:100,borderRight:`1px solid ${C.border}`,transition:'left 0.25s ease'}}>
          <div style={{padding:'20px',borderBottom:`1px solid ${C.border}`,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <img src="IMG/Rosebank+International+University.webp" alt="Rosebank" style={{height:32,objectFit:'contain',borderRadius:2}} />
            <button onClick={onClose} style={{background:'none',border:'none',color:C.muted,cursor:'pointer'}}><Icon name="x" size={20}/></button>
          </div>
          <nav style={{flex:1,padding:'12px 0'}}>
            {items.map(item=>(
              <button key={item.id} onClick={()=>{onSelect(item.id);onClose();}} style={{display:'flex',alignItems:'center',gap:10,width:'100%',padding:'12px 20px',background:active===item.id?'rgba(200,168,64,0.08)':'transparent',borderLeft:active===item.id?`2px solid ${C.gold}`:'2px solid transparent',border:'none',color:active===item.id?C.gold:C.muted,fontSize:14,fontFamily:F.b,fontWeight:500,cursor:'pointer',textAlign:'left'}}>
                <span style={{fontSize:18}}>{item.icon}</span>{item.label}
              </button>
            ))}
          </nav>
          <div style={{padding:'16px 20px',borderTop:`1px solid ${C.border}`}}>
            <div style={{fontSize:10,color:C.muted,fontFamily:F.b,marginBottom:2,letterSpacing:'0.08em',textTransform:'uppercase'}}>{role}</div>
            <div style={{fontSize:13,color:C.text,fontFamily:F.b,fontWeight:500,marginBottom:12}}>{name}</div>
            <button onClick={onLogout} style={{background:'transparent',color:C.muted,border:`1px solid ${C.border}`,borderRadius:2,padding:'8px 14px',fontSize:12,fontFamily:F.b,cursor:'pointer',width:'100%'}}>Sign Out</button>
          </div>
        </div>
      </>
    );
  }
  return (
    <div style={{width:SW,minHeight:'100vh',background:C.card,display:'flex',flexDirection:'column',position:'fixed',left:0,top:0,bottom:0,zIndex:100,borderRight:`1px solid ${C.border}`}}>
      <div style={{padding:'20px',borderBottom:`1px solid ${C.border}`}}>
        <img src="IMG/Rosebank+International+University.webp" alt="Rosebank" style={{height:40,objectFit:'contain',borderRadius:2}} />
      </div>
      <nav style={{flex:1,padding:'12px 0'}}>
        {items.map(item=>(
          <button key={item.id} onClick={()=>onSelect(item.id)} style={{display:'flex',alignItems:'center',gap:10,width:'100%',padding:'11px 20px',background:active===item.id?'rgba(200,168,64,0.08)':'transparent',borderLeft:active===item.id?`2px solid ${C.gold}`:'2px solid transparent',border:'none',color:active===item.id?C.gold:C.muted,fontSize:13,fontFamily:F.b,fontWeight:500,cursor:'pointer',textAlign:'left',transition:'all 0.15s'}}>
            <span style={{fontSize:16}}>{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>
      <div style={{padding:'16px 20px',borderTop:`1px solid ${C.border}`}}>
        <div style={{fontSize:10,color:C.muted,fontFamily:F.b,marginBottom:2,letterSpacing:'0.08em',textTransform:'uppercase'}}>{role}</div>
        <div style={{fontSize:13,color:C.text,fontFamily:F.b,fontWeight:500,marginBottom:12}}>{name}</div>
        <button onClick={onLogout} style={{background:'transparent',color:C.muted,border:`1px solid ${C.border}`,borderRadius:2,padding:'6px 14px',fontSize:11,fontFamily:F.b,cursor:'pointer'}}>Sign Out</button>
      </div>
    </div>
  );
}
function PW({children,isMobile}) {
  return <div style={{marginLeft:isMobile?0:SW,minHeight:'100vh',background:C.bg,padding:isMobile?20:36,fontFamily:F.b}}>{children}</div>;
}

// ─── LANDING ─────────────────────────────────────────────────────────────────
function Landing({onLogin}) {
  const {isMobile} = useViewport();
  const [modal,setModal]   = useState(null);
  const [mode,setMode]     = useState('login');
  const [email,setEmail]   = useState('');
  const [pass,setPass]     = useState('');
  const [err,setErr]       = useState('');
  const [rName,setRName]   = useState('');
  const [rEmail,setREmail] = useState('');
  const [rStu,setRStu]     = useState('');
  const [rPass,setRPass]   = useState('');

  const HINTS = {
    admin: {e:'admin@rosebank.ac.za',               p:'admin123',   hint:'admin@rosebank.ac.za / admin123'},
    tutor: {e:'refiloe.matsau@tutor.rosebank.ac.za', p:'refiloe123', hint:'refiloe.matsau@tutor... / refiloe123'},
  };

  const portals=[
    {id:'applicant',icon:<Icon name="clipboard" size={34} color={C.navy}/>,title:'Apply to Tutor',desc:'Upload results and apply to tutor the modules you excelled in.',accent:C.navy},
    {id:'tutor',    icon:<Icon name="graduationCap" size={34} color={C.navy}/>,title:'Tutor Portal',       desc:'Track sessions, upload attendance, and view earnings.',accent:C.gold},
    {id:'admin',    icon:<Icon name="shield" size={34} color={C.navy}/>,title:'Admin Portal',       desc:'Review applications, manage tutors, and configure settings.',accent:C.gold},
  ];

  const openModal=(id)=>{setModal(id);setMode(id==='applicant'?'register':'login');setErr('');setEmail('');setPass('');};

  return (
    <div style={{minHeight:'100vh',background:C.bg,fontFamily:F.b,position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 15% 60%,rgba(200,168,64,0.06) 0%,transparent 55%),radial-gradient(ellipse at 85% 20%,rgba(10,35,66,0.04) 0%,transparent 50%)',pointerEvents:'none'}}/>
      {/* Header */}
      <div style={{padding:isMobile?'16px 20px':'20px 52px',borderBottom:`1px solid ${C.border}`,display:'flex',alignItems:'center',background:C.card}}>
        <img src="IMG/Rosebank+International+University.webp" alt="Rosebank College TutorLink" style={{height:isMobile?36:48,objectFit:'contain',borderRadius:2}} />
      </div>
      {/* Hero */}
      <div style={{textAlign:'center',padding:isMobile?'48px 20px 40px':'88px 48px 64px'}}>
        <div style={{fontSize:10,letterSpacing:'0.22em',color:C.gold,textTransform:'uppercase',marginBottom:20,fontWeight:600}}>Rosebank International University College</div>
        <h1 style={{fontSize:isMobile?32:clamp(36,52),fontFamily:F.h,color:C.text,margin:'0 0 14px',lineHeight:1.1,fontWeight:600}}>TutorLink</h1>
        <p style={{fontSize:15,color:C.muted,maxWidth:500,margin:'0 auto',lineHeight:1.8,padding:isMobile?'0 12px':0}}>Tutor Management System — apply, verify, track, pay.</p>
      </div>
      {/* Portal cards */}
      <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'repeat(3,1fr)',gap:20,maxWidth:900,margin:'0 auto 80px',padding:isMobile?'0 20px':'0 48px'}}>
        {portals.map(p=>(
          <div key={p.id} onClick={()=>openModal(p.id)}
            style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:2,padding:30,cursor:'pointer',transition:'all 0.2s',borderTop:`3px solid ${p.accent}`,boxShadow:'0 2px 8px rgba(10,35,66,0.04)'}}
            onMouseEnter={e=>{e.currentTarget.style.background=C.bg;e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(10,35,66,0.08)';}}
            onMouseLeave={e=>{e.currentTarget.style.background=C.card;e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='0 2px 8px rgba(10,35,66,0.04)';}}>
            <div style={{fontSize:34,marginBottom:16,color:C.navy}}>{p.icon}</div>
            <h3 style={{fontSize:20,color:C.text,fontFamily:F.h,margin:'0 0 10px',fontWeight:600}}>{p.title}</h3>
            <p style={{fontSize:13,color:C.muted,margin:'0 0 22px',lineHeight:1.65}}>{p.desc}</p>
            <div style={{fontSize:12,color:p.accent,fontWeight:600,letterSpacing:'0.05em'}}>Enter Portal →</div>
          </div>
        ))}
      </div>
      {/* Modal */}
      {modal&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.72)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000}}>
          <div style={{background:C.card,borderRadius:2,width:isMobile?'calc(100% - 40px)':400,padding:isMobile?24:36,position:'relative',boxShadow:'0 20px 60px rgba(0,0,0,0.4)',maxHeight:isMobile?'90vh':'auto',overflowY:isMobile?'auto':'visible'}}>
            <button onClick={()=>setModal(null)} style={{position:'absolute',top:14,right:14,background:'none',border:'none',cursor:'pointer',color:C.muted}}><Icon name="x" size={18}/></button>
            <div style={{marginBottom:24}}>
              <div style={{fontSize:10,letterSpacing:'0.12em',textTransform:'uppercase',color:C.muted,marginBottom:4}}>{portals.find(p=>p.id===modal)?.title}</div>
              <h2 style={{fontSize:28,fontFamily:F.h,margin:0,color:C.text}}>{mode==='login'?'Sign In':'Create Account'}</h2>
            </div>
            {err&&<div style={{background:C.redBg,border:`1px solid ${C.redBd}`,borderRadius:2,padding:'10px 14px',fontSize:13,color:C.red,marginBottom:16}}>{err}</div>}
            {mode==='register'?(<>
              <FInput label="Full Name"     value={rName}  onChange={setRName}  placeholder="Your full name" required/>
              <FInput label="Email"         value={rEmail} onChange={setREmail} type="email" placeholder="you@student.rosebank.ac.za" required/>
              <FInput label="Student Number"value={rStu}   onChange={setRStu}   placeholder="ST10XXXXXX" required/>
              <FInput label="Password"      value={rPass}  onChange={setRPass}  type="password" required/>
              <Btn full onClick={()=>{if(!rName||!rEmail||!rStu||!rPass){setErr('Please complete all fields.');return;}onLogin('applicant',rEmail,rPass,setErr,{name:rName,studentNumber:rStu,password:rPass,isNew:true});}}>Create Account</Btn>
              {modal!=='applicant'&&<div style={{textAlign:'center',fontSize:12,color:C.muted,marginTop:12}}>Have an account? <button onClick={()=>{setMode('login');setErr('');}} style={{background:'none',border:'none',color:C.gold,cursor:'pointer',fontFamily:F.b,fontSize:12}}>Sign in</button></div>}
            </>):(<>
              <FInput label="Email"    value={email} onChange={setEmail} type="email" placeholder="your@email.com"/>
              <FInput label="Password" value={pass}  onChange={setPass}  type="password" placeholder="••••••••"/>
              <Btn full onClick={()=>onLogin(modal,email,pass,setErr)} style={{marginBottom:12}}>Sign In</Btn>
              <div style={{background:C.bg,borderRadius:2,padding:'10px 14px',marginBottom:modal==='applicant'?12:0}}>
                <div style={{fontSize:10,color:C.muted,marginBottom:4,fontWeight:600,letterSpacing:'0.06em'}}>DEMO CREDENTIALS</div>
                <div style={{fontSize:11,color:C.muted,marginBottom:8}}>{HINTS[modal]?.hint}</div>
                <button onClick={()=>{setEmail(HINTS[modal].e);setPass(HINTS[modal].p);}} style={{background:'none',border:`1px solid ${C.gold}`,color:C.gold,borderRadius:2,padding:'5px 12px',fontSize:11,cursor:'pointer',fontFamily:F.b}}>Auto-fill Demo</button>
              </div>
              {modal==='applicant'&&<div style={{textAlign:'center',fontSize:12,color:C.muted}}>New student? <button onClick={()=>{setMode('register');setErr('');}} style={{background:'none',border:'none',color:C.gold,cursor:'pointer',fontFamily:F.b,fontSize:12}}>Create an account</button></div>}
            </>)}
          </div>
        </div>
      )}
    </div>
  );
}
function clamp(min,val){return Math.max(min,val);}

// ─── APPLICANT PORTAL ────────────────────────────────────────────────────────
function ApplicantPortal({user,application,onSubmit,onReset,onLogout}) {
  const {isMobile} = useViewport();
  const [view,setView]         = useState(application?'status':'apply');
  const [step,setStep]         = useState(1);
  const [selMods,setSelMods]   = useState([]);
  const [uploaded,setUploaded] = useState(false);
  const [uploading,setUp]      = useState(false);
  const [done,setDone]         = useState(false);

  const toggleMod=code=>setSelMods(p=>p.includes(code)?p.filter(c=>c!==code):[...p,code]);
  const simUpload=()=>{setUp(true);setTimeout(()=>{setUp(false);setUploaded(true);},1400);};
  const submit=()=>{onSubmit({appliedModules:selMods});setDone(true);setView('status');};

  const app=application;
  const sc=app?sColor(app.status):null;

  return (
    <div style={{minHeight:'100vh',background:C.bg,fontFamily:F.b}}>
      {/* Top nav */}
      <div style={{background:C.card,padding:isMobile?'12px 16px':'16px 36px',display:'flex',alignItems:'center',justifyContent:'space-between',borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:'flex',alignItems:'center'}}>
          <img src="IMG/Rosebank+International+University.webp" alt="Rosebank" style={{height:isMobile?32:36,objectFit:'contain',borderRadius:2}} />
        </div>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <span style={{fontSize:13,color:C.muted,display:isMobile?'none':'inline'}}>{user.name}</span>
          <button onClick={onLogout} style={{background:'transparent',border:`1px solid ${C.border}`,color:C.muted,borderRadius:2,padding:'6px 14px',fontSize:11,cursor:'pointer',fontFamily:F.b}}>Sign Out</button>
          <button onClick={onReset} style={{background:'none',border:'none',color:'#CBD5E1',fontSize:10,cursor:'pointer',fontFamily:F.b,padding:0,letterSpacing:'0.04em'}} title="Clear demo data and restart">reset</button>
        </div>
      </div>

      <div style={{maxWidth:660,margin:'0 auto',padding:isMobile?'24px 16px':'44px 24px'}}>
        {/* Tabs */}
        <div style={{display:'flex',marginBottom:32,borderBottom:`1px solid ${C.border}`}}>
          {[{id:'apply',label:app?'Application':'Apply Now'},{id:'status',label:'Status',disabled:!app}].map(t=>(
            <button key={t.id} onClick={()=>!t.disabled&&setView(t.id)} style={{padding:'12px 24px',background:'none',border:'none',borderBottom:view===t.id?`2px solid ${C.gold}`:'2px solid transparent',color:view===t.id?C.text:C.muted,fontSize:13,fontWeight:view===t.id?600:400,cursor:t.disabled?'not-allowed':'pointer',opacity:t.disabled?0.38:1,fontFamily:F.b,marginBottom:-1}}>{t.label}</button>
          ))}
        </div>

        {/* ── APPLY VIEW ── */}
        {view==='apply'&&!app&&(<>
          <div style={{marginBottom:28}}>
            <h2 style={{fontSize:32,fontFamily:F.h,margin:'0 0 6px',color:C.text}}>Apply to Tutor</h2>
            <p style={{fontSize:14,color:C.muted,margin:0}}>Need <strong>75%+</strong> in any module you want to tutor.</p>
          </div>
          {/* Step indicator */}
          <div style={{display:'flex',marginBottom:32}}>
            {['Upload Results','Choose Modules','Confirm'].map((s,i)=>(
              <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',position:'relative'}}>
                <div style={{width:28,height:28,borderRadius:'50%',background:step>i+1?C.gold:step===i+1?C.navy:C.border,color:step>i+1?C.navy:step===i+1?C.gold:C.muted,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,border:step===i+1?`2px solid ${C.gold}`:'2px solid transparent',zIndex:1,position:'relative'}}>{step>i+1?<Icon name="check" size={12} color={C.navy}/>:i+1}</div>
                <div style={{fontSize:11,color:step===i+1?C.text:C.muted,marginTop:6,textAlign:'center',fontWeight:step===i+1?600:400}}>{s}</div>
                {i<2&&<div style={{position:'absolute',top:13,left:'50%',right:'-50%',height:1,background:C.border,zIndex:0}}/>}
              </div>
            ))}
          </div>

          {step===1&&(<Card>
            <h3 style={{fontFamily:F.h,fontSize:22,margin:'0 0 8px',color:C.text}}>Upload Results</h3>
            <p style={{fontSize:13,color:C.muted,margin:'0 0 24px',lineHeight:1.65}}>Your official Academic Statement of Results from Rosebank College.</p>
            <div style={{border:`2px dashed ${uploaded?C.gold:C.border}`,borderRadius:2,padding:'44px 24px',textAlign:'center',background:uploaded?'rgba(200,168,64,0.04)':C.bg,transition:'all 0.2s'}}>
              {uploaded?(<>
                <div style={{marginBottom:8}}><Icon name="checkCircle" size={36} color={C.green}/></div>
                <div style={{fontSize:14,fontWeight:600,color:C.text,marginBottom:4}}>Uploaded</div>
                <div style={{fontSize:12,color:C.muted}}>Academic_Statement_2025.pdf</div>
                <button onClick={()=>setUploaded(false)} style={{marginTop:12,background:'none',border:'none',color:C.muted,fontSize:12,cursor:'pointer',fontFamily:F.b}}>Re-upload</button>
              </>):uploading?(<>
                <div style={{marginBottom:8}}><Icon name="loader" size={36} color={C.gold}/></div>
                <div style={{fontSize:14,color:C.muted}}>Processing document...</div>
              </>):(<>
                <div style={{marginBottom:8}}><Icon name="fileUp" size={36} color={C.muted}/></div>
                <div style={{fontSize:14,fontWeight:600,color:C.text,marginBottom:4}}>Drop PDF here</div>
                <div style={{fontSize:12,color:C.muted,marginBottom:16}}>or click to browse</div>
                <Btn onClick={simUpload} variant="outline" small>Choose File</Btn>
              </>)}
            </div>
            <div style={{marginTop:24,display:'flex',justifyContent:'flex-end'}}>
              <Btn onClick={()=>setStep(2)} disabled={!uploaded}>Continue →</Btn>
            </div>
          </Card>)}

          {step===2&&(<Card>
            <h3 style={{fontFamily:F.h,fontSize:22,margin:'0 0 8px',color:C.text}}>Choose Modules</h3>
            <p style={{fontSize:13,color:C.muted,margin:'0 0 8px',lineHeight:1.65}}>Select modules you achieved <strong>75%+</strong> in.</p>
            <div style={{background:C.amberBg,border:`1px solid ${C.amberBd}`,borderRadius:2,padding:'10px 14px',fontSize:12,color:C.amber,marginBottom:20,display:'flex',gap:6,alignItems:'center'}}><Icon name="alertTriangle" size={14} color={C.amber}/> Your marks will be automatically verified against your uploaded report card.</div>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {MODULES.map(m=>(
                <div key={m.code} onClick={()=>toggleMod(m.code)} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 16px',border:`1.5px solid ${selMods.includes(m.code)?C.gold:C.border}`,borderRadius:2,cursor:'pointer',transition:'all 0.15s',background:selMods.includes(m.code)?'rgba(200,168,64,0.06)':C.card}}>
                  <div style={{width:18,height:18,borderRadius:2,border:`2px solid ${selMods.includes(m.code)?C.gold:C.border}`,background:selMods.includes(m.code)?C.gold:'transparent',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>{selMods.includes(m.code)?<Icon name="check" size={11} color={C.navy}/>:''}</div>
                  <div>
                    <div style={{fontSize:13,fontWeight:500,color:C.text}}>{m.name}</div>
                    <div style={{fontSize:11,color:C.muted}}>{m.code}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{marginTop:24,display:'flex',flexDirection:isMobile?'column':'row',gap:isMobile?10:0,justifyContent:'space-between'}}>
              <Btn onClick={()=>setStep(1)} variant="outline">← Back</Btn>
              <Btn onClick={()=>setStep(3)} disabled={selMods.length===0}>Continue ({selMods.length}) →</Btn>
            </div>
          </Card>)}

          {step===3&&(<Card>
            <h3 style={{fontFamily:F.h,fontSize:22,margin:'0 0 8px',color:C.text}}>Confirm & Submit</h3>
            <p style={{fontSize:13,color:C.muted,margin:'0 0 24px'}}>Review your application before submitting.</p>
            <SecHead title="Applicant Details"/>
            <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 1fr',gap:'8px 24px',fontSize:13,marginBottom:20}}>
              <div><span style={{color:C.muted}}>Name: </span>{user.name}</div>
              <div><span style={{color:C.muted}}>Email: </span>{user.email}</div>
              <div><span style={{color:C.muted}}>Student No: </span>{user.studentNumber}</div>
            </div>
            <SecHead title="Selected Modules"/>
            <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:20}}>
              {selMods.map(c=><span key={c} style={{padding:'5px 11px',background:C.bg,border:`1px solid ${C.border}`,borderRadius:2,fontSize:12}}><b>{c}</b> — {mName(c)}</span>)}
            </div>
            <SecHead title="Document"/>
            <div style={{fontSize:13,marginBottom:24,display:'flex',alignItems:'center',gap:6}}><Icon name="fileText" size={16} color={C.muted}/> Academic_Statement_2025.pdf <span style={{color:C.green,display:'inline-flex',alignItems:'center',gap:4}}><Icon name="check" size={12} color={C.green}/> Uploaded</span></div>
            <div style={{background:C.bg,borderRadius:2,padding:'12px 16px',fontSize:12,color:C.muted,marginBottom:24,lineHeight:1.6}}>All records must be authentic. Response in 2–3 business days.</div>
            <div style={{display:'flex',flexDirection:isMobile?'column':'row',gap:isMobile?10:0,justifyContent:'space-between'}}>
              <Btn onClick={()=>setStep(2)} variant="outline">← Back</Btn>
              <Btn onClick={submit}>Submit</Btn>
            </div>
          </Card>)}
        </>)}

        {/* ── STATUS VIEW ── */}
        {(view==='status')&&(<>
          <h2 style={{fontSize:32,fontFamily:F.h,margin:'0 0 24px',color:C.text}}>Status</h2>
          {done&&<div style={{background:C.greenBg,border:`1px solid ${C.greenBd}`,borderRadius:2,padding:'14px 18px',marginBottom:20,display:'flex',gap:10,alignItems:'flex-start'}}>
            <Icon name="checkCircle" size={20} color={C.green}/>
            <div><div style={{fontSize:14,fontWeight:600,color:C.green}}>Submitted</div><div style={{fontSize:13,color:'#166534',marginTop:3}}>Response in 2–3 business days.</div></div>
          </div>}
          {app&&(<>
            <Card style={{marginBottom:16}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:20}}>
                <div>
                  <div style={{fontSize:10,color:C.muted,letterSpacing:'0.08em',textTransform:'uppercase',marginBottom:3}}>Ref</div>
                  <div style={{fontSize:14,fontWeight:600,color:C.text}}>{app.id.toUpperCase()}</div>
                </div>
                <Badge {...sc}>{sLabel(app.status)}</Badge>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px 32px',fontSize:13,marginBottom:16}}>
                <div><span style={{color:C.muted}}>Submitted: </span>{fDate(app.submittedAt)}</div>
                <div><span style={{color:C.muted}}>Programme: </span>{app.programme}</div>
              </div>
              <div style={{fontSize:11,color:C.muted,letterSpacing:'0.08em',textTransform:'uppercase',marginBottom:8}}>Applied Modules</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
                {app.appliedModules.map(c=><span key={c} style={{padding:'4px 10px',background:C.bg,border:`1px solid ${C.border}`,borderRadius:2,fontSize:12}}>{c}</span>)}
              </div>
            </Card>
            <Card style={{marginBottom:16}}>
              <SecHead title="Application Progress"/>
              {[
                {label:'Application Submitted',done:true,date:fDate(app.submittedAt)},
                {label:'Academic Verification',done:app.status!=='pending'},
                {label:'Background Check',done:app.backgroundChecked},
                {label:'Final Decision',done:app.status==='approved'||app.status==='rejected',tag:app.status==='approved'?'Approved':app.status==='rejected'?'Not Approved':null,tagIcon:app.status==='approved'?'checkCircle':app.status==='rejected'?'xCircle':null,tagColor:app.status==='approved'?C.green:app.status==='rejected'?C.red:null},
              ].map((s,i)=>(
                <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start',marginBottom:i<3?14:0,paddingBottom:i<3?14:0,borderBottom:i<3?`1px solid ${C.border}`:'none'}}>
                  <div style={{width:20,height:20,borderRadius:'50%',background:s.done?C.gold:C.border,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1}}>{s.done?<Icon name="check" size={10} color={C.navy}/>:''}</div>
                  <div>
                    <div style={{fontSize:13,fontWeight:500,color:s.done?C.text:C.muted}}>{s.label}</div>
                    {s.date&&<div style={{fontSize:11,color:C.muted,marginTop:2}}>{s.date}</div>}
                    {s.tag&&<div style={{fontSize:12,marginTop:2,fontWeight:600,display:'inline-flex',alignItems:'center',gap:4,color:s.tagColor}}>{s.tagIcon&&<Icon name={s.tagIcon} size={12} color={s.tagColor}/>}{s.tag}</div>}
                  </div>
                </div>
              ))}
            </Card>
            {app.responseMessage&&<Card style={{borderLeft:`3px solid ${app.status==='approved'?C.gold:C.red}`}}>
              <SecHead title="Message from Admin"/>
              <p style={{fontSize:14,color:C.text,margin:0,lineHeight:1.75}}>{app.responseMessage}</p>
            </Card>}
          </>)}
        </>)}
      </div>
    </div>
  );
}

// ─── ADMIN PORTAL ─────────────────────────────────────────────────────────────
function AdminPortal({user,applications,tutors,settings,onUpdateApp,onAddTutor,onUpdateSettings,onLogout}) {
  const [view,setView]       = useState('dashboard');
  const [selApp,setSelApp]   = useState(null);
  const [selTutor,setSTutor] = useState(null);
  const [respType,setRType]  = useState('predefined');
  const [selPred,setSPred]   = useState('');
  const [custResp,setCResp]  = useState('');
  const [newRate,setNRate]   = useState(String(settings.ratePerSession));
  const [filter,setFilter]   = useState('all');

  const pending    = applications.filter(a=>a.status==='pending'||a.status==='under_review');
  const confirmed  = (t)=>t.sessions.filter(s=>s.confirmed).length;
  const totalSess  = tutors.reduce((s,t)=>s+confirmed(t),0);
  const totalPay   = tutors.reduce((s,t)=>s+confirmed(t)*settings.ratePerSession,0);
  const filtered   = filter==='all'?applications:applications.filter(a=>a.status===filter);

  const navItems=[
    {id:'dashboard',   icon:<Icon name="layoutDashboard" size={16}/>,label:'Dashboard'},
    {id:'applications',icon:<Icon name="clipboardList" size={16}/>,label:'Applications'},
    {id:'tutors',      icon:<Icon name="users" size={16}/>,label:'Tutors'},
    {id:'settings',    icon:<Icon name="settings" size={16}/>,label:'Settings'},
  ];

  const approve=()=>{
    const msg=respType==='predefined'?settings.predefinedResponses.find(r=>r.id.toString()===selPred)?.text||'Congratulations! Your application is approved. Welcome to the Rosebank Tutoring Programme.':custResp;
    onUpdateApp(selApp.id,{status:'approved',responseMessage:msg,processedAt:new Date().toISOString().split('T')[0]});
    onAddTutor(selApp);
    setSelApp(null);setView('applications');
  };
  const reject=()=>{
    const msg=respType==='predefined'?settings.predefinedResponses.find(r=>r.id.toString()===selPred)?.text||'Thank you for applying. Your application was unsuccessful at this time.':custResp;
    onUpdateApp(selApp.id,{status:'rejected',responseMessage:msg,processedAt:new Date().toISOString().split('T')[0]});
    setSelApp(null);setView('applications');
  };

  return (
    <div style={{display:'flex',minHeight:'100vh',fontFamily:F.b}}>
      <Sidebar items={navItems} active={view} onSelect={v=>{setView(v);setSelApp(null);setSTutor(null);}} role="Administrator" name={user.name} onLogout={onLogout}/>
      <PW>

        {/* ── DASHBOARD ── */}
        {view==='dashboard'&&(<>
          <div style={{marginBottom:28}}>
            <h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 4px',color:C.text}}>Dashboard</h1>
            <p style={{fontSize:13,color:C.muted,margin:0}}>Overview</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,marginBottom:32}}>
            <StatCard icon={<Icon name="clipboardList" size={24} color={C.amber}/>} label="Pending" value={pending.length}           color={C.amber}/>
            <StatCard icon={<Icon name="users" size={24} color={C.gold}/>} label="Tutors"        value={tutors.length}             color={C.gold}/>
            <StatCard icon={<Icon name="calendarCheck" size={24} color={C.navy}/>} label="Sessions"   value={totalSess}                 color={C.navy}/>
            <StatCard icon={<Icon name="dollarSign" size={24} color={C.green}/>} label="Outstanding"value={`R${totalPay.toLocaleString()}`} color={C.green}/>
          </div>
          <Card style={{padding:0,overflow:'hidden'}}>
            <div style={{padding:'14px 20px',borderBottom:`1px solid ${C.border}`,fontSize:10,fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:C.muted,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <span>Recent</span>
              <button onClick={()=>setView('applications')} style={{background:'none',border:'none',color:C.gold,fontSize:12,cursor:'pointer',fontFamily:F.b,fontWeight:600}}>View all →</button>
            </div>
            {applications.slice(0,5).map((app,i)=>{
              const flag=autoFlag(app);const sc=sColor(app.status);
              return (<div key={app.id} onClick={()=>{setSelApp(app);setView('app-detail');}} style={{display:'flex',alignItems:'center',gap:16,padding:'13px 20px',background:C.card,borderBottom:i<4?`1px solid ${C.border}`:'none',cursor:'pointer',transition:'background 0.12s'}} onMouseEnter={e=>e.currentTarget.style.background=C.bg} onMouseLeave={e=>e.currentTarget.style.background=C.card}>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:600,color:C.text}}>{app.name}</div>
                  <div style={{fontSize:11,color:C.muted}}>{app.studentNumber} · {app.appliedModules.join(', ')}</div>
                </div>
                <FlagBadge flag={flag}/>
                <Badge {...sc}>{sLabel(app.status)}</Badge>
                <span style={{color:C.muted,fontSize:12}}>›</span>
              </div>);
            })}
          </Card>
        </>)}

        {/* ── APPLICATIONS LIST ── */}
        {view==='applications'&&(<>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:24}}>
            <div>
              <h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 4px',color:C.text}}>Applications</h1>
              <p style={{fontSize:13,color:C.muted,margin:0}}>{applications.length} total</p>
            </div>
            <div style={{display:'flex',gap:6}}>
              {['all','pending','under_review','approved','rejected'].map(s=>(
                <button key={s} onClick={()=>setFilter(s)} style={{padding:'6px 13px',borderRadius:2,fontSize:11,fontWeight:600,border:`1.5px solid ${filter===s?C.gold:C.border}`,background:filter===s?C.gold:'transparent',color:filter===s?C.navy:C.muted,cursor:'pointer',fontFamily:F.b,textTransform:'capitalize'}}>
                  {s==='under_review'?'Under Review':s.charAt(0).toUpperCase()+s.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <Card style={{padding:0,overflow:'hidden'}}>
            <div style={{display:'grid',gridTemplateColumns:'2fr 1.2fr 1fr 1fr 1fr 1fr',padding:'10px 20px',background:C.bg,borderBottom:`1px solid ${C.border}`}}>
              {['Applicant','Student No.','Modules','Flag','Status','Submitted'].map(h=><div key={h} style={{fontSize:10,fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:C.muted}}>{h}</div>)}
            </div>
            {filtered.map((app,i)=>{
              const flag=autoFlag(app);const sc=sColor(app.status);
              return(<div key={app.id} onClick={()=>{setSelApp(app);setView('app-detail');setRType('predefined');setSPred('');setCResp('');}}
                style={{display:'grid',gridTemplateColumns:'2fr 1.2fr 1fr 1fr 1fr 1fr',padding:'13px 20px',borderBottom:i<filtered.length-1?`1px solid ${C.border}`:'none',cursor:'pointer',alignItems:'center',transition:'background 0.1s'}}
                onMouseEnter={e=>e.currentTarget.style.background=C.bg} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <div><div style={{fontSize:13,fontWeight:600,color:C.text}}>{app.name}</div><div style={{fontSize:11,color:C.muted}}>{app.email}</div></div>
                <div style={{fontSize:12,color:C.muted}}>{app.studentNumber}</div>
                <div style={{fontSize:12,color:C.muted}}>{app.appliedModules.length}</div>
                <FlagBadge flag={flag}/>
                <Badge {...sc}>{sLabel(app.status)}</Badge>
                <div style={{fontSize:12,color:C.muted}}>{fDate(app.submittedAt)}</div>
              </div>);
            })}
            {filtered.length===0&&<div style={{padding:'40px',textAlign:'center',color:C.muted,fontSize:13}}>No applications found</div>}
          </Card>
        </>)}

        {/* ── APPLICATION DETAIL ── */}
        {view==='app-detail'&&selApp&&(()=>{
          const app=selApp;const flag=autoFlag(app);const sc=sColor(app.status);
          return(<>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:24}}>
              <button onClick={()=>{setView('applications');setSelApp(null);}} style={{background:'none',border:'none',color:C.muted,cursor:'pointer',fontSize:13,fontFamily:F.b}}>← Back</button>
              <span style={{color:C.border}}>/</span>
              <span style={{fontSize:13,color:C.text}}>{app.name}</span>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 340px',gap:24}}>
              <div>
                {/* Info card */}
                <Card style={{marginBottom:20}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:18}}>
                    <div><h2 style={{fontSize:28,fontFamily:F.h,margin:'0 0 3px',color:C.text}}>{app.name}</h2><div style={{fontSize:13,color:C.muted}}>{app.email}</div></div>
                    <div style={{display:'flex',gap:8}}><FlagBadge flag={flag}/><Badge {...sc}>{sLabel(app.status)}</Badge></div>
                  </div>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px 24px',fontSize:13,marginBottom:16}}>
                    <div><span style={{color:C.muted}}>Student No: </span>{app.studentNumber}</div>
                    <div><span style={{color:C.muted}}>Submitted: </span>{fDate(app.submittedAt)}</div>
                    <div style={{gridColumn:'1/-1'}}><span style={{color:C.muted}}>Programme: </span>{app.programme}</div>
                  </div>
                  <SecHead title="Applied Modules"/>
                  <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
                    {app.appliedModules.map(c=><span key={c} style={{padding:'5px 11px',background:C.bg,border:`1px solid ${C.border}`,borderRadius:2,fontSize:12}}><b>{c}</b> — {mName(c)}</span>)}
                  </div>
                </Card>
                {/* Marks card */}
                <Card style={{marginBottom:20}}>
                  <SecHead title="Academic Record — 75%+ Required"/>
                  {app.reportModules.map((m,i)=>{
                    const applied=app.appliedModules.includes(m.code);
                    const pass=m.mark>=75;
                    return(<div key={m.code} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 0',borderBottom:i<app.reportModules.length-1?`1px solid ${C.border}`:'none'}}>
                      <div style={{flex:1}}>
                        <span style={{fontSize:13,color:applied?C.text:C.muted,fontWeight:applied?600:400}}>{m.code}</span>
                        <span style={{fontSize:12,color:C.muted,marginLeft:8}}>{mName(m.code)}</span>
                        {applied&&<span style={{fontSize:9,background:C.blueBg,color:C.blue,border:`1px solid ${C.blueBd}`,borderRadius:2,padding:'1px 6px',marginLeft:8,fontWeight:600,letterSpacing:'0.04em'}}>APPLIED</span>}
                      </div>
                      <div style={{width:130,display:'flex',alignItems:'center',gap:8}}>
                        <div style={{flex:1,height:5,background:C.border,borderRadius:99}}>
                          <div style={{width:`${m.mark}%`,height:'100%',background:m.mark>=75?C.green:m.mark>=50?C.amber:C.red,borderRadius:99}}/>
                        </div>
                        <span style={{fontSize:13,fontWeight:700,color:m.mark>=75?C.green:m.mark>=50?C.amber:C.red,minWidth:34,textAlign:'right'}}>{m.mark}%</span>
                      </div>
                      <div style={{fontSize:11,fontWeight:600,color:m.result==='PD'?C.green:m.result==='P'?C.amber:C.red,minWidth:22}}>{m.result}</div>
                      {applied&&<div style={{fontSize:16}}>{pass?<Icon name="checkCircle" size={16} color={C.green}/>:<Icon name="xCircle" size={16} color={C.red}/>}</div>}
                    </div>);
                  })}
                </Card>
                {/* BG check */}
                <Card>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <div><div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:2}}>Background Check</div><div style={{fontSize:12,color:C.muted}}>Mark complete when verified</div></div>
                    {app.backgroundChecked?<Badge color={C.green} bg={C.greenBg} border={C.greenBd}><Icon name="check" size={11} color={C.green}/> Done</Badge>:<Btn small onClick={()=>{onUpdateApp(app.id,{status:'under_review',backgroundChecked:true});setSelApp({...app,backgroundChecked:true,status:'under_review'});}}>Mark done</Btn>}
                  </div>
                </Card>
              </div>

              {/* Decision panel */}
              <div>
                <Card style={{position:'sticky',top:24}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:4}}>Decision Panel</div>
                  <div style={{fontSize:12,color:C.muted,marginBottom:16,paddingBottom:14,borderBottom:`1px solid ${C.border}`}}>
                    Academic flag: <strong style={{display:'inline-flex',alignItems:'center',gap:4}}>{flag==='pass'?<><Icon name="checkCircle" size={12} color={C.green}/> Eligible</>:<><Icon name="xCircle" size={12} color={C.red}/> Ineligible</>}</strong><br/>
                    Background: <strong style={{display:'inline-flex',alignItems:'center',gap:4}}>{app.backgroundChecked?<><Icon name="checkCircle" size={12} color={C.green}/> Complete</>:<><Icon name="loader" size={12} color={C.amber}/> Pending</>}</strong>
                  </div>
                  {app.status!=='approved'&&app.status!=='rejected'?(<>
                    <SecHead title="Response Message"/>
                    <div style={{display:'flex',gap:6,marginBottom:12}}>
                      {['predefined','custom'].map(t=><button key={t} onClick={()=>setRType(t)} style={{flex:1,padding:'8px',borderRadius:2,border:`1.5px solid ${respType===t?C.gold:C.border}`,background:respType===t?'rgba(200,168,64,0.08)':'transparent',fontSize:12,cursor:'pointer',fontFamily:F.b,color:C.text,textTransform:'capitalize'}}>{t}</button>)}
                    </div>
                    {respType==='predefined'?(
                      <div style={{display:'flex',flexDirection:'column',gap:6,marginBottom:16}}>
                        {settings.predefinedResponses.map(r=>(
                          <div key={r.id} onClick={()=>setSPred(r.id.toString())} style={{padding:'10px 12px',border:`1.5px solid ${selPred===r.id.toString()?C.gold:C.border}`,borderRadius:2,cursor:'pointer',transition:'all 0.15s',background:selPred===r.id.toString()?'rgba(200,168,64,0.06)':'transparent'}}>
                            <div style={{fontSize:12,fontWeight:600,color:C.text,marginBottom:2}}>{r.label}</div>
                            <div style={{fontSize:11,color:C.muted,lineHeight:1.5}}>{r.text.slice(0,90)}…</div>
                          </div>
                        ))}
                      </div>
                    ):(
                      <textarea value={custResp} onChange={e=>setCResp(e.target.value)} placeholder="Type a personal response…" style={{width:'100%',height:96,padding:'10px 12px',border:`1.5px solid ${C.border}`,borderRadius:2,fontSize:12,fontFamily:F.b,color:C.text,resize:'vertical',outline:'none',boxSizing:'border-box',marginBottom:16}}/>
                    )}
                    <div style={{display:'flex',gap:8}}>
                      <Btn onClick={approve} style={{flex:1}}><Icon name="check" size={14}/> Approve</Btn>
                      <Btn onClick={reject} variant="danger" style={{flex:1}}><Icon name="x" size={14}/> Reject</Btn>
                    </div>
                  </>):(
                    <div style={{padding:'16px',background:C.bg,borderRadius:2,textAlign:'center'}}>
                      <Badge {...sc}>{sLabel(app.status)}</Badge>
                      {app.processedAt&&<div style={{fontSize:12,color:C.muted,marginTop:8}}>Processed {fDate(app.processedAt)}</div>}
                      {app.responseMessage&&<p style={{fontSize:12,color:C.muted,marginTop:10,lineHeight:1.65,textAlign:'left'}}>{app.responseMessage}</p>}
                    </div>
                  )}
                </Card>
              </div>
            </div>
          </>);
        })()}

        {/* ── TUTORS LIST ── */}
        {view==='tutors'&&!selTutor&&(<>
          <div style={{marginBottom:24}}>
            <h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 4px',color:C.text}}>Tutors</h1>
            <p style={{fontSize:13,color:C.muted,margin:0}}>{tutors.length} active</p>
          </div>
          <Card style={{padding:0,overflow:'hidden'}}>
            <div style={{display:'grid',gridTemplateColumns:'2fr 1.5fr 1fr 1fr 1fr 1fr',padding:'10px 20px',background:C.bg,borderBottom:`1px solid ${C.border}`}}>
              {['Tutor','Modules','Sessions','Docs','Owed','Since'].map(h=><div key={h} style={{fontSize:10,fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:C.muted}}>{h}</div>)}
            </div>
            {tutors.map((t,i)=>{
              const conf=confirmed(t);const pay=conf*settings.ratePerSession;
              return(<div key={t.id} onClick={()=>setSTutor(t)} style={{display:'grid',gridTemplateColumns:'2fr 1.5fr 1fr 1fr 1fr 1fr',padding:'13px 20px',borderBottom:i<tutors.length-1?`1px solid ${C.border}`:'none',cursor:'pointer',alignItems:'center',transition:'background 0.1s'}} onMouseEnter={e=>e.currentTarget.style.background=C.bg} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <div><div style={{fontSize:13,fontWeight:600,color:C.text}}>{t.name}</div><div style={{fontSize:11,color:C.muted}}>{t.email}</div></div>
                <div style={{fontSize:12,color:C.muted}}>{t.modules.join(', ')}</div>
                <div style={{fontSize:13,fontWeight:600,color:C.text}}>{conf}</div>
                <div style={{fontSize:13,color:C.text}}>{t.attendanceDocs.length}</div>
                <div style={{fontSize:13,fontWeight:700,color:C.gold}}>R{pay}</div>
                <div style={{fontSize:12,color:C.muted}}>{fDate(t.approvedAt)}</div>
              </div>);
            })}
          </Card>
        </>)}

        {/* ── TUTOR DETAIL ── */}
        {view==='tutors'&&selTutor&&(()=>{
          const t=selTutor;const conf=t.sessions.filter(s=>s.confirmed);const total=conf.length*settings.ratePerSession;
          return(<>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:24}}>
              <button onClick={()=>setSTutor(null)} style={{background:'none',border:'none',color:C.muted,cursor:'pointer',fontSize:13,fontFamily:F.b}}>← Back</button>
              <span style={{color:C.border}}>/</span><span style={{fontSize:13,color:C.text}}>{t.name}</span>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 280px',gap:24}}>
              <div>
                <Card style={{marginBottom:20}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16}}>
                    <div><h2 style={{fontSize:26,fontFamily:F.h,margin:'0 0 3px',color:C.text}}>{t.name}</h2><div style={{fontSize:13,color:C.muted}}>{t.studentNumber} · {t.email}</div></div>
                    <Badge color={C.green} bg={C.greenBg} border={C.greenBd}>Active</Badge>
                  </div>
                  <div style={{display:'flex',gap:6}}>{t.modules.map(c=><span key={c} style={{padding:'4px 10px',background:C.bg,border:`1px solid ${C.border}`,borderRadius:2,fontSize:12}}>{c} — {mName(c)}</span>)}</div>
                </Card>
                <Card style={{padding:0,overflow:'hidden',marginBottom:20}}>
                  <div style={{padding:'10px 16px',background:C.bg,borderBottom:`1px solid ${C.border}`,fontSize:10,fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:C.muted}}>Sessions</div>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1.5fr 1fr 1fr',padding:'8px 16px',background:C.bg,borderBottom:`1px solid ${C.border}`}}>
                    {['Date','Module','Students','Status'].map(h=><div key={h} style={{fontSize:10,fontWeight:600,letterSpacing:'0.06em',textTransform:'uppercase',color:C.muted}}>{h}</div>)}
                  </div>
                  {t.sessions.map((s,i)=>(<div key={s.id} style={{display:'grid',gridTemplateColumns:'1fr 1.5fr 1fr 1fr',padding:'10px 16px',borderBottom:i<t.sessions.length-1?`1px solid ${C.border}`:'none',alignItems:'center'}}>
                    <div style={{fontSize:13,color:C.text}}>{fDate(s.date)}</div>
                    <div style={{fontSize:12,color:C.muted}}>{mName(s.module)}</div>
                    <div style={{fontSize:13,color:C.text}}>{s.students}</div>
                    <Badge {...(s.confirmed?{color:C.green,bg:C.greenBg,border:C.greenBd}:{color:C.amber,bg:C.amberBg,border:C.amberBd})}>{s.confirmed?'Confirmed':'Pending'}</Badge>
                  </div>))}
                </Card>
                <div style={{marginBottom:8}}><SecHead title="Attendance Documents"/></div>
                {t.attendanceDocs.map(d=><div key={d.id} style={{display:'flex',alignItems:'center',gap:12,padding:'11px 16px',background:C.card,border:`1px solid ${C.border}`,borderRadius:2,marginBottom:8}}>
                  <Icon name="fileText" size={20} color={C.muted}/>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:C.text}}>{d.name}</div><div style={{fontSize:11,color:C.muted}}>{d.module} · Uploaded {fDate(d.uploadedAt)}</div></div>
                  <Btn variant="outline" small>View</Btn>
                </div>)}
              </div>
              <div>
                <Card style={{marginBottom:14}}>
                  <SecHead title="Pay Summary"/>
                  <div style={{fontSize:38,fontFamily:F.h,color:C.gold,marginBottom:4}}>R{total}</div>
                  <div style={{fontSize:12,color:C.muted,marginBottom:16,paddingBottom:14,borderBottom:`1px solid ${C.border}`}}>{conf.length} confirmed sessions @ R{settings.ratePerSession}/session</div>
                  {[['Sessions',t.sessions.length,''],['Confirmed',conf.length,C.green],['Pending',t.sessions.filter(s=>!s.confirmed).length,C.amber],['Rate',`R${settings.ratePerSession}`,'']].map(([k,v,c])=>(
                    <div key={k} style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:6}}>
                      <span style={{color:C.muted}}>{k}</span><span style={{fontWeight:600,color:c||C.text}}>{v}</span>
                    </div>
                  ))}
                </Card>
                <Btn full style={{marginBottom:8}}>Mark paid</Btn>
                <Btn full variant="outline">Export</Btn>
              </div>
            </div>
          </>);
        })()}

        {/* ── SETTINGS ── */}
        {view==='settings'&&(<>
          <div style={{marginBottom:28}}>
            <h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 4px',color:C.text}}>Settings</h1>
            <p style={{fontSize:13,color:C.muted,margin:0}}>Configuration</p>
          </div>
          <div style={{maxWidth:620}}>
            <Card style={{marginBottom:20}}>
              <SecHead title="Session Rate"/>
              <div style={{display:'flex',gap:12,alignItems:'flex-end'}}>
                <div style={{flex:1}}><FInput label="Rate Per Session (ZAR)" value={newRate} onChange={setNRate} type="number"/></div>
                <div style={{marginBottom:16}}><Btn onClick={()=>onUpdateSettings({ratePerSession:parseFloat(newRate)||150})}>Save</Btn></div>
              </div>
              <div style={{fontSize:12,color:C.muted}}>Current: <strong>R{settings.ratePerSession}</strong> per confirmed session</div>
            </Card>
            <Card>
              <SecHead title="Response Templates"/>
              {settings.predefinedResponses.map(r=>(
                <div key={r.id} style={{padding:'14px 16px',background:C.bg,border:`1px solid ${C.border}`,borderRadius:2,marginBottom:8}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:4}}>{r.label}</div>
                  <div style={{fontSize:12,color:C.muted,lineHeight:1.65}}>{r.text}</div>
                </div>
              ))}
            </Card>
          </div>
        </>)}

      </PW>
    </div>
  );
}

// ─── TUTOR PORTAL ─────────────────────────────────────────────────────────────
function TutorPortal({user,tutor,settings,onLogout}) {
  const [view,setView]     = useState('dashboard');
  const [docs,setDocs]     = useState(tutor.attendanceDocs);
  const [upMod,setUpMod]   = useState('');
  const [uping,setUping]   = useState(false);
  const [upDone,setUpDone] = useState(false);

  const conf    = tutor.sessions.filter(s=>s.confirmed);
  const pend    = tutor.sessions.filter(s=>!s.confirmed);
  const total   = conf.length*settings.ratePerSession;

  const navItems=[
    {id:'dashboard', icon:<Icon name="layoutDashboard" size={16}/>,label:'Dashboard'},
    {id:'sessions',  icon:<Icon name="calendar" size={16}/>,label:'Sessions'},
    {id:'attendance',icon:<Icon name="fileText" size={16}/>,label:'Attendance'},
    {id:'pay',       icon:<Icon name="dollarSign" size={16}/>,label:'Pay & Earnings'},
  ];

  const doUpload=()=>{
    if(!upMod)return;
    setUping(true);
    setTimeout(()=>{
      setDocs(p=>[...p,{id:'d_'+Date.now(),name:`Attendance_${upMod}_${new Date().toLocaleDateString('en-ZA').replace(/\//g,'_')}.pdf`,uploadedAt:new Date().toISOString().split('T')[0],module:upMod}]);
      setUping(false);setUpDone(true);setUpMod('');
      setTimeout(()=>setUpDone(false),3200);
    },1400);
  };

  return (
    <div style={{display:'flex',minHeight:'100vh',fontFamily:F.b}}>
      <Sidebar items={navItems} active={view} onSelect={setView} role="Tutor" name={tutor.name} onLogout={onLogout}/>
      <PW>

        {/* ── DASHBOARD ── */}
        {view==='dashboard'&&(<>
          <div style={{marginBottom:28}}>
            <div style={{fontSize:10,color:C.muted,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:4}}>Welcome back</div>
            <h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 8px',color:C.text}}>{tutor.name}</h1>
            <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
              {tutor.modules.map(c=><span key={c} style={{padding:'4px 11px',background:'rgba(200,168,64,0.1)',border:'1px solid rgba(200,168,64,0.3)',borderRadius:2,fontSize:11,color:C.gold,fontWeight:600}}>{mName(c)}</span>)}
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginBottom:32}}>
            <StatCard icon={<Icon name="calendar" size={24} color={C.navy}/>} label="Sessions"     value={tutor.sessions.length} color={C.navy}/>
            <StatCard icon={<Icon name="checkCircle" size={24} color={C.green}/>} label="Confirmed" value={conf.length}            color={C.green}/>
            <StatCard icon={<Icon name="dollarSign" size={24} color={C.gold}/>} label="Earned"       value={`R${total}`}            color={C.gold}/>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
            <div>
              <SecHead title="Pending"/>
              {pend.length===0?<div style={{fontSize:13,color:C.muted}}>No pending sessions</div>:pend.map(s=>(
                <div key={s.id} style={{padding:'12px 16px',background:C.card,border:`1px solid ${C.border}`,borderRadius:2,borderLeft:`3px solid ${C.amber}`,marginBottom:8}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.text}}>{mName(s.module)}</div>
                  <div style={{fontSize:12,color:C.muted,marginTop:3}}>{fDate(s.date)} · {s.students} students</div>
                  <Badge color={C.amber} bg={C.amberBg} border={C.amberBd} style={{marginTop:6}}>Pending</Badge>
                </div>
              ))}
            </div>
            <div>
              <SecHead title="Recent"/>
              {conf.slice(-4).reverse().map((s,i)=>(
                <div key={s.id} style={{display:'flex',gap:12,alignItems:'center',padding:'10px 0',borderBottom:i<Math.min(conf.length,4)-1?`1px solid ${C.border}`:'none'}}>
                  <div style={{width:8,height:8,borderRadius:'50%',background:C.green,flexShrink:0}}/>
                  <div style={{flex:1,fontSize:13,color:C.text}}>{mName(s.module)}</div>
                  <div style={{fontSize:12,color:C.muted}}>{fDate(s.date)}</div>
                </div>
              ))}
            </div>
          </div>
        </>)}

        {/* ── SESSIONS ── */}
        {view==='sessions'&&(<>
          <div style={{marginBottom:24}}><h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 4px',color:C.text}}>Sessions</h1></div>
          <Card style={{padding:0,overflow:'hidden'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 2fr 1fr 1fr',padding:'10px 20px',background:C.bg,borderBottom:`1px solid ${C.border}`}}>
              {['Date','Module','Students','Status'].map(h=><div key={h} style={{fontSize:10,fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:C.muted}}>{h}</div>)}
            </div>
            {tutor.sessions.map((s,i)=>(
              <div key={s.id} style={{display:'grid',gridTemplateColumns:'1fr 2fr 1fr 1fr',padding:'13px 20px',borderBottom:i<tutor.sessions.length-1?`1px solid ${C.border}`:'none',alignItems:'center'}}>
                <div style={{fontSize:13,color:C.text}}>{fDate(s.date)}</div>
                <div><div style={{fontSize:13,fontWeight:500,color:C.text}}>{mName(s.module)}</div><div style={{fontSize:11,color:C.muted}}>{s.module}</div></div>
                <div style={{fontSize:13,color:C.text}}>{s.students}</div>
                <Badge {...(s.confirmed?{color:C.green,bg:C.greenBg,border:C.greenBd}:{color:C.amber,bg:C.amberBg,border:C.amberBd})}>{s.confirmed?'Confirmed':'Pending'}</Badge>
              </div>
            ))}
          </Card>
        </>)}

        {/* ── ATTENDANCE ── */}
        {view==='attendance'&&(<>
          <div style={{marginBottom:24}}>
            <h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 4px',color:C.text}}>Attendance</h1>
            <p style={{fontSize:13,color:C.muted,margin:0}}>Upload signed registers per session</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
            <Card>
              <h3 style={{fontFamily:F.h,fontSize:22,margin:'0 0 18px',color:C.text}}>Upload</h3>
              <div style={{marginBottom:16}}>
                <label style={{display:'block',fontSize:11,fontWeight:600,letterSpacing:'0.06em',textTransform:'uppercase',color:C.muted,marginBottom:6}}>Module *</label>
                <select value={upMod} onChange={e=>setUpMod(e.target.value)} style={{width:'100%',padding:'10px 12px',border:`1.5px solid ${C.border}`,borderRadius:2,fontSize:13,fontFamily:F.b,color:C.text,background:'#FAFAF8',outline:'none',boxSizing:'border-box'}}>
                  <option value="">Select module…</option>
                  {tutor.modules.map(c=><option key={c} value={c}>{c} — {mName(c)}</option>)}
                </select>
              </div>
              <div style={{border:`2px dashed ${C.border}`,borderRadius:2,padding:'36px 16px',textAlign:'center',background:C.bg,marginBottom:16}}>
                <div style={{marginBottom:8}}><Icon name="uploadCloud" size={30} color={C.muted}/></div>
                <div style={{fontSize:13,color:C.text,fontWeight:500,marginBottom:3}}>Drop PDF here or click to browse</div>
                <div style={{fontSize:11,color:C.muted}}>Signed register required</div>
              </div>
              {upDone&&<div style={{background:C.greenBg,border:`1px solid ${C.greenBd}`,borderRadius:2,padding:'10px 14px',marginBottom:12,fontSize:13,color:C.green,display:'flex',alignItems:'center',gap:6}}><Icon name="checkCircle" size={14} color={C.green}/> Uploaded</div>}
              <Btn full onClick={doUpload} disabled={!upMod||uping}>{uping?'Uploading…':'Upload'}</Btn>
            </Card>
            <div>
              <SecHead title={`Documents (${docs.length})`}/>
              {docs.map(d=>(
                <div key={d.id} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 16px',background:C.card,border:`1px solid ${C.border}`,borderRadius:2,marginBottom:8}}>
                  <Icon name="fileText" size={20} color={C.muted}/>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:C.text}}>{d.name}</div><div style={{fontSize:11,color:C.muted}}>{d.module} · {fDate(d.uploadedAt)}</div></div>
                </div>
              ))}
              {docs.length===0&&<div style={{fontSize:13,color:C.muted}}>No documents yet</div>}
            </div>
          </div>
        </>)}

        {/* ── PAY ── */}
        {view==='pay'&&(<>
          <div style={{marginBottom:24}}><h1 style={{fontSize:36,fontFamily:F.h,margin:'0 0 4px',color:C.text}}>Earnings</h1></div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 280px',gap:24}}>
            <Card style={{padding:0,overflow:'hidden'}}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1.5fr 1fr 1fr 1fr',padding:'10px 20px',background:C.bg,borderBottom:`1px solid ${C.border}`}}>
                {['Date','Module','Students','Rate','Amount'].map(h=><div key={h} style={{fontSize:10,fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',color:C.muted}}>{h}</div>)}
              </div>
              {conf.map((s,i)=>(
                <div key={s.id} style={{display:'grid',gridTemplateColumns:'1fr 1.5fr 1fr 1fr 1fr',padding:'12px 20px',borderBottom:i<conf.length-1?`1px solid ${C.border}`:'none',alignItems:'center'}}>
                  <div style={{fontSize:13,color:C.text}}>{fDate(s.date)}</div>
                  <div style={{fontSize:12,color:C.text}}>{mName(s.module)}</div>
                  <div style={{fontSize:13,color:C.text}}>{s.students}</div>
                  <div style={{fontSize:13,color:C.muted}}>R{settings.ratePerSession}</div>
                  <div style={{fontSize:13,fontWeight:700,color:C.green}}>R{settings.ratePerSession}</div>
                </div>
              ))}
              <div style={{display:'grid',gridTemplateColumns:'1fr 1.5fr 1fr 1fr 1fr',padding:'13px 20px',background:C.bg,borderTop:`2px solid ${C.border}`}}>
                <div style={{gridColumn:'1/5',fontSize:13,fontWeight:600,color:C.text}}>Total ({conf.length} sessions)</div>
                <div style={{fontSize:16,fontWeight:700,color:C.gold}}>R{total}</div>
              </div>
            </Card>
            <div>
              <Card style={{marginBottom:14}}>
                <SecHead title="Summary"/>
                <div style={{fontSize:48,fontFamily:F.h,color:C.gold,lineHeight:1,marginBottom:4}}>R{total}</div>
                <div style={{fontSize:12,color:C.muted,marginBottom:16,paddingBottom:14,borderBottom:`1px solid ${C.border}`}}>{conf.length} confirmed sessions</div>
                {[['Rate',`R${settings.ratePerSession}`,''],['Pending',`R${pend.length*settings.ratePerSession}`,C.amber],['Projected',`R${tutor.sessions.length*settings.ratePerSession}`,C.gold]].map(([k,v,c])=>(
                  <div key={k} style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:7}}>
                    <span style={{color:C.muted}}>{k}</span><span style={{fontWeight:600,color:c||C.text}}>{v}</span>
                  </div>
                ))}
              </Card>
              <Btn full>Request</Btn>
            </div>
          </div>
        </>)}

      </PW>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
function App() {
  const [portal,setPortal]   = useState('landing');
  const [user,setUser]       = useState(null);
  const [apps,setApps]       = useState(DEMO_APPS);
  const [tutors,setTutors]   = useState(DEMO_TUTORS);
  const [settings,setSettings] = useState(DEMO_SETTINGS);
  const [newUsers,setNUsers] = useState([]);

  useEffect(()=>{
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap';
    document.head.appendChild(link);
    return()=>document.head.removeChild(link);
  },[]);

  const KNOWN_APPS=[
    {email:'dylan.gorrah@student.rosebank.ac.za',password:'dylan123',name:'Dylan Lluigi Di-Caprio Gorrah',studentNumber:'ST10398445',programme:'Diploma in IT — Software Development'},
    {email:'achuma.w@student.rosebank.ac.za',     password:'achuma123',name:'Achuma Welemtsha',            studentNumber:'ST10312345',programme:'Diploma in IT — Software Development'},
    {email:'sipho.n@student.rosebank.ac.za',       password:'sipho123', name:'Sipho Ndlovu',               studentNumber:'ST10289761',programme:'Diploma in IT — Software Development'},
  ];

  const handleLogin=(role,email,password,onError,regData=null)=>{
    if(role==='admin'){
      if(email==='admin@rosebank.ac.za'&&password==='admin123'){setUser({id:'admin_001',role:'admin',name:'Admin'});setPortal('admin');}
      else onError('Invalid admin credentials.');
      return;
    }
    if(role==='tutor'){
      const t=tutors.find(t=>t.email===email&&t.password===password);
      if(t){setUser({...t,role:'tutor'});setPortal('tutor');}
      else onError('Invalid tutor credentials. Try: refiloe.matsau@tutor... / refiloe123');
      return;
    }
    if(role==='applicant'){
      if(regData){
        const nu={id:'u_'+Date.now(),role:'applicant',name:regData.name,email:regData.email,studentNumber:regData.studentNumber,password:regData.password,programme:'Diploma in IT — Software Development'};
        setNUsers(p=>[...p,nu]);setUser(nu);setPortal('applicant');return;
      }
      const found=KNOWN_APPS.find(u=>u.email===email&&u.password===password)||newUsers.find(u=>u.email===email&&u.password===password);
      if(found){
        const promoted=tutors.find(t=>t.email===email);
        if(promoted){setUser({...promoted,role:'tutor'});setPortal('tutor');}
        else{setUser({...found,role:'applicant'});setPortal('applicant');}
      }
      else onError('Invalid credentials. Demo: dylan.gorrah@student... / dylan123');
      return;
    }
  };

  const logout=()=>{setUser(null);setPortal('landing');};
  const handleReset=()=>{
    if(user){
      setNUsers(p=>p.filter(u=>u.email!==user.email));
      setApps(p=>p.filter(a=>a.email!==user.email));
    }
    logout();
  };
  const userApp=()=>apps.find(a=>a.email===user?.email)||null;
  const userTutor=()=>tutors.find(t=>t.email===user?.email)||DEMO_TUTORS[0];

  const addTutor=(app)=>{
    const userRecord=newUsers.find(u=>u.email===app.email)||KNOWN_APPS.find(u=>u.email===app.email);
    setTutors(p=>[...p,{
      id:'tutor_'+Date.now(),
      name:app.name,
      studentNumber:app.studentNumber,
      email:app.email,
      password:userRecord?.password||'tutor123',
      modules:app.appliedModules,
      approvedAt:new Date().toISOString().split('T')[0],
      sessions:[],
      attendanceDocs:[],
    }]);
  };

  const submitApp=(data)=>{
    setApps(p=>[...p,{
      id:'app_'+Date.now(),name:user.name,email:user.email,studentNumber:user.studentNumber,
      programme:user.programme||'Diploma in IT — Software Development',
      appliedModules:data.appliedModules,
      reportModules:DEMO_APPS[0].reportModules,
      submittedAt:new Date().toISOString().split('T')[0],
      status:'pending',backgroundChecked:false,responseMessage:'',processedAt:null,
    }]);
  };

  if(portal==='landing')    return <Landing onLogin={handleLogin}/>;
  if(portal==='applicant')  return <ApplicantPortal user={user} application={userApp()} onSubmit={submitApp} onReset={handleReset} onLogout={logout}/>;
  if(portal==='admin')      return <AdminPortal user={user} applications={apps} tutors={tutors} settings={settings} onUpdateApp={(id,u)=>setApps(p=>p.map(a=>a.id===id?{...a,...u}:a))} onAddTutor={addTutor} onUpdateSettings={u=>setSettings(p=>({...p,...u}))} onLogout={logout}/>;
  if(portal==='tutor')      return <TutorPortal user={user} tutor={userTutor()} settings={settings} onLogout={logout}/>;
  return null;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
