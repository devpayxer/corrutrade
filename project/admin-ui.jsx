/* ============================================================
   CORRUTRADE ADMIN — shared UI (pills, charts, drawer, toolbars)
   ============================================================ */

const TONE = {
  ok:   ['var(--ok-soft)','var(--ok)'],
  warn: ['var(--warn-soft)','var(--warn)'],
  bad:  ['var(--bad-soft)','var(--bad)'],
  info: ['var(--info-soft)','var(--info)'],
  surplus:['var(--surface-2)','var(--steel)'],
};

function StatusPill({ status, label }) {
  const [bg,fg] = TONE[statusTone(status)] || TONE.surplus;
  return (
    <span className="badge" style={{background:bg, color:fg, borderColor:'transparent'}}>
      <span className="dot"/>{label || status}
    </span>
  );
}

function RiskBadge({ level }) {
  const map={ low:['Low','ok'], medium:['Medium','warn'], high:['High','bad'] };
  const [lbl,tone]=map[level]||map.low; const [bg,fg]=TONE[tone];
  return <span className="badge" style={{background:bg, color:fg, borderColor:'transparent'}}>{lbl} risk</span>;
}

/* KPI tile with optional sparkline */
function KPI({ label, value, delta, deltaTone='ok', spark, icon }) {
  return (
    <div className="card card-pad" style={{padding:'16px 18px', display:'flex', flexDirection:'column', gap:8, minWidth:0}}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <span className="eyebrow">{label}</span>
        {icon && <div style={{width:30, height:30, borderRadius:'var(--r-xs)', background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink)'}}><Icon name={icon} size={16}/></div>}
      </div>
      <div className="row" style={{justifyContent:'space-between', alignItems:'flex-end', gap:8}}>
        <span className="disp" style={{fontSize:27, fontWeight:800, letterSpacing:'-.02em', lineHeight:1}}>{value}</span>
        {spark && <Sparkline data={spark} w={72} h={28}/>}
      </div>
      {delta && <span style={{fontSize:12.5, color: deltaTone==='bad'?'var(--bad)':deltaTone==='warn'?'var(--warn)':'var(--ok)', fontWeight:500}}>
        <Icon name="trend" size={12} style={{display:'inline', verticalAlign:-1, marginRight:3, transform: deltaTone==='bad'?'scaleY(-1)':'none'}}/>{delta}</span>}
    </div>
  );
}

/* Sparkline (area+line) */
function Sparkline({ data, w=72, h=28, color='var(--accent)' }) {
  const max=Math.max(...data), min=Math.min(...data);
  const pts=data.map((d,i)=>[ (i/(data.length-1))*w, h-3-((d-min)/(max-min||1))*(h-6) ]);
  const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const area=line+` L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg width={w} height={h} style={{flex:'none', overflow:'visible'}}>
      <path d={area} fill={color} opacity=".14"/>
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2.6" fill={color}/>
    </svg>
  );
}

/* Area chart (larger, with axis baseline) */
function AreaChart({ data, height=180, labels, unit='$' }) {
  const w=640, h=height;
  const max=Math.max(...data)*1.12, min=0;
  const pad=8;
  const pts=data.map((d,i)=>[ pad + (i/(data.length-1))*(w-pad*2), h-26-((d-min)/(max-min||1))*(h-44) ]);
  const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const area=line+` L ${w-pad} ${h-26} L ${pad} ${h-26} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{display:'block'}} preserveAspectRatio="none">
      {[0,.25,.5,.75,1].map(g=>(
        <line key={g} x1={pad} x2={w-pad} y1={26+g*(h-52)} y2={26+g*(h-52)} stroke="var(--line)" strokeWidth="1" strokeDasharray="3 4"/>
      ))}
      <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="var(--accent)" stopOpacity=".26"/><stop offset="1" stopColor="var(--accent)" stopOpacity="0"/>
      </linearGradient></defs>
      <path d={area} fill="url(#ag)"/>
      <path d={line} fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((p,i)=> <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2"/>)}
    </svg>
  );
}

/* Horizontal bar list for distributions */
function HBars({ data, color='var(--ink)', suffix='%' }) {
  const max=Math.max(...data.map(d=>d[1]));
  return (
    <div className="col gap12">
      {data.map(([label,val])=>(
        <div key={label} className="row gap12" style={{alignItems:'center'}}>
          <span style={{fontSize:13, width:128, flex:'none', color:'var(--ink-soft)'}}>{label}</span>
          <div style={{flex:1, height:9, background:'var(--surface-2)', borderRadius:6, overflow:'hidden'}}>
            <div style={{width:`${val/max*100}%`, height:'100%', background:color, borderRadius:6}}/>
          </div>
          <span className="mono" style={{fontSize:12.5, fontWeight:600, width:44, textAlign:'right', flex:'none'}}>{val}{suffix}</span>
        </div>
      ))}
    </div>
  );
}

/* Mini vertical bars */
function MiniBars({ data, h=46, color='var(--steel)' }) {
  const max=Math.max(...data);
  return (
    <div className="row gap4" style={{alignItems:'flex-end', height:h}}>
      {data.map((d,i)=> <div key={i} style={{flex:1, height:`${d/max*100}%`, minHeight:3, background: i===data.length-1?'var(--accent)':color, borderRadius:'2px 2px 0 0', opacity: i===data.length-1?1:.55}}/>)}
    </div>
  );
}

/* Right-side detail drawer */
function Drawer({ open, onClose, title, sub, children, footer, width=460 }) {
  if(!open) return null;
  return (
    <>
      <div className="drawer-scrim" onClick={onClose}/>
      <div className="drawer right" style={{width:`min(94vw, ${width}px)`}}>
        <div className="row" style={{justifyContent:'space-between', alignItems:'flex-start', padding:'18px 22px', borderBottom:'1px solid var(--line)'}}>
          <div>
            {sub && <div className="eyebrow" style={{marginBottom:5}}>{sub}</div>}
            <h3 className="disp" style={{fontSize:19, fontWeight:800, letterSpacing:'-.02em'}}>{title}</h3>
          </div>
          <button onClick={onClose} style={{display:'flex', color:'var(--steel)', marginTop:2}}><Icon name="x" size={22}/></button>
        </div>
        <div className="scroll-y" style={{flex:1, padding:'22px'}}>{children}</div>
        {footer && <div className="row gap10" style={{padding:'14px 22px', borderTop:'1px solid var(--line)'}}>{footer}</div>}
      </div>
    </>
  );
}

/* Section header */
function PageHead({ title, sub, actions }) {
  return (
    <div className="row" style={{justifyContent:'space-between', alignItems:'flex-end', marginBottom:22, gap:16, flexWrap:'wrap'}}>
      <div>
        <div className="eyebrow" style={{marginBottom:6}}>{sub}</div>
        <h1 className="disp" style={{fontSize:26, fontWeight:800, letterSpacing:'-.02em'}}>{title}</h1>
      </div>
      {actions && <div className="row gap10">{actions}</div>}
    </div>
  );
}

/* Toolbar with search + filters */
function Toolbar({ search, onSearch, placeholder='Search…', children, right }) {
  return (
    <div className="row" style={{justifyContent:'space-between', gap:12, marginBottom:16, flexWrap:'wrap'}}>
      <div className="row gap10" style={{flexWrap:'wrap'}}>
        <div className="row gap8" style={{background:'var(--surface)', border:'1.5px solid var(--line-2)', borderRadius:'var(--r-sm)', padding:'0 12px', height:38, minWidth:230}}>
          <Icon name="search" size={17} style={{color:'var(--steel)'}}/>
          <input value={search} onChange={e=>onSearch(e.target.value)} placeholder={placeholder}
            style={{border:'none', outline:'none', background:'none', fontSize:14, width:'100%', fontFamily:'var(--font-ui)'}}/>
        </div>
        {children}
      </div>
      {right}
    </div>
  );
}

/* Detail row */
function DRow({ k, v, mono=true }) {
  return (
    <div className="row" style={{justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid var(--line)', gap:16}}>
      <span className="muted" style={{fontSize:13}}>{k}</span>
      <span className={mono?'mono':''} style={{fontSize:13.5, fontWeight:600, textAlign:'right'}}>{v}</span>
    </div>
  );
}

/* Toggle switch */
function Switch({ on, onChange }) {
  return (
    <button onClick={()=>onChange(!on)} style={{width:42, height:24, borderRadius:14, background: on?'var(--accent)':'var(--line-2)', position:'relative', transition:'background .18s', flex:'none'}}>
      <span style={{position:'absolute', top:3, left: on?21:3, width:18, height:18, borderRadius:'50%', background:'#fff', boxShadow:'0 1px 3px rgba(0,0,0,.25)', transition:'left .18s'}}/>
    </button>
  );
}

Object.assign(window, { StatusPill, RiskBadge, KPI, Sparkline, AreaChart, HBars, MiniBars, Drawer, PageHead, Toolbar, DRow, Switch, TONE });
