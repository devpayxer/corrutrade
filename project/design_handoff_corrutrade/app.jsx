/* ============================================================
   CORRUTRADE — App shell, router, nav, footer, tweaks
   ============================================================ */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "default",
  "density": "regular",
  "corners": "default",
  "heroFont": "Archivo Expanded"
}/*EDITMODE-END*/;

function NavBar({ screen, nav, app }) {
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const isMobile = useIsMobile();
  const links = [['market','Marketplace'],['create','Sell surplus'],['landing','How it works']];

  if (isMobile) {
    return (
      <>
        <nav className="nav">
          <div className="wrap" style={{gap:12}}>
            <div onClick={()=>nav('landing')}><Logo size={19}/></div>
            <div className="spacer"/>
            <button className="nav-link" style={{display:'flex'}} onClick={()=>nav('market')}><Icon name="search" size={21}/></button>
            <button className="nav-link" style={{position:'relative', display:'flex'}} onClick={()=>nav('buy')}>
              <Icon name="heart" size={21}/>
              {app.saved.size>0 && <span style={{position:'absolute', top:-6, right:-7, background:'var(--accent)', color:'var(--accent-ink)', fontSize:9, fontWeight:700, fontFamily:'var(--font-mono)', borderRadius:8, padding:'1px 4px', lineHeight:1.4}}>{app.saved.size}</span>}
            </button>
            <button className="nav-link" style={{display:'flex'}} onClick={()=>setDrawer(true)}><Icon name="menu" size={23}/></button>
          </div>
        </nav>
        {drawer && (
          <>
            <div className="drawer-scrim" onClick={()=>setDrawer(false)}/>
            <div className="drawer right">
              <div className="row" style={{justifyContent:'space-between', padding:'16px 18px', borderBottom:'1px solid var(--line)'}}>
                <Logo size={20} onLight/>
                <button onClick={()=>setDrawer(false)} style={{display:'flex', color:'var(--steel)'}}><Icon name="x" size={22}/></button>
              </div>
              <div className="scroll-y" style={{flex:1, padding:'18px'}}>
                <div className="row gap12" style={{padding:'4px 4px 16px'}}>
                  <div className="avatar avatar-lg">NF</div>
                  <div><div style={{fontWeight:700, fontSize:14.5}}>Northgate Fulfillment</div><div className="muted" style={{fontSize:12.5}}>Verified · buyer + seller</div></div>
                </div>
                <div className="eyebrow" style={{margin:'8px 0 10px'}}>I want to</div>
                <div className="role-toggle" style={{width:'100%', background:'var(--surface-2)', border:'1px solid var(--line)'}}>
                  {[['buyer','Buy'],['seller','Sell']].map(([k,l])=>(
                    <button key={k} style={{flex:1, color: app.role===k?'var(--accent-ink)':'var(--steel)'}} className={app.role===k?'on':''} onClick={()=>{app.setRole(k); nav(k==='seller'?'sell':'buy'); setDrawer(false);}}>{l}</button>
                  ))}
                </div>
                <div className="divider" style={{margin:'18px 0'}}/>
                {[['market','Marketplace','grid'],['create','Sell surplus','plus'],['landing','How it works','doc'],['buy','Buyer dashboard','cart'],['sell','Seller workspace','upload'],['register','Account & verification','shield']].map(([k,l,ic])=>(
                  <button key={k+l} className="row gap12" style={{width:'100%', padding:'13px 6px', borderBottom:'1px solid var(--line)', fontSize:15, fontWeight:600, color: screen===k?'var(--ink)':'var(--ink-soft)'}}
                    onClick={()=>{nav(k); setDrawer(false);}}>
                    <Icon name={ic} size={19} style={{color: screen===k?'var(--accent-ink)':'var(--steel)'}}/>{l}
                    {screen===k && <span className="spacer" style={{textAlign:'right'}}><span style={{width:7,height:7,borderRadius:'50%',background:'var(--accent)',display:'inline-block'}}/></span>}
                  </button>
                ))}
                <a href="Corrutrade Admin.html" className="row gap12" style={{width:'100%', padding:'13px 6px', borderBottom:'1px solid var(--line)', fontSize:15, fontWeight:600, color:'var(--ink-soft)'}}>
                  <Icon name="shield" size={19} style={{color:'var(--steel)'}}/>Admin console
                  <span className="spacer"/><span className="badge badge-accent" style={{fontSize:9}}>OPS</span>
                </a>
              </div>
              <div style={{padding:'14px 18px', borderTop:'1px solid var(--line)'}}>
                <Btn variant="accent" block icon="plus" onClick={()=>{nav('create'); setDrawer(false);}}>List surplus</Btn>
              </div>
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <nav className="nav">
      <div className="wrap">
        <div onClick={()=>nav('landing')}><Logo/></div>
        <div className="row gap20" style={{marginLeft:8}}>
          {links.map(([k,l])=>(
            <span key={k} className={`nav-link ${screen===k?'on':''}`} onClick={()=>nav(k)}>{l}</span>
          ))}
        </div>
        <div className="nav-search">
          <Icon name="search" size={17}/>
          <input placeholder="Search C-flute, 32 ECT, sheet stock…" onKeyDown={e=>e.key==='Enter'&&nav('market')}/>
        </div>
        <div className="row gap12">
          <div className="role-toggle">
            {[['buyer','Buy'],['seller','Sell']].map(([k,l])=>(
              <button key={k} className={app.role===k?'on':''} onClick={()=>{app.setRole(k); nav(k==='seller'?'sell':'buy');}}>{l}</button>
            ))}
          </div>
          <button className="nav-link" style={{position:'relative', display:'flex'}} onClick={()=>nav('buy')}>
            <Icon name="heart" size={20}/>
            {app.saved.size>0 && <span style={{position:'absolute', top:-6, right:-8, background:'var(--accent)', color:'var(--accent-ink)', fontSize:10, fontWeight:700, fontFamily:'var(--font-mono)', borderRadius:8, padding:'1px 5px', lineHeight:1.4}}>{app.saved.size}</span>}
          </button>
          <button className="nav-link" style={{display:'flex'}}><Icon name="bell" size={20}/></button>
          <div style={{position:'relative'}}>
            <button onClick={()=>setMenu(!menu)} className="row gap8" style={{paddingLeft:4}}>
              <div className="avatar avatar-sm" style={{width:32, height:32}}>NF</div>
              <Icon name="chevD" size={14} style={{color:'rgba(255,255,255,.6)'}}/>
            </button>
            {menu && (
              <>
                <div style={{position:'fixed', inset:0, zIndex:60}} onClick={()=>setMenu(false)}/>
                <div className="card" style={{position:'absolute', top:46, right:0, width:228, zIndex:61, padding:7, boxShadow:'var(--sh-pop)'}}>
                  <div style={{padding:'9px 11px'}}><div style={{fontWeight:700, fontSize:13.5}}>Northgate Fulfillment</div><div className="muted" style={{fontSize:12}} >Verified · buyer + seller</div></div>
                  <div className="divider" style={{margin:'5px 0'}}/>
                  {[['buy','Buyer dashboard','cart'],['sell','Seller workspace','upload'],['create','New listing','plus'],['register','Account & verification','shield']].map(([k,l,ic])=>(
                    <button key={k} className="row gap10" style={{width:'100%', padding:'9px 11px', borderRadius:'var(--r-xs)', fontSize:13.5, fontWeight:500, color:'var(--ink)', transition:'background .15s'}}
                      onClick={()=>{setMenu(false); nav(k);}}
                      onMouseEnter={e=>e.currentTarget.style.background='var(--surface-2)'}
                      onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                      <Icon name={ic} size={16} style={{color:'var(--steel)'}}/>{l}
                    </button>
                  ))}
                  <div className="divider" style={{margin:'5px 0'}}/>
                  <a href="Corrutrade Admin.html" className="row gap10" style={{width:'100%', padding:'9px 11px', borderRadius:'var(--r-xs)', fontSize:13.5, fontWeight:600, color:'var(--ink)'}}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--surface-2)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    <Icon name="shield" size={16} style={{color:'var(--accent-ink)'}}/>Admin console
                    <span className="spacer"/><span className="badge badge-accent" style={{fontSize:9}}>OPS</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function Footer({ nav }) {
  const isMobile = useIsMobile();
  const cols = [
    ['Marketplace',[['Browse all stock','market'],['RSC boxes','market'],['Sheet stock','market'],['Sourcing alerts','buy']]],
    ['Sell',[['List surplus','create'],['Seller workspace','sell'],['Pricing & fees','landing'],['Freight tools','landing']]],
    ['Company',[['How it works','landing'],['Verification','register'],['Sustainability','landing'],['Contact','landing']]],
  ];
  return (
    <footer className="footer">
      <div className="wrap" style={{padding:'48px 24px 28px'}}>
        <div style={{display:'grid', gridTemplateColumns: isMobile?'1fr 1fr':'1.4fr 1fr 1fr 1fr', gap: isMobile?28:32}}>
          <div style={isMobile?{gridColumn:'1 / -1'}:null}>
            <Logo/>
            <p style={{fontSize:13.5, color:'rgba(255,255,255,.55)', marginTop:16, maxWidth:280, lineHeight:1.55}}>The B2B exchange for corrugated overruns, returns, seconds and off-cuts. Keep good fiber in circulation.</p>
            <div className="row gap8" style={{marginTop:18}}>
              <span className="badge" style={{background:'rgba(255,255,255,.08)', borderColor:'transparent', color:'rgba(255,255,255,.7)'}}><Icon name="shieldCheck" size={12}/>SOC 2</span>
              <span className="badge" style={{background:'rgba(255,255,255,.08)', borderColor:'transparent', color:'rgba(255,255,255,.7)'}}><Icon name="recycle" size={12}/>FSC partner</span>
            </div>
          </div>
          {cols.map(([h,items])=>(
            <div key={h}>
              <h5>{h}</h5>
              <div className="col gap10">
                {items.map(([l,k])=> <a key={l} onClick={()=>nav(k)} style={{cursor:'pointer'}}>{l}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div className="divider" style={{margin:'32px 0 20px', background:'rgba(255,255,255,.1)'}}/>
        <div className="row" style={{justifyContent:'space-between', fontSize:12.5, color:'rgba(255,255,255,.45)', flexDirection: isMobile?'column':'row', gap: isMobile?14:0, alignItems: isMobile?'flex-start':'center'}}>
          <span>© 2026 Corrutrade, Inc. · A corrugated trade exchange</span>
          <div className="row gap20"><span>Terms</span><span>Privacy</span><span>Carrier network</span></div>
        </div>
      </div>
    </footer>
  );
}

/* ===================== APP ===================== */
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const isMobile = useIsMobile();
  const [route, setRoute] = useState(()=>{
    try { return JSON.parse(localStorage.getItem('ct_route')) || {screen:'landing', params:{}}; }
    catch(e){ return {screen:'landing', params:{}}; }
  });
  const [saved, setSaved] = useState(()=> new Set(LISTINGS.filter(l=>l.saved).map(l=>l.id)));
  const [cart, setCart] = useState([]);
  const [role, setRole] = useState('buyer');
  const [toastNode, showToast] = useToast();

  // apply theme tokens to root
  useEffect(()=>{
    const r = document.documentElement;
    r.setAttribute('data-theme', t.theme==='default'?'':t.theme);
    r.setAttribute('data-density', t.density==='compact'?'compact':'');
    r.setAttribute('data-corners', t.corners);
    r.style.setProperty('--font-display', `"${t.heroFont}", "Archivo", sans-serif`);
  },[t]);

  const nav = (screen, params={}) => {
    const r = {screen, params};
    setRoute(r);
    localStorage.setItem('ct_route', JSON.stringify(r));
    window.scrollTo({top:0, behavior:'instant'});
  };

  const app = {
    saved, role, cart, toast: showToast, setRole,
    toggleSave: (id)=> setSaved(s=>{ const n=new Set(s); n.has(id)?n.delete(id):(n.add(id), showToast('Saved to your lots')); return n; }),
    addToCart: (id, qty)=> setCart([{id, qty}]),
  };

  const { screen, params } = route;
  const fullBleed = screen==='register';

  const screens = {
    landing: Landing, market: Marketplace, product: ProductDetail,
    sell: SellerDashboard, buy: BuyerDashboard, create: CreateListing,
    register: Registration, rfq: RFQFlow, checkout: Checkout,
  };
  const Screen = screens[screen] || Landing;

  return (
    <div className="app-root">
      {!fullBleed && <NavBar screen={screen} nav={nav} app={app}/>}
      <div style={{flex:1, display:'flex', flexDirection:'column'}}>
        <Screen nav={nav} app={app} params={params}/>
      </div>
      {!fullBleed && screen!=='rfq' && screen!=='checkout' && !(isMobile && screen==='product') && <Footer nav={nav}/>}
      {toastNode}

      <TweaksPanel>
        <TweakSection label="Color theme"/>
        <TweakRadio label="Palette" value={t.theme}
          options={['default','eco','navy','kraft']}
          onChange={v=>setTweak('theme', v)}/>
        <TweakSection label="Layout"/>
        <TweakRadio label="Density" value={t.density}
          options={['regular','compact']}
          onChange={v=>setTweak('density', v)}/>
        <TweakRadio label="Corners" value={t.corners}
          options={['sharp','default','soft']}
          onChange={v=>setTweak('corners', v)}/>
        <TweakSection label="Type"/>
        <TweakSelect label="Display font" value={t.heroFont}
          options={['Archivo Expanded','Archivo','Space Grotesk','IBM Plex Mono']}
          onChange={v=>setTweak('heroFont', v)}/>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
