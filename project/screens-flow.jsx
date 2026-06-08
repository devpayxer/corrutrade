/* ============================================================
   CORRUTRADE — Create listing + Business registration
   ============================================================ */

/* ===================== CREATE LISTING ===================== */
function CreateListing({ nav, app }) {
  const [step, setStep] = useState(0);
  const isMobile = useIsMobile();
  const [f, setF] = useState({
    title:'', cond:'overrun', flute:'C', wall:'Single Wall', ect:'32 ECT', burst:'200#',
    dimL:'', dimW:'', dimH:'', gsm:'', printed:false, printDesc:'',
    qty:'', unit:'boxes', pallets:'', moq:'', price:'', priceType:'fixed',
    city:'Columbus', state:'OH', notes:''
  });
  const set = (k,v)=>setF(p=>({...p,[k]:v}));
  const steps=['Category & condition','Specifications','Quantity & price','Photos & freight','Review'];

  const next=()=>{ if(step<4) setStep(step+1); else { app.toast('Listing published · live on marketplace'); nav('sell'); } };
  const back=()=>{ step>0?setStep(step-1):nav('sell'); };

  return (
    <div className="screen-in" style={{background:'var(--paper)', minHeight:'100%'}}>
      <div style={{background:'var(--surface)', borderBottom:'1px solid var(--line)'}}>
        <div className="wrap" style={{padding:'18px 24px'}}>
          <div className="row" style={{justifyContent:'space-between'}}>
            <div><div className="eyebrow" style={{marginBottom:4}}>New listing</div><h1 className="disp" style={{fontSize:22, fontWeight:800, letterSpacing:'-.02em'}}>List surplus board</h1></div>
            <Btn variant="ghost" onClick={()=>nav('sell')}><Icon name="x" size={16}/> Cancel</Btn>
          </div>
        </div>
      </div>

      <div className="wrap" style={{padding: isMobile?'18px 16px 56px':'28px 24px 56px', display:'grid', gridTemplateColumns: isMobile?'1fr':'220px 1fr', gap: isMobile?18:36, alignItems:'start'}}>
        {/* steps — vertical on desktop, horizontal strip on mobile */}
        {isMobile ? (
          <div className="row gap6 scroll-tabs" style={{paddingBottom:4}}>
            {steps.map((s,i)=>(
              <div key={i} className="row gap8" style={{flex:'none', padding:'8px 12px', borderRadius:'var(--r-sm)', background: i===step?'var(--ink)':'var(--surface)', border:'1px solid '+(i===step?'var(--ink)':'var(--line)'), whiteSpace:'nowrap'}}>
                <div className="mono" style={{fontSize:12, fontWeight:600, width:20, height:20, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', background: i<step?'var(--ok)':i===step?'var(--accent)':'var(--surface-2)', color: i<step?'#fff':i===step?'var(--accent-ink)':'var(--steel)'}}>{i<step?'✓':i+1}</div>
                <span style={{fontSize:12.5, fontWeight:600, color: i===step?'#fff':'var(--steel)'}}>{s}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="col gap2" style={{position:'sticky', top:'calc(var(--nav-h) + 16px)'}}>
            {steps.map((s,i)=>(
              <button key={i} onClick={()=>i<step&&setStep(i)} className="row gap12" style={{padding:'10px 0', textAlign:'left', cursor:i<step?'pointer':'default'}}>
                <div className={`step ${i<step?'done':i===step?'on':''}`}><div className="n">{i<step?<Icon name="check" size={14} stroke={3}/>:i+1}</div></div>
                <span style={{fontSize:13.5, fontWeight:600, color: i===step?'var(--ink)':i<step?'var(--ink-soft)':'var(--steel)'}}>{s}</span>
              </button>
            ))}
          </div>
        )}

        {/* step body */}
        <div style={{maxWidth: isMobile?'none':620}}>
          <div className="card card-pad" style={{padding:'26px'}}>
            {step===0 && <Step0 f={f} set={set}/>}
            {step===1 && <Step1 f={f} set={set}/>}
            {step===2 && <Step2 f={f} set={set}/>}
            {step===3 && <Step3 f={f} set={set}/>}
            {step===4 && <Step4 f={f}/>}
          </div>
          <div className="row" style={{justifyContent:'space-between', marginTop:18}}>
            <Btn variant="ghost" icon="chevL" onClick={back}>{step===0?'Cancel':'Back'}</Btn>
            <Btn variant="accent" iconR={step<4?'arrowR':'check'} onClick={next}>{step<4?'Continue':'Publish listing'}</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepHead({ n, title, sub }){ return (
  <div style={{marginBottom:22}}>
    <div className="eyebrow" style={{marginBottom:6}}>Step {n} of 5</div>
    <h2 className="disp" style={{fontSize:21, fontWeight:800, letterSpacing:'-.02em'}}>{title}</h2>
    {sub && <p className="muted" style={{fontSize:14, marginTop:5}}>{sub}</p>}
  </div>
);}

function Step0({ f, set }){
  const isMobile = useIsMobile();
  return (
    <div>
      <StepHead n={1} title="What are you selling?" sub="Pick the closest category and condition. This drives where buyers find your lot."/>
      <Field label="Listing title" style={{marginBottom:18}}>
        <input className="input" placeholder='e.g. 32 ECT C-Flute RSC Boxes — 12×10×8"' value={f.title} onChange={e=>set('title',e.target.value)}/>
      </Field>
      <Field label="Product category" style={{marginBottom:18}}>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'repeat(2,1fr)':'repeat(3,1fr)', gap:8}}>
          {CATEGORIES.map(c=>(
            <button key={c.key} className="card" style={{padding:'14px 12px', textAlign:'center', borderColor: f.cat===c.key?'var(--ink)':'var(--line)', background: f.cat===c.key?'var(--surface-2)':'#fff'}}
              onClick={()=>set('cat',c.key)}>
              <Icon name={c.icon} size={22} style={{margin:'0 auto 8px', color:'var(--ink)'}}/>
              <div style={{fontSize:12.5, fontWeight:600}}>{c.label}</div>
            </button>
          ))}
        </div>
      </Field>
      <Field label="Condition">
        <div style={{display:'grid', gridTemplateColumns: isMobile?'repeat(2,1fr)':'repeat(5,1fr)', gap:8}}>
          {CONDITIONS.map(c=>(
            <button key={c} onClick={()=>set('cond',c)} className="card" style={{padding:'12px 6px', textAlign:'center', borderColor: f.cond===c?'var(--ink)':'var(--line)', background: f.cond===c?'var(--surface-2)':'#fff'}}>
              <CondBadge cond={c}/>
            </button>
          ))}
        </div>
      </Field>
    </div>
  );
}

function Step1({ f, set }){
  const isMobile = useIsMobile();
  return (
    <div>
      <StepHead n={2} title="Board specifications" sub="Accurate specs build buyer trust and reduce returns."/>
      <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:16}}>
        <Field label="Flute profile">
          <div className="row gap6" style={{flexWrap:'wrap'}}>
            {FLUTES.map(fl=>(
              <button key={fl} onClick={()=>set('flute',fl)} className="mono" style={{fontSize:13, fontWeight:600, padding:'8px 12px', borderRadius:'var(--r-xs)', border:'1.5px solid '+(f.flute===fl?'var(--ink)':'var(--line-2)'), background:f.flute===fl?'var(--ink)':'#fff', color:f.flute===fl?'#fff':'var(--ink)'}}>{fl}</button>
            ))}
          </div>
        </Field>
        <Field label="Wall construction">
          <select className="select" value={f.wall} onChange={e=>set('wall',e.target.value)}>
            <option>Single Wall</option><option>Double Wall</option><option>Triple Wall</option>
          </select>
        </Field>
        <Field label="Edge crush — ECT"><input className="input" value={f.ect} onChange={e=>set('ect',e.target.value)} placeholder="32 ECT"/></Field>
        <Field label="Burst — Mullen"><input className="input" value={f.burst} onChange={e=>set('burst',e.target.value)} placeholder="200#"/></Field>
        <Field label="Board weight" hint="Optional"><div className="input-group"><input className="input" value={f.gsm} onChange={e=>set('gsm',e.target.value)} placeholder="186"/><span className="addon">GSM</span></div></Field>
        <div/>
      </div>
      <div className="flute-rule" style={{margin:'22px 0 18px'}}/>
      <Field label="Dimensions" style={{marginBottom:6}}><span className="hint">Box: L × W × Depth. Sheet: L × W (leave depth blank).</span></Field>
      <div className="row gap10">
        {[['dimL','Length'],['dimW','Width'],['dimH','Depth']].map(([k,lbl])=>(
          <div className="input-group" key={k}><input className="input" placeholder={lbl} value={f[k]} onChange={e=>set(k,e.target.value)}/><span className="addon">in</span></div>
        ))}
      </div>
      <div className="flute-rule" style={{margin:'22px 0 18px'}}/>
      <Field label="Print"><div className="seg">
        {[['plain','Plain / unprinted'],['printed','Printed']].map(([k,l])=>(
          <button key={k} className={(f.printed?'printed':'plain')===k?'on':''} onClick={()=>set('printed',k==='printed')}>{l}</button>
        ))}
      </div></Field>
      {f.printed && <Field label="Print description" style={{marginTop:14}}><input className="input" placeholder='e.g. 2-color flexo, "ACME" logo — registration drift' value={f.printDesc} onChange={e=>set('printDesc',e.target.value)}/></Field>}
    </div>
  );
}

function Step2({ f, set }){
  const isMobile = useIsMobile();
  const total = (parseFloat(f.qty)||0)*(parseFloat(f.price)||0);
  return (
    <div>
      <StepHead n={3} title="Quantity & pricing" sub="Set how much you have and how you want to sell it."/>
      <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:16, marginBottom:18}}>
        <Field label="Quantity available"><input className="input mono" placeholder="4200" value={f.qty} onChange={e=>set('qty',e.target.value)}/></Field>
        <Field label="Unit"><select className="select" value={f.unit} onChange={e=>set('unit',e.target.value)}><option>boxes</option><option>sheets</option><option>units</option><option>pads</option><option>bundles</option></select></Field>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:22}}>
        <Field label="Min. order (MOQ)"><input className="input mono" placeholder="500" value={f.moq} onChange={e=>set('moq',e.target.value)}/></Field>
        <Field label="Pallet count"><input className="input mono" placeholder="6" value={f.pallets} onChange={e=>set('pallets',e.target.value)}/></Field>
      </div>
      <Field label="Pricing method" style={{marginBottom:18}}>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:10}}>
          {[['fixed','Fixed price','Buyers purchase instantly at your set price.'],['rfq','Request a quote','Buyers submit offers; you negotiate price & freight.']].map(([k,t,d])=>(
            <button key={k} onClick={()=>set('priceType',k)} className="card" style={{padding:'14px 16px', textAlign:'left', borderColor:f.priceType===k?'var(--ink)':'var(--line)', background:f.priceType===k?'var(--surface-2)':'#fff'}}>
              <div className="row gap8" style={{marginBottom:5}}><Icon name={k==='fixed'?'bolt':'chat'} size={17}/><b style={{fontSize:14}}>{t}</b></div>
              <p className="muted" style={{fontSize:12.5, lineHeight:1.4}}>{d}</p>
            </button>
          ))}
        </div>
      </Field>
      <Field label={f.priceType==='fixed'?'Price per unit':'Asking price per unit'}>
        <div className="input-group" style={{maxWidth:220}}><span className="addon" style={{borderRight:'none', borderRadius:'var(--r-sm) 0 0 var(--r-sm)', borderLeft:'1.5px solid var(--line-2)'}}>$</span><input className="input mono" style={{borderRadius:0, borderLeft:'none'}} placeholder="0.42" value={f.price} onChange={e=>set('price',e.target.value)}/><span className="addon">/ {f.unit.replace(/s$/,'')}</span></div>
      </Field>
      {total>0 && <div className="card" style={{padding:'14px 16px', marginTop:18, background:'var(--accent-soft)', borderColor:'transparent'}}>
        <div className="row" style={{justifyContent:'space-between'}}><span style={{fontSize:13.5, fontWeight:600}}>Full-lot value</span><span className="price"><span className="amt">{money(total)}</span></span></div>
      </div>}
    </div>
  );
}

