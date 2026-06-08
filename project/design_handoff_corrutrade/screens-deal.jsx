/* ============================================================
   CORRUTRADE — RFQ / negotiate + Checkout / freight
   ============================================================ */

/* ===================== RFQ / QUOTE THREAD ===================== */
function RFQFlow({ nav, app, params }){
  const l = listingById(params?.id) || LISTINGS[3];
  const s = SELLERS[l.seller];
  const isMobile = useIsMobile();
  const existing = params?.thread ? RFQS.find(r=>r.id===params.thread) : null;
  const [qty, setQty] = useState(params?.qty || existing?.qty || l.moq);
  const [offer, setOffer] = useState(existing?.offered || (l.price*0.85).toFixed(2));
  const [freight, setFreight] = useState('seller');
  const [msg, setMsg] = useState('');
  const [thread, setThread] = useState(existing?.thread || []);
  const [sent, setSent] = useState(!!existing);
  const scroller = useRef(null);

  const send=()=>{
    if(!sent){
      setThread([{who:'buyer', name:'You', t:'just now', msg: msg || `Interested in ${Number(qty).toLocaleString()} ${l.unit} at ${money(offer)}/unit. ${freight==='seller'?'Can you arrange freight?':'We\u2019ll handle pickup.'}`}]);
      setSent(true); setMsg(''); app.toast('Quote request sent to '+s.name);
      setTimeout(()=>{ setThread(t=>[...t,{who:'seller', name:s.name, t:'just now', msg:`Thanks for the offer. We can do ${money((+offer*1.06).toFixed(2))}/unit on ${Number(qty).toLocaleString()} ${l.unit}. Freight quoted separately — where are we delivering?`}]); }, 1400);
    } else if(msg.trim()){
      setThread(t=>[...t,{who:'buyer', name:'You', t:'just now', msg}]); setMsg('');
    }
  };
  useEffect(()=>{ if(scroller.current) scroller.current.scrollTop=scroller.current.scrollHeight; },[thread]);

  const lineTotal = qty*offer;

  return (
    <div className="screen-in" style={{background:'var(--paper)', minHeight:'100%'}}>
      <div className="wrap" style={{padding:'16px 24px 0'}}>
        <div className="row gap8" style={{fontSize:13, color:'var(--steel)'}}>
          <span className="link" style={{borderBottom:'none', color:'var(--steel)'}} onClick={()=>nav('product',{id:l.id})}>{l.id}</span>
          <Icon name="chevR" size={13}/><span style={{color:'var(--ink)'}}>Request a quote</span>
        </div>
      </div>
      <div className="wrap" style={{padding: isMobile?'14px 16px 32px':'18px 24px 48px', display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 380px', gap: isMobile?16:28, alignItems:'start'}}>
        {/* thread */}
        <div className="card" style={{display:'flex', flexDirection:'column', height: isMobile?460:560, overflow:'hidden', order: isMobile?2:0}}>
          <div className="row gap12" style={{padding:'16px 18px', borderBottom:'1px solid var(--line)'}}>
            <div className={`avatar ${s.kraft?'avatar-kraft':'avatar-steel'}`}>{s.name.split(' ').slice(0,2).map(w=>w[0]).join('')}</div>
            <div className="grow"><div className="row gap6" style={{fontWeight:700, fontSize:14.5}}>{s.name}{s.verified&&<Icon name="shieldCheck" size={14} style={{color:'var(--ok)'}}/>}</div><div className="muted" style={{fontSize:12}}>Typically replies in under 3 hrs</div></div>
            {existing && statusBadge(existing.status)}
          </div>

          <div ref={scroller} className="scroll-y" style={{flex:1, padding:'18px', display:'flex', flexDirection:'column', gap:14}}>
            {!sent && thread.length===0 && (
              <div style={{margin:'auto', textAlign:'center', maxWidth:300}}>
                <div style={{width:54, height:54, borderRadius:'var(--r-md)', background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px'}}><Icon name="chat" size={26} style={{color:'var(--steel)'}}/></div>
                <h3 style={{fontSize:16}}>Start the conversation</h3>
                <p className="muted" style={{fontSize:13.5, marginTop:6, lineHeight:1.5}}>Set your quantity, target price and freight terms, then send your quote request.</p>
              </div>
            )}
            {thread.map((m,i)=>(
              <div key={i} style={{alignSelf: m.who==='buyer'?'flex-end':'flex-start', maxWidth:'76%'}}>
                <div style={{background: m.who==='buyer'?'var(--ink)':'var(--surface-2)', color:m.who==='buyer'?'#fff':'var(--ink)', padding:'11px 14px', borderRadius:'var(--r-md)', fontSize:14, lineHeight:1.45, border: m.who==='buyer'?'none':'1px solid var(--line)'}}>{m.msg}</div>
                <div className="row gap6" style={{fontSize:11, color:'var(--steel)', marginTop:4, justifyContent: m.who==='buyer'?'flex-end':'flex-start', paddingInline:4}}>
                  <span>{m.name}</span><span>·</span><span>{m.t}</span>
                </div>
              </div>
            ))}
            {existing?.counter && (
              <div className="card" style={{alignSelf:'flex-start', padding:'12px 14px', borderColor:'var(--accent)', background:'var(--accent-soft)', maxWidth:'80%'}}>
                <div className="eyebrow" style={{marginBottom:4}}>Seller counter-offer</div>
                <div className="row gap10" style={{alignItems:'baseline'}}><span className="price"><span className="amt">{money(existing.counter)}</span><span className="per">/unit</span></span><span className="muted" style={{fontSize:12}}>was {money(existing.asked)}</span></div>
                <div className="row gap8" style={{marginTop:10}}><Btn variant="ink" size="sm" onClick={()=>{app.addToCart(l.id,existing.qty); nav('checkout');}}>Accept & order</Btn><Btn variant="soft" size="sm">Counter</Btn></div>
              </div>
            )}
          </div>

          {sent && (
            <div className="row gap8" style={{padding:'12px 14px', borderTop:'1px solid var(--line)'}}>
              <input className="input" placeholder="Type a message…" value={msg} onChange={e=>setMsg(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}/>
              <Btn variant="accent" onClick={send}><Icon name="arrowR" size={17}/></Btn>
            </div>
          )}
        </div>

        {/* offer builder */}
        <div className="col gap14" style={{position: isMobile?'static':'sticky', top:'calc(var(--nav-h) + 16px)', order: isMobile?1:0}}>
          <div className="card card-pad">
            <div className="row gap12" style={{marginBottom:16}}>
              <FluteThumb listing={l} style={{width:62, height:48, borderRadius:'var(--r-sm)', flex:'none'}}/>
              <div><div style={{fontWeight:600, fontSize:13.5, lineHeight:1.2}}>{l.title}</div><div className="mono" style={{fontSize:11, color:'var(--steel)', marginTop:3}}>List {money(l.price)}/{l.unit.replace(/s$/,'')} · {Number(l.qty).toLocaleString()} avail</div></div>
            </div>

            <Field label="Quantity" style={{marginBottom:14}}><div className="input-group"><input className="input mono" value={qty.toLocaleString()} onChange={e=>setQty(parseInt(e.target.value.replace(/\D/g,''))||0)}/><span className="addon">{l.unit}</span></div></Field>
            <Field label="Your target price / unit" style={{marginBottom:14}}><div className="input-group"><span className="addon" style={{borderRight:'none', borderRadius:'var(--r-sm) 0 0 var(--r-sm)', borderLeft:'1.5px solid var(--line-2)'}}>$</span><input className="input mono" style={{borderLeft:'none', borderRadius:0}} value={offer} onChange={e=>setOffer(e.target.value)}/><span className="addon">/unit</span></div></Field>
            <Field label="Freight">
              <div className="seg" style={{width:'100%'}}>
                {[['seller','Seller ships'],['buyer','I\u2019ll pick up']].map(([k,lb])=>(<button key={k} className={freight===k?'on':''} style={{flex:1}} onClick={()=>setFreight(k)}>{lb}</button>))}
              </div>
            </Field>

            <div className="card" style={{padding:'12px 14px', margin:'16px 0', background:'var(--surface-2)'}}>
              <div className="row" style={{justifyContent:'space-between', fontSize:13}}><span className="muted">Offer total</span><span className="price"><span className="amt" style={{fontSize:20}}>{money(lineTotal)}</span></span></div>
              <div className="row" style={{justifyContent:'space-between', fontSize:12, marginTop:6}}><span className="muted">vs list</span><span className="mono delta-up" style={{fontWeight:600}}>−{Math.round((1-offer/l.price)*100)||0}%</span></div>
            </div>

            {!sent ? (
              <Btn variant="accent" block size="lg" icon="chat" onClick={send}>Send quote request</Btn>
            ) : (
              <Btn variant="ink" block size="lg" icon="cart" onClick={()=>{app.addToCart(l.id,qty); nav('checkout');}}>Convert to order</Btn>
            )}
            <p className="muted mono" style={{fontSize:11, textAlign:'center', marginTop:10}}>No payment until you accept a final quote</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== CHECKOUT / FREIGHT ===================== */
function Checkout({ nav, app, params }){
  const tracking = params?.view;
  const isMobile = useIsMobile();
  const items = app.cart.length ? app.cart : [{id:'L-4821', qty:2000}];
  const [step,setStep]=useState(tracking?3:0);
  const [zip,setZip]=useState('60601');
  const [freightOpt,setFreightOpt]=useState('ltl');

  const lines = items.map(it=>{ const l=listingById(it.id); return {l, qty:it.qty, sub: it.qty*l.price}; }).filter(x=>x.l);
  const material = lines.reduce((a,b)=>a+b.sub,0);
  const freightCost = freightOpt==='ltl'?285:freightOpt==='ftl'?640:0;
  const fee = Math.round(material*0.03);
  const total = material+freightCost+fee;

  const steps=['Review','Freight','Payment','Confirmed'];

  if(tracking){
    const o = ORDERS.find(x=>x.id===tracking) || ORDERS[0];
    return <OrderTracking o={o} nav={nav}/>;
  }

  return (
    <div className="screen-in" style={{background:'var(--paper)', minHeight:'100%'}}>
      <div style={{background:'var(--surface)', borderBottom:'1px solid var(--line)'}}>
        <div className="wrap" style={{padding: isMobile?'12px 16px':'16px 24px'}}>
          <div className="row" style={{justifyContent:'space-between', gap:12}}>
            <h1 className="disp" style={{fontSize: isMobile?19:22, fontWeight:800, letterSpacing:'-.02em'}}>Checkout</h1>
            <div className="steps">
              {steps.map((s,i)=>(<React.Fragment key={i}>
                <div className={`step ${i<step?'done':i===step?'on':''}`}><div className="n" style={{width:24, height:24, fontSize:12}}>{i<step?<Icon name="check" size={12} stroke={3}/>:i+1}</div>{!isMobile && <span className="lbl" style={{fontSize:12.5}}>{s}</span>}</div>
                {i<3 && <div className={`step-bar ${i<step?'done':''}`} style={{width: isMobile?18:32, margin: isMobile?'0 5px':'0 8px'}}/>}
              </React.Fragment>))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap" style={{padding: isMobile?'16px':'24px', display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 360px', gap: isMobile?16:28, alignItems:'start'}}>
        <div className="card card-pad" style={{padding: isMobile?'18px':'24px'}}>
          {step===0 && (
            <div>
              <h2 className="disp" style={{fontSize:20, fontWeight:800, letterSpacing:'-.02em', marginBottom:18}}>Review your order</h2>
              {lines.map(({l,qty,sub})=>(
                <div key={l.id} className="row gap14" style={{padding:'14px 0', borderBottom:'1px solid var(--line)'}}>
                  <FluteThumb listing={l} style={{width:72, height:56, borderRadius:'var(--r-sm)', flex:'none'}}/>
                  <div className="grow"><div className="row gap8" style={{marginBottom:3}}><CondBadge cond={l.cond}/></div><div style={{fontWeight:600, fontSize:14}}>{l.title}</div><div className="mono" style={{fontSize:11.5, color:'var(--steel)', marginTop:3}}>{Number(qty).toLocaleString()} {l.unit} × {money(l.price)} · from {l.city}, {l.state}</div></div>
                  <div className="price"><span className="amt" style={{fontSize:18}}>{money(sub)}</span></div>
                </div>
              ))}
              <div className="card" style={{padding:'14px 16px', marginTop:18, background:'var(--surface-2)', borderStyle:'dashed'}}>
                <div className="row gap8"><Icon name="shieldCheck" size={17} style={{color:'var(--ok)'}}/><span style={{fontSize:13, fontWeight:600}}>Funds are held in escrow and released to the seller only after you confirm delivery.</span></div>
              </div>
            </div>
          )}
          {step===1 && (
            <div>
              <h2 className="disp" style={{fontSize:20, fontWeight:800, letterSpacing:'-.02em', marginBottom:6}}>Freight & delivery</h2>
              <p className="muted" style={{fontSize:14, marginBottom:18}}>Live rates from our carrier network — no markup.</p>
              <div className="row gap10" style={{marginBottom:18, maxWidth:320}}>
                <Field label="Delivery ZIP" style={{flex:1}}><input className="input mono" value={zip} onChange={e=>setZip(e.target.value)}/></Field>
                <Btn variant="soft" style={{alignSelf:'flex-end', height:42}}>Update rates</Btn>
              </div>
              <div className="col gap10">
                {[['ltl','LTL freight','3–5 business days','$285','Best for under 6 pallets'],['ftl','FTL — full truckload','2–3 business days','$640','Dedicated truck, fastest'],['pickup','I\u2019ll arrange pickup','Schedule with seller','Free','Bring your own carrier']].map(([k,t,eta,price,d])=>(
                  <button key={k} onClick={()=>setFreightOpt(k)} className="card" style={{padding:'14px 16px', display:'flex', alignItems:'center', gap:14, textAlign:'left', borderColor:freightOpt===k?'var(--ink)':'var(--line)', borderWidth:freightOpt===k?2:1, background:freightOpt===k?'var(--surface-2)':'#fff'}}>
                    <div style={{width:20, height:20, borderRadius:'50%', border:'2px solid '+(freightOpt===k?'var(--ink)':'var(--line-2)'), display:'flex', alignItems:'center', justifyContent:'center', flex:'none'}}>{freightOpt===k&&<div style={{width:10, height:10, borderRadius:'50%', background:'var(--ink)'}}/>}</div>
                    <Icon name="truck" size={20} style={{color:'var(--steel)', flex:'none'}}/>
                    <div className="grow"><div style={{fontWeight:700, fontSize:14.5}}>{t}</div><div className="muted" style={{fontSize:12.5, marginTop:2}}>{eta} · {d}</div></div>
                    <div className="price"><span className="amt" style={{fontSize:18}}>{price}</span></div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {step===2 && (
            <div>
              <h2 className="disp" style={{fontSize:20, fontWeight:800, letterSpacing:'-.02em', marginBottom:18}}>Payment</h2>
              <div className="seg" style={{marginBottom:20}}>
                <button className="on">Net terms (ACH)</button><button>Card</button><button>Wire</button>
              </div>
              <div className="col gap16" style={{maxWidth:420}}>
                <Field label="Account holder"><input className="input" defaultValue="Northgate Fulfillment LLC"/></Field>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14}}>
                  <Field label="Routing"><input className="input mono" placeholder="•••••••••"/></Field>
                  <Field label="Account"><input className="input mono" placeholder="••••••4471"/></Field>
                </div>
                <Check checked={true} onChange={()=>{}}>Apply my resale certificate (tax-exempt)</Check>
              </div>
            </div>
          )}
          {step===3 && <ConfirmedPanel total={total} nav={nav} app={app}/>}

          {step<3 && (
            <div className="row" style={{justifyContent:'space-between', marginTop:24}}>
              <Btn variant="ghost" icon="chevL" onClick={()=>step>0?setStep(step-1):nav('market')}>{step===0?'Keep browsing':'Back'}</Btn>
              <Btn variant="accent" iconR="arrowR" onClick={()=>setStep(step+1)}>{step===0?'Continue to freight':step===1?'Continue to payment':'Place order'}</Btn>
            </div>
          )}
        </div>

        {/* summary */}
        {step<3 && (
          <div className="card card-pad" style={{position: isMobile?'static':'sticky', top:'calc(var(--nav-h) + 16px)'}}>
            <div className="eyebrow" style={{marginBottom:14}}>Order summary</div>
            <SumRow k="Material" v={money(material)}/>
            <SumRow k={freightOpt==='pickup'?'Freight (pickup)':'Freight'} v={freightCost?money(freightCost):'Free'}/>
            <SumRow k="Buyer protection (3%)" v={money(fee)}/>
            <div className="flute-rule" style={{margin:'14px 0'}}/>
            <div className="row" style={{justifyContent:'space-between', alignItems:'baseline'}}><span style={{fontWeight:700, fontSize:15}}>Total</span><span className="price"><span className="amt" style={{fontSize:26}}>{money(total)}</span></span></div>
            <div className="row gap8" style={{marginTop:16, fontSize:12, color:'var(--steel)'}}><Icon name="shieldCheck" size={15} style={{color:'var(--ok)'}}/>Escrow-protected · released on delivery</div>
          </div>
        )}
      </div>
    </div>
  );
}
function SumRow({k,v}){ return <div className="row" style={{justifyContent:'space-between', padding:'6px 0', fontSize:13.5}}><span className="muted">{k}</span><span className="mono" style={{fontWeight:600}}>{v}</span></div>; }

function ConfirmedPanel({ total, nav, app }){
  return (
    <div style={{textAlign:'center', padding:'20px 0 8px'}}>
      <div style={{width:72, height:72, borderRadius:'50%', background:'var(--ok-soft)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px'}}><Icon name="check" size={38} stroke={3} style={{color:'var(--ok)'}}/></div>
      <h2 className="disp" style={{fontSize:26, fontWeight:800, letterSpacing:'-.02em'}}>Order placed</h2>
      <p className="muted" style={{fontSize:15, marginTop:8}}>PO-22899 · {money(total)} · funds held in escrow</p>
      <div className="card" style={{padding:'16px 20px', margin:'24px auto 0', maxWidth:380, textAlign:'left'}}>
        {[['truck','Freight booked','Carrier assigned, BOL emailed to you'],['doc','Invoice sent','Net-30 terms applied'],['shieldCheck','Escrow active','Released when you confirm delivery']].map(([ic,t,d])=>(
          <div key={t} className="row gap12" style={{padding:'10px 0', borderBottom: t!=='Escrow active'?'1px solid var(--line)':'none'}}>
            <Icon name={ic} size={19} style={{color:'var(--ok)', flex:'none'}}/>
            <div><div style={{fontWeight:600, fontSize:13.5}}>{t}</div><div className="muted" style={{fontSize:12.5}}>{d}</div></div>
          </div>
        ))}
      </div>
      <div className="row gap10" style={{justifyContent:'center', marginTop:24}}>
        <Btn variant="accent" icon="truck" onClick={()=>nav('checkout',{view:'PO-22841'})}>Track shipment</Btn>
        <Btn variant="ghost" onClick={()=>nav('buy')}>View orders</Btn>
      </div>
    </div>
  );
}

function OrderTracking({ o, nav }){
  const l = listingById(o.listing);
  const isMobile = useIsMobile();
  const stages=['Ordered','Processing','Picked up','In transit','Delivered'];
  const cur = o.status==='Delivered'?4:o.status==='In transit'?3:o.status==='Awaiting pickup'?2:1;
  return (
    <div className="screen-in" style={{background:'var(--paper)', minHeight:'100%'}}>
      <div className="wrap" style={{padding:'24px', maxWidth:880}}>
        <div className="row gap8" style={{fontSize:13, color:'var(--steel)', marginBottom:14}}>
          <span className="link" style={{borderBottom:'none', color:'var(--steel)'}} onClick={()=>nav('buy')}>Orders</span><Icon name="chevR" size={13}/><span className="mono" style={{color:'var(--ink)'}}>{o.id}</span>
        </div>
        <div className="card card-pad" style={{padding: isMobile?'18px':'24px'}}>
          <div className="row" style={{justifyContent:'space-between', marginBottom:24, gap:12, flexDirection: isMobile?'column':'row', alignItems: isMobile?'flex-start':'center'}}>
            <div className="row gap14">
              {l && <FluteThumb listing={l} style={{width:72, height:56, borderRadius:'var(--r-sm)', flex:'none'}}/>}
              <div><div className="mono" style={{fontSize:12, color:'var(--steel)'}}>{o.id}</div><h1 className="disp" style={{fontSize:20, fontWeight:800, letterSpacing:'-.02em', marginTop:2}}>{o.title}</h1><div className="muted" style={{fontSize:13, marginTop:4}}>{Number(o.qty).toLocaleString()} {o.unit} · {SELLERS[o.seller].name}</div></div>
            </div>
            {statusBadge(o.status)}
          </div>

          {/* tracker */}
          <div className="row" style={{justifyContent:'space-between', position:'relative', margin:'8px 12px 0'}}>
            <div style={{position:'absolute', top:13, left:14, right:14, height:2, background:'var(--line-2)'}}/>
            <div style={{position:'absolute', top:13, left:14, height:2, background:'var(--ok)', width:`calc(${cur/(stages.length-1)*100}% - 14px)`}}/>
            {stages.map((st,i)=>(
              <div key={st} className="col" style={{alignItems:'center', position:'relative', gap:8, flex:1}}>
                <div style={{width:28, height:28, borderRadius:'50%', background: i<=cur?'var(--ok)':'#fff', border:'2px solid '+(i<=cur?'var(--ok)':'var(--line-2)'), display:'flex', alignItems:'center', justifyContent:'center', color:'#fff'}}>{i<cur?<Icon name="check" size={14} stroke={3}/>:i===cur?<div style={{width:8, height:8, borderRadius:'50%', background:'#fff'}}/>:null}</div>
                <span style={{fontSize: isMobile?10:12, fontWeight:600, textAlign:'center', lineHeight:1.15, color: i<=cur?'var(--ink)':'var(--steel)'}}>{st}</span>
              </div>
            ))}
          </div>

          <div className="flute-rule" style={{margin:'28px 0'}}/>
          <div style={{display:'grid', gridTemplateColumns: isMobile?'repeat(2,1fr)':'repeat(3,1fr)', gap:16}}>
            {[['Carrier & freight',o.freight],['Tracking #',o.track],['Est. delivery',o.eta],['Order total',money(o.total)],['Ship from',SELLERS[o.seller].loc],['Ordered',o.date]].map(([k,v])=>(
              <div key={k}><div className="eyebrow" style={{marginBottom:5}}>{k}</div><div className="mono" style={{fontSize:14, fontWeight:600}}>{v}</div></div>
            ))}
          </div>
          {o.status!=='Delivered' && <div className="row gap10" style={{marginTop:24}}><Btn variant="accent" icon="check">Confirm delivery</Btn><Btn variant="ghost" icon="chat">Message seller</Btn></div>}
          {o.status==='Delivered' && <div className="card" style={{padding:'14px 16px', marginTop:24, background:'var(--ok-soft)', borderColor:'transparent'}}><div className="row gap8"><Icon name="check" size={17} style={{color:'var(--ok)'}} stroke={3}/><b style={{fontSize:13.5}}>Delivered & confirmed — payment released to seller.</b></div></div>}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { RFQFlow, Checkout, OrderTracking });
