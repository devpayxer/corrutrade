/* ============================================================
   CORRUTRADE — ListingCard + Marketplace browse
   ============================================================ */

function ListingCard({ listing:l, nav, app, compact }) {
  const saved = app.saved.has(l.id);
  const s = SELLERS[l.seller];
  return (
    <div className="listing" onClick={()=>nav('product',{id:l.id})}>
      <FluteThumb listing={l} className="listing-thumb">
        <div className="badge-row"><CondBadge cond={l.cond}/></div>
        <button className={`save ${saved?'on':''}`} onClick={e=>{e.stopPropagation(); app.toggleSave(l.id);}}>
          <Icon name="heart" size={16} fill={saved}/>
        </button>
        <span className="stamp">{l.flute}-Flute</span>
      </FluteThumb>
      <div className="listing-body">
        <div className="listing-title">{l.title}</div>
        <div className="listing-specs">
          <span className="listing-spec">{l.ect!=='—'?l.ect:l.wall}</span>
          {l.dimH>0
            ? <span className="listing-spec">{l.dimL}×{l.dimW}×{l.dimH}"</span>
            : <span className="listing-spec">{l.dimL}×{l.dimW}"</span>}
          <span className="listing-spec">{l.printed?'Printed':'Plain'}</span>
        </div>
        <div className="seller-line">
          <Icon name="pin" size={13}/> {l.city}, {l.state}
          <span style={{margin:'0 2px'}}>·</span>
          <Stars value={s.rating} size={11}/>
        </div>
        <div className="listing-foot">
          <div>
            <div className="mono" style={{fontSize:11, color:'var(--steel)'}}>{Number(l.qty).toLocaleString()} {l.unit} · MOQ {Number(l.moq).toLocaleString()}</div>
            <div className="price" style={{marginTop:2}}>
              <span className="amt">{money(l.price)}</span>
              <span className="per">/{l.unit.replace(/s$/,'')}</span>
            </div>
          </div>
          {l.priceType==='rfq'
            ? <span className="badge" style={{background:'var(--accent-soft)', color:'var(--accent-ink)', borderColor:'transparent'}}>Quote</span>
            : <Btn variant="soft" size="sm" icon="cart" onClick={e=>{e.stopPropagation(); nav('product',{id:l.id});}}/>}
        </div>
      </div>
    </div>
  );
}

function Marketplace({ nav, app, params }) {
  const [view, setView] = useState('grid');
  const [sort, setSort] = useState('fresh');
  const [conds, setConds] = useState(new Set());
  const [flutes, setFlutes] = useState(new Set());
  const [walls, setWalls] = useState(new Set());
  const [printed, setPrinted] = useState('any');
  const [priceType, setPriceType] = useState('any');
  const [maxPrice, setMaxPrice] = useState(10);
  const [q, setQ] = useState(params?.q||'');

  const toggle = (set, setter, v) => { const n=new Set(set); n.has(v)?n.delete(v):n.add(v); setter(n); };

  let rows = LISTINGS.filter(l=>{
    if(conds.size && !conds.has(l.cond)) return false;
    if(flutes.size && !flutes.has(l.flute)) return false;
    if(walls.size && !walls.has(l.wall)) return false;
    if(printed==='printed' && !l.printed) return false;
    if(printed==='plain' && l.printed) return false;
    if(priceType!=='any' && l.priceType!==priceType) return false;
    if(l.price>maxPrice) return false;
    if(q && !(l.title+l.flute+l.ect+l.city).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  if(sort==='price-lo') rows=[...rows].sort((a,b)=>a.price-b.price);
  if(sort==='price-hi') rows=[...rows].sort((a,b)=>b.price-a.price);
  if(sort==='qty') rows=[...rows].sort((a,b)=>b.qty-a.qty);

  const activeFilters = conds.size+flutes.size+walls.size+(printed!=='any'?1:0)+(priceType!=='any'?1:0)+(maxPrice<10?1:0);
  const clearAll=()=>{setConds(new Set());setFlutes(new Set());setWalls(new Set());setPrinted('any');setPriceType('any');setMaxPrice(10);};

  const isMobile = useIsMobile();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const effView = isMobile ? 'grid' : view;

  const filterBody = (
    <>
      <FilterGroup title="Condition">
        {CONDITIONS.map(c=>(
          <Check key={c} checked={conds.has(c)} onChange={()=>toggle(conds,setConds,c)}>
            <span className="row gap8" style={{justifyContent:'space-between', width:'100%'}}>
              <CondBadge cond={c}/>
            </span>
          </Check>
        ))}
      </FilterGroup>

      <FilterGroup title="Flute profile">
        <div className="row gap6" style={{flexWrap:'wrap'}}>
          {FLUTES.map(f=>(
            <button key={f} onClick={()=>toggle(flutes,setFlutes,f)}
              className="mono" style={{fontSize:13, fontWeight:600, padding:'6px 11px', borderRadius:'var(--r-xs)',
                border:'1.5px solid '+(flutes.has(f)?'var(--ink)':'var(--line-2)'),
                background: flutes.has(f)?'var(--ink)':'#fff', color: flutes.has(f)?'#fff':'var(--ink)'}}>
              {f}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Wall">
        {['Single Wall','Double Wall','Triple Wall'].map(w=>(
          <Check key={w} checked={walls.has(w)} onChange={()=>toggle(walls,setWalls,w)}>{w}</Check>
        ))}
      </FilterGroup>

      <FilterGroup title="Pricing">
        <div className="seg" style={{width:'100%'}}>
          {[['any','All'],['fixed','Buy now'],['rfq','Quote']].map(([k,l])=>(
            <button key={k} className={priceType===k?'on':''} style={{flex:1}} onClick={()=>setPriceType(k)}>{l}</button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Print">
        <div className="seg" style={{width:'100%'}}>
          {[['any','Any'],['plain','Plain'],['printed','Printed']].map(([k,l])=>(
            <button key={k} className={printed===k?'on':''} style={{flex:1}} onClick={()=>setPrinted(k)}>{l}</button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title={`Max price · ${money(maxPrice)}/unit`} last>
        <input type="range" min="0.05" max="10" step="0.05" value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)}
          style={{width:'100%', accentColor:'var(--accent)'}}/>
        <div className="row" style={{justifyContent:'space-between'}}>
          <span className="mono" style={{fontSize:11, color:'var(--steel)'}}>$0.05</span>
          <span className="mono" style={{fontSize:11, color:'var(--steel)'}}>$10.00+</span>
        </div>
      </FilterGroup>
    </>
  );

  return (
    <div className="screen-in" style={{background:'var(--paper)'}}>
      {/* sub-header */}
      <div style={{background:'var(--surface)', borderBottom:'1px solid var(--line)'}}>
        <div className="wrap" style={{padding: isMobile?'14px 16px':'18px 24px'}}>
          <div className="row" style={{justifyContent:'space-between', gap:16, flexDirection: isMobile?'column':'row', alignItems: isMobile?'stretch':'center'}}>
            <div>
              <div className="eyebrow" style={{marginBottom:5}}>Marketplace</div>
              <h1 className="disp" style={{fontSize: isMobile?22:26, fontWeight:800, letterSpacing:'-.02em'}}>Corrugated stock</h1>
            </div>
            <div className="row gap8 grow" style={{maxWidth: isMobile?'none':440, background:'var(--surface-2)', border:'1.5px solid var(--line-2)', borderRadius:'var(--r-sm)', padding:'0 12px', height:42}}>
              <Icon name="search" size={18} style={{color:'var(--steel)'}}/>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search specs, grade, location…"
                style={{border:'none', outline:'none', background:'none', fontSize:14.5, width:'100%', fontFamily:'var(--font-ui)', minWidth:0}}/>
              {q && <button onClick={()=>setQ('')} style={{color:'var(--steel)', display:'flex'}}><Icon name="x" size={16}/></button>}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap" style={{padding: isMobile?'16px':'24px', display:'grid', gridTemplateColumns: isMobile?'1fr':'248px 1fr', gap:24, alignItems:'start'}}>
        {/* ===== FILTERS (desktop sidebar) ===== */}
        {!isMobile && (
          <aside className="card card-pad" style={{position:'sticky', top:'calc(var(--nav-h) + 16px)', padding:'18px'}}>
            <div className="row" style={{justifyContent:'space-between', marginBottom:14}}>
              <div className="row gap8"><Icon name="filter" size={17}/><b style={{fontSize:14.5}}>Filters</b></div>
              {activeFilters>0 && <span className="link" style={{fontSize:12.5}} onClick={clearAll}>Clear ({activeFilters})</span>}
            </div>
            {filterBody}
          </aside>
        )}

        {/* ===== RESULTS ===== */}
        <div>
          <div className="row" style={{justifyContent:'space-between', marginBottom:16, gap:10}}>
            <div className="row gap10">
              <b style={{fontSize:15}}>{rows.length} lots</b>
              <span className="muted hide-mobile" style={{fontSize:13.5}}>matching your filters</span>
            </div>
            <div className="row gap10">
              {isMobile && (
                <Btn variant="ghost" size="sm" icon="filter" onClick={()=>setFiltersOpen(true)}>
                  Filters{activeFilters>0?` (${activeFilters})`:''}
                </Btn>
              )}
              <select className="select" value={sort} onChange={e=>setSort(e.target.value)} style={{width:'auto', height:isMobile?32:36, padding:'0 30px 0 12px', fontSize:13}}>
                <option value="fresh">Freshest</option>
                <option value="price-lo">Price ↑</option>
                <option value="price-hi">Price ↓</option>
                <option value="qty">Largest qty</option>
              </select>
              {!isMobile && (
                <div className="seg">
                  <button className={view==='grid'?'on':''} onClick={()=>setView('grid')} style={{padding:'7px 10px'}}><Icon name="grid" size={15}/></button>
                  <button className={view==='list'?'on':''} onClick={()=>setView('list')} style={{padding:'7px 10px'}}><Icon name="list" size={15}/></button>
                </div>
              )}
            </div>
          </div>

          {/* active chips */}
          {activeFilters>0 && (
            <div className="row gap8" style={{flexWrap:'wrap', marginBottom:16}}>
              {[...conds].map(c=> <Chip key={c} onX={()=>toggle(conds,setConds,c)}>{COND[c].label}</Chip>)}
              {[...flutes].map(f=> <Chip key={f} onX={()=>toggle(flutes,setFlutes,f)}>{f}-Flute</Chip>)}
              {[...walls].map(w=> <Chip key={w} onX={()=>toggle(walls,setWalls,w)}>{w}</Chip>)}
              {priceType!=='any' && <Chip onX={()=>setPriceType('any')}>{priceType==='fixed'?'Buy now':'Quote'}</Chip>}
              {printed!=='any' && <Chip onX={()=>setPrinted('any')}>{printed==='plain'?'Plain':'Printed'}</Chip>}
            </div>
          )}

          {rows.length===0 ? (
            <div className="card card-pad" style={{textAlign:'center', padding:'56px 24px'}}>
              <Icon name="box" size={36} style={{color:'var(--line-2)', margin:'0 auto'}}/>
              <h3 style={{marginTop:14, fontSize:17}}>No lots match those filters</h3>
              <p className="muted" style={{marginTop:6, fontSize:14}}>Try widening your price range or clearing a filter.</p>
              <Btn variant="ghost" style={{marginTop:16, margin:'16px auto 0'}} onClick={clearAll}>Clear filters</Btn>
            </div>
          ) : effView==='grid' ? (
            <div style={{display:'grid', gridTemplateColumns: isMobile?'repeat(2,1fr)':'repeat(3,1fr)', gap: isMobile?12:16}}>
              {rows.map(l=> <ListingCard key={l.id} listing={l} nav={nav} app={app}/>)}
            </div>
          ) : (
            <div className="card" style={{overflow:'hidden'}}>
              {rows.map((l,i)=> <ListRow key={l.id} listing={l} nav={nav} app={app} last={i===rows.length-1}/>)}
            </div>
          )}
        </div>
      </div>

      {/* ===== FILTERS (mobile drawer) ===== */}
      {isMobile && filtersOpen && (
        <>
          <div className="drawer-scrim" onClick={()=>setFiltersOpen(false)}/>
          <div className="drawer left">
            <div className="row" style={{justifyContent:'space-between', padding:'16px 18px', borderBottom:'1px solid var(--line)'}}>
              <div className="row gap8"><Icon name="filter" size={18}/><b style={{fontSize:15.5}}>Filters</b></div>
              <button onClick={()=>setFiltersOpen(false)} style={{display:'flex', color:'var(--steel)'}}><Icon name="x" size={22}/></button>
            </div>
            <div className="scroll-y" style={{flex:1, padding:'18px'}}>{filterBody}</div>
            <div className="row gap10" style={{padding:'14px 18px', borderTop:'1px solid var(--line)'}}>
              {activeFilters>0 && <Btn variant="ghost" onClick={clearAll}>Clear ({activeFilters})</Btn>}
              <Btn variant="accent" block onClick={()=>setFiltersOpen(false)}>Show {rows.length} lots</Btn>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function FilterGroup({ title, children, last }) {
  return (
    <div style={{paddingBottom: last?0:16, marginBottom: last?0:16, borderBottom: last?'none':'1px solid var(--line)'}}>
      <div className="eyebrow" style={{marginBottom:11}}>{title}</div>
      <div className="col gap10">{children}</div>
    </div>
  );
}
function Chip({ children, onX }) {
  return (
    <span className="tag" style={{paddingRight:6}}>
      {children}
      <button onClick={onX} style={{display:'flex', color:'var(--steel)', marginLeft:2}}><Icon name="x" size={13}/></button>
    </span>
  );
}
function ListRow({ listing:l, nav, app, last }) {
  const s=SELLERS[l.seller]; const saved=app.saved.has(l.id);
  return (
    <div className="row gap16" onClick={()=>nav('product',{id:l.id})}
      style={{padding:'14px 16px', borderBottom: last?'none':'1px solid var(--line)', cursor:'pointer', transition:'background .18s'}}
      onMouseEnter={e=>e.currentTarget.style.background='var(--surface-2)'}
      onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
      <FluteThumb listing={l} style={{width:84, height:64, borderRadius:'var(--r-sm)', flex:'none'}}/>
      <div style={{flex:'1 1 280px', minWidth:0}}>
        <div className="row gap8" style={{marginBottom:4}}><CondBadge cond={l.cond}/><span className="mono" style={{fontSize:11, color:'var(--steel)'}}>{l.id}</span></div>
        <div style={{fontWeight:600, fontSize:14.5}}>{l.title}</div>
      </div>
      <div className="row gap6" style={{flex:'none'}}>
        <span className="listing-spec">{l.flute}-Flute</span>
        <span className="listing-spec">{l.ect}</span>
      </div>
      <div className="seller-line" style={{flex:'0 0 150px'}}><Icon name="pin" size={13}/>{l.city}, {l.state}</div>
      <div className="mono" style={{flex:'0 0 110px', fontSize:12, color:'var(--steel)', textAlign:'right'}}>{Number(l.qty).toLocaleString()}<br/>{l.unit}</div>
      <div className="price" style={{flex:'0 0 92px', textAlign:'right'}}>
        <span className="amt">{money(l.price)}</span><span className="per">/{l.unit.replace(/s$/,'')}</span>
      </div>
      <button className={`save ${saved?'on':''}`} onClick={e=>{e.stopPropagation();app.toggleSave(l.id);}}
        style={{position:'static', width:34, height:34, flex:'none', background:'var(--surface-2)'}}>
        <Icon name="heart" size={16} fill={saved}/>
      </button>
    </div>
  );
}

Object.assign(window, { ListingCard, Marketplace });
