/* ============================================================
   CORRUTRADE ADMIN — app shell (sidebar + topbar + router)
   ============================================================ */

const ADMIN_NAV = [
  ['Operations', [
    ['overview','Overview','grid'],
    ['verification','Verification','shield'],
    ['members','Members','building'],
    ['listings','Listings','box'],
    ['orders','Orders','truck'],
  ]],
  ['Trade', [
    ['rfqs','RFQs & offers','chat'],
    ['disputes','Disputes','bolt'],
  ]],
  ['Finance', [
    ['finance','Finance & payouts','scale'],
  ]],
  ['Configure', [
    ['taxonomy','Taxonomy','layers'],
    ['content','Site content','edit'],
    ['settings','Settings','gear'],
  ]],
  ['Team', [
    ['team','Team & access','users'],
  ]],
];

const ADMIN_SCREENS = {
  overview:AdmOverview, verification:AdmVerification, members:AdmMembers, listings:AdmListings,
  orders:AdmOrders, rfqs:AdmRFQs, disputes:AdmDisputes, finance:AdmFinance,
  taxonomy:AdmTaxonomy, content:AdmContent, settings:AdmSettings, team:AdmTeam,
};

function badgeFor(key){
  if(key==='verification') return VERIF_QUEUE.length;
  if(key==='disputes') return DISPUTES.filter(d=>d.status!=='resolved').length;
  if(key==='listings') return Object.values(LISTING_STATUS).filter(s=>s.status==='flagged').length;
  return 0;
}

