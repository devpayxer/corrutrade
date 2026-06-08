/* ============================================================
   CORRUTRADE — Landing / marketing homepage
   ============================================================ */

function Landing({ nav, app }) {
  const featured = LISTINGS.filter(l=>l.featured).slice(0,4);
  const isMobile = useIsMobile();
  return (
    <div className="screen-in">
      {/* ===== HERO ===== */}
      <section style={{background:'var(--ink)', color:'#fff', position:'relative', overflow:'hidden'}}>
        {/* corrugated edge texture bottom */}
        <div style={{position:'absolute', inset:0, opacity:.06, backgroundImage:'repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 12px)'}}/>
        <div style={{position:'absolute', right:-80, top:-40, width:520, height:520, borderRadius:'50%', background:'radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent), transparent 62%)'}}/>
        <div className="wrap" style={{position:'relative', padding: isMobile?'40px 16px 0':'72px 24px 0'}}>
          <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1.15fr .85fr', gap:48, alignItems:'center'}}>
            <div>
              <div className="row gap10" style={{marginBottom:22, flexWrap:'wrap'}}>
                <span className="badge badge-accent"><Icon name="recycle" size={13}/> Surplus, returns & overruns</span>
                <span className="eyebrow hide-mobile" style={{color:'rgba(255,255,255,.6)'}}>The corrugated trade exchange</span>
              </div>
              <h1 className="disp" style={{fontSize: isMobile?38:58, fontWeight:800, lineHeight:.98, letterSpacing:'-.03em'}}>
                Move surplus board.<br/><span style={{color:'var(--accent)'}}>Source it for less.</span>
              </h1>
              <p style={{fontSize: isMobile?16:18, lineHeight:1.5, color:'rgba(255,255,255,.72)', maxWidth:520, marginTop:20}}>
                The B2B marketplace where box plants and converters sell overruns, customer returns, seconds and off-cuts — and buyers find quality corrugated at a fraction of mill price.
              </p>
              {/* search bar */}
              <div className="row gap8" style={{marginTop:30, background:'#fff', borderRadius:'var(--r-md)', padding:6, maxWidth:560, boxShadow:'var(--sh-lg)'}}>
                <div className="row gap8 grow" style={{padding:'0 12px', color:'var(--steel)'}}>
                  <Icon name="search" size={19}/>
                  <input placeholder={isMobile?'Search stock…':'Search C-flute, 32 ECT, RSC boxes, sheet stock…'}
                    onKeyDown={e=>e.key==='Enter'&&nav('market')}
                    style={{border:'none', outline:'none', fontSize:15, width:'100%', fontFamily:'var(--font-ui)', color:'var(--ink)', background:'none', minWidth:0}}/>
                </div>
                <Btn variant="accent" onClick={()=>nav('market')}>{isMobile?'Go':'Browse stock'}</Btn>
              </div>
              <div className="row gap20" style={{marginTop:22, flexWrap:'wrap'}}>
                {['C-Flute RSC','32 ECT','Sheet stock','Double wall','Recycled PCW'].map(t=>(
                  <span key={t} onClick={()=>nav('market')} style={{fontSize:13, color:'rgba(255,255,255,.6)', cursor:'pointer', fontFamily:'var(--font-mono)', borderBottom:'1px dashed rgba(255,255,255,.25)', paddingBottom:2}}>{t}</span>
                ))}
              </div>
            </div>

            {/* hero visual: stacked flute cards */}
            {!isMobile && <div style={{position:'relative', height:380}}>
              <HeroStack nav={nav}/>
            </div>}
          </div>

          {/* stat strip */}
          <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr 1fr':'repeat(4,1fr)', gap:1, marginTop: isMobile?40:56, background:'rgba(255,255,255,.1)', borderRadius:'var(--r-md) var(--r-md) 0 0', overflow:'hidden'}}>
            {[['2,400+','active lots'],['38%','avg. below mill'],['1,100+','verified businesses'],['72hr','median sell time']].map(([v,k])=>(
              <div key={k} style={{background:'var(--ink)', padding: isMobile?'18px 18px':'22px 24px'}}>
                <div className="disp" style={{fontSize: isMobile?24:30, fontWeight:800, letterSpacing:'-.02em', color:'var(--accent)'}}>{v}</div>
                <div className="eyebrow" style={{color:'rgba(255,255,255,.55)', marginTop:4}}>{k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="wrap" style={{padding: isMobile?'40px 16px 8px':'56px 24px 8px'}}>
        <div className="row" style={{justifyContent:'space-between', alignItems:'flex-end', marginBottom:22}}>
          <div>
            <div className="eyebrow" style={{marginBottom:6}}>Browse by type</div>
            <h2 className="disp" style={{fontSize: isMobile?24:30, fontWeight:800, letterSpacing:'-.02em'}}>What's on the floor</h2>
          </div>
          <span className="link" onClick={()=>nav('market')}>All</span>
        </div>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'repeat(3,1fr)', gap:14}}>
          {CATEGORIES.map(c=>(
            <div key={c.key} className="card" style={{padding:'18px 20px', cursor:'pointer', display:'flex', alignItems:'center', gap:16, transition:'all .18s'}}
              onClick={()=>nav('market')}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--ink)'; e.currentTarget.style.boxShadow='var(--sh-md)';}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--line)'; e.currentTarget.style.boxShadow='var(--sh-sm)';}}>
              <div style={{width:48, height:48, borderRadius:'var(--r-sm)', background:'var(--surface-2)', border:'1px solid var(--line)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink)'}}>
                <Icon name={c.icon} size={24} stroke={1.6}/>
              </div>
              <div className="grow">
                <div style={{fontWeight:700, fontSize:15}}>{c.label}</div>
                <div className="mono" style={{fontSize:12, color:'var(--steel)', marginTop:2}}>{c.count} active lots</div>
              </div>
              <Icon name="arrowR" size={18} style={{color:'var(--steel)'}}/>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURED ===== */}
      <section className="wrap" style={{padding: isMobile?'32px 16px':'40px 24px'}}>
        <div className="row" style={{justifyContent:'space-between', alignItems:'flex-end', marginBottom:22}}>
          <div>
            <div className="eyebrow" style={{marginBottom:6}}>Fresh lots</div>
            <h2 className="disp" style={{fontSize: isMobile?24:30, fontWeight:800, letterSpacing:'-.02em'}}>Just listed</h2>
          </div>
          <Btn variant="ghost" iconR="arrowR" onClick={()=>nav('market')}>{isMobile?'All':'See all stock'}</Btn>
        </div>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr 1fr':'repeat(4,1fr)', gap: isMobile?12:16}}>
          {featured.map(l=> <ListingCard key={l.id} listing={l} nav={nav} app={app}/>)}
        </div>
      </section>

      {/* ===== HOW IT WORKS (two-sided) ===== */}
      <section style={{background:'var(--surface)', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
        <div className="wrap" style={{padding: isMobile?'40px 16px':'56px 24px'}}>
          <div className="row" style={{justifyContent:'center', marginBottom:8}}><div className="eyebrow">How Corrutrade works</div></div>
          <h2 className="disp" style={{fontSize: isMobile?24:30, fontWeight:800, letterSpacing:'-.02em', textAlign:'center', marginBottom: isMobile?28:40}}>Two sides, one exchange</h2>
          <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'1fr 1fr', gap: isMobile?16:24}}>
            <FlowCard side="sell" nav={nav} steps={[
              ['List your surplus','Post overruns, returns, seconds or off-cuts with specs, photos and quantity in minutes.'],
              ['Set price or take offers','Fixed pricing or open it to quotes (RFQ) and negotiate freight terms.'],
              ['Ship & get paid','Buyer arranges or you book freight. Funds release on confirmed delivery.'],
            ]}/>
            <FlowCard side="buy" nav={nav} steps={[
              ['Find quality board','Filter by flute, ECT, dimensions, condition and pickup region.'],
              ['Buy now or request a quote','Lock fixed-price lots instantly, or negotiate volume and freight.'],
              ['Receive verified stock','Every seller is business-verified. Freight quoted and tracked end-to-end.'],
            ]}/>
          </div>
        </div>
      </section>

      {/* ===== CORRUTRADE PRIME (redirect to dedicated landing) ===== */}
      <section style={{padding: isMobile?'8px 16px 8px':'8px 24px'}}>
        <div className="wrap" style={{padding:0}}>
          <a href="Corrutrade Prime.html" style={{display:'block', textDecoration:'none'}}>
            <div style={{position:'relative', overflow:'hidden', borderRadius:'var(--r-lg)', background:'var(--ink)', color:'#fff',
              padding: isMobile?'30px 22px':'48px 52px',
              display:'grid', gridTemplateColumns: isMobile?'1fr':'1.15fr .85fr', gap: isMobile?26:40, alignItems:'center'}}>
              {/* kraft glow + flute texture */}
              <div style={{position:'absolute', inset:0, opacity:.5, backgroundImage:'repeating-linear-gradient(90deg, transparent 0 13px, rgba(255,255,255,.025) 13px 14px)'}}/>
              <div style={{position:'absolute', right:-120, top:-90, width:420, height:420, borderRadius:'50%', background:'radial-gradient(circle, color-mix(in srgb, var(--kraft) 40%, transparent), transparent 62%)'}}/>
              <div style={{position:'relative'}}>
                <div className="row gap10" style={{marginBottom:16, flexWrap:'wrap'}}>
                  <span className="badge" style={{background:'var(--kraft)', color:'#fff', borderColor:'transparent', letterSpacing:'.1em'}}>Corrutrade Prime</span>
                  <span className="eyebrow" style={{color:'rgba(255,255,255,.55)'}}>New · custom · first-quality</span>
                </div>
                <h2 className="disp" style={{fontSize: isMobile?26:38, fontWeight:800, letterSpacing:'-.025em', lineHeight:1.02}}>
                  Need <span style={{color:'var(--accent)'}}>first-quality</span> or custom board?
                </h2>
                <p style={{fontSize: isMobile?15:16.5, lineHeight:1.55, color:'rgba(255,255,255,.74)', marginTop:14, maxWidth:520}}>
                  Surplus isn't always the answer. Corrutrade Prime sources new production, custom print and certified stock — built to your spec by the same vetted manufacturers, with one request and full buyer protection.
                </p>
                <div className="row gap20" style={{margin:'20px 0 26px', flexWrap:'wrap'}}>
                  {['Vetted manufacturers','One request, multiple quotes','Spec-locked QA + freight'].map(t=>(
                    <span key={t} className="row gap8" style={{fontSize:13.5, color:'rgba(255,255,255,.9)', fontWeight:500}}>
                      <Icon name="check" size={15} stroke={3} style={{color:'var(--accent)'}}/>{t}
                    </span>
                  ))}
                </div>
                <div className="row gap12" style={{flexWrap:'wrap'}}>
                  <span className="btn btn-accent btn-lg" style={{pointerEvents:'none'}}>Explore Corrutrade Prime <Icon name="arrowR" size={17}/></span>
                  <span className="btn btn-lg" style={{pointerEvents:'none', background:'rgba(255,255,255,.1)', color:'#fff'}}>Request a quote</span>
                </div>
              </div>

              {/* premium product montage */}
              {!isMobile && (
                <div style={{position:'relative', height:240}}>
                  {[['FIRST QUALITY','#C58A4E',-6,0,0],['CUSTOM PRINT','#B07D45',3,38,46],['CERTIFIED FSC','#9C6533',8,76,96]].map(([label,col,rot,x,y],i)=>(
                    <div key={label} style={{position:'absolute', left:x, top:y, transform:`rotate(${rot}deg)`, width:230, zIndex:3-i, boxShadow:'var(--sh-lg)', borderRadius:'var(--r-md)', overflow:'hidden', background:'#fff', border:'1px solid var(--line)'}}>
                      <FluteThumb listing={{color:col}} style={{height:96}}>
                        <span className="badge" style={{position:'absolute', top:10, left:10, background:'var(--ink)', color:'#fff', borderColor:'transparent'}}>{label}</span>
                        <Icon name={i===1?'mailer':i===2?'recycle':'box'} size={42} style={{color:'rgba(255,255,255,.6)'}}/>
                      </FluteThumb>
                      <div style={{padding:'10px 12px'}}>
                        <div style={{fontSize:12.5, fontWeight:700, color:'var(--ink)'}}>{['Made-to-spec RSC','2-color custom mailer','100% recycled liner'][i]}</div>
                        <div className="mono" style={{fontSize:10.5, color:'var(--steel)', marginTop:3}}>{['32 ECT · C-Flute','E-Flute · die-cut','C-Flute · FSC'][i]}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </a>
        </div>
      </section>

      {/* ===== TRUST ===== */}
      <section className="wrap" style={{padding: isMobile?'40px 16px':'56px 24px'}}>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr':'repeat(3,1fr)', gap:20}}>
          {[
            ['shieldCheck','Business-verified only','EIN, reseller permit and facility checks before any account can transact.'],
            ['scale','Specs you can trust','Standardized flute, ECT, burst and dimension fields on every lot — no guesswork.'],
            ['recycle','Divert, don\u2019t dump','Keep good fiber in circulation. Every lot sold is board that didn\u2019t get pulped or landfilled.'],
          ].map(([ic,t,d])=>(
            <div key={t} className="col gap12">
              <div style={{width:44, height:44, borderRadius:'var(--r-sm)', background:'var(--accent-soft)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--accent-ink)'}}>
                <Icon name={ic} size={23}/>
              </div>
              <h4 style={{fontSize:17, fontWeight:700}}>{t}</h4>
              <p className="muted" style={{fontSize:14, lineHeight:1.5}}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="wrap" style={{padding: isMobile?'0 16px 48px':'0 24px 64px'}}>
        <div style={{background:'var(--accent)', borderRadius:'var(--r-lg)', padding: isMobile?'30px 24px':'44px 48px', display:'flex', flexDirection: isMobile?'column':'row', alignItems: isMobile?'flex-start':'center', justifyContent:'space-between', gap: isMobile?22:32, position:'relative', overflow:'hidden'}}>
          <div style={{position:'absolute', inset:0, opacity:.5, backgroundImage:'repeating-linear-gradient(90deg, transparent 0 28px, rgba(0,0,0,.04) 28px 30px)'}}/>
          <div style={{position:'relative'}}>
            <h2 className="disp" style={{fontSize: isMobile?26:34, fontWeight:800, color:'var(--accent-ink)', letterSpacing:'-.02em', lineHeight:1}}>Got board sitting on the floor?</h2>
            <p style={{fontSize: isMobile?15:16, color:'var(--accent-ink)', opacity:.78, marginTop:10, maxWidth:540}}>Turn dead stock into revenue. List in minutes, reach 1,100+ verified buyers, free up your warehouse.</p>
          </div>
          <div className="row gap12" style={{position:'relative', flex:'none', width: isMobile?'100%':'auto'}}>
            <Btn variant="ink" size="lg" icon="plus" onClick={()=>nav('create')} block={isMobile}>List surplus</Btn>
            <Btn variant="soft" size="lg" onClick={()=>nav('register')} block={isMobile} style={{background:'rgba(0,0,0,.08)', borderColor:'transparent', color:'var(--accent-ink)'}}>Register business</Btn>
          </div>
        </div>
      </section>
    </div>
  );
}

function HeroStack({ nav }) {
  const cards = LISTINGS.slice(0,3);
  return (
    <>
      {cards.map((l,i)=>(
        <div key={l.id} onClick={()=>nav('product',{id:l.id})}
          style={{position:'absolute', right:i*0, top:i*0, left:0,
            transform:`translate(${i*26}px, ${i*40}px) rotate(${[-4,1.5,5][i]}deg)`,
            zIndex:3-i, width:280, cursor:'pointer', boxShadow:'var(--sh-lg)', borderRadius:'var(--r-md)', overflow:'hidden', background:'#fff', border:'1px solid var(--line)'}}>
          <FluteThumb listing={l} style={{height:140}}>
            <div style={{position:'absolute', top:10, left:10}}><CondBadge cond={l.cond}/></div>
          </FluteThumb>
          <div style={{padding:'11px 13px'}}>
            <div style={{fontSize:13, fontWeight:600, lineHeight:1.2}}>{l.title}</div>
            <div className="row" style={{justifyContent:'space-between', marginTop:8}}>
              <span className="mono" style={{fontSize:11, color:'var(--steel)'}}>{l.flute}-Flute · {l.ect}</span>
              <span className="price"><span className="amt" style={{fontSize:16}}>{money(l.price)}</span><span className="per">/{l.unit.replace(/s$/,'')}</span></span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

function FlowCard({ side, steps, nav }) {
  const isSell = side==='sell';
  return (
    <div className="card" style={{padding:0, overflow:'hidden'}}>
      <div style={{padding:'18px 22px', background: isSell?'var(--ink)':'var(--surface-2)', color: isSell?'#fff':'var(--ink)', borderBottom:'1px solid var(--line)'}}>
        <div className="row gap10">
          <Icon name={isSell?'upload':'cart'} size={20} style={{color: isSell?'var(--accent)':'var(--ink)'}}/>
          <h3 style={{fontSize:18, fontWeight:700}}>{isSell?'For sellers':'For buyers'}</h3>
        </div>
      </div>
      <div style={{padding:'8px 22px 22px'}}>
        {steps.map(([t,d],i)=>(
          <div key={i} className="row gap16" style={{padding:'16px 0', borderBottom: i<2?'1px dashed var(--line-2)':'none', alignItems:'flex-start'}}>
            <div className="mono" style={{fontSize:13, fontWeight:600, width:26, height:26, flex:'none', borderRadius:'50%', border:'1.5px solid var(--line-2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--steel)'}}>{i+1}</div>
            <div>
              <div style={{fontWeight:700, fontSize:15}}>{t}</div>
              <p className="muted" style={{fontSize:13.5, lineHeight:1.45, marginTop:3}}>{d}</p>
            </div>
          </div>
        ))}
        <Btn variant={isSell?'accent':'ink'} block style={{marginTop:18}} iconR="arrowR"
          onClick={()=>nav(isSell?'create':'market')}>
          {isSell?'Start a listing':'Browse the marketplace'}
        </Btn>
      </div>
    </div>
  );
}

Object.assign(window, { Landing });
