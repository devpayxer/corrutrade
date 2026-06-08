/* ============================================================
   CORRUTRADE — Agent (staff) dashboard
   Access is assigned by admin; nav + pages scope to it.
   ============================================================ */

const AGENT_SCREENS = {
  verification:AdmVerification, members:AdmMembers, listings:AdmListings, orders:AdmOrders,
  rfqs:AdmRFQs, disputes:AdmDisputes, finance:AdmFinance, taxonomy:AdmTaxonomy,
  content:AdmContent, settings:AdmSettings,
};

/* Build the "my work" task list from the agent's granted sections */
function buildTasks(access){
  const t=[];
  if(access.includes('verification')) VERIF_QUEUE.forEach(v=>t.push({ sec:'verification', icon:'shield', type:'Verification', title:`Verify ${v.member}`, meta:`${v.type} · ${v.loc}`, age:v.submitted, priority: v.risk==='high'?'high':v.risk==='medium'?'med':'low' }));
  if(access.includes('disputes')) DISPUTES.filter(d=>d.status!=='resolved').forEach(d=>t.push({ sec:'disputes', icon:'bolt', type:'Dispute', title:`${d.type} · ${d.order}`, meta:`${d.buyer} vs ${d.seller}`, age:`opened ${d.opened}`, priority: d.status==='reviewing'?'high':'med' }));
  if(access.includes('listings')) LISTINGS.map(l=>({l,...LISTING_STATUS[l.id]})).filter(l=>l.status==='flagged'||l.status==='review').forEach(l=>t.push({ sec:'listings', icon:'box', type:'Listing review', title:l.l.title, meta:l.reason||'Needs moderation', age:l.l.posted, priority: l.status==='flagged'?'high':'med' }));
  if(access.includes('orders')) ORDERS.filter(o=>o.status!=='Delivered').forEach(o=>t.push({ sec:'orders', icon:'truck', type:'Order', title:`${o.id} · ${o.status}`, meta:`${o.buyer} · ${money(o.total)}`, age:`ETA ${o.eta}`, priority:'low' }));
  if(access.includes('rfqs')) RFQS.filter(r=>r.status==='Open'||r.status==='Countered').forEach(r=>t.push({ sec:'rfqs', icon:'chat', type:'RFQ', title:r.title, meta:`${r.buyer} · offer ${money(r.offered)}`, age:'awaiting', priority:'med' }));
  if(access.includes('members')) MEMBERS.filter(m=>m.status==='pending').forEach(m=>t.push({ sec:'members', icon:'building', type:'Member', title:`Review ${m.name}`, meta:m.type, age:m.joined, priority:'med' }));
  if(access.includes('finance')) FINANCE.payouts.filter(p=>p[4]==='pending'||p[4]==='scheduled').forEach(p=>t.push({ sec:'finance', icon:'scale', type:'Payout', title:`Release ${p[2]}`, meta:`${p[1]} · ${p[3]}`, age:p[0], priority:'low' }));
  const order={high:0,med:1,low:2};
  return t.sort((a,b)=>order[a.priority]-order[b.priority]);
}

function PriorityDot({ p }){
  const c={high:'var(--bad)',med:'var(--warn)',low:'var(--steel)'}[p];
  return <span style={{width:8,height:8,borderRadius:'50%',background:c,flex:'none'}}/>;
}

