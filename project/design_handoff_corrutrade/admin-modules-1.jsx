/* ============================================================
   CORRUTRADE ADMIN — modules 1: Overview, Verification, Members, Listings
   ============================================================ */

/* ===================== OVERVIEW ===================== */
function AdmOverview({ nav, admin }) {
  const pendingV = VERIF_QUEUE.length;
  const flagged = Object.values(LISTING_STATUS).filter(s=>s.status==='flagged').length;
  const openD = DISPUTES.filter(d=>d.status!=='resolved').length;
  return (
    <div className="screen-in">
      <PageHead sub="Platform health · last 30 days" title="Overview"
        actions={<><Btn variant="ghost" icon="doc">Export report</Btn><Btn variant="ink" icon="bolt">Run payouts</Btn></>}/>

      <div style={{display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:14, marginBottom:18}} className="adm-kpis">
        <KPI label="GMV · 30d" value={FINANCE.gmv30} delta="+18% vs prior" deltaTone="ok" spark={FINANCE.gmvSeries} icon="trend"/>
        <KPI label="Platform revenue" value={FINANCE.revenue30} delta="+22%" deltaTone="ok" icon="scale"/>
        <KPI label="Active listings" value="2,412" delta="+136 this wk" deltaTone="ok" icon="grid"/>
        <KPI label="Pending verifications" value={String(pendingV)} delta="needs review" deltaTone="warn" icon="shield"/>
        <KPI label="Open disputes" value={String(openD)} delta="2 over SLA" deltaTone="bad" icon="chat"/>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:16, marginBottom:16}} className="adm-2col">
        <div className="card card-pad">
          <div className="row" style={{justifyContent:'space-between', marginBottom:6}}>
            <div><div className="eyebrow">Gross merchandise value</div><div className="disp" style={{fontSize:22, fontWeight:800, marginTop:4}}>{FINANCE.gmv30}<span className="muted" style={{fontSize:13, fontWeight:500}}> / 30d</span></div></div>
            <div className="seg"><button className="on">Weekly</button><button>Monthly</button></div>
          </div>
          <AreaChart data={FINANCE.gmvSeries} height={190}/>
          <div className="row" style={{justifyContent:'space-between', marginTop:4}}>
            <span className="mono" style={{fontSize:11, color:'var(--steel)'}}>10 wks ago</span>
            <span className="mono" style={{fontSize:11, color:'var(--steel)'}}>this week</span>
          </div>
        </div>
        <div className="card card-pad">
          <div className="eyebrow" style={{marginBottom:16}}>Category mix · by GMV</div>
          <HBars data={ANALYTICS.categoryMix} color="var(--kraft)"/>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:16}} className="adm-2col">
        {/* needs attention */}
        <div className="card card-pad">
          <div className="eyebrow" style={{marginBottom:14}}>Needs attention</div>
          <div className="col gap10">
            <AlertRow icon="shield" tone="warn" title={`${pendingV} businesses awaiting verification`} cta="Review" onClick={()=>nav('verification')}/>
            <AlertRow icon="tag" tone="bad" title={`${flagged} listings flagged by buyers`} cta="Moderate" onClick={()=>nav('listings')}/>
            <AlertRow icon="chat" tone="bad" title={`${openD} open disputes · 2 over SLA`} cta="Resolve" onClick={()=>nav('disputes')}/>
            <AlertRow icon="bolt" tone="info" title="$11,240 in payouts ready to release" cta="Run" onClick={()=>nav('finance')}/>
          </div>
        </div>
        {/* activity */}
        <div className="card card-pad">
          <div className="row" style={{justifyContent:'space-between', marginBottom:14}}>
            <div className="eyebrow">Live activity</div>
            <span className="mono" style={{fontSize:11, color:'var(--ok)'}}>● streaming</span>
          </div>
          <div className="col">
            {ACTIVITY.map((a,i)=>(
              <div key={i} className="row gap12" style={{padding:'10px 0', borderBottom: i<ACTIVITY.length-1?'1px solid var(--line)':'none', alignItems:'flex-start'}}>
                <div style={{width:30, height:30, flex:'none', borderRadius:'var(--r-xs)', background: a.tone?TONE[a.tone][0]:'var(--surface-2)', color: a.tone?TONE[a.tone][1]:'var(--steel)', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name={a.icon} size={15}/></div>
                <div className="grow" style={{fontSize:13.5, lineHeight:1.4}}><b style={{fontWeight:600}}>{a.who}</b> <span className="muted">{a.msg}</span></div>
                <span className="mono" style={{fontSize:11, color:'var(--steel)', flex:'none', whiteSpace:'nowrap'}}>{a.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AlertRow({ icon, tone, title, cta, onClick }) {
  const [bg,fg]=TONE[tone]||TONE.surplus;
  return (
    <div className="row gap12" style={{padding:'12px 14px', borderRadius:'var(--r-sm)', background:'var(--surface-2)', border:'1px solid var(--line)'}}>
      <div style={{width:32, height:32, flex:'none', borderRadius:'var(--r-xs)', background:bg, color:fg, display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name={icon} size={16}/></div>
      <span className="grow" style={{fontSize:13.5, fontWeight:500}}>{title}</span>
      <Btn variant="ghost" size="sm" iconR="chevR" onClick={onClick}>{cta}</Btn>
    </div>
  );
}

/* ===================== VERIFICATION ===================== */
function AdmVerification({ admin }) {
  const [queue, setQueue] = useState(VERIF_QUEUE);
  const [sel, setSel] = useState(null);
  const [q, setQ] = useState('');
  const rows = queue.filter(v=> (v.member+v.loc+v.type).toLowerCase().includes(q.toLowerCase()));

  const decide = (id, ok) => {
    setQueue(qq=>qq.filter(v=>v.id!==id)); setSel(null);
    admin.toast(ok?'Business verified & approved':'Application rejected');
  };

  return (
    <div className="screen-in">
      <PageHead sub={`${queue.length} in queue · avg. wait 4h`} title="Verification queue"
        actions={<Btn variant="ghost" icon="filter">Bulk actions</Btn>}/>
      <Toolbar search={q} onSearch={setQ} placeholder="Search applicants…"
        right={<div className="row gap8"><span className="badge badge-ok"><Icon name="shieldCheck" size={12}/>3 auto-passed today</span></div>}/>

      <div className="card" style={{overflow:'hidden'}}>
        <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Applicant</th><th>Type</th><th>Wants</th><th>EIN</th><th>Permit</th><th>Docs</th><th>Risk</th><th>Submitted</th><th></th></tr></thead>
          <tbody>
            {rows.map(v=>(
              <tr key={v.id} style={{cursor:'pointer'}} onClick={()=>setSel(v)}>
                <td><div style={{fontWeight:600, fontSize:13.5}}>{v.member}</div><div className="mono" style={{fontSize:11, color:'var(--steel)'}}>{v.id} · {v.loc}</div></td>
                <td style={{fontSize:13}}>{v.type}</td>
                <td><span className="badge badge-surplus">{v.wants}</span></td>
                <td>{v.einMatch ? <Icon name="check" size={16} stroke={3} style={{color:'var(--ok)'}}/> : <Icon name="x" size={16} style={{color:'var(--bad)'}}/>}</td>
                <td>{v.permitMatch ? <Icon name="check" size={16} stroke={3} style={{color:'var(--ok)'}}/> : <Icon name="x" size={16} style={{color:'var(--bad)'}}/>}</td>
                <td className="mono" style={{fontSize:12.5}}>{v.docs.length}</td>
                <td><RiskBadge level={v.risk}/></td>
                <td className="mono" style={{fontSize:12, color:'var(--steel)'}}>{v.submitted}</td>
                <td onClick={e=>e.stopPropagation()}><div className="row gap6">
                  <Btn variant="soft" size="sm" onClick={()=>decide(v.id,true)}><Icon name="check" size={14} stroke={2.6}/></Btn>
                  <Btn variant="soft" size="sm" onClick={()=>decide(v.id,false)}><Icon name="x" size={14}/></Btn>
                </div></td>
              </tr>
            ))}
            {rows.length===0 && <tr><td colSpan="9" style={{textAlign:'center', padding:'40px', color:'var(--steel)'}}>Queue clear — all caught up.</td></tr>}
          </tbody>
        </table>
        </div>
      </div>

      <Drawer open={!!sel} onClose={()=>setSel(null)} sub={sel?.id} title={sel?.member}
        footer={sel && <>
          <Btn variant="ghost" block onClick={()=>decide(sel.id,false)}>Reject</Btn>
          <Btn variant="accent" block icon="shieldCheck" onClick={()=>decide(sel.id,true)}>Verify & approve</Btn>
        </>}>
        {sel && <>
          <div className="row gap10" style={{marginBottom:18}}><RiskBadge level={sel.risk}/><span className="badge badge-surplus">Wants to {sel.wants}</span></div>
          <div className="eyebrow" style={{marginBottom:6}}>Business</div>
          <DRow k="Type" v={sel.type} mono={false}/>
          <DRow k="Location" v={sel.loc} mono={false}/>
          <DRow k="Contact" v={sel.contact} mono={false}/>
          <DRow k="Email" v={sel.email} mono={false}/>
          <div className="eyebrow" style={{margin:'20px 0 6px'}}>Identity checks</div>
          <CheckRow ok={sel.einMatch} label="Federal EIN" value={sel.ein}/>
          <CheckRow ok={sel.permitMatch} label="Reseller permit" value={sel.permit}/>
          <div className="eyebrow" style={{margin:'20px 0 10px'}}>Uploaded documents</div>
          <div className="col gap8">
            {sel.docs.map(d=>(
              <div key={d} className="row gap10" style={{padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-sm)', background:'var(--surface-2)'}}>
                <Icon name="doc" size={18} style={{color:'var(--kraft-deep)'}}/>
                <span className="grow" style={{fontSize:13.5, fontWeight:500}}>{d}</span>
                <Btn variant="ghost" size="sm">View</Btn>
              </div>
            ))}
          </div>
        </>}
      </Drawer>
    </div>
  );
}
function CheckRow({ ok, label, value }) {
  return (
    <div className="row" style={{justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid var(--line)'}}>
      <span className="muted" style={{fontSize:13}}>{label}</span>
      <span className="row gap8">
        <span className="mono" style={{fontSize:13, fontWeight:600}}>{value}</span>
        {ok ? <Icon name="shieldCheck" size={16} style={{color:'var(--ok)'}}/> : <Icon name="x" size={15} style={{color:'var(--bad)'}}/>}
      </span>
    </div>
  );
}

/* ===================== MEMBERS ===================== */
function AdmMembers({ admin }) {
  const [q,setQ]=useState(''); const [role,setRole]=useState('all'); const [status,setStatus]=useState('all');
  const [sel,setSel]=useState(null);
  const [members,setMembers]=useState(MEMBERS);
  const rows = members.filter(m=>
    (role==='all'||m.role===role||(role==='seller'&&m.role==='both')||(role==='buyer'&&m.role==='both')) &&
    (status==='all'||m.status===status) &&
    (m.name+m.loc+m.id+m.contact).toLowerCase().includes(q.toLowerCase()));

  const setStatusOf=(id,st)=>{ setMembers(ms=>ms.map(m=>m.id===id?{...m,status:st}:m)); setSel(s=>s&&{...s,status:st}); admin.toast(st==='suspended'?'Member suspended':'Member reinstated'); };

  return (
    <div className="screen-in">
      <PageHead sub={`${members.length} registered businesses`} title="Members"
        actions={<><Btn variant="ghost" icon="doc">Export CSV</Btn><Btn variant="ink" icon="plus">Invite business</Btn></>}/>
      <Toolbar search={q} onSearch={setQ} placeholder="Search businesses, contacts…"
        right={null}>
        <select className="select" value={role} onChange={e=>setRole(e.target.value)} style={{width:'auto', height:38, fontSize:13.5, padding:'0 30px 0 12px'}}>
          <option value="all">All roles</option><option value="buyer">Buyers</option><option value="seller">Sellers</option><option value="both">Both</option>
        </select>
        <select className="select" value={status} onChange={e=>setStatus(e.target.value)} style={{width:'auto', height:38, fontSize:13.5, padding:'0 30px 0 12px'}}>
          <option value="all">All status</option><option value="active">Active</option><option value="pending">Pending</option><option value="suspended">Suspended</option>
        </select>
      </Toolbar>

      <div className="card" style={{overflow:'hidden'}}>
        <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Business</th><th>Type</th><th>Role</th><th className="num">Deals</th><th className="num">GMV</th><th>Joined</th><th>Flags</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map(m=>{
              const initials=m.name.split(' ').slice(0,2).map(w=>w[0]).join('');
              return (
              <tr key={m.id} style={{cursor:'pointer'}} onClick={()=>setSel(m)}>
                <td><div className="row gap10">
                  <div className={`avatar avatar-sm ${m.role==='buyer'?'avatar-steel':'avatar-kraft'}`}>{initials}</div>
                  <div><div className="row gap6" style={{fontWeight:600, fontSize:13.5}}>{m.name}{m.verified&&<Icon name="shieldCheck" size={13} style={{color:'var(--ok)'}}/>}</div><div className="mono" style={{fontSize:11, color:'var(--steel)'}}>{m.id}</div></div>
                </div></td>
                <td style={{fontSize:12.5}}>{m.type}</td>
                <td><span className="badge badge-surplus">{m.role}</span></td>
                <td className="num">{m.deals}</td>
                <td className="num">{money(m.gmv)}</td>
                <td className="mono" style={{fontSize:12, color:'var(--steel)'}}>{m.joined}</td>
                <td>{m.flags>0 ? <span className="badge" style={{background:'var(--bad-soft)', color:'var(--bad)', borderColor:'transparent'}}>{m.flags}</span> : <span className="muted">—</span>}</td>
                <td><StatusPill status={m.status}/></td>
                <td><Icon name="chevR" size={16} style={{color:'var(--steel)'}}/></td>
              </tr>
            );})}
          </tbody>
        </table>
        </div>
      </div>

      <Drawer open={!!sel} onClose={()=>setSel(null)} sub={sel?.id} title={sel?.name}
        footer={sel && (sel.status==='suspended'
          ? <Btn variant="accent" block icon="check" onClick={()=>setStatusOf(sel.id,'active')}>Reinstate member</Btn>
          : <><Btn variant="ghost" block icon="chat">Message</Btn><Btn variant="ghost" block onClick={()=>setStatusOf(sel.id,'suspended')} style={{color:'var(--bad)', borderColor:'var(--bad-soft)'}}>Suspend</Btn></>)}>
        {sel && <>
          <div className="row gap12" style={{marginBottom:18}}>
            <div className={`avatar avatar-lg ${sel.role==='buyer'?'avatar-steel':'avatar-kraft'}`}>{sel.name.split(' ').slice(0,2).map(w=>w[0]).join('')}</div>
            <div><div className="row gap8" style={{fontWeight:700, fontSize:15}}>{sel.name}{sel.verified&&<span className="badge badge-ok"><Icon name="shieldCheck" size={11}/>Verified</span>}</div><div className="muted" style={{fontSize:12.5, marginTop:3}}>{sel.type}</div></div>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:18}}>
            {[['Deals',sel.deals],['GMV',money(sel.gmv)],['Flags',sel.flags]].map(([k,v])=>(
              <div key={k} className="card" style={{padding:'10px 12px'}}><div className="eyebrow" style={{fontSize:10}}>{k}</div><div className="disp" style={{fontSize:18, fontWeight:800, marginTop:4}}>{v}</div></div>
            ))}
          </div>
          <div className="eyebrow" style={{marginBottom:6}}>Account</div>
          <DRow k="Status" v={<StatusPill status={sel.status}/>} />
          <DRow k="Role" v={sel.role} mono={false}/>
          <DRow k="Location" v={sel.loc} mono={false}/>
          <DRow k="Member since" v={sel.joined} mono={false}/>
          <div className="eyebrow" style={{margin:'20px 0 6px'}}>Compliance</div>
          <DRow k="Contact" v={sel.contact} mono={false}/>
          <DRow k="Email" v={sel.email} mono={false}/>
          <DRow k="EIN" v={sel.ein}/>
          <DRow k="Reseller permit" v={sel.permit}/>
        </>}
      </Drawer>
    </div>
  );
}

/* ===================== LISTINGS MODERATION ===================== */
function AdmListings({ admin }) {
  const [q,setQ]=useState(''); const [filter,setFilter]=useState('all');
  const [statuses,setStatuses]=useState(LISTING_STATUS);
  const [sel,setSel]=useState(null);
  const rows = LISTINGS.map(l=>({...l, ...statuses[l.id]})).filter(l=>
    (filter==='all' || (filter==='attention'?(l.status==='flagged'||l.status==='review'):l.status===filter)) &&
    (l.title+l.id+l.city).toLowerCase().includes(q.toLowerCase()));

  const setS=(id,st)=>{ setStatuses(ss=>({...ss,[id]:{...ss[id],status:st,flags: st==='live'?0:ss[id].flags}})); setSel(s=>s&&{...s,status:st}); admin.toast('Listing '+(st==='removed'?'removed':st)); };
  const counts = { flagged:Object.values(statuses).filter(s=>s.status==='flagged').length, review:Object.values(statuses).filter(s=>s.status==='review').length };

  return (
    <div className="screen-in">
      <PageHead sub={`${LISTINGS.length} listings · ${counts.flagged+counts.review} need attention`} title="Listing moderation"/>
      <Toolbar search={q} onSearch={setQ} placeholder="Search listings…">
        <div className="seg">
          {[['all','All'],['attention','Needs attention'],['live','Live'],['paused','Paused']].map(([k,l])=>(
            <button key={k} className={filter===k?'on':''} onClick={()=>setFilter(k)}>{l}{k==='attention'&&(counts.flagged+counts.review)>0?` (${counts.flagged+counts.review})`:''}</button>
          ))}
        </div>
      </Toolbar>

      <div className="card" style={{overflow:'hidden'}}>
        <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Listing</th><th>Seller</th><th>Condition</th><th className="num">Price</th><th>Flags</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map(l=>(
              <tr key={l.id} style={{cursor:'pointer'}} onClick={()=>setSel(l)}>
                <td><div className="row gap10">
                  <FluteThumb listing={l} style={{width:44, height:34, borderRadius:'var(--r-xs)', flex:'none'}}/>
                  <div><div style={{fontWeight:600, fontSize:13, maxWidth:230, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{l.title}</div><div className="mono" style={{fontSize:11, color:'var(--steel)'}}>{l.id}</div></div>
                </div></td>
                <td style={{fontSize:13}}>{SELLERS[l.seller].name}</td>
                <td><CondBadge cond={l.cond}/></td>
                <td className="num">{money(l.price)}</td>
                <td>{l.flags>0 ? <span className="badge" style={{background:'var(--bad-soft)', color:'var(--bad)', borderColor:'transparent'}}>{l.flags}</span> : <span className="muted">—</span>}</td>
                <td><StatusPill status={l.status}/></td>
                <td><Icon name="chevR" size={16} style={{color:'var(--steel)'}}/></td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

      <Drawer open={!!sel} onClose={()=>setSel(null)} sub={sel?.id} title={sel?.title}
        footer={sel && <>
          {sel.status!=='live' && <Btn variant="accent" block icon="check" onClick={()=>setS(sel.id,'live')}>Approve · set live</Btn>}
          {sel.status==='live' && <Btn variant="ghost" block onClick={()=>setS(sel.id,'paused')}>Pause</Btn>}
          <Btn variant="ghost" block onClick={()=>setS(sel.id,'removed')} style={{color:'var(--bad)', borderColor:'var(--bad-soft)'}}>Remove</Btn>
        </>}>
        {sel && <>
          <FluteThumb listing={sel} style={{aspectRatio:'16/9', borderRadius:'var(--r-md)', border:'1px solid var(--line)', marginBottom:16}}>
            <Icon name={sel.printed?'mailer':'box'} size={60} style={{color:'rgba(255,255,255,.5)'}}/>
          </FluteThumb>
          <div className="row gap8" style={{marginBottom:16}}><CondBadge cond={sel.cond}/><StatusPill status={sel.status}/></div>
          {sel.reason && <div className="card" style={{padding:'12px 14px', marginBottom:16, background:'var(--bad-soft)', borderColor:'transparent'}}>
            <div className="row gap8"><Icon name="chat" size={16} style={{color:'var(--bad)'}}/><b style={{fontSize:13}}>Flag reason</b></div>
            <p style={{fontSize:13, marginTop:5, lineHeight:1.45}}>{sel.reason}</p>
          </div>}
          <div className="eyebrow" style={{marginBottom:6}}>Listing</div>
          <DRow k="Seller" v={SELLERS[sel.seller].name} mono={false}/>
          <DRow k="Flute / wall" v={`${sel.flute} · ${sel.wall}`}/>
          <DRow k="ECT / burst" v={`${sel.ect} · ${sel.burst}`}/>
          <DRow k="Quantity" v={`${Number(sel.qty).toLocaleString()} ${sel.unit}`}/>
          <DRow k="Price" v={`${money(sel.price)} / ${sel.unit.replace(/s$/,'')}`}/>
          <DRow k="Pickup" v={`${sel.city}, ${sel.state}`} mono={false}/>
        </>}
      </Drawer>
    </div>
  );
}

Object.assign(window, { AdmOverview, AdmVerification, AdmMembers, AdmListings });
