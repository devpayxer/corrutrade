/* ============================================================
   CORRUTRADE ADMIN — Team & Permissions module
   ============================================================ */

function AdmTeam({ admin }) {
  const [staff, setStaff] = useState(loadStaff);
  const [sel, setSel] = useState(null);     // staff being edited (or 'new')
  const [draft, setDraft] = useState(null);
  const [q, setQ] = useState('');

  const persist = (arr) => { setStaff(arr); saveStaff(arr); };
  const openEdit = (s) => { setSel(s); setDraft({ ...s, access:[...s.access] }); };
  const openNew = () => {
    const id = 'S-' + String(staff.length+1).padStart(2,'0');
    setSel('new');
    setDraft({ id, name:'', email:'', role:'Custom', status:'invited', access:[], assigned:0, resolvedToday:0, sla:0, avatar:'?', kraft:Math.random()>.5, lastActive:'invited' });
  };
  const setD = (k,v) => setDraft(d=>({...d,[k]:v}));
  const toggleAccess = (key) => setDraft(d=>({...d, access: d.access.includes(key)?d.access.filter(x=>x!==key):[...d.access,key]}));

  const save = () => {
    const initials = (draft.name||'?').split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase() || '?';
    const rec = { ...draft, avatar:initials };
    const exists = staff.some(s=>s.id===rec.id);
    persist(exists ? staff.map(s=>s.id===rec.id?rec:s) : [...staff, rec]);
    setSel(null); setDraft(null);
    admin.toast(exists ? 'Permissions updated' : 'Staff member invited');
  };
  const remove = () => { persist(staff.filter(s=>s.id!==draft.id)); setSel(null); setDraft(null); admin.toast('Staff member removed'); };

  const rows = staff.filter(s=>(s.name+s.email+s.role).toLowerCase().includes(q.toLowerCase()));
  const active = staff.filter(s=>s.status==='active').length;
  const avgSla = Math.round(staff.filter(s=>s.sla>0).reduce((a,b)=>a+b.sla,0)/Math.max(1,staff.filter(s=>s.sla>0).length));
  const totalAssigned = staff.reduce((a,b)=>a+b.assigned,0);

  const grouped = SECTION_CATALOG.reduce((m,s)=>{ (m[s.group]=m[s.group]||[]).push(s); return m; },{});

  return (
    <div className="screen-in">
      <PageHead sub={`${staff.length} staff · ${active} active`} title="Team & permissions"
        actions={<><a className="btn btn-ghost" href="Corrutrade Agent.html"><Icon name="arrowR" size={16}/>Agent view</a><Btn variant="ink" icon="plus" onClick={openNew}>Invite staff</Btn></>}/>

      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:18}} className="adm-kpis">
        <KPI label="Staff members" value={String(staff.length)} icon="user"/>
        <KPI label="Active" value={String(active)} delta={`${staff.length-active} invited/off`} icon="check"/>
        <KPI label="Avg. SLA met" value={avgSla+'%'} delta="+2 pts" deltaTone="ok" icon="clock"/>
        <KPI label="Tasks assigned" value={String(totalAssigned)} delta="across team" icon="list"/>
      </div>

      <Toolbar search={q} onSearch={setQ} placeholder="Search staff, roles…"/>

      <div className="card" style={{overflow:'hidden'}}><div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Staff</th><th>Role</th><th>Section access</th><th className="num">Assigned</th><th className="num">SLA</th><th>Status</th><th>Last active</th><th></th></tr></thead>
          <tbody>
            {rows.map(s=>(
              <tr key={s.id} style={{cursor:'pointer'}} onClick={()=>openEdit(s)}>
                <td><div className="row gap10">
                  <div className={`avatar avatar-sm ${s.kraft?'avatar-kraft':'avatar-steel'}`} style={{width:32,height:32}}>{s.avatar}</div>
                  <div><div style={{fontWeight:600, fontSize:13.5}}>{s.name||'—'}</div><div className="mono" style={{fontSize:11, color:'var(--steel)'}}>{s.email}</div></div>
                </div></td>
                <td style={{fontSize:13}}>{s.role}</td>
                <td><div className="row gap4" style={{flexWrap:'wrap', maxWidth:200}}>
                  {s.access.length===0 ? <span className="muted" style={{fontSize:12}}>No access</span>
                   : s.access.slice(0,4).map(a=>(
                    <span key={a} title={sectionMeta(a)?.label} style={{width:24, height:24, borderRadius:'var(--r-xs)', background:'var(--surface-2)', border:'1px solid var(--line)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink-soft)'}}><Icon name={sectionMeta(a)?.icon||'grid'} size={13}/></span>
                  ))}
                  {s.access.length>4 && <span className="mono" style={{fontSize:11, color:'var(--steel)', alignSelf:'center'}}>+{s.access.length-4}</span>}
                </div></td>
                <td className="num">{s.assigned}</td>
                <td className="num mono" style={{fontSize:12.5}}>{s.sla>0?s.sla+'%':'—'}</td>
                <td><StatusPill status={s.status}/></td>
                <td className="mono" style={{fontSize:11.5, color:'var(--steel)'}}>{s.lastActive}</td>
                <td><Icon name="chevR" size={16} style={{color:'var(--steel)'}}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div></div>

      <Drawer open={!!sel} onClose={()=>{setSel(null);setDraft(null);}} width={500}
        sub={sel==='new'?'Invite staff':draft?.id} title={sel==='new'?'New staff member':(draft?.name||'Staff')}
        footer={draft && <>
          {sel!=='new' && <Btn variant="ghost" onClick={remove} style={{color:'var(--bad)', borderColor:'var(--bad-soft)'}}><Icon name="trash" size={15}/></Btn>}
          <a className="btn btn-soft" href="Corrutrade Agent.html" onClick={()=>setCurrentAgentId(draft.id)} style={{flex:draft?1:'none'}}><Icon name="arrowR" size={15}/>Open dashboard</a>
          <Btn variant="accent" block icon="check" onClick={save}>{sel==='new'?'Send invite':'Save changes'}</Btn>
        </>}>
        {draft && <>
          <div className="eyebrow" style={{marginBottom:10}}>Profile</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12}}>
            <Field label="Full name"><input className="input" value={draft.name} onChange={e=>setD('name',e.target.value)} placeholder="Jane Doe"/></Field>
            <Field label="Status"><select className="select" value={draft.status} onChange={e=>setD('status',e.target.value)}><option value="active">Active</option><option value="invited">Invited</option><option value="suspended">Suspended</option></select></Field>
          </div>
          <Field label="Email" style={{marginBottom:12}}><input className="input" value={draft.email} onChange={e=>setD('email',e.target.value)} placeholder="name@corrutrade.com"/></Field>
          <Field label="Role"><select className="select" value={draft.role} onChange={e=>setD('role',e.target.value)}>{STAFF_ROLES.map(r=><option key={r}>{r}</option>)}</select></Field>

          <div className="row" style={{justifyContent:'space-between', alignItems:'center', margin:'22px 0 4px'}}>
            <div className="eyebrow">Section access</div>
            <div className="row gap8">
              <button className="link" style={{fontSize:12}} onClick={()=>setDraft(d=>({...d,access:SECTION_CATALOG.map(s=>s.key)}))}>All</button>
              <span className="muted">·</span>
              <button className="link" style={{fontSize:12}} onClick={()=>setDraft(d=>({...d,access:[]}))}>None</button>
            </div>
          </div>
          <p className="muted" style={{fontSize:12.5, marginBottom:14}}>Toggle which areas this agent can open. Their dashboard shows only what you grant.</p>

          {Object.entries(grouped).map(([group,items])=>(
            <div key={group} style={{marginBottom:14}}>
              <div className="mono" style={{fontSize:10.5, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--steel)', marginBottom:8}}>{group}</div>
              <div className="col gap8">
                {items.map(s=>{
                  const on=draft.access.includes(s.key);
                  return (
                    <div key={s.key} className="row gap12" style={{padding:'10px 12px', borderRadius:'var(--r-sm)', border:'1px solid '+(on?'var(--ink)':'var(--line)'), background:on?'var(--surface-2)':'var(--surface)'}}>
                      <div style={{width:30, height:30, flex:'none', borderRadius:'var(--r-xs)', background: on?'var(--accent)':'var(--surface-2)', color:'var(--ink)', display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name={s.icon} size={16}/></div>
                      <div className="grow" style={{minWidth:0}}><div style={{fontWeight:600, fontSize:13.5}}>{s.label}</div><div className="muted" style={{fontSize:11.5}}>{s.desc}</div></div>
                      <Switch on={on} onChange={()=>toggleAccess(s.key)}/>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </>}
      </Drawer>
    </div>
  );
}

Object.assign(window, { AdmTeam });