function Step3({ f, set }){
  return (
    <div>
      <StepHead n={4} title="Photos & freight" sub="Add a couple of photos and tell buyers how it ships."/>
      <Field label="Photos" style={{marginBottom:20}}>
        <div className="row gap10" style={{flexWrap:'wrap'}}>
          <div className="flute" style={{width:120, height:96, borderRadius:'var(--r-sm)', border:'1px solid var(--line)'}}/>
          <div className="flute" style={{width:120, height:96, borderRadius:'var(--r-sm)', border:'1px solid var(--line)'}}/>
          <button style={{width:120, height:96, borderRadius:'var(--r-sm)', border:'1.5px dashed var(--line-2)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:6, color:'var(--steel)', background:'var(--surface-2)'}}>
            <Icon name="upload" size={22}/><span style={{fontSize:12, fontWeight:600}}>Add photo</span>
          </button>
        </div>
      </Field>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:18}}>
        <Field label="Pickup city"><input className="input" value={f.city} onChange={e=>set('city',e.target.value)}/></Field>
        <Field label="State"><input className="input" value={f.state} onChange={e=>set('state',e.target.value)}/></Field>
      </div>
      <Field label="Freight & handling" style={{marginBottom:18}}>
        <div className="col gap10">
          <Check checked={f.dock!==false} onChange={v=>set('dock',v)}>Dock + forklift available on site</Check>
          <Check checked={!!f.buyerArrange} onChange={v=>set('buyerArrange',v)}>Buyer may arrange their own pickup</Check>
          <Check checked={!!f.palletized} onChange={v=>set('palletized',v)}>Palletized & stretch-wrapped, ready to ship</Check>
        </div>
      </Field>
      <Field label="Description / notes">
        <textarea className="textarea" placeholder="Tell buyers where it came from, storage conditions, any cosmetic notes…" value={f.notes} onChange={e=>set('notes',e.target.value)}/>
      </Field>
    </div>
  );
}