function SidebarContent({ screen, go, onClose }) {
  return (
    <>
      <div className="row" style={{justifyContent:'space-between', padding:'18px 18px 16px', borderBottom:'1px solid rgba(255,255,255,.08)'}}>
        <div className="row gap10">
          <Logo size={20}/>
        </div>
        {onClose && <button onClick={onClose} style={{display:'flex', color:'rgba(255,255,255,.6)'}}><Icon name="x" size={20}/></button>}
      </div>
      <div className="row gap8" style={{padding:'12px 18px'}}>
        <span className="badge" style={{background:'var(--accent)', color:'var(--accent-ink)', borderColor:'transparent'}}>Admin console</span>
      </div>
      <div className="scroll-y" style={{flex:1, padding:'4px 12px 12px'}}>
        {ADMIN_NAV.map(([group,items])=>(
          <div key={group} style={{marginTop:14}}>
            <div className="eyebrow" style={{color:'rgba(255,255,255,.4)', padding:'0 8px 8px'}}>{group}</div>
            <div className="col" style={{gap:2}}>
              {items.map(([key,label,icon])=>{
                const on=screen===key; const b=badgeFor(key);
                return (
                  <button key={key} onClick={()=>go(key)} className="row gap10" style={{
                    padding:'9px 10px', borderRadius:'var(--r-sm)', width:'100%', textAlign:'left',
                    background: on?'rgba(255,255,255,.1)':'transparent',
                    color: on?'#fff':'rgba(255,255,255,.66)', position:'relative', transition:'background .15s'}}>
                    {on && <span style={{position:'absolute', left:0, top:8, bottom:8, width:3, borderRadius:3, background:'var(--accent)'}}/>}
                    <Icon name={icon} size={17} style={{color: on?'var(--accent)':'rgba(255,255,255,.5)', flex:'none'}}/>
                    <span className="grow" style={{fontSize:13.5, fontWeight: on?600:500}}>{label}</span>
                    {b>0 && <span style={{background: on?'var(--accent)':'rgba(255,255,255,.14)', color: on?'var(--accent-ink)':'#fff', fontSize:10.5, fontWeight:700, fontFamily:'var(--font-mono)', borderRadius:8, padding:'1px 6px', flex:'none'}}>{b}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div style={{padding:'12px', borderTop:'1px solid rgba(255,255,255,.08)'}}>
        <div className="row gap10" style={{padding:'8px 8px'}}>
          <div className="avatar avatar-sm" style={{width:32, height:32, background:'var(--steel)', color:'#fff'}}>OA</div>
          <div className="grow" style={{minWidth:0}}><div style={{fontSize:13, fontWeight:600, color:'#fff'}}>Ops Admin</div><div style={{fontSize:11, color:'rgba(255,255,255,.5)'}}>ops@corrutrade.com</div></div>
          <Icon name="chevR" size={15} style={{color:'rgba(255,255,255,.4)'}}/>
        </div>
        <a href="Corrutrade.html" className="row gap8" style={{padding:'9px 10px', marginTop:4, borderRadius:'var(--r-sm)', color:'rgba(255,255,255,.66)', fontSize:13, fontWeight:500, border:'1px solid rgba(255,255,255,.1)'}}>
          <Icon name="arrowR" size={15}/> View marketplace
        </a>
      </div>
    </>
  );
}

function AdminApp() {
  const isMobile = useIsMobile();
  const [drawer,setDrawer]=useState(false);
  const [route,setRoute]=useState(()=>{ try{return localStorage.getItem('ct_admin_route')||'overview';}catch(e){return 'overview';} });
  const [toastNode, showToast] = useToast();
  const admin = { toast: showToast };

  const go=(key)=>{ setRoute(key); localStorage.setItem('ct_admin_route', key); setDrawer(false); window.scrollTo({top:0}); document.querySelector('.adm-main')?.scrollTo({top:0}); };
  const Screen = ADMIN_SCREENS[route] || AdmOverview;
  const title = ADMIN_NAV.flatMap(g=>g[1]).find(i=>i[0]===route)?.[1] || 'Overview';

  return (
    <div style={{display:'flex', minHeight:'100vh', background:'var(--paper)'}}>
      {/* desktop sidebar */}
      {!isMobile && (
        <aside style={{width:248, flex:'none', background:'var(--ink)', position:'sticky', top:0, height:'100vh', display:'flex', flexDirection:'column'}}>
          <SidebarContent screen={route} go={go}/>
        </aside>
      )}

      {/* mobile drawer */}
      {isMobile && drawer && (
        <>
          <div className="drawer-scrim" onClick={()=>setDrawer(false)}/>
          <div className="drawer left" style={{background:'var(--ink)', width:'min(82vw,288px)'}}>
            <SidebarContent screen={route} go={go} onClose={()=>setDrawer(false)}/>
          </div>
        </>
      )}

      {/* main */}
      <div className="adm-main" style={{flex:1, minWidth:0, display:'flex', flexDirection:'column'}}>
        {/* topbar */}
        <header style={{position:'sticky', top:0, zIndex:40, height:60, background:'var(--surface)', borderBottom:'1px solid var(--line)', display:'flex', alignItems:'center', gap:14, padding:'0 22px'}}>
          {isMobile && <button onClick={()=>setDrawer(true)} style={{display:'flex'}}><Icon name="menu" size={22}/></button>}
          {isMobile ? <Logo size={18} onLight/> : <h2 className="disp" style={{fontSize:16, fontWeight:700, letterSpacing:'-.01em'}}>{title}</h2>}
          <div className="grow"/>
          {!isMobile && (
            <div className="row gap8" style={{background:'var(--surface-2)', border:'1.5px solid var(--line-2)', borderRadius:'var(--r-sm)', padding:'0 12px', height:36, width:260}}>
              <Icon name="search" size={16} style={{color:'var(--steel)'}}/>
              <input placeholder="Search anything…" style={{border:'none', outline:'none', background:'none', fontSize:13.5, width:'100%', fontFamily:'var(--font-ui)'}}/>
              <span className="kbd">⌘K</span>
            </div>
          )}
          <button className="row" style={{position:'relative', color:'var(--ink-soft)'}}>
            <Icon name="bell" size={20}/>
            <span style={{position:'absolute', top:-3, right:-3, width:8, height:8, borderRadius:'50%', background:'var(--bad)', border:'2px solid var(--surface)'}}/>
          </button>
          <div className="avatar avatar-sm" style={{width:32, height:32, background:'var(--steel)', color:'#fff'}}>OA</div>
        </header>

        {/* page body */}
        <main style={{flex:1, padding: isMobile?'18px 16px 40px':'26px 28px 48px', maxWidth:1280, width:'100%', margin:'0 auto'}}>
          <Screen nav={go} admin={admin}/>
        </main>
      </div>

      {toastNode}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AdminApp/>);