function AgentHome({ agent, access, nav }){
  const tasks = buildTasks(access);
  const high = tasks.filter(t=>t.priority==='high').length;
  const firstName = (agent.name||'there').split(' ')[0];
  const granted = SECTION_CATALOG.filter(s=>access.includes(s.key));
  const locked = SECTION_CATALOG.filter(s=>!access.includes(s.key));

  return (
    <div className="screen-in">
      <PageHead sub={`${agent.role} · ${new Date().toLocaleDateString('en-US',{weekday:'long', month:'short', day:'numeric'})}`}
        title={`Good morning, ${firstName}`}/>

      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:16}} className="adm-kpis">
        <KPI label="Assigned to me" value={String(tasks.length)} delta={high?`${high} high priority`:'on track'} deltaTone={high?'bad':'ok'} icon="list"/>
        <KPI label="Resolved today" value={String(agent.resolvedToday)} delta="+3 vs avg" deltaTone="ok" icon="check"/>
        <KPI label="SLA met" value={(agent.sla||0)+'%'} delta="rolling 30d" deltaTone={agent.sla>=95?'ok':'warn'} icon="clock"/>
        <KPI label="Sections granted" value={`${granted.length}/${SECTION_CATALOG.length}`} delta="set by admin" icon="key"/>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:16}} className="adm-2col">
        {/* my queue */}
        <div className="card" style={{overflow:'hidden'}}>
          <div className="row" style={{justifyContent:'space-between', padding:'16px 18px', borderBottom:'1px solid var(--line)'}}>
            <b style={{fontSize:14.5}}>My work queue</b>
            <span className="badge badge-accent">{tasks.length} open</span>
          </div>
          {tasks.length===0 ? (
            <div style={{padding:'48px 24px', textAlign:'center'}}>
              <Icon name="check" size={34} stroke={2.4} style={{color:'var(--line-2)', margin:'0 auto'}}/>
              <h3 style={{marginTop:12, fontSize:16}}>Inbox zero</h3>
              <p className="muted" style={{fontSize:13.5, marginTop:5}}>Nothing assigned in your sections right now.</p>
            </div>
          ) : (
            <div>
              {tasks.slice(0,9).map((t,i)=>(
                <div key={i} className="row gap12" style={{padding:'12px 18px', borderBottom: i<Math.min(tasks.length,9)-1?'1px solid var(--line)':'none', cursor:'pointer'}}
                  onClick={()=>nav(t.sec)}
                  onMouseEnter={e=>e.currentTarget.style.background='var(--surface-2)'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                  <PriorityDot p={t.priority}/>
                  <div style={{width:32, height:32, flex:'none', borderRadius:'var(--r-xs)', background:'var(--surface-2)', border:'1px solid var(--line)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink-soft)'}}><Icon name={t.icon} size={16}/></div>
                  <div className="grow" style={{minWidth:0}}>
                    <div className="row gap8"><span className="mono" style={{fontSize:10.5, color:'var(--steel)', textTransform:'uppercase', letterSpacing:'.06em'}}>{t.type}</span></div>
                    <div style={{fontWeight:600, fontSize:13.5, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{t.title}</div>
                    <div className="muted" style={{fontSize:12, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{t.meta}</div>
                  </div>
                  <div className="col" style={{alignItems:'flex-end', flex:'none', gap:6}}>
                    <span className="mono" style={{fontSize:11, color:'var(--steel)'}}>{t.age}</span>
                    <Icon name="chevR" size={15} style={{color:'var(--steel)'}}/>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* access panel */}
        <div className="col gap16">
          <div className="card card-pad">
            <div className="eyebrow" style={{marginBottom:6}}>Your access</div>
            <p className="muted" style={{fontSize:12.5, marginBottom:14}}>Granted by an administrator. Tap to open.</p>
            <div className="col gap8">
              {granted.map(s=>(
                <button key={s.key} className="row gap10" style={{padding:'10px 12px', borderRadius:'var(--r-sm)', border:'1px solid var(--line)', background:'var(--surface)', textAlign:'left', width:'100%'}}
                  onClick={()=>nav(s.key)}>
                  <div style={{width:30, height:30, flex:'none', borderRadius:'var(--r-xs)', background:'var(--accent-soft)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--accent-ink)'}}><Icon name={s.icon} size={16}/></div>
                  <span className="grow" style={{fontWeight:600, fontSize:13.5}}>{s.label}</span>
                  <Icon name="arrowR" size={15} style={{color:'var(--steel)'}}/>
                </button>
              ))}
            </div>
            {locked.length>0 && <>
              <div className="flute-rule" style={{margin:'16px 0'}}/>
              <div className="eyebrow" style={{marginBottom:10}}>No access</div>
              <div className="row gap6" style={{flexWrap:'wrap'}}>
                {locked.map(s=>(
                  <span key={s.key} className="tag" style={{opacity:.7, color:'var(--steel)'}}><Icon name="key" size={12}/>{s.label}</span>
                ))}
              </div>
              <p className="muted" style={{fontSize:11.5, marginTop:12, lineHeight:1.4}}>Need more access? Ask an admin to grant it in Team &amp; permissions.</p>
            </>}
          </div>
        </div>
      </div>
    </div>
  );
}

function NoAccess({ section, nav }){
  const m=sectionMeta(section);
  return (
    <div className="screen-in" style={{display:'flex', alignItems:'center', justifyContent:'center', minHeight:'60vh'}}>
      <div style={{textAlign:'center', maxWidth:360}}>
        <div style={{width:64, height:64, borderRadius:'50%', background:'var(--surface-2)', border:'1px solid var(--line)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px'}}><Icon name="key" size={28} style={{color:'var(--steel)'}}/></div>
        <h2 className="disp" style={{fontSize:22, fontWeight:800, letterSpacing:'-.02em'}}>Access required</h2>
        <p className="muted" style={{fontSize:14, marginTop:8, lineHeight:1.5}}>You don't have permission to view <b>{m?.label||section}</b>. An administrator can grant it in Team &amp; permissions.</p>
        <Btn variant="ink" style={{margin:'18px auto 0'}} icon="chevL" onClick={()=>nav('home')}>Back to my work</Btn>
      </div>
    </div>
  );
}

/* ---- Sidebar for agent (filtered to access) ---- */
function AgentSidebar({ agent, access, screen, go, onClose }){
  const groups = [['My work',[['home','My work','grid']]]];
  const byGroup={};
  SECTION_CATALOG.filter(s=>access.includes(s.key)).forEach(s=>{ (byGroup[s.group]=byGroup[s.group]||[]).push([s.key,s.label,s.icon]); });
  Object.entries(byGroup).forEach(([g,items])=>groups.push([g,items]));
  return (
    <>
      <div className="row" style={{justifyContent:'space-between', padding:'18px 18px 16px', borderBottom:'1px solid rgba(255,255,255,.08)'}}>
        <Logo size={20}/>
        {onClose && <button onClick={onClose} style={{display:'flex', color:'rgba(255,255,255,.6)'}}><Icon name="x" size={20}/></button>}
      </div>
      <div className="row gap8" style={{padding:'12px 18px'}}>
        <span className="badge" style={{background:'rgba(255,255,255,.12)', color:'#fff', borderColor:'transparent'}}>Agent workspace</span>
      </div>
      <div className="scroll-y" style={{flex:1, padding:'4px 12px 12px'}}>
        {groups.map(([group,items])=>(
          <div key={group} style={{marginTop:14}}>
            <div className="eyebrow" style={{color:'rgba(255,255,255,.4)', padding:'0 8px 8px'}}>{group}</div>
            <div className="col" style={{gap:2}}>
              {items.map(([key,label,icon])=>{
                const on=screen===key;
                return (
                  <button key={key} onClick={()=>go(key)} className="row gap10" style={{padding:'9px 10px', borderRadius:'var(--r-sm)', width:'100%', textAlign:'left', background: on?'rgba(255,255,255,.1)':'transparent', color: on?'#fff':'rgba(255,255,255,.66)', position:'relative'}}>
                    {on && <span style={{position:'absolute', left:0, top:8, bottom:8, width:3, borderRadius:3, background:'var(--accent)'}}/>}
                    <Icon name={icon} size={17} style={{color: on?'var(--accent)':'rgba(255,255,255,.5)', flex:'none'}}/>
                    <span className="grow" style={{fontSize:13.5, fontWeight:on?600:500}}>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div style={{padding:'12px', borderTop:'1px solid rgba(255,255,255,.08)'}}>
        <div className="row gap10" style={{padding:'8px'}}>
          <div className={`avatar avatar-sm ${agent.kraft?'avatar-kraft':'avatar-steel'}`} style={{width:32,height:32}}>{agent.avatar}</div>
          <div className="grow" style={{minWidth:0}}><div style={{fontSize:13, fontWeight:600, color:'#fff', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{agent.name}</div><div style={{fontSize:11, color:'rgba(255,255,255,.5)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{agent.role}</div></div>
        </div>
      </div>
    </>
  );
}

function AgentApp(){
  const isMobile = useIsMobile();
  const staff = loadStaff();
  const [agentId,setAgentId]=useState(()=>{ const id=getCurrentAgentId(); return staff.some(s=>s.id===id)?id:staff[0].id; });
  const [route,setRoute]=useState('home');
  const [drawer,setDrawer]=useState(false);
  const [switcher,setSwitcher]=useState(false);
  const [toastNode, showToast]=useToast();
  const admin={ toast:showToast };

  const agent = staff.find(s=>s.id===agentId) || staff[0];
  const access = agent.access||[];

  const go=(key)=>{ setRoute(key); setDrawer(false); window.scrollTo({top:0}); document.querySelector('.adm-main')?.scrollTo({top:0}); };
  const switchTo=(id)=>{ setAgentId(id); setCurrentAgentId(id); setRoute('home'); setSwitcher(false); showToast('Viewing as '+(staff.find(s=>s.id===id)?.name)); };

  const title = route==='home' ? 'My work' : (sectionMeta(route)?.label||'');
  const allowed = route==='home' || access.includes(route);
  const Screen = AGENT_SCREENS[route];

  return (
    <div style={{display:'flex', minHeight:'100vh', background:'var(--paper)'}}>
      {!isMobile && (
        <aside style={{width:248, flex:'none', background:'var(--ink)', position:'sticky', top:0, height:'100vh', display:'flex', flexDirection:'column'}}>
          <AgentSidebar agent={agent} access={access} screen={route} go={go}/>
        </aside>
      )}
      {isMobile && drawer && (
        <>
          <div className="drawer-scrim" onClick={()=>setDrawer(false)}/>
          <div className="drawer left" style={{background:'var(--ink)', width:'min(82vw,288px)'}}>
            <AgentSidebar agent={agent} access={access} screen={route} go={go} onClose={()=>setDrawer(false)}/>
          </div>
        </>
      )}

      <div className="adm-main" style={{flex:1, minWidth:0, display:'flex', flexDirection:'column'}}>
        <header style={{position:'sticky', top:0, zIndex:40, height:60, background:'var(--surface)', borderBottom:'1px solid var(--line)', display:'flex', alignItems:'center', gap:14, padding:'0 22px'}}>
          {isMobile && <button onClick={()=>setDrawer(true)} style={{display:'flex'}}><Icon name="menu" size={22}/></button>}
          {isMobile ? <Logo size={18} onLight/> : <h2 className="disp" style={{fontSize:16, fontWeight:700, letterSpacing:'-.01em'}}>{title}</h2>}
          <div className="grow"/>
          <button className="row" style={{position:'relative', color:'var(--ink-soft)'}}><Icon name="bell" size={20}/><span style={{position:'absolute', top:-3, right:-3, width:8, height:8, borderRadius:'50%', background:'var(--accent)', border:'2px solid var(--surface)'}}/></button>
          {/* agent switcher (demo) */}
          <div style={{position:'relative'}}>
            <button onClick={()=>setSwitcher(!switcher)} className="row gap8" style={{padding:'4px 8px 4px 4px', border:'1px solid var(--line)', borderRadius:'var(--r-sm)', background:'var(--surface)'}}>
              <div className={`avatar avatar-sm ${agent.kraft?'avatar-kraft':'avatar-steel'}`} style={{width:30,height:30}}>{agent.avatar}</div>
              {!isMobile && <div style={{textAlign:'left', lineHeight:1.1}}><div style={{fontSize:12.5, fontWeight:600}}>{agent.name.split(' ')[0]}</div><div style={{fontSize:10.5, color:'var(--steel)'}}>{agent.role}</div></div>}
              <Icon name="chevD" size={14} style={{color:'var(--steel)'}}/>
            </button>
            {switcher && (
              <>
                <div style={{position:'fixed', inset:0, zIndex:60}} onClick={()=>setSwitcher(false)}/>
                <div className="card" style={{position:'absolute', top:46, right:0, width:268, zIndex:61, padding:7, boxShadow:'var(--sh-pop)'}}>
                  <div className="eyebrow" style={{padding:'8px 10px 6px'}}>Demo · view as staff</div>
                  {staff.map(s=>(
                    <button key={s.id} onClick={()=>switchTo(s.id)} className="row gap10" style={{width:'100%', padding:'8px 10px', borderRadius:'var(--r-xs)', background: s.id===agentId?'var(--surface-2)':'transparent', textAlign:'left'}}
                      onMouseEnter={e=>e.currentTarget.style.background='var(--surface-2)'}
                      onMouseLeave={e=>e.currentTarget.style.background= s.id===agentId?'var(--surface-2)':'transparent'}>
                      <div className={`avatar avatar-sm ${s.kraft?'avatar-kraft':'avatar-steel'}`} style={{width:30,height:30}}>{s.avatar}</div>
                      <div className="grow" style={{minWidth:0}}><div style={{fontSize:13, fontWeight:600}}>{s.name}</div><div className="muted" style={{fontSize:11}}>{s.access.length} sections · {s.role}</div></div>
                      {s.id===agentId && <Icon name="check" size={15} stroke={2.6} style={{color:'var(--ok)'}}/>}
                    </button>
                  ))}
                  <div className="divider" style={{margin:'6px 0'}}/>
                  <a href="Corrutrade Admin.html" className="row gap10" style={{width:'100%', padding:'9px 10px', borderRadius:'var(--r-xs)', fontSize:13, fontWeight:600, color:'var(--ink)'}}><Icon name="gear" size={15} style={{color:'var(--steel)'}}/>Admin console</a>
                </div>
              </>
            )}
          </div>
        </header>

        <main style={{flex:1, padding: isMobile?'18px 16px 40px':'26px 28px 48px', maxWidth:1280, width:'100%', margin:'0 auto'}}>
          {route==='home' ? <AgentHome agent={agent} access={access} nav={go}/>
            : !allowed ? <NoAccess section={route} nav={go}/>
            : Screen ? <Screen nav={go} admin={admin}/> : <NoAccess section={route} nav={go}/>}
        </main>
      </div>

      {toastNode}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AgentApp/>);
