/* ============================================================
   CORRUTRADE — Product / listing detail
   ============================================================ */

function ProductDetail({ nav, app, params }) {
  const l = listingById(params?.id) || LISTINGS[0];
  const s = SELLERS[l.seller];
  const saved = app.saved.has(l.id);
  const [qty, setQty] = useState(l.moq);
  const [tab, setTab] = useState('specs');
  const [activeImg, setActiveImg] = useState(0);
  const isMobile = useIsMobile();
  const related = LISTINGS.filter(x=>x.id!==l.id && (x.flute===l.flute || x.cond===l.cond)).slice(0,4);

  const lineTotal = qty * l.price;
  const initials = s.name.split(' ').slice(0,2).map(w=>w[0]).join('');

  const specs = [
    ['Flute profile', `${l.flute}-Flute`],
    ['Construction', l.wall],
    ['Edge crush (ECT)', l.ect],
    ['Burst (Mullen)', l.burst],
    l.gsm>0 ? ['Board weight', `${l.gsm} GSM`] : null,
    l.dimH>0 ? ['Dimensions (L×W×D)', `${l.dimL}" × ${l.dimW}" × ${l.dimH}"`] : ['Sheet size (L×W)', `${l.dimL}" × ${l.dimW}"`],
    ['Print', l.printed?'Printed':'Plain / unprinted'],
    ['Quantity available', `${Number(l.qty).toLocaleString()} ${l.unit}`],
    ['Pallets', `${l.pallets} (stretch-wrapped)`],
    ['Min. order (MOQ)', `${Number(l.moq).toLocaleString()} ${l.unit}`],
  ].filter(Boolean);

  return (
    <div className="screen-in" style={{background:'var(--paper)', minHeight:'100%'}}>
      {/* breadcrumb */}
      <div className="wrap" style={{padding:'16px 24px 0'}}>
        <div className="row gap8" style={{fontSize:13, color:'var(--steel)'}}>
          <span className="link" style={{borderBottom:'none', color:'var(--steel)'}} onClick={()=>nav('market')}>Marketplace</span>
          <Icon name="chevR" size={13}/>
          <span>{l.flute}-Flute</span>
          <Icon name="chevR" size={13}/>
          <span className="mono" style={{color:'var(--ink)'}}>{l.id}</span>
        </div>
      </div>

      <div className="wrap" style={{padding: isMobile?'14px 16px 96px':'18px 24px 48px', display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 380px', gap: isMobile?20:32, alignItems:'start'}}>
        {/* ===== LEFT: gallery + detail ===== */}
        <div style={{minWidth:0}}>
          <FluteThumb listing={l} style={{aspectRatio:'16/10', borderRadius:'var(--r-lg)', border:'1px solid var(--line)'}}>
            <div style={{position:'absolute', top:16, left:16}} className="row gap8">
              <CondBadge cond={l.cond} size="lg"/>
              <span className="badge" style={{background:'rgba(23,25,29,.7)', color:'#fff', borderColor:'transparent'}}>{l.id}</span>
            </div>
            {/* faux blueprint dims overlay */}
            <div style={{position:'absolute', bottom:16, right:16, background:'rgba(23,25,29,.78)', color:'#fff', padding:'8px 12px', borderRadius:'var(--r-sm)', fontFamily:'var(--font-mono)', fontSize:12}}>
              {l.dimH>0 ? `${l.dimL}×${l.dimW}×${l.dimH}"` : `${l.dimL}×${l.dimW}"`} · {l.flute}-Flute
            </div>
            <Icon name={l.printed?'mailer':'box'} size={86} style={{color:'rgba(255,255,255,.55)'}}/>
          </FluteThumb>
          <div className="row gap10 scroll-tabs" style={{marginTop:12, flexWrap:'nowrap'}}>
            {[0,1,2,3].map(i=>(
              <FluteThumb key={i} listing={l} onClick={()=>setActiveImg(i)}
                style={{width:80, height:60, flex:'none', borderRadius:'var(--r-sm)', cursor:'pointer', border: activeImg===i?'2px solid var(--ink)':'1px solid var(--line)', opacity:activeImg===i?1:.7}}/>
            ))}
            <div style={{width:80, height:60, flex:'none', borderRadius:'var(--r-sm)', border:'1px dashed var(--line-2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--steel)', fontSize:11, fontFamily:'var(--font-mono)', textAlign:'center'}}>+ photos</div>
          </div>

          {/* title */}
          <h1 className="disp" style={{fontSize: isMobile?23:30, fontWeight:800, letterSpacing:'-.02em', marginTop: isMobile?18:26, lineHeight:1.05}}>{l.title}</h1>
          <div className="row gap16" style={{marginTop:12, flexWrap:'wrap'}}>
            <span className="spec-pill"><span className="lbl">FLUTE</span><b>{l.flute}</b></span>
            <span className="spec-pill"><span className="lbl">ECT</span><b>{l.ect}</b></span>
            <span className="spec-pill"><span className="lbl">QTY</span><b>{Number(l.qty).toLocaleString()}</b></span>
            <span className="spec-pill"><Icon name="pin" size={13} style={{color:'var(--steel)'}}/><b>{l.city}, {l.state}</b></span>
            <span className="spec-pill"><Icon name="clock" size={13} style={{color:'var(--steel)'}}/>{l.posted}</span>
          </div>

          {/* tabs */}
          <div className="row gap24 scroll-tabs" style={{marginTop: isMobile?22:28, borderBottom:'1px solid var(--line)', flexWrap:'nowrap'}}>
            {[['specs','Specifications'],['desc','Description'],['logistics','Logistics & freight'],['seller','About seller']].map(([k,lbl])=>(
              <button key={k} onClick={()=>setTab(k)}
                style={{fontSize:14, fontWeight:600, padding:'0 0 12px', color: tab===k?'var(--ink)':'var(--steel)', whiteSpace:'nowrap',
                  borderBottom:'2px solid '+(tab===k?'var(--accent)':'transparent'), marginBottom:-1}}>{lbl}</button>
            ))}
          </div>

          <div style={{paddingTop:22}}>
            {tab==='specs' && (
              <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:'0 40px'}}>
                {specs.map(([k,v],i)=>(
                  <div key={k} className="row" style={{justifyContent:'space-between', padding:'11px 0', borderBottom:'1px solid var(--line)'}}>
                    <span className="muted" style={{fontSize:13.5}}>{k}</span>
                    <span className="mono" style={{fontSize:13.5, fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
            )}
            {tab==='desc' && (
              <div className="col gap16">
                <p style={{fontSize:15, lineHeight:1.6}}>{l.notes}</p>
                <div className="card" style={{padding:'14px 16px', background:'var(--surface-2)', borderStyle:'dashed'}}>
                  <div className="row gap8" style={{marginBottom:6}}><Icon name="tag" size={16} style={{color:'var(--kraft-deep)'}}/><b style={{fontSize:13.5}}>Print detail</b></div>
                  <p className="muted" style={{fontSize:13.5, lineHeight:1.5}}>{l.printDesc}</p>
                </div>
                <p className="muted" style={{fontSize:13.5, lineHeight:1.5}}>Sold as a single lot or in MOQ increments. Material is stored indoors and palletized for LTL or FTL freight. Inspection samples available on request before purchase.</p>
              </div>
            )}
            {tab==='logistics' && <LogisticsTab l={l}/>}
            {tab==='seller' && <SellerTab s={s} initials={initials} nav={nav}/>}
          </div>
        </div>

        {/* ===== RIGHT: buy box ===== */}
        <div style={{position: isMobile?'static':'sticky', top:'calc(var(--nav-h) + 16px)', display:'flex', flexDirection:'column', gap:14, minWidth:0}}>
          <div className="card" style={{padding:'20px', overflow:'visible'}}>
            <div className="row" style={{justifyContent:'space-between', alignItems:'flex-start'}}>
              <div>
                <div className="price"><span className="amt" style={{fontSize:30}}>{money(l.price)}</span><span className="per" style={{fontSize:13}}> / {l.unit.replace(/s$/,'')}</span></div>
                <div className="mono" style={{fontSize:12, color:'var(--steel)', marginTop:3}}>
                  {l.priceType==='rfq' ? 'Open to offers · negotiate freight' : 'Fixed price · buy now'}
                </div>
              </div>
              <button className={`save ${saved?'on':''}`} onClick={()=>app.toggleSave(l.id)}
                style={{position:'static', width:40, height:40, background:'var(--surface-2)', flex:'none'}}>
                <Icon name="heart" size={18} fill={saved}/>
              </button>
            </div>

            <div className="flute-rule" style={{margin:'16px 0'}}/>

            {/* qty stepper */}
            <Field label={`Order quantity (${l.unit})`}>
              <div className="row gap8">
                <Btn variant="soft" onClick={()=>setQty(Math.max(l.moq, qty-l.moq))} style={{width:42, flex:'none'}}><Icon name="x" size={1} style={{display:'none'}}/>–</Btn>
                <input className="input mono" style={{textAlign:'center', fontWeight:600}} value={qty.toLocaleString()} 
                  onChange={e=>{const v=parseInt(e.target.value.replace(/\D/g,''))||0; setQty(v);}}/>
                <Btn variant="soft" onClick={()=>setQty(Math.min(l.qty, qty+l.moq))} style={{width:42, flex:'none'}}>+</Btn>
              </div>
            </Field>
            <div className="row" style={{justifyContent:'space-between', marginTop:8, fontSize:12.5}}>
              <span className="muted">MOQ {Number(l.moq).toLocaleString()} · {Number(l.qty).toLocaleString()} available</span>
              <button className="link" style={{fontSize:12.5}} onClick={()=>setQty(l.qty)}>Take all</button>
            </div>

            <div className="row" style={{justifyContent:'space-between', alignItems:'baseline', margin:'16px 0', padding:'14px 0', borderTop:'1px dashed var(--line-2)', borderBottom:'1px dashed var(--line-2)'}}>
              <span style={{fontSize:14, fontWeight:600}}>Est. material total</span>
              <span className="price"><span className="amt" style={{fontSize:24}}>{money(lineTotal)}</span></span>
            </div>
            <p className="muted mono" style={{fontSize:11, marginBottom:14}}>+ freight, quoted at checkout based on {l.pallets>10?'FTL':'LTL'} from {l.city}, {l.state}</p>

            {l.priceType==='rfq' ? (
              <>
                <Btn variant="accent" block size="lg" icon="chat" onClick={()=>nav('rfq',{id:l.id, qty})}>Request a quote</Btn>
                <Btn variant="ghost" block style={{marginTop:10}} onClick={()=>{app.addToCart(l.id, qty); nav('checkout');}}>Buy at list price</Btn>
              </>
            ) : (
              <>
                <Btn variant="accent" block size="lg" icon="cart" onClick={()=>{app.addToCart(l.id, qty); nav('checkout');}}>Buy now</Btn>
                <Btn variant="ghost" block style={{marginTop:10}} icon="chat" onClick={()=>nav('rfq',{id:l.id, qty})}>Make an offer</Btn>
              </>
            )}
            <div className="row gap8" style={{marginTop:14, justifyContent:'center', fontSize:12, color:'var(--steel)'}}>
              <Icon name="shieldCheck" size={15} style={{color:'var(--ok)'}}/> Buyer protection · funds held until delivery
            </div>
          </div>

          {/* seller mini card */}
          <div className="card" style={{padding:'16px'}}>
            <div className="row gap12">
              <div className={`avatar avatar-lg ${s.kraft?'avatar-kraft':'avatar-steel'}`}>{initials}</div>
              <div className="grow">
                <div className="row gap6" style={{fontWeight:700, fontSize:14.5}}>{s.name}{s.verified && <Icon name="shieldCheck" size={15} style={{color:'var(--ok)'}}/>}</div>
                <div className="row gap8" style={{fontSize:12.5, color:'var(--steel)', marginTop:2}}><Stars value={s.rating} size={12}/><span>·</span><span>{s.deals} deals</span></div>
              </div>
            </div>
            <div className="row gap8" style={{marginTop:14}}>
              <Btn variant="soft" size="sm" block icon="chat">Message</Btn>
              <Btn variant="soft" size="sm" block onClick={()=>setTab('seller')}>View store</Btn>
            </div>
          </div>
        </div>
      </div>

      {/* related */}
      <div className="wrap" style={{padding: isMobile?'0 16px 40px':'0 24px 56px'}}>
        <h3 className="disp" style={{fontSize: isMobile?20:22, fontWeight:800, letterSpacing:'-.02em', marginBottom:18}}>Similar lots</h3>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'repeat(2,1fr)':'repeat(4,1fr)', gap: isMobile?12:16}}>
          {related.map(r=> <ListingCard key={r.id} listing={r} nav={nav} app={app}/>)}
        </div>
      </div>

      {/* mobile sticky buy bar */}
      {isMobile && (
        <div className="mobile-bar">
          <div style={{flex:'none'}}>
            <div className="price" style={{lineHeight:1}}><span className="amt" style={{fontSize:20}}>{money(l.price)}</span><span className="per">/{l.unit.replace(/s$/,'')}</span></div>
            <div className="mono" style={{fontSize:10.5, color:'var(--steel)', marginTop:2}}>{l.priceType==='rfq'?'Open to offers':'Buy now'}</div>
          </div>
          {l.priceType==='rfq'
            ? <Btn variant="accent" block icon="chat" onClick={()=>nav('rfq',{id:l.id, qty})}>Request quote</Btn>
            : <Btn variant="accent" block icon="cart" onClick={()=>{app.addToCart(l.id, qty); nav('checkout');}}>Buy now</Btn>}
        </div>
      )}
    </div>
  );
}

function LogisticsTab({ l }) {
  const isMobile = useIsMobile();
  const rows=[
    ['Pallet configuration', `${l.pallets} pallets · stretch-wrapped`],
    ['Freight class', l.wall.includes('Triple')?'Class 150':l.wall.includes('Double')?'Class 110':'Class 85'],
    ['Loading', 'Dock + forklift on site'],
    ['Pickup region', `${l.city}, ${l.state}`],
    ['Ship method', l.pallets>10?'FTL (full truckload)':'LTL (less-than-truckload)'],
    ['Lead time', '1–3 business days to dispatch'],
  ];
  return (
    <div className="col gap16">
      <div className="card" style={{padding:'16px 18px', background:'var(--surface-2)'}}>
        <div className="row gap10"><Icon name="truck" size={20} style={{color:'var(--ink)'}}/><b style={{fontSize:14.5}}>Freight is quoted live at checkout</b></div>
        <p className="muted" style={{fontSize:13.5, marginTop:6, lineHeight:1.5}}>Enter your delivery ZIP to get instant LTL/FTL rates from our carrier network, or arrange your own pickup. Corrutrade does not mark up freight.</p>
      </div>
      <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:'0 40px'}}>
        {rows.map(([k,v])=>(
          <div key={k} className="row" style={{justifyContent:'space-between', padding:'11px 0', borderBottom:'1px solid var(--line)'}}>
            <span className="muted" style={{fontSize:13.5}}>{k}</span>
            <span className="mono" style={{fontSize:13.5, fontWeight:600}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SellerTab({ s, initials, nav }) {
  const isMobile = useIsMobile();
  return (
    <div className="col gap20">
      <div className="row gap16">
        <div className={`avatar avatar-lg ${s.kraft?'avatar-kraft':'avatar-steel'}`} style={{width:60, height:60, fontSize:20}}>{initials}</div>
        <div>
          <div className="row gap8" style={{fontWeight:700, fontSize:18}}>{s.name}{s.verified && <span className="badge badge-verified"><Icon name="shieldCheck" size={12}/>Verified</span>}</div>
          <div className="row gap10" style={{fontSize:13, color:'var(--steel)', marginTop:5, flexWrap:'wrap'}}>
            <Stars value={s.rating}/><span>·</span><span>{s.deals} completed deals</span><span>·</span><span>Member since {s.since}</span>
          </div>
        </div>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12}}>
        {[['On-time ship','98%'],['Spec accuracy','4.9 / 5'],['Avg. response','< 3 hrs']].map(([k,v])=>(
          <div key={k} className="card" style={{padding:'14px 16px'}}>
            <div className="eyebrow">{k}</div>
            <div className="disp" style={{fontSize:22, fontWeight:800, marginTop:6}}>{v}</div>
          </div>
        ))}
      </div>
      <p className="muted" style={{fontSize:14, lineHeight:1.6}}>{s.name} is a verified corrugated converter based in {s.loc}. They regularly list overruns and surplus board from completed production runs. Pickup and freight coordination available.</p>
    </div>
  );
}

Object.assign(window, { ProductDetail });