function Step4({ f }){
  const isMobile = useIsMobile();
  const preview={...f, id:'L-NEW', color:'#C58A4E', dimL:f.dimL||12, dimW:f.dimW||10, dimH:f.dimH||8,
    qty:parseInt(f.qty)||4200, moq:parseInt(f.moq)||500, price:parseFloat(f.price)||0.42,
    title:f.title||'Your listing title', city:f.city, state:f.state, seller:'midwest', posted:'just now', cond:f.cond, flute:f.flute, ect:f.ect, unit:f.unit, printed:f.printed};
  return (
    <div>
      <StepHead n={5} title="Review & publish" sub="Here's how your lot will appear to buyers."/>
      <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'240px 1fr', gap:20, alignItems:'start'}}>
        <ListingCard listing={preview} nav={()=>{}} app={{saved:new Set(), toggleSave:()=>{}}}/>
        <div>
          <div className="card card-pad" style={{background:'var(--ok-soft)', borderColor:'transparent', marginBottom:14}}>
            <div className="row gap8"><Icon name="shieldCheck" size={18} style={{color:'var(--ok)'}}/><b style={{fontSize:13.5}}>Your business is verified — this lot publishes immediately.</b></div>
          </div>
          {[['Condition',COND[f.cond].label],['Flute / wall',`${f.flute} · ${f.wall}`],['ECT / burst',`${f.ect} · ${f.burst}`],['Quantity',`${(parseInt(f.qty)||0).toLocaleString()} ${f.unit}`],['Pricing',f.priceType==='fixed'?`${money(parseFloat(f.price)||0)}/${f.unit.replace(/s$/,'')} fixed`:'Request a quote'],['Pickup',`${f.city}, ${f.state}`]].map(([k,v])=>(
            <div key={k} className="row" style={{justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid var(--line)'}}>
              <span className="muted" style={{fontSize:13}}>{k}</span><span className="mono" style={{fontSize:13, fontWeight:600}}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===================== REGISTRATION ===================== */
function Registration({ nav, app }){
  const [step,setStep]=useState(0);
  const [role,setRole]=useState('both');
  const isMobile = useIsMobile();
  const [r,setR]=useState({company:'',ein:'',type:'Box plant / converter',contact:'',email:'',phone:'',permit:'',vol:'10k–50k'});
  const set=(k,v)=>setR(p=>({...p,[k]:v}));
  const steps=['Account type','Business details','Verification','Done'];

  const next=()=>{ if(step<3) setStep(step+1); else { app.setRole(role==='sell'?'seller':'buyer'); app.toast('Welcome to Corrutrade'); nav(role==='sell'?'sell':'market'); } };

  return (
    <div className="screen-in" style={{minHeight:'100%', display:'grid', gridTemplateColumns: isMobile?'1fr':'minmax(0,1fr) 420px'}}>
      {/* left rail */}
      {!isMobile && <div style={{background:'var(--ink)', color:'#fff', padding:'48px 56px', display:'flex', flexDirection:'column', justifyContent:'space-between', position:'relative', overflow:'hidden'}}>
        <div style={{position:'absolute', inset:0, opacity:.05, backgroundImage:'repeating-linear-gradient(90deg,#fff 0 1px, transparent 1px 13px)'}}/>
        <div style={{position:'relative'}}>
          <Logo size={24}/>
          <h1 className="disp" style={{fontSize:38, fontWeight:800, letterSpacing:'-.025em', lineHeight:1.02, marginTop:48}}>Join the corrugated trade exchange</h1>
          <p style={{fontSize:16, color:'rgba(255,255,255,.7)', marginTop:18, maxWidth:420, lineHeight:1.55}}>Verified businesses only. Set up once, then buy surplus, sell overruns, or both.</p>
          <div className="col gap16" style={{marginTop:40}}>
            {[['shieldCheck','Business verification','EIN & reseller permit checked before transacting'],['truck','Freight built in','Live LTL/FTL rates, no markup'],['recycle','Keep fiber moving','Divert good board from the pulper']].map(([ic,t,d])=>(
              <div key={t} className="row gap14">
                <div style={{width:40, height:40, borderRadius:'var(--r-sm)', background:'rgba(255,255,255,.08)', display:'flex', alignItems:'center', justifyContent:'center', flex:'none', color:'var(--accent)'}}><Icon name={ic} size={20}/></div>
                <div><div style={{fontWeight:600, fontSize:14.5}}>{t}</div><div style={{fontSize:13, color:'rgba(255,255,255,.6)'}}>{d}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="row gap16" style={{position:'relative', fontSize:12.5, color:'rgba(255,255,255,.5)'}}>
          <span>1,100+ verified businesses</span><span>·</span><span>SOC 2 secured</span>
        </div>
      </div>}

      {/* right form */}
      <div style={{background:'var(--surface)', padding: isMobile?'20px 18px 32px':'40px 44px', display:'flex', flexDirection:'column', overflowY:'auto'}}>
        {isMobile && (
          <div className="row" style={{justifyContent:'space-between', marginBottom:24}}>
            <Logo size={20} onLight/>
            <button onClick={()=>nav('landing')} style={{display:'flex', color:'var(--steel)'}}><Icon name="x" size={22}/></button>
          </div>
        )}
        <div className="steps" style={{marginBottom:30}}>
          {steps.map((s,i)=>(
            <React.Fragment key={i}>
              <div className={`step ${i<step?'done':i===step?'on':''}`}><div className="n">{i<step?<Icon name="check" size={13} stroke={3}/>:i+1}</div></div>
              {i<steps.length-1 && <div className={`step-bar ${i<step?'done':''}`}/>}
            </React.Fragment>
          ))}
        </div>

        <div className="grow">
          {step===0 && (
            <div>
              <h2 className="disp" style={{fontSize:24, fontWeight:800, letterSpacing:'-.02em'}}>How will you use Corrutrade?</h2>
              <p className="muted" style={{fontSize:14, marginTop:6, marginBottom:24}}>You can change this anytime.</p>
              <div className="col gap10">
                {[['buy','Buy surplus board','cart','Source overruns, returns & seconds below mill price'],['sell','Sell my surplus','upload','List overruns and dead stock to verified buyers'],['both','Both','layers','Buy and sell on one account']].map(([k,t,ic,d])=>(
                  <button key={k} onClick={()=>setRole(k)} className="card" style={{padding:'16px 18px', textAlign:'left', display:'flex', gap:14, alignItems:'center', borderColor:role===k?'var(--ink)':'var(--line)', borderWidth:role===k?2:1, background:role===k?'var(--surface-2)':'#fff'}}>
                    <div style={{width:42, height:42, borderRadius:'var(--r-sm)', background:role===k?'var(--accent)':'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', flex:'none', color:'var(--ink)'}}><Icon name={ic} size={21}/></div>
                    <div className="grow"><div style={{fontWeight:700, fontSize:15}}>{t}</div><div className="muted" style={{fontSize:13, marginTop:2}}>{d}</div></div>
                    <div style={{width:20, height:20, borderRadius:'50%', border:'2px solid '+(role===k?'var(--ink)':'var(--line-2)'), display:'flex', alignItems:'center', justifyContent:'center'}}>{role===k&&<div style={{width:10, height:10, borderRadius:'50%', background:'var(--ink)'}}/>}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {step===1 && (
            <div>
              <h2 className="disp" style={{fontSize:24, fontWeight:800, letterSpacing:'-.02em'}}>Business details</h2>
              <p className="muted" style={{fontSize:14, marginTop:6, marginBottom:22}}>Tell us about your company.</p>
              <div className="col gap16">
                <Field label="Legal business name"><input className="input" placeholder="Acme Packaging LLC" value={r.company} onChange={e=>set('company',e.target.value)}/></Field>
                <Field label="Business type"><select className="select" value={r.type} onChange={e=>set('type',e.target.value)}><option>Box plant / converter</option><option>Sheet plant</option><option>Distributor / broker</option><option>End user / brand</option><option>Recycler</option></select></Field>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14}}>
                  <Field label="Contact name"><input className="input" placeholder="Jordan Lee" value={r.contact} onChange={e=>set('contact',e.target.value)}/></Field>
                  <Field label="Work phone"><input className="input" placeholder="(614) 555-0142" value={r.phone} onChange={e=>set('phone',e.target.value)}/></Field>
                </div>
                <Field label="Work email"><input className="input" placeholder="jordan@acmepkg.com" value={r.email} onChange={e=>set('email',e.target.value)}/></Field>
              </div>
            </div>
          )}
          {step===2 && (
            <div>
              <h2 className="disp" style={{fontSize:24, fontWeight:800, letterSpacing:'-.02em'}}>Verification</h2>
              <p className="muted" style={{fontSize:14, marginTop:6, marginBottom:22}}>We verify every business before transacting. This is usually instant.</p>
              <div className="col gap16">
                <Field label="Federal EIN" hint="Used to confirm your business is registered."><div className="input-group"><span className="addon" style={{borderRight:'none', borderRadius:'var(--r-sm) 0 0 var(--r-sm)', borderLeft:'1.5px solid var(--line-2)'}}><Icon name="building" size={15}/></span><input className="input" style={{borderLeft:'none', borderRadius:0}} placeholder="12-3456789" value={r.ein} onChange={e=>set('ein',e.target.value)}/></div></Field>
                <Field label="Reseller / sales-tax permit #" hint="Required for tax-exempt B2B purchasing."><input className="input" placeholder="OH-RST-0099821" value={r.permit} onChange={e=>set('permit',e.target.value)}/></Field>
                <Field label="Upload business document" hint="W-9, resale certificate, or business license.">
                  <button style={{width:'100%', padding:'20px', borderRadius:'var(--r-sm)', border:'1.5px dashed var(--line-2)', display:'flex', flexDirection:'column', alignItems:'center', gap:8, color:'var(--steel)', background:'var(--surface-2)'}}>
                    <Icon name="upload" size={24}/><span style={{fontSize:13, fontWeight:600}}>Drop file or click to upload</span><span style={{fontSize:11.5}}>PDF, JPG or PNG · max 10MB</span>
                  </button>
                </Field>
              </div>
            </div>
          )}
          {step===3 && (
            <div style={{textAlign:'center', paddingTop:30}}>
              <div style={{width:72, height:72, borderRadius:'50%', background:'var(--ok-soft)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px'}}>
                <Icon name="shieldCheck" size={38} style={{color:'var(--ok)'}}/>
              </div>
              <h2 className="disp" style={{fontSize:26, fontWeight:800, letterSpacing:'-.02em'}}>You're verified</h2>
              <p className="muted" style={{fontSize:15, marginTop:10, lineHeight:1.5, maxWidth:340, margin:'10px auto 0'}}>{r.company||'Your business'} is approved to {role==='sell'?'list and sell':role==='buy'?'buy':'buy and sell'} on Corrutrade. Let's get started.</p>
              <div className="card" style={{padding:'14px 18px', marginTop:24, textAlign:'left', display:'inline-flex', gap:24}}>
                <div><div className="eyebrow">Account</div><div style={{fontWeight:600, fontSize:14, marginTop:3}}>{r.type}</div></div>
                <div className="divider" style={{width:1, height:'auto'}}/>
                <div><div className="eyebrow">Status</div><div className="row gap6" style={{fontWeight:600, fontSize:14, marginTop:3}}><Icon name="shieldCheck" size={15} style={{color:'var(--ok)'}}/>Verified</div></div>
              </div>
            </div>
          )}
        </div>

        <div className="row" style={{justifyContent:'space-between', marginTop:28}}>
          <Btn variant="ghost" onClick={()=>step>0?setStep(step-1):nav('landing')}>{step===0?'Back to site':'Back'}</Btn>
          <Btn variant="accent" iconR={step<3?'arrowR':'check'} onClick={next}>{step===0?'Continue':step===2?'Verify business':step===3?'Enter Corrutrade':'Continue'}</Btn>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CreateListing, Registration });
