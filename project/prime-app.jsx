/* ============================================================
   CORRUTRADE PRIME — landing page for new / custom / first-quality
   ============================================================ */

function PrimeNav({ onRequest }) {
  const isMobile = useIsMobile();
  return (
    <nav className="nav">
      <div className="wrap">
        <a href="Corrutrade.html" style={{textDecoration:'none'}}><div className="row gap8"><Logo/><span className="badge" style={{background:'var(--kraft)', color:'#fff', borderColor:'transparent'}}>Prime</span></div></a>
        {!isMobile && <div className="row gap20" style={{marginLeft:10}}>
          <a className="nav-link" href="#why">Why Prime</a>
          <a className="nav-link" href="#how">How it works</a>
          <a className="nav-link" href="#capabilities">Capabilities</a>
        </div>}
        <div className="grow"/>
        <a className="nav-link" href="Corrutrade.html" style={{marginRight:4}}>{isMobile?'Surplus':'Surplus marketplace'}</a>
        <Btn variant="accent" onClick={onRequest}>Request a quote</Btn>
      </div>
    </nav>
  );
}

function PrimeApp() {
  const isMobile = useIsMobile();
  const [toastNode, showToast] = useToast();
  const formRef = useRef(null);
  const scrollToForm = () => {
    const el = formRef.current; if(!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top:y, behavior:'smooth' });
  };

  return (
    <div className="app-root">
      <PrimeNav onRequest={scrollToForm}/>

      {/* HERO */}
      <section style={{background:'var(--ink)', color:'#fff', position:'relative', overflow:'hidden'}}>
        <div style={{position:'absolute', inset:0, opacity:.06, backgroundImage:'repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 13px)'}}/>
        <div style={{position:'absolute', right:-120, top:-80, width:520, height:520, borderRadius:'50%', background:'radial-gradient(circle, color-mix(in srgb, var(--kraft) 38%, transparent), transparent 62%)'}}/>
        <div className="wrap" style={{position:'relative', padding: isMobile?'44px 16px 52px':'80px 24px 84px'}}>
          <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1.1fr .9fr', gap:48, alignItems:'center'}}>
            <div>
              <div className="row gap10" style={{marginBottom:20, flexWrap:'wrap'}}>
                <span className="badge" style={{background:'var(--kraft)', color:'#fff', borderColor:'transparent', letterSpacing:'.1em'}}>Corrutrade Prime</span>
                <span className="eyebrow" style={{color:'rgba(255,255,255,.55)'}}>New · custom · first-quality</span>
              </div>
              <h1 className="disp" style={{fontSize: isMobile?38:60, fontWeight:800, lineHeight:.98, letterSpacing:'-.03em'}}>
                Source <span style={{color:'var(--accent)'}}>quality</span> board, built to spec.
              </h1>
              <p style={{fontSize: isMobile?16:18.5, lineHeight:1.5, color:'rgba(255,255,255,.74)', maxWidth:540, marginTop:20}}>
                Tell us what you need — custom boxes, first-quality stock, certified material — and Corrutrade matches you with vetted manufacturers. One request, competitive quotes, quality guaranteed and freight included.
              </p>
              <div className="row gap12" style={{marginTop:30, flexWrap:'wrap'}}>
                <Btn variant="accent" size="lg" iconR="arrowR" onClick={scrollToForm}>Request a quote</Btn>
                <a className="btn btn-lg" href="#how" style={{background:'rgba(255,255,255,.1)', color:'#fff'}}>See how it works</a>
              </div>
              <div className="row gap20" style={{marginTop:26, flexWrap:'wrap'}}>
                {['No cold-calling vendors','Free to request','48-hr quote turnaround'].map(t=>(
                  <span key={t} className="row gap8" style={{fontSize:13, color:'rgba(255,255,255,.62)'}}><Icon name="check" size={14} stroke={3} style={{color:'var(--accent)'}}/>{t}</span>
                ))}
              </div>
            </div>
            {!isMobile && (
              <div style={{position:'relative', height:360}}>
                {[['FIRST QUALITY','#C58A4E',-5,10,0,'Made-to-spec RSC','32 ECT · C-Flute','box'],
                  ['CUSTOM PRINT','#B07D45',3,60,118,'4-color retail mailer','E-Flute · die-cut','mailer'],
                  ['CERTIFIED FSC','#9C6533',8,20,232,'100% recycled liner','C-Flute · food-grade','recycle']].map(([label,col,rot,x,y,t,s,ic],i)=>(
                  <div key={label} style={{position:'absolute', left:x, top:y, transform:`rotate(${rot}deg)`, width:268, zIndex:3-i, boxShadow:'var(--sh-lg)', borderRadius:'var(--r-md)', overflow:'hidden', background:'#fff', border:'1px solid var(--line)'}}>
                    <FluteThumb listing={{color:col}} style={{height:118}}>
                      <span className="badge badge-accent" style={{position:'absolute', top:12, left:12}}>{label}</span>
                      <Icon name={ic} size={50} style={{color:'rgba(255,255,255,.6)'}}/>
                    </FluteThumb>
                    <div style={{padding:'12px 14px'}}>
                      <div style={{fontSize:13.5, fontWeight:700, color:'var(--ink)'}}>{t}</div>
                      <div className="mono" style={{fontSize:11, color:'var(--steel)', marginTop:3}}>{s}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {/* stat strip */}
        <div className="wrap" style={{position:'relative', padding:'0 24px'}}>
          <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr 1fr':'repeat(4,1fr)', gap:1, background:'rgba(255,255,255,.1)', borderRadius:'var(--r-md) var(--r-md) 0 0', overflow:'hidden'}}>
            {[['320+','vetted plants'],['48 hr','avg. quote time'],['100%','spec-QA before ship'],['1 PO','material + freight']].map(([v,k])=>(
              <div key={k} style={{background:'var(--ink)', padding: isMobile?'18px':'22px 24px'}}>
                <div className="disp" style={{fontSize: isMobile?22:28, fontWeight:800, color:'var(--accent)', letterSpacing:'-.02em'}}>{v}</div>
                <div className="eyebrow" style={{color:'rgba(255,255,255,.55)', marginTop:4}}>{k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY PRIME (advantages) */}
      <section id="why" className="wrap" style={{padding: isMobile?'48px 16px':'72px 24px'}}>
        <div style={{textAlign:'center', marginBottom:40}}>
          <div className="eyebrow" style={{marginBottom:8}}>Why order through Corrutrade</div>
          <h2 className="disp" style={{fontSize: isMobile?27:36, fontWeight:800, letterSpacing:'-.02em'}}>The advantages of Prime sourcing</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'repeat(3,1fr)', gap:16}}>
          {[
            ['shieldCheck','Vetted manufacturers only','Every plant is business-verified with a track record on the platform. No unknown vendors, no risk.'],
            ['chat','One request, multiple quotes','Submit a single spec and receive competitive bids from matched makers — skip the cold-calling and RFQ chases.'],
            ['scale','Spec-locked quality','Flute, ECT, burst, print and dimensions are guaranteed to spec, with QA photos before anything ships.'],
            ['truck','One landed price','Material and freight quoted together — no surprise carrier costs, fully tracked to your dock.'],
            ['shield','Buyer protection built in','Pay through escrow on the same trusted platform. Funds release only when you confirm delivery.'],
            ['recycle','Sustainable by default','Recycled and FSC-certified options on every order — quality board that is kinder to your footprint.'],
          ].map(([ic,t,d])=>(
            <div key={t} className="card card-pad" style={{padding:'24px'}}>
              <div style={{width:46, height:46, borderRadius:'var(--r-sm)', background:'var(--accent-soft)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--accent-ink)', marginBottom:16}}><Icon name={ic} size={24}/></div>
              <h3 style={{fontSize:17, fontWeight:700, marginBottom:8}}>{t}</h3>
              <p className="muted" style={{fontSize:14, lineHeight:1.5}}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{background:'var(--surface)', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
        <div className="wrap" style={{padding: isMobile?'48px 16px':'72px 24px'}}>
          <div style={{textAlign:'center', marginBottom:42}}>
            <div className="eyebrow" style={{marginBottom:8}}>Four steps</div>
            <h2 className="disp" style={{fontSize: isMobile?27:36, fontWeight:800, letterSpacing:'-.02em'}}>From spec to dock</h2>
          </div>
          <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'repeat(4,1fr)', gap: isMobile?14:20}}>
            {[
              ['Tell us your spec','Product type, flute, dimensions, volume, print and timeline — takes two minutes.','doc'],
              ['Get matched quotes','We route your request to vetted plants that fit. Compare bids in one place within 48 hours.','chat'],
              ['Approve & order','Lock your quote. We handle QA, certification and freight — paid through escrow.','check'],
              ['Reorder anytime','Save the spec and re-run it on demand. Your sourcing, on autopilot.','recycle'],
            ].map(([t,d,ic],i)=>(
              <div key={t} className="col gap12">
                <div className="row gap10">
                  <div style={{width:34, height:34, flex:'none', borderRadius:'var(--r-sm)', background:'var(--ink)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-mono)', fontWeight:600, fontSize:14}}>{i+1}</div>
                  <Icon name={ic} size={20} style={{color:'var(--kraft-deep)'}}/>
                </div>
                <h3 style={{fontSize:16.5, fontWeight:700}}>{t}</h3>
                <p className="muted" style={{fontSize:13.5, lineHeight:1.5}}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="wrap" style={{padding: isMobile?'48px 16px':'72px 24px'}}>
        <div style={{textAlign:'center', marginBottom:36}}>
          <div className="eyebrow" style={{marginBottom:8}}>What you can source</div>
          <h2 className="disp" style={{fontSize: isMobile?27:36, fontWeight:800, letterSpacing:'-.02em'}}>Built to your requirements</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr 1fr':'repeat(3,1fr)', gap:14}}>
          {[
            ['box','Custom RSC & shipping boxes','Any size, single or double wall, 26–48 ECT.'],
            ['mailer','Die-cut & retail mailers','Tuck, crash-lock, e-comm — die-line ready.'],
            ['sheet','Sheet stock & blanks','Square-cut sheets and pads to your dimensions.'],
            ['star','Litho-laminate & premium print','High-gloss, up to 6-color brand packaging.'],
            ['pad','Inserts, pads & partitions','Protective fitments engineered to your product.'],
            ['recycle','Certified & food-grade','FSC, 100% PCW recycled, food-contact stock.'],
          ].map(([ic,t,d])=>(
            <div key={t} className="card" style={{padding:'18px 18px', display:'flex', gap:14, alignItems:'flex-start'}}>
              <div style={{width:40, height:40, flex:'none', borderRadius:'var(--r-sm)', background:'var(--surface-2)', border:'1px solid var(--line)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink)'}}><Icon name={ic} size={21}/></div>
              <div><div style={{fontWeight:700, fontSize:14.5}}>{t}</div><p className="muted" style={{fontSize:13, lineHeight:1.45, marginTop:3}}>{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* REQUEST FORM */}
      <section ref={formRef} id="request" style={{background:'var(--ink)', color:'#fff', scrollMarginTop:72}}>
        <div className="wrap" style={{padding: isMobile?'48px 16px':'72px 24px'}}>
          <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'.85fr 1.15fr', gap: isMobile?28:48, alignItems:'start'}}>
            <div>
              <div className="eyebrow" style={{color:'rgba(255,255,255,.55)', marginBottom:10}}>Request a quote</div>
              <h2 className="disp" style={{fontSize: isMobile?28:38, fontWeight:800, letterSpacing:'-.025em', lineHeight:1.02}}>Tell us what you need</h2>
              <p style={{fontSize:16, color:'rgba(255,255,255,.72)', lineHeight:1.55, marginTop:14, maxWidth:380}}>
                Share your spec and we'll come back with matched quotes from vetted manufacturers — usually within 48 hours. Free, no obligation.
              </p>
              <div className="col gap14" style={{marginTop:28}}>
                {[['shieldCheck','Verified makers only'],['clock','48-hour quote turnaround'],['scale','Quality guaranteed to spec']].map(([ic,t])=>(
                  <div key={t} className="row gap12"><div style={{width:38, height:38, flex:'none', borderRadius:'var(--r-sm)', background:'rgba(255,255,255,.08)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--accent)'}}><Icon name={ic} size={19}/></div><span style={{fontSize:14.5, fontWeight:500}}>{t}</span></div>
                ))}
              </div>
            </div>
            <PrimeForm isMobile={isMobile} onDone={()=>showToast('Request received — we\u2019ll reply within 48 hours')}/>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap" style={{padding:'40px 24px 28px'}}>
          <div className="row" style={{justifyContent:'space-between', flexWrap:'wrap', gap:20}}>
            <div className="row gap8"><Logo/><span className="badge" style={{background:'var(--kraft)', color:'#fff', borderColor:'transparent'}}>Prime</span></div>
            <div className="row gap20" style={{flexWrap:'wrap'}}>
              <a href="Corrutrade.html">Surplus marketplace</a>
              <a href="#why">Why Prime</a>
              <a href="#how">How it works</a>
              <a href="#request">Request a quote</a>
            </div>
          </div>
          <div className="divider" style={{margin:'28px 0 18px', background:'rgba(255,255,255,.1)'}}/>
          <div style={{fontSize:12.5, color:'rgba(255,255,255,.45)'}}>© 2026 Corrutrade, Inc. · Corrutrade Prime — new &amp; custom corrugated sourcing</div>
        </div>
      </footer>

      {toastNode}
    </div>
  );
}

function PrimeForm({ isMobile, onDone }) {
  const [f, setF] = useState({ company:'', contact:'', email:'', phone:'', type:'Custom RSC / shipping box', flute:'C', dimL:'', dimW:'', dimH:'', qty:'', printed:'plain', date:'', notes:'', fsc:false, food:false, recycled:false });
  const [sent, setSent] = useState(false);
  const set = (k,v)=>setF(p=>({...p,[k]:v}));
  const valid = f.company.trim() && f.email.trim() && f.qty.trim();
  const submit = () => { if(!valid) return; setSent(true); onDone&&onDone(); };

  if (sent) return (
    <div className="card" style={{padding:'40px 32px', textAlign:'center', color:'var(--ink)'}}>
      <div style={{width:72, height:72, borderRadius:'50%', background:'var(--ok-soft)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px'}}><Icon name="check" size={38} stroke={3} style={{color:'var(--ok)'}}/></div>
      <h3 className="disp" style={{fontSize:24, fontWeight:800, letterSpacing:'-.02em'}}>Request received</h3>
      <p className="muted" style={{fontSize:15, lineHeight:1.5, marginTop:10, maxWidth:360, margin:'10px auto 0'}}>
        Thanks{f.contact?`, ${f.contact.split(' ')[0]}`:''}. We're matching your spec to vetted manufacturers and will send quotes to <b style={{color:'var(--ink)'}}>{f.email||'your inbox'}</b> within 48 hours.
      </p>
      <div className="card" style={{padding:'14px 18px', marginTop:22, textAlign:'left', display:'inline-flex', gap:24, background:'var(--surface-2)'}}>
        <div><div className="eyebrow">Product</div><div style={{fontWeight:600, fontSize:13.5, marginTop:3}}>{f.type}</div></div>
        <div className="divider" style={{width:1, height:'auto'}}/>
        <div><div className="eyebrow">Est. volume</div><div className="mono" style={{fontWeight:600, fontSize:13.5, marginTop:3}}>{Number(f.qty||0).toLocaleString()} units</div></div>
      </div>
      <div><Btn variant="ghost" style={{margin:'22px auto 0'}} onClick={()=>setSent(false)}>Submit another request</Btn></div>
    </div>
  );

  return (
    <div className="card card-pad" style={{padding: isMobile?'20px':'28px', color:'var(--ink)'}}>
      <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:14}}>
        <Field label="Company name"><input className="input" value={f.company} onChange={e=>set('company',e.target.value)} placeholder="Acme Packaging"/></Field>
        <Field label="Contact name"><input className="input" value={f.contact} onChange={e=>set('contact',e.target.value)} placeholder="Jordan Lee"/></Field>
        <Field label="Work email"><input className="input" value={f.email} onChange={e=>set('email',e.target.value)} placeholder="jordan@acme.com"/></Field>
        <Field label="Phone"><input className="input" value={f.phone} onChange={e=>set('phone',e.target.value)} placeholder="(614) 555-0142"/></Field>
      </div>
      <div className="flute-rule" style={{margin:'18px 0'}}/>
      <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:14}}>
        <Field label="Product type"><select className="select" value={f.type} onChange={e=>set('type',e.target.value)}>
          <option>Custom RSC / shipping box</option><option>Die-cut / retail mailer</option><option>Sheet stock / blanks</option><option>Litho-laminate / premium print</option><option>Inserts / pads / partitions</option><option>Other — not sure yet</option>
        </select></Field>
        <Field label="Flute profile"><select className="select" value={f.flute} onChange={e=>set('flute',e.target.value)}>
          {FLUTES.map(fl=><option key={fl} value={fl}>{fl}-Flute</option>)}<option value="?">Not sure</option>
        </select></Field>
      </div>
      <Field label="Dimensions (L × W × Depth, inches)" style={{marginTop:14}}>
        <div className="row gap10">
          {[['dimL','L'],['dimW','W'],['dimH','D']].map(([k,l])=>(
            <div className="input-group" key={k}><input className="input" placeholder={l} value={f[k]} onChange={e=>set(k,e.target.value)}/><span className="addon">in</span></div>
          ))}
        </div>
      </Field>
      <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap:14, marginTop:14}}>
        <Field label="Estimated quantity"><input className="input mono" value={f.qty} onChange={e=>set('qty',e.target.value)} placeholder="10000"/></Field>
        <Field label="Target delivery"><input className="input" value={f.date} onChange={e=>set('date',e.target.value)} placeholder="e.g. mid-August"/></Field>
      </div>
      <Field label="Print" style={{marginTop:14}}>
        <div className="seg" style={{width:'100%'}}>
          {[['plain','Plain / unprinted'],['printed','Printed / branded']].map(([k,l])=>(
            <button key={k} className={f.printed===k?'on':''} style={{flex:1}} onClick={()=>set('printed',k)}>{l}</button>
          ))}
        </div>
      </Field>
      <Field label="Certifications needed" style={{marginTop:16}}>
        <div className="row gap16" style={{flexWrap:'wrap'}}>
          <Check checked={f.fsc} onChange={v=>set('fsc',v)}>FSC certified</Check>
          <Check checked={f.food} onChange={v=>set('food',v)}>Food-grade</Check>
          <Check checked={f.recycled} onChange={v=>set('recycled',v)}>Recycled / PCW</Check>
        </div>
      </Field>
      <Field label="Anything else?" style={{marginTop:16}}><textarea className="textarea" value={f.notes} onChange={e=>set('notes',e.target.value)} placeholder="Artwork, certifications, recurring volume, special handling…"/></Field>
      <Btn variant="accent" block size="lg" style={{marginTop:18}} iconR="arrowR" disabled={!valid} onClick={submit}>Submit request</Btn>
      <p className="muted" style={{fontSize:12, textAlign:'center', marginTop:10}}>Free · no obligation · vetted manufacturers only</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<PrimeApp/>);
