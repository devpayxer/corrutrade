/* ============================================================
   CORRUTRADE ADMIN — modules 2: Orders, RFQs, Disputes,
   Finance, Taxonomy, Content, Settings
   ============================================================ */

/* ===================== ORDERS ===================== */
function AdmOrders({ admin }) {
  const [q,setQ]=useState(''); const [sel,setSel]=useState(null); const [f,setF]=useState('all');
  const escrowOf = o => o.status==='Delivered'?'released':'held';
  const rows = ORDERS.map(o=>({...o, escrow:escrowOf(o)})).filter(o=>
    (f==='all'||(f==='escrow'?o.escrow==='held':o.status===f)) &&
    (o.id+o.title+o.buyer).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="screen-in">
      <PageHead sub={`${ORDERS.length} orders · ${FINANCE.escrowHeld} in escrow`} title="Orders & escrow"/>
      <Toolbar search={q} onSearch={setQ} placeholder="Search orders…">
        <div className="seg">{[['all','All'],['escrow','In escrow'],['In transit','In transit'],['Delivered','Delivered']].map(([k,l])=>(
          <button key={k} className={f===k?'on':''} onClick={()=>setF(k)}>{l}</button>))}</div>
      </Toolbar>
      <div className="card" style={{overflow:'hidden'}}><div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Order</th><th>Buyer</th><th>Seller</th><th className="num">Total</th><th>Freight</th><th>Escrow</th><th>Fulfilment</th><th></th></tr></thead>
          <tbody>{rows.map(o=>(
            <tr key={o.id} style={{cursor:'pointer'}} onClick={()=>setSel(o)}>
              <td><div className="mono" style={{fontWeight:600, fontSize:13}}>{o.id}</div><div style={{fontSize:12, color:'var(--steel)', maxWidth:190, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{o.title}</div></td>
              <td style={{fontSize:13}}>{o.buyer}</td>
              <td style={{fontSize:13}}>{SELLERS[o.seller].name}</td>
              <td className="num">{money(o.total)}</td>
              <td className="mono" style={{fontSize:12, color:'var(--steel)'}}>{o.freight}</td>
              <td><StatusPill status={o.escrow} label={o.escrow==='held'?'Held':'Released'}/></td>
              <td><StatusPill status={o.status}/></td>
              <td><Icon name="chevR" size={16} style={{color:'var(--steel)'}}/></td>
            </tr>
          ))}</tbody>
        </table>
      </div></div>

      <Drawer open={!!sel} onClose={()=>setSel(null)} sub={sel?.id} title={sel?.title}
        footer={sel && (sel.escrow==='held'
          ? <><Btn variant="ghost" block style={{color:'var(--bad)', borderColor:'var(--bad-soft)'}} onClick={()=>{admin.toast('Refund issued to buyer'); setSel(null);}}>Refund buyer</Btn><Btn variant="accent" block icon="bolt" onClick={()=>{admin.toast('Escrow released to seller'); setSel(null);}}>Release escrow</Btn></>
          : <Btn variant="ghost" block icon="doc">View invoice</Btn>)}>
        {sel && <>
          <div className="row gap8" style={{marginBottom:16}}><StatusPill status={sel.status}/><StatusPill status={sel.escrow} label={sel.escrow==='held'?'Escrow held':'Escrow released'}/></div>
          <div className="eyebrow" style={{marginBottom:6}}>Transaction</div>
          <DRow k="Order total" v={money(sel.total)}/>
          <DRow k="Platform fee (3%)" v={money(Math.round(sel.total*0.03))}/>
          <DRow k="Quantity" v={`${Number(sel.qty).toLocaleString()} ${sel.unit}`}/>
          <DRow k="Buyer" v={sel.buyer} mono={false}/>
          <DRow k="Seller" v={SELLERS[sel.seller].name} mono={false}/>
          <div className="eyebrow" style={{margin:'20px 0 6px'}}>Logistics</div>
          <DRow k="Freight" v={sel.freight}/>
          <DRow k="Ship from" v={SELLERS[sel.seller].loc} mono={false}/>
          <DRow k="Tracking" v={sel.track}/>
          <DRow k="ETA" v={sel.eta}/>
        </>}
      </Drawer>
    </div>
  );
}

/* ===================== RFQs ===================== */
function AdmRFQs({ admin }) {
  const [q,setQ]=useState(''); const [sel,setSel]=useState(null);
  const rows=RFQS.filter(r=>(r.id+r.title+r.buyer).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="screen-in">
      <PageHead sub={`${RFQS.length} active negotiations`} title="RFQs & offers"/>
      <Toolbar search={q} onSearch={setQ} placeholder="Search RFQs…"/>
      <div className="card" style={{overflow:'hidden'}}><div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>RFQ</th><th>Buyer</th><th>Seller</th><th className="num">Qty</th><th className="num">List</th><th className="num">Offer</th><th>Spread</th><th>Status</th><th></th></tr></thead>
          <tbody>{rows.map(r=>{
            const spread=Math.round((1-r.offered/r.asked)*100);
            return (
            <tr key={r.id} style={{cursor:'pointer'}} onClick={()=>setSel(r)}>
              <td><div className="mono" style={{fontWeight:600, fontSize:13}}>{r.id}</div><div style={{fontSize:12, color:'var(--steel)', maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{r.title}</div></td>
              <td style={{fontSize:13}}>{r.buyer}</td>
              <td style={{fontSize:13}}>{SELLERS[r.seller].name}</td>
              <td className="num">{Number(r.qty).toLocaleString()}</td>
              <td className="num">{money(r.asked)}</td>
              <td className="num">{money(r.offered)}</td>
              <td className="mono" style={{fontSize:12.5, color: spread>10?'var(--bad)':'var(--steel)'}}>−{spread}%</td>
              <td><StatusPill status={r.status.toLowerCase()} label={r.status}/></td>
              <td><Icon name="chevR" size={16} style={{color:'var(--steel)'}}/></td>
            </tr>);
          })}</tbody>
        </table>
      </div></div>

      <Drawer open={!!sel} onClose={()=>setSel(null)} sub={sel?.id} title={sel?.title} width={500}>
        {sel && <>
          <div className="row gap8" style={{marginBottom:16}}><StatusPill status={sel.status.toLowerCase()} label={sel.status}/></div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:18}}>
            {[['List',money(sel.asked)],['Offer',money(sel.offered)],['Qty',Number(sel.qty).toLocaleString()]].map(([k,v])=>(
              <div key={k} className="card" style={{padding:'10px 12px'}}><div className="eyebrow" style={{fontSize:10}}>{k}</div><div className="disp" style={{fontSize:17, fontWeight:800, marginTop:4}}>{v}</div></div>
            ))}
          </div>
          <div className="eyebrow" style={{marginBottom:10}}>Conversation</div>
          <div className="col gap12">
            {sel.thread.map((m,i)=>(
              <div key={i} style={{alignSelf: m.who==='buyer'?'flex-start':'flex-end', maxWidth:'85%'}}>
                <div style={{background: m.who==='buyer'?'var(--surface-2)':'var(--ink)', color: m.who==='buyer'?'var(--ink)':'#fff', padding:'10px 13px', borderRadius:'var(--r-md)', fontSize:13.5, lineHeight:1.45, border: m.who==='buyer'?'1px solid var(--line)':'none'}}>{m.msg}</div>
                <div className="mono" style={{fontSize:10.5, color:'var(--steel)', marginTop:3, textAlign: m.who==='buyer'?'left':'right'}}>{m.name} · {m.t}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{padding:'12px 14px', marginTop:18, background:'var(--surface-2)', borderStyle:'dashed'}}>
            <div className="row gap8"><Icon name="shield" size={16} style={{color:'var(--steel)'}}/><span style={{fontSize:12.5}} className="muted">Admin view only — negotiations settle directly between parties. Step in via dispute if needed.</span></div>
          </div>
        </>}
      </Drawer>
    </div>
  );
}

/* ===================== DISPUTES ===================== */
function AdmDisputes({ admin }) {
  const [sel,setSel]=useState(null);
  const [items,setItems]=useState(DISPUTES);
  const resolve=(id,how)=>{ setItems(it=>it.map(d=>d.id===id?{...d,status:'resolved',escrow:'released',resolution:how}:d)); setSel(s=>s&&{...s,status:'resolved',resolution:how}); admin.toast('Dispute resolved'); };
  const open=items.filter(d=>d.status!=='resolved').length;
  return (
    <div className="screen-in">
      <PageHead sub={`${open} open · ${items.length} total`} title="Disputes"/>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:18}} className="adm-kpis">
        <KPI label="Open" value={String(open)} delta="2 over SLA" deltaTone="bad" icon="chat"/>
        <KPI label="Avg. resolution" value="2.4 days" delta="−0.6 days" deltaTone="ok" icon="clock"/>
        <KPI label="In escrow" value="$2,810" icon="shield"/>
        <KPI label="Resolved · 30d" value="14" delta="92% buyer-favorable" icon="check"/>
      </div>
      <div className="col gap12">
        {items.map(d=>(
          <div key={d.id} className="card card-pad" style={{cursor:'pointer'}} onClick={()=>setSel(d)}>
            <div className="row" style={{justifyContent:'space-between', alignItems:'flex-start', gap:16}}>
              <div className="row gap14" style={{minWidth:0}}>
                <div style={{width:42, height:42, flex:'none', borderRadius:'var(--r-sm)', background: TONE[statusTone(d.status)][0], color:TONE[statusTone(d.status)][1], display:'flex', alignItems:'center', justifyContent:'center'}}><Icon name="chat" size={20}/></div>
                <div style={{minWidth:0}}>
                  <div className="row gap8" style={{marginBottom:3}}><span className="mono" style={{fontSize:11, color:'var(--steel)'}}>{d.id} · {d.order}</span><span className="badge badge-surplus">{d.type}</span></div>
                  <div style={{fontWeight:600, fontSize:14}}>{d.buyer} <span className="muted" style={{fontWeight:400}}>vs</span> {d.seller}</div>
                  <p className="muted" style={{fontSize:13, marginTop:4, lineHeight:1.4}}>{d.desc}</p>
                </div>
              </div>
              <div style={{textAlign:'right', flex:'none'}}>
                <div className="price"><span className="amt" style={{fontSize:18}}>{money(d.amount)}</span></div>
                <div style={{marginTop:8}}><StatusPill status={d.status}/></div>
                <div className="mono" style={{fontSize:11, color:'var(--steel)', marginTop:6}}>Opened {d.opened}</div>
              </div>
            </div>
            {d.resolution && <div className="row gap8" style={{marginTop:12, padding:'8px 12px', background:'var(--ok-soft)', borderRadius:'var(--r-sm)'}}><Icon name="check" size={14} stroke={3} style={{color:'var(--ok)'}}/><span style={{fontSize:12.5, fontWeight:500, color:'var(--ok)'}}>{d.resolution}</span></div>}
          </div>
        ))}
      </div>

      <Drawer open={!!sel} onClose={()=>setSel(null)} sub={`${sel?.id} · ${sel?.order}`} title={sel?.type}
        footer={sel && sel.status!=='resolved' && <>
          <Btn variant="ghost" block onClick={()=>resolve(sel.id,'Released to seller')}>Favor seller</Btn>
          <Btn variant="accent" block onClick={()=>resolve(sel.id,`Refunded ${money(sel.amount)} to buyer`)}>Refund buyer</Btn>
        </>}>
        {sel && <>
          <div className="row gap8" style={{marginBottom:16}}><StatusPill status={sel.status}/><span className="badge badge-surplus">{sel.type}</span></div>
          <div className="card" style={{padding:'14px 16px', marginBottom:16, background:'var(--surface-2)'}}>
            <p style={{fontSize:14, lineHeight:1.5}}>{sel.desc}</p>
          </div>
          <div className="eyebrow" style={{marginBottom:6}}>Case</div>
          <DRow k="Order" v={sel.order}/>
          <DRow k="Disputed amount" v={money(sel.amount)}/>
          <DRow k="Buyer" v={sel.buyer} mono={false}/>
          <DRow k="Seller" v={sel.seller} mono={false}/>
          <DRow k="Escrow" v={<StatusPill status={sel.escrow} label={sel.escrow==='held'?'Held':'Released'}/>}/>
          <DRow k="Opened" v={sel.opened} mono={false}/>
          {sel.resolution && <><div className="eyebrow" style={{margin:'20px 0 6px'}}>Resolution</div><div className="card" style={{padding:'12px 14px', background:'var(--ok-soft)', borderColor:'transparent'}}><div className="row gap8"><Icon name="check" size={15} stroke={3} style={{color:'var(--ok)'}}/><b style={{fontSize:13}}>{sel.resolution}</b></div></div></>}
        </>}
      </Drawer>
    </div>
  );
}

/* ===================== FINANCE ===================== */
function AdmFinance({ admin }) {
  const [fee,setFee]=useState(FINANCE.feeRate);
  return (
    <div className="screen-in">
      <PageHead sub="Revenue, escrow & payouts" title="Finance"
        actions={<Btn variant="ink" icon="bolt" onClick={()=>admin.toast('Released 4 payouts · $11,240')}>Run payouts</Btn>}/>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:16}} className="adm-kpis">
        <KPI label="GMV · 30d" value={FINANCE.gmv30} delta="+18%" deltaTone="ok" spark={FINANCE.gmvSeries}/>
        <KPI label="Net revenue" value={FINANCE.revenue30} delta="+22%" deltaTone="ok"/>
        <KPI label="Escrow held" value={FINANCE.escrowHeld} delta="across 9 orders" deltaTone="warn"/>
        <KPI label="Payouts pending" value={FINANCE.payoutsPending} delta="ready to release" deltaTone="info"/>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16}} className="adm-2col">
        <div className="card card-pad">
          <div className="eyebrow" style={{marginBottom:16}}>Revenue by source · 30d</div>
          <HBars data={FINANCE.revenueByType.map(([k,v])=>[k,v])} color="var(--accent)" suffix=""/>
          <div className="row" style={{justifyContent:'space-between', marginTop:16, paddingTop:14, borderTop:'1px dashed var(--line-2)'}}>
            <span style={{fontWeight:700, fontSize:14}}>Total net revenue</span><span className="price"><span className="amt">{FINANCE.revenue30}</span></span>
          </div>
        </div>
        <div className="card card-pad">
          <div className="eyebrow" style={{marginBottom:6}}>Platform fee</div>
          <div className="disp" style={{fontSize:40, fontWeight:800, letterSpacing:'-.02em'}}>{fee.toFixed(1)}%</div>
          <p className="muted" style={{fontSize:13, marginTop:4}}>Buyer protection fee applied to material total at checkout.</p>
          <input type="range" min="0" max="8" step="0.5" value={fee} onChange={e=>setFee(+e.target.value)} style={{width:'100%', accentColor:'var(--accent)', marginTop:16}}/>
          <div className="row" style={{justifyContent:'space-between'}}><span className="mono" style={{fontSize:11, color:'var(--steel)'}}>0%</span><span className="mono" style={{fontSize:11, color:'var(--steel)'}}>8%</span></div>
          <Btn variant="ink" block style={{marginTop:14}} onClick={()=>admin.toast(`Fee updated to ${fee.toFixed(1)}%`)}>Save fee</Btn>
        </div>
      </div>

      <div className="card" style={{overflow:'hidden'}}>
        <div className="row" style={{justifyContent:'space-between', padding:'16px 18px', borderBottom:'1px solid var(--line)'}}>
          <b style={{fontSize:14.5}}>Payout schedule</b>
          <span className="badge badge-accent">{FINANCE.payoutsPending} pending</span>
        </div>
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr><th>Date</th><th>Seller</th><th>Order</th><th className="num">Amount</th><th>Status</th><th></th></tr></thead>
          <tbody>{FINANCE.payouts.map((p,i)=>(<tr key={i}>
            <td className="mono" style={{fontSize:12.5}}>{p[0]}</td>
            <td style={{fontSize:13}}>{p[1]}</td>
            <td className="mono" style={{fontSize:12.5}}>{p[2]}</td>
            <td className="num">{p[3]}</td>
            <td><StatusPill status={p[4]}/></td>
            <td>{(p[4]==='pending'||p[4]==='scheduled') ? <Btn variant="soft" size="sm" onClick={()=>admin.toast('Payout released')}>Release</Btn> : <span className="muted" style={{fontSize:12}}>—</span>}</td>
          </tr>))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

/* ===================== TAXONOMY ===================== */
function AdmTaxonomy({ admin }) {
  const [tax,setTax]=useState(()=>JSON.parse(JSON.stringify(TAXONOMY)));
  const toggleCat=i=>setTax(t=>{const c=[...t.categories]; c[i]={...c[i],active:!c[i].active}; return {...t,categories:c};});
  const toggleFlute=i=>setTax(t=>{const c=[...t.flutes]; c[i]={...c[i],active:!c[i].active}; return {...t,flutes:c};});
  const toggleCond=i=>setTax(t=>{const c=[...t.conditions]; c[i]={...c[i],active:!c[i].active}; return {...t,conditions:c};});
  return (
    <div className="screen-in">
      <PageHead sub="Control the marketplace data model" title="Taxonomy"
        actions={<Btn variant="ink" icon="check" onClick={()=>admin.toast('Taxonomy published to marketplace')}>Publish changes</Btn>}/>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}} className="adm-2col">
        {/* categories */}
        <div className="card card-pad">
          <div className="row" style={{justifyContent:'space-between', marginBottom:14}}><b style={{fontSize:14.5}}>Categories</b><Btn variant="soft" size="sm" icon="plus">Add</Btn></div>
          <div className="col gap8">
            {tax.categories.map((c,i)=>(
              <div key={c.key} className="row gap12" style={{padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-sm)', background:c.active?'var(--surface)':'var(--surface-2)'}}>
                <Icon name={c.icon} size={18} style={{color:'var(--ink)'}}/>
                <div className="grow"><div style={{fontWeight:600, fontSize:13.5}}>{c.label}</div><div className="mono" style={{fontSize:11, color:'var(--steel)'}}>{c.count} lots</div></div>
                <Switch on={c.active} onChange={()=>toggleCat(i)}/>
              </div>
            ))}
          </div>
        </div>
        <div className="col gap16">
          {/* flutes */}
          <div className="card card-pad">
            <div className="row" style={{justifyContent:'space-between', marginBottom:14}}><b style={{fontSize:14.5}}>Flute profiles</b><Btn variant="soft" size="sm" icon="plus">Add</Btn></div>
            <div className="col gap8">
              {tax.flutes.map((f,i)=>(
                <div key={f.code} className="row gap12" style={{padding:'9px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-sm)'}}>
                  <span className="mono" style={{fontSize:13, fontWeight:700, width:30}}>{f.code}</span>
                  <span className="grow muted" style={{fontSize:13}}>{f.name}</span>
                  <Switch on={f.active} onChange={()=>toggleFlute(i)}/>
                </div>
              ))}
            </div>
          </div>
          {/* conditions */}
          <div className="card card-pad">
            <div className="row" style={{justifyContent:'space-between', marginBottom:14}}><b style={{fontSize:14.5}}>Conditions</b></div>
            <div className="col gap8">
              {tax.conditions.map((c,i)=>(
                <div key={c.key} className="row gap12" style={{padding:'8px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-sm)'}}>
                  <CondBadge cond={c.key}/><span className="grow"/><Switch on={c.active} onChange={()=>toggleCond(i)}/>
                </div>
              ))}
            </div>
          </div>
          {/* units */}
          <div className="card card-pad">
            <b style={{fontSize:14.5}}>Units of measure</b>
            <div className="row gap8" style={{flexWrap:'wrap', marginTop:12}}>
              {tax.units.map(u=> <span key={u} className="tag">{u}<button style={{display:'flex', color:'var(--steel)', marginLeft:4}}><Icon name="x" size={12}/></button></span>)}
              <button className="tag" style={{borderStyle:'dashed', color:'var(--steel)'}}><Icon name="plus" size={13}/>Add unit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== CONTENT / CMS ===================== */
function AdmContent({ admin }) {
  const [c,setC]=useState(()=>({...CONTENT}));
  const set=(k,v)=>setC(p=>({...p,[k]:v}));
  const toggleFeat=id=>setC(p=>({...p, featured: p.featured.includes(id)?p.featured.filter(x=>x!==id):[...p.featured,id].slice(0,4)}));
  return (
    <div className="screen-in">
      <PageHead sub="Manage the public marketplace" title="Site content"
        actions={<><Btn variant="ghost" icon="arrowR">Preview site</Btn><Btn variant="accent" icon="check" onClick={()=>admin.toast('Homepage published')}>Publish</Btn></>}/>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}} className="adm-2col">
        <div className="col gap16">
          <div className="card card-pad">
            <div className="eyebrow" style={{marginBottom:14}}>Hero</div>
            <Field label="Headline line 1" style={{marginBottom:12}}><input className="input" value={c.heroTitle1} onChange={e=>set('heroTitle1',e.target.value)}/></Field>
            <Field label="Headline line 2 (accent)" style={{marginBottom:12}}><input className="input" value={c.heroTitle2} onChange={e=>set('heroTitle2',e.target.value)}/></Field>
            <Field label="Subheading"><textarea className="textarea" value={c.heroSub} onChange={e=>set('heroSub',e.target.value)}/></Field>
          </div>
          <div className="card card-pad">
            <div className="row" style={{justifyContent:'space-between', marginBottom:12}}><div className="eyebrow">Announcement banner</div><Switch on={c.bannerOn} onChange={v=>set('bannerOn',v)}/></div>
            <input className="input" value={c.bannerText} onChange={e=>set('bannerText',e.target.value)} disabled={!c.bannerOn} style={{opacity:c.bannerOn?1:.5}}/>
          </div>
          <div className="card card-pad">
            <div className="eyebrow" style={{marginBottom:14}}>Homepage stats</div>
            <div className="col gap10">
              {c.stats.map((s,i)=>(
                <div key={i} className="row gap10">
                  <input className="input mono" value={s[0]} onChange={e=>{const st=[...c.stats]; st[i]=[e.target.value,s[1]]; set('stats',st);}} style={{maxWidth:110, fontWeight:700}}/>
                  <input className="input" value={s[1]} onChange={e=>{const st=[...c.stats]; st[i]=[s[0],e.target.value]; set('stats',st);}}/>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card card-pad">
          <div className="row" style={{justifyContent:'space-between', marginBottom:6}}><div className="eyebrow">Featured lots</div><span className="mono" style={{fontSize:12, color:'var(--steel)'}}>{c.featured.length}/4</span></div>
          <p className="muted" style={{fontSize:12.5, marginBottom:14}}>Pick up to 4 lots to spotlight on the homepage.</p>
          <div className="col gap8">
            {LISTINGS.map(l=>{
              const on=c.featured.includes(l.id);
              return (
              <div key={l.id} className="row gap10" style={{padding:'8px 10px', border:'1.5px solid '+(on?'var(--ink)':'var(--line)'), borderRadius:'var(--r-sm)', background:on?'var(--surface-2)':'var(--surface)', cursor:'pointer'}} onClick={()=>toggleFeat(l.id)}>
                <FluteThumb listing={l} style={{width:40, height:30, borderRadius:'var(--r-xs)', flex:'none'}}/>
                <div className="grow" style={{minWidth:0}}><div style={{fontWeight:600, fontSize:12.5, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{l.title}</div><div className="mono" style={{fontSize:10.5, color:'var(--steel)'}}>{l.id}</div></div>
                <div style={{width:22, height:22, borderRadius:'var(--r-xs)', flex:'none', border:'1.5px solid '+(on?'var(--accent)':'var(--line-2)'), background:on?'var(--accent)':'#fff', display:'flex', alignItems:'center', justifyContent:'center'}}>{on&&<Icon name="check" size={13} stroke={3} style={{color:'var(--accent-ink)'}}/>}</div>
              </div>
            );})}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== SETTINGS ===================== */
function AdmSettings({ admin }) {
  const [s,setS]=useState(()=>JSON.parse(JSON.stringify(SETTINGS)));
  const set=(k,v)=>setS(p=>({...p,[k]:v}));
  const setFlag=(k,v)=>setS(p=>({...p,flags:{...p.flags,[k]:v}}));
  const themes=[['default','Charcoal'],['eco','Eco green'],['navy','Trade navy'],['kraft','Kraft']];
  return (
    <div className="screen-in">
      <PageHead sub="Platform configuration" title="Settings"
        actions={<Btn variant="accent" icon="check" onClick={()=>admin.toast('Settings saved')}>Save changes</Btn>}/>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}} className="adm-2col">
        <div className="col gap16">
          <div className="card card-pad">
            <div className="eyebrow" style={{marginBottom:14}}>General</div>
            <Field label="Platform name" style={{marginBottom:14}}><input className="input" value={s.platformName} onChange={e=>set('platformName',e.target.value)}/></Field>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
              <Field label="Buyer fee %"><div className="input-group"><input className="input mono" value={s.feeRate} onChange={e=>set('feeRate',+e.target.value||0)}/><span className="addon">%</span></div></Field>
              <Field label="Listing promo"><div className="input-group"><span className="addon" style={{borderRight:'none', borderRadius:'var(--r-sm) 0 0 var(--r-sm)', borderLeft:'1.5px solid var(--line-2)'}}>$</span><input className="input mono" style={{borderLeft:'none', borderRadius:0}} value={s.listingPromo} onChange={e=>set('listingPromo',+e.target.value||0)}/></div></Field>
            </div>
          </div>
          <div className="card card-pad">
            <div className="eyebrow" style={{marginBottom:8}}>Verification requirements</div>
            {[['reqEIN','Require federal EIN'],['reqPermit','Require reseller permit'],['reqDoc','Require document upload'],['autoApproveLow','Auto-approve low-risk applicants']].map(([k,l])=>(
              <div key={k} className="row" style={{justifyContent:'space-between', padding:'11px 0', borderBottom:'1px solid var(--line)'}}><span style={{fontSize:14}}>{l}</span><Switch on={s[k]} onChange={v=>set(k,v)}/></div>
            ))}
          </div>
        </div>
        <div className="col gap16">
          <div className="card card-pad">
            <div className="eyebrow" style={{marginBottom:8}}>Feature flags</div>
            {[['rfq','RFQ / quote negotiations'],['auctions','Auctions & bidding'],['instantFreight','Instant freight quotes'],['escrow','Escrow buyer protection'],['sustainability','Sustainability metrics']].map(([k,l])=>(
              <div key={k} className="row" style={{justifyContent:'space-between', padding:'11px 0', borderBottom:'1px solid var(--line)'}}><span style={{fontSize:14}}>{l}</span><Switch on={s.flags[k]} onChange={v=>setFlag(k,v)}/></div>
            ))}
          </div>
          <div className="card card-pad">
            <div className="eyebrow" style={{marginBottom:14}}>Brand theme</div>
            <div className="col gap8">
              {themes.map(([k,l])=>(
                <button key={k} onClick={()=>set('theme',k)} className="row gap12" style={{padding:'11px 14px', borderRadius:'var(--r-sm)', border:'1.5px solid '+(s.theme===k?'var(--ink)':'var(--line)'), background:s.theme===k?'var(--surface-2)':'#fff', textAlign:'left'}}>
                  <ThemeSwatch theme={k}/>
                  <span className="grow" style={{fontWeight:600, fontSize:14}}>{l}</span>
                  {s.theme===k && <Icon name="check" size={17} stroke={2.6} style={{color:'var(--ink)'}}/>}
                </button>
              ))}
            </div>
            <p className="muted" style={{fontSize:12, marginTop:12}}>Applies to the public marketplace and this console.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
function ThemeSwatch({ theme }){
  const colors={ default:['#17191D','#F5C518'], eco:['#13261E','#34A26B'], navy:['#0F1E33','#2F6FEB'], kraft:['#2A1D12','#C58A4E'] }[theme];
  return <div className="row" style={{flex:'none'}}>{colors.map((c,i)=> <span key={i} style={{width:18, height:18, background:c, borderRadius: i===0?'var(--r-xs) 0 0 var(--r-xs)':'0 var(--r-xs) var(--r-xs) 0'}}/>)}</div>;
}

Object.assign(window, { AdmOrders, AdmRFQs, AdmDisputes, AdmFinance, AdmTaxonomy, AdmContent, AdmSettings });
