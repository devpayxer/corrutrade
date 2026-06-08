/* ============================================================
   CORRUTRADE — Seller & Buyer dashboards
   ============================================================ */

function StatCard({ k, v, d, delta }) {
  return (
    <div className="card card-pad stat">
      <span className="k">{k}</span>
      <span className="v">{v}</span>
      {d && <span className={`d ${delta==='up'?'delta-up':delta==='down'?'delta-down':''}`}>
        {delta && <Icon name="trend" size={13} style={{display:'inline', verticalAlign:-2, marginRight:3, transform: delta==='down'?'scaleY(-1)':'none'}}/>}
        {d}</span>}
    </div>
  );
}

function statusBadge(st){
  const map={
    'Delivered':'badge-ok','In transit':'badge-overrun','Processing':'badge-seconds',
    'Awaiting pickup':'badge-returns','Active':'badge-ok','Draft':'badge-surplus',
    'Sold out':'badge-surplus','Countered':'badge-seconds','Accepted':'badge-ok','Open':'badge-overrun'
  };
  return <span className={`badge ${map[st]||'badge-surplus'}`}><span className="dot"/>{st}</span>;
}

/* ===================== SELLER DASHBOARD ===================== */
function SellerDashboard({ nav, app }) {
  const [tab, setTab] = useState('listings');
  const isMobile = useIsMobile();
  const myListings = LISTINGS.slice(0,6).map((l,i)=>({...l, views: [340,128,512,89,233,402][i], status:['Active','Active','Active','Draft','Active','Sold out'][i], offers:[3,0,2,0,1,0][i]}));
  const myOrders = ORDERS.filter(o=>['midwest','pacrim','greenfib'].includes(o.seller));

  return (
    <div className="screen-in" style={{background:'var(--paper)', minHeight:'100%'}}>
      <DashHeader role="seller" nav={nav}
        title="Seller workspace" sub="Midwest Carton Co. · Columbus, OH"
        cta={<Btn variant="accent" icon="plus" onClick={()=>nav('create')}>New listing</Btn>}/>

      <div className="wrap" style={{padding: isMobile?'0 16px 40px':'0 24px 48px'}}>
        {/* KPIs */}
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr 1fr':'repeat(4,1fr)', gap: isMobile?10:14, marginBottom:24}}>
          <StatCard k="Active lots" v="14" d="2 ending soon" delta=""/>
          <StatCard k="Revenue · 30d" v="$18,240" d="+22% vs prior" delta="up"/>
          <StatCard k="Open offers" v="6" d="3 need reply" delta=""/>
          <StatCard k="Sell-through" v="74%" d="+8 pts" delta="up"/>
        </div>

        {/* tabs */}
        <div className="row gap24 scroll-tabs" style={{borderBottom:'1px solid var(--line)', marginBottom:20, flexWrap:'nowrap'}}>
          {[['listings','My listings'],['orders','Orders'],['offers','Offers & RFQs'],['payouts','Payouts']].map(([k,lbl])=>(
            <button key={k} onClick={()=>setTab(k)} style={{fontSize:14.5, fontWeight:600, padding:'0 0 13px', whiteSpace:'nowrap', color: tab===k?'var(--ink)':'var(--steel)', borderBottom:'2px solid '+(tab===k?'var(--accent)':'transparent'), marginBottom:-1}}>{lbl}</button>
          ))}
        </div>

        {tab==='listings' && (
          <div className="card" style={{overflow:'hidden'}}>
            <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr>
                <th>Listing</th><th>Condition</th><th>Qty</th><th className="num">Price</th><th className="num">Views</th><th className="num">Offers</th><th>Status</th><th></th>
              </tr></thead>
              <tbody>
                {myListings.map(l=>(
                  <tr key={l.id} style={{cursor:'pointer'}} onClick={()=>nav('product',{id:l.id})}>
                    <td><div className="row gap10">
                      <FluteThumb listing={l} style={{width:46, height:36, borderRadius:'var(--r-xs)', flex:'none'}}/>
                      <div><div style={{fontWeight:600, fontSize:13.5, maxWidth:240, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{l.title}</div><div className="mono" style={{fontSize:11, color:'var(--steel)'}}>{l.id}</div></div>
                    </div></td>
                    <td><CondBadge cond={l.cond}/></td>
                    <td className="mono" style={{fontSize:12.5}}>{Number(l.qty).toLocaleString()}<br/><span style={{color:'var(--steel)'}}>{l.unit}</span></td>
                    <td className="num">{money(l.price)}</td>
                    <td className="num muted">{l.views}</td>
                    <td className="num">{l.offers>0 ? <span className="badge badge-accent">{l.offers}</span> : <span className="muted">—</span>}</td>
                    <td>{statusBadge(l.status)}</td>
                    <td><div className="row gap6" onClick={e=>e.stopPropagation()}>
                      <Btn variant="soft" size="sm" onClick={()=>nav('create',{edit:l.id})}><Icon name="edit" size={14}/></Btn>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {tab==='orders' && <OrdersTable orders={myOrders} perspective="seller" nav={nav}/>}

        {tab==='offers' && (
          <div className="col gap12">
            {RFQS.filter(r=>['lonestar','greenfib','delta'].includes(r.seller)||true).slice(0,3).map(r=>(
              <OfferCard key={r.id} rfq={r} role="seller" nav={nav}/>
            ))}
          </div>
        )}

        {tab==='payouts' && <PayoutsPanel/>}
      </div>
    </div>
  );
}

function OrdersTable({ orders, perspective, nav }) {
  return (
    <div className="card" style={{overflow:'hidden'}}>
      <div className="tbl-wrap">
      <table className="tbl">
        <thead><tr>
          <th>Order</th><th>{perspective==='seller'?'Buyer':'Seller'}</th><th>Qty</th>
          <th className="num">Total</th><th>Freight</th><th>Status</th><th className="num">ETA</th><th></th>
        </tr></thead>
        <tbody>
          {orders.map(o=>(
            <tr key={o.id}>
              <td><div style={{fontWeight:600, fontSize:13}} className="mono">{o.id}</div><div style={{fontSize:12, color:'var(--steel)', maxWidth:200, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{o.title}</div></td>
              <td style={{fontSize:13}}>{perspective==='seller'?o.buyer:SELLERS[o.seller].name}</td>
              <td className="mono" style={{fontSize:12.5}}>{Number(o.qty).toLocaleString()} {o.unit}</td>
              <td className="num">{money(o.total)}</td>
              <td className="mono" style={{fontSize:12, color:'var(--steel)'}}>{o.freight}</td>
              <td>{statusBadge(o.status)}</td>
              <td className="num mono" style={{fontSize:12.5}}>{o.eta}</td>
              <td><Btn variant="soft" size="sm" onClick={()=>nav('checkout',{view:o.id})}>Track</Btn></td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

function OfferCard({ rfq, role, nav }) {
  const l = listingById(rfq.listing);
  return (
    <div className="card card-pad" style={{cursor:'pointer'}} onClick={()=>nav('rfq',{id:rfq.listing, thread:rfq.id})}>
      <div className="row" style={{justifyContent:'space-between', alignItems:'flex-start'}}>
        <div className="row gap12">
          {l && <FluteThumb listing={l} style={{width:54, height:42, borderRadius:'var(--r-sm)', flex:'none'}}/>}
          <div>
            <div className="row gap8" style={{marginBottom:3}}><span className="mono" style={{fontSize:11, color:'var(--steel)'}}>{rfq.id}</span>{statusBadge(rfq.status)}</div>
            <div style={{fontWeight:600, fontSize:14}}>{rfq.title}</div>
            <div className="muted" style={{fontSize:12.5, marginTop:3}}>{role==='seller'?rfq.buyer:SELLERS[rfq.seller].name} · {Number(rfq.qty).toLocaleString()} {rfq.unit}</div>
          </div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="mono" style={{fontSize:12, color:'var(--steel)'}}>List {money(rfq.asked)} · Offer {money(rfq.offered)}</div>
          <div className="row gap8" style={{marginTop:8, justifyContent:'flex-end'}}>
            <Icon name="chat" size={15} style={{color:'var(--steel)'}}/>
            <span style={{fontSize:12.5, fontWeight:600}}>{rfq.thread.length} messages</span>
            <Icon name="chevR" size={15} style={{color:'var(--steel)'}}/>
          </div>
        </div>
      </div>
    </div>
  );
}

function PayoutsPanel(){
  const isMobile = useIsMobile();
  const rows=[
    ['Jun 5','PO-22788','Bayside Goods','$840','Pending'],
    ['Jun 2','PO-22754','Northgate Fulfillment','$290','Paid'],
    ['May 30','PO-22710','Sunrise Bakery Group','$700','Paid'],
    ['May 24','PO-22688','Cascade Industrial','$1,640','Paid'],
  ];
  return (
    <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'320px 1fr', gap:20, alignItems:'start'}}>
      <div className="card card-pad">
        <div className="eyebrow">Available balance</div>
        <div className="disp" style={{fontSize:38, fontWeight:800, letterSpacing:'-.02em', margin:'8px 0 4px'}}>$2,630</div>
        <div className="muted" style={{fontSize:13}}>$840 pending delivery confirmation</div>
        <Btn variant="accent" block style={{marginTop:16}} icon="bolt">Withdraw to bank</Btn>
        <div className="flute-rule" style={{margin:'16px 0'}}/>
        <div className="row" style={{justifyContent:'space-between', fontSize:13}}><span className="muted">Payout account</span><span className="mono">•••• 4471</span></div>
      </div>
      <div className="card" style={{overflow:'hidden'}}>
        <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Date</th><th>Order</th><th>Buyer</th><th className="num">Amount</th><th>Status</th></tr></thead>
          <tbody>{rows.map((r,i)=>(<tr key={i}>
            <td className="mono" style={{fontSize:12.5}}>{r[0]}</td>
            <td className="mono" style={{fontSize:12.5}}>{r[1]}</td>
            <td style={{fontSize:13}}>{r[2]}</td>
            <td className="num">{r[3]}</td>
            <td>{statusBadge(r[4]==='Paid'?'Delivered':'Processing')}</td>
          </tr>))}</tbody>
        </table>
        </div>
      </div>
    </div>
  );
}

/* ===================== BUYER DASHBOARD ===================== */
function BuyerDashboard({ nav, app }) {
  const [tab, setTab] = useState('orders');
  const isMobile = useIsMobile();
  const myOrders = ORDERS.filter(o=>['Northgate Fulfillment','Bayside Goods'].includes(o.buyer)||true).slice(0,4);
  const savedListings = LISTINGS.filter(l=>app.saved.has(l.id));

  return (
    <div className="screen-in" style={{background:'var(--paper)', minHeight:'100%'}}>
      <DashHeader role="buyer" nav={nav}
        title="Buyer workspace" sub="Northgate Fulfillment · purchasing"
        cta={<Btn variant="accent" icon="search" onClick={()=>nav('market')}>Browse stock</Btn>}/>

      <div className="wrap" style={{padding: isMobile?'0 16px 40px':'0 24px 48px'}}>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr 1fr':'repeat(4,1fr)', gap: isMobile?10:14, marginBottom:24}}>
          <StatCard k="Open orders" v="3" d="1 arriving today" delta=""/>
          <StatCard k="Spend · 30d" v="$5,160" d="vs $42k mill quote" delta="up"/>
          <StatCard k="Saved lots" v={String(savedListings.length||4)} d="2 price-dropped" delta=""/>
          <StatCard k="Active RFQs" v="2" d="1 countered" delta=""/>
        </div>

        <div className="row gap24 scroll-tabs" style={{borderBottom:'1px solid var(--line)', marginBottom:20, flexWrap:'nowrap'}}>
          {[['orders','Orders'],['saved','Saved lots'],['rfqs','My RFQs'],['alerts','Sourcing alerts']].map(([k,lbl])=>(
            <button key={k} onClick={()=>setTab(k)} style={{fontSize:14.5, fontWeight:600, padding:'0 0 13px', whiteSpace:'nowrap', color: tab===k?'var(--ink)':'var(--steel)', borderBottom:'2px solid '+(tab===k?'var(--accent)':'transparent'), marginBottom:-1}}>{lbl}</button>
          ))}
        </div>

        {tab==='orders' && <OrdersTable orders={myOrders} perspective="buyer" nav={nav}/>}

        {tab==='saved' && (
          savedListings.length ? (
            <div style={{display:'grid', gridTemplateColumns: isMobile?'repeat(2,1fr)':'repeat(4,1fr)', gap: isMobile?12:16}}>
              {savedListings.map(l=> <ListingCard key={l.id} listing={l} nav={nav} app={app}/>)}
            </div>
          ) : (
            <div className="card card-pad" style={{textAlign:'center', padding:'48px'}}>
              <Icon name="heart" size={34} style={{color:'var(--line-2)', margin:'0 auto'}}/>
              <h3 style={{marginTop:12, fontSize:16}}>No saved lots yet</h3>
              <p className="muted" style={{marginTop:5, fontSize:14}}>Tap the heart on any listing to track it here.</p>
              <Btn variant="ghost" style={{margin:'16px auto 0'}} onClick={()=>nav('market')}>Browse stock</Btn>
            </div>
          )
        )}

        {tab==='rfqs' && (
          <div className="col gap12">
            {RFQS.map(r=> <OfferCard key={r.id} rfq={r} role="buyer" nav={nav}/>)}
          </div>
        )}

        {tab==='alerts' && <AlertsPanel/>}
      </div>
    </div>
  );
}

function AlertsPanel(){
  const isMobile = useIsMobile();
  const alerts=[
    ['C-Flute RSC · 32 ECT','Columbus 250mi','$0.50/box','12 matches'],
    ['Double Wall sheets','Any region','Any','4 matches'],
    ['Recycled PCW board','Southeast','RFQ ok','New today'],
  ];
  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr', gap:14}}>
      <div className="card card-pad" style={{background:'var(--surface-2)', borderStyle:'dashed', display:'flex', alignItems: isMobile?'flex-start':'center', justifyContent:'space-between', flexDirection: isMobile?'column':'row', gap: isMobile?14:0}}>
        <div className="row gap12"><Icon name="bell" size={20}/><div><b style={{fontSize:14}}>Get alerted when matching stock is listed</b><p className="muted" style={{fontSize:13, marginTop:2}}>We'll email you the moment a seller posts board that fits your spec.</p></div></div>
        <Btn variant="ink" icon="plus" block={isMobile}>New alert</Btn>
      </div>
      <div className="card" style={{overflow:'hidden'}}>
        <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Specification</th><th>Region</th><th>Max price</th><th>Matches</th><th></th></tr></thead>
          <tbody>{alerts.map((a,i)=>(<tr key={i}>
            <td style={{fontWeight:600, fontSize:13.5}}>{a[0]}</td>
            <td className="muted" style={{fontSize:13}}>{a[1]}</td>
            <td className="mono" style={{fontSize:13}}>{a[2]}</td>
            <td><span className="badge badge-accent">{a[3]}</span></td>
            <td><Btn variant="soft" size="sm">Edit</Btn></td>
          </tr>))}</tbody>
        </table>
        </div>
      </div>
    </div>
  );
}

function DashHeader({ role, title, sub, cta, nav }) {
  const isMobile = useIsMobile();
  return (
    <div style={{background:'var(--surface)', borderBottom:'1px solid var(--line)'}}>
      <div className="wrap" style={{padding: isMobile?'18px 16px':'22px 24px'}}>
        <div className="row" style={{justifyContent:'space-between', gap:14, flexDirection: isMobile?'column':'row', alignItems: isMobile?'stretch':'center'}}>
          <div className="row gap14">
            <div className={`avatar avatar-lg ${role==='seller'?'avatar-kraft':'avatar-steel'}`}>{role==='seller'?'MC':'NF'}</div>
            <div>
              <div className="eyebrow" style={{marginBottom:4}}>{role==='seller'?'Selling':'Buying'}</div>
              <h1 className="disp" style={{fontSize:24, fontWeight:800, letterSpacing:'-.02em'}}>{title}</h1>
              <div className="muted" style={{fontSize:13.5, marginTop:2}}>{sub}</div>
            </div>
          </div>
          {isMobile ? <div>{cta}</div> : cta}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SellerDashboard, BuyerDashboard, OrdersTable, statusBadge, StatCard });
