'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, CondBadge, FluteThumb } from '@/components/ui';
import ListingCard from '@/components/ListingCard';
import { LISTINGS, SELLERS, FLUTES, CONDITIONS, money } from '@/lib/data';
import { useApp } from '@/contexts/AppContext';
import type { Listing, Condition, Flute } from '@/lib/types';

/* ===== helpers ===== */
function useIsMobile(bp = 760) {
  const [m, setM] = useState(false);
  React.useEffect(() => {
    const f = () => setM(window.innerWidth <= bp);
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, [bp]);
  return m;
}

/* ===== sub-components ===== */

interface FilterGroupProps {
  label: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}
function FilterGroup({ label, children, defaultOpen = true }: FilterGroupProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: open ? 16 : 0 }}>
      <button
        onClick={() => setOpen(o => !o)}
        className="row"
        style={{ width: '100%', padding: '14px 0', fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--steel)', justifyContent: 'space-between' }}
      >
        {label}
        <Icon name={open ? 'chevU' : 'chevD'} size={14} />
      </button>
      {open && <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>}
    </div>
  );
}

interface ChipProps {
  label: string;
  onRemove: () => void;
}
function Chip({ label, onRemove }: ChipProps) {
  return (
    <div className="row gap6" style={{ background: 'var(--ink)', color: '#fff', borderRadius: 'var(--r-xs)', padding: '4px 8px 4px 10px', fontSize: 12.5, fontWeight: 600, gap: 6 }}>
      {label}
      <button
        onClick={onRemove}
        style={{ display: 'flex', alignItems: 'center', color: 'rgba(255,255,255,.7)', lineHeight: 1, marginLeft: 2 }}
      >
        <Icon name="x" size={12} />
      </button>
    </div>
  );
}

interface ListRowProps {
  listing: Listing;
  onNavigate: (id: string) => void;
}
function ListRow({ listing: l, onNavigate }: ListRowProps) {
  const { saved, toggleSave } = useApp();
  const isSaved = saved.has(l.id);
  const s = SELLERS[l.seller];
  return (
    <div
      className="card"
      onClick={() => onNavigate(l.id)}
      style={{ display: 'flex', alignItems: 'stretch', gap: 0, overflow: 'hidden', cursor: 'pointer', transition: 'box-shadow .18s, border-color .18s' }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--sh-md)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--line-2)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--sh-sm)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--line)'; }}
    >
      <FluteThumb listing={l} style={{ width: 112, minHeight: 90, flex: 'none', borderRadius: 0 }}>
        <span className="stamp" style={{ bottom: 6, right: 6 }}>{l.flute}-Flute</span>
      </FluteThumb>
      <div style={{ display: 'flex', flex: 1, alignItems: 'center', padding: '13px 16px', gap: 16, minWidth: 0 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
            <CondBadge cond={l.cond} />
            <span className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{l.id}</span>
          </div>
          <div style={{ fontWeight: 600, fontSize: 14.5, lineHeight: 1.25, marginBottom: 6 }}>{l.title}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            <span className="listing-spec">{l.flute}-Flute</span>
            <span className="listing-spec">{l.ect !== '—' ? l.ect : l.wall}</span>
            <span className="listing-spec">{l.wall}</span>
            {l.dimH > 0
              ? <span className="listing-spec">{l.dimL}×{l.dimW}×{l.dimH}"</span>
              : <span className="listing-spec">{l.dimL}×{l.dimW}"</span>}
            <span className="listing-spec">{l.printed ? 'Printed' : 'Plain'}</span>
          </div>
        </div>
        <div className="hide-mobile" style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-end', whiteSpace: 'nowrap', flex: 'none' }}>
          <div className="row gap6" style={{ color: 'var(--steel)', fontSize: 12.5 }}>
            <Icon name="pin" size={13} />
            {l.city}, {l.state}
          </div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--steel)' }}>{Number(l.qty).toLocaleString()} {l.unit}</div>
          {s && <div className="mono" style={{ fontSize: 11, color: 'var(--steel-2)' }}>MOQ {Number(l.moq).toLocaleString()}</div>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flex: 'none' }}>
          <div className="price">
            <span className="amt" style={{ fontSize: 20 }}>{money(l.price)}</span>
            <span className="per">/{l.unit.replace(/s$/, '')}</span>
          </div>
          {l.priceType === 'rfq' && (
            <span className="badge" style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)', borderColor: 'transparent' }}>Quote</span>
          )}
          <button
            className={`save ${isSaved ? 'on' : ''}`}
            style={{ position: 'static', width: 32, height: 32, borderRadius: 'var(--r-xs)', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--line)', color: isSaved ? 'var(--bad)' : 'var(--steel)', transition: 'all .18s' }}
            onClick={e => { e.stopPropagation(); toggleSave(l.id); }}
          >
            <Icon name="heart" size={16} fill={isSaved} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===== Filter state ===== */
interface Filters {
  conditions: Set<string>;
  flutes: Set<string>;
  walls: Set<string>;
  pricing: 'all' | 'fixed' | 'rfq';
  print: 'any' | 'plain' | 'printed';
  maxPrice: number;
  search: string;
}

const DEFAULT_FILTERS: Filters = {
  conditions: new Set<string>(),
  flutes: new Set<string>(),
  walls: new Set<string>(),
  pricing: 'all',
  print: 'any',
  maxPrice: 10,
  search: '',
};

const WALL_OPTIONS = ['Single Wall', 'Double Wall', 'Triple Wall'];
const SORT_OPTIONS = [
  { value: 'fresh', label: 'Freshest' },
  { value: 'price_asc', label: 'Price ↑' },
  { value: 'price_desc', label: 'Price ↓' },
  { value: 'qty', label: 'Largest qty' },
];

/* ===== Main page ===== */
export default function MarketplacePage() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState('fresh');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const update = useCallback(<K extends keyof Filters>(key: K, val: Filters[K]) => {
    setFilters(f => ({ ...f, [key]: val }));
  }, []);

  const toggleSet = useCallback((key: 'conditions' | 'flutes' | 'walls', val: string) => {
    setFilters(f => {
      const s = new Set(f[key]);
      if (s.has(val)) s.delete(val); else s.add(val);
      return { ...f, [key]: s };
    });
  }, []);

  const clearAll = () => setFilters(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    let list = LISTINGS.filter(l => {
      if (filters.conditions.size > 0 && !filters.conditions.has(l.cond)) return false;
      if (filters.flutes.size > 0 && !filters.flutes.has(l.flute)) return false;
      if (filters.walls.size > 0 && !filters.walls.has(l.wall)) return false;
      if (filters.pricing === 'fixed' && l.priceType !== 'fixed') return false;
      if (filters.pricing === 'rfq' && l.priceType !== 'rfq') return false;
      if (filters.print === 'plain' && l.printed) return false;
      if (filters.print === 'printed' && !l.printed) return false;
      if (l.price > filters.maxPrice) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!l.title.toLowerCase().includes(q) && !l.flute.toLowerCase().includes(q) && !l.ect.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    switch (sort) {
      case 'price_asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price_desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'qty': list = [...list].sort((a, b) => b.qty - a.qty); break;
      default: break;
    }
    return list;
  }, [filters, sort]);

  /* Active filter chips */
  const chips: { label: string; remove: () => void }[] = [];
  filters.conditions.forEach(c => chips.push({ label: c.charAt(0).toUpperCase() + c.slice(1), remove: () => toggleSet('conditions', c) }));
  filters.flutes.forEach(f => chips.push({ label: `${f}-Flute`, remove: () => toggleSet('flutes', f) }));
  filters.walls.forEach(w => chips.push({ label: w, remove: () => toggleSet('walls', w) }));
  if (filters.pricing !== 'all') chips.push({ label: filters.pricing === 'fixed' ? 'Buy now' : 'Quote only', remove: () => update('pricing', 'all') });
  if (filters.print !== 'any') chips.push({ label: filters.print === 'plain' ? 'Plain only' : 'Printed only', remove: () => update('print', 'any') });
  if (filters.maxPrice < 10) chips.push({ label: `Max ${money(filters.maxPrice)}`, remove: () => update('maxPrice', 10) });
  if (filters.search) chips.push({ label: `"${filters.search}"`, remove: () => update('search', '') });

  const filterPanel = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      <FilterGroup label="Condition">
        {CONDITIONS.map(c => (
          <label key={c} className="check" style={{ alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={filters.conditions.has(c)}
              onChange={() => toggleSet('conditions', c)}
              style={{ display: 'none' }}
            />
            <span className="box" style={{ marginTop: 0 }}>
              <Icon name="check" size={13} stroke={3} />
            </span>
            <span className="row gap8" style={{ flex: 1 }}>
              <CondBadge cond={c} />
            </span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label="Flute Profile">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {FLUTES.map(f => (
            <button
              key={f}
              onClick={() => toggleSet('flutes', f)}
              style={{
                fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13, padding: '6px 12px',
                borderRadius: 'var(--r-xs)', border: '1.5px solid',
                borderColor: filters.flutes.has(f) ? 'var(--ink)' : 'var(--line-2)',
                background: filters.flutes.has(f) ? 'var(--ink)' : 'transparent',
                color: filters.flutes.has(f) ? '#fff' : 'var(--ink)',
                transition: 'all .15s', cursor: 'pointer',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Wall">
        {WALL_OPTIONS.map(w => (
          <label key={w} className="check">
            <input type="checkbox" checked={filters.walls.has(w)} onChange={() => toggleSet('walls', w)} style={{ display: 'none' }} />
            <span className="box" style={{ marginTop: 0 }}><Icon name="check" size={13} stroke={3} /></span>
            <span>{w}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label="Pricing">
        <div className="seg" style={{ width: '100%' }}>
          {(['all', 'fixed', 'rfq'] as const).map(v => (
            <button
              key={v}
              className={filters.pricing === v ? 'on' : ''}
              style={{ flex: 1 }}
              onClick={() => update('pricing', v)}
            >
              {v === 'all' ? 'All' : v === 'fixed' ? 'Buy now' : 'Quote'}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Print">
        <div className="seg" style={{ width: '100%' }}>
          {(['any', 'plain', 'printed'] as const).map(v => (
            <button
              key={v}
              className={filters.print === v ? 'on' : ''}
              style={{ flex: 1 }}
              onClick={() => update('print', v)}
            >
              {v === 'any' ? 'Any' : v === 'plain' ? 'Plain' : 'Printed'}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Max Price" defaultOpen={true}>
        <div style={{ padding: '4px 0' }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <span className="mono" style={{ fontSize: 12, color: 'var(--steel)' }}>$0.05</span>
            <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>{money(filters.maxPrice)}</span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--steel)' }}>$10</span>
          </div>
          <input
            type="range" min={0.05} max={10} step={0.05}
            value={filters.maxPrice}
            onChange={e => update('maxPrice', parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)' }}
          />
        </div>
      </FilterGroup>

      {chips.length > 0 && (
        <div style={{ paddingTop: 16 }}>
          <button
            onClick={clearAll}
            style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--bad)', cursor: 'pointer' }}
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="screen-in" style={{ flex: 1 }}>
      {/* Sub-header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ padding: isMobile ? '18px 16px' : '22px 24px' }}>
          <div className="row gap16" style={{ flexWrap: 'wrap', gap: isMobile ? 12 : 20 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="eyebrow" style={{ marginBottom: 4 }}>Marketplace</div>
              <h1 className="disp" style={{ fontSize: isMobile ? 24 : 30, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1 }}>
                Corrugated stock
              </h1>
            </div>
            <div className="row gap8" style={{ flex: isMobile ? '100%' : '1', maxWidth: isMobile ? '100%' : 420, background: 'var(--surface-2)', border: '1.5px solid var(--line-2)', borderRadius: 'var(--r-sm)', padding: '0 12px', height: 42, color: 'var(--steel)' }}>
              <Icon name="search" size={17} />
              <input
                placeholder="Search flute, ECT, dimensions…"
                value={filters.search}
                onChange={e => update('search', e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14.5, fontFamily: 'var(--font-ui)', color: 'var(--ink)', background: 'transparent' }}
              />
              {filters.search && (
                <button onClick={() => update('search', '')} style={{ color: 'var(--steel)', display: 'flex' }}>
                  <Icon name="x" size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="wrap" style={{ padding: isMobile ? '16px 16px 80px' : '28px 24px 48px', display: 'flex', gap: 28, alignItems: 'flex-start' }}>

        {/* Sidebar — desktop only */}
        {!isMobile && (
          <aside style={{ width: 248, flex: 'none', position: 'sticky', top: 'calc(var(--nav-h) + 16px)', maxHeight: 'calc(100vh - var(--nav-h) - 32px)', overflowY: 'auto' }}>
            <div className="card card-pad" style={{ padding: '6px 18px 18px' }}>
              <div style={{ padding: '14px 0 10px', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink)' }}>
                Filters
              </div>
              {filterPanel}
            </div>
          </aside>
        )}

        {/* Main */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Toolbar */}
          <div className="row gap10" style={{ marginBottom: 16, flexWrap: 'wrap' }}>
            {isMobile && (
              <Btn variant="ghost" size="sm" icon="sliders" onClick={() => setDrawerOpen(true)}>
                Filters{chips.length > 0 ? ` (${chips.length})` : ''}
              </Btn>
            )}
            <span className="mono" style={{ fontSize: 12.5, color: 'var(--steel)', flex: isMobile ? 1 : undefined }}>
              {filtered.length} {filtered.length === 1 ? 'lot' : 'lots'}
            </span>
            <div className="spacer" />
            <div className="row gap8">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="select"
                style={{ height: 36, padding: '0 10px', fontSize: 13.5, width: 'auto', minWidth: 140 }}
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              {!isMobile && (
                <div className="seg" style={{ gap: 2, padding: 2 }}>
                  <button className={viewMode === 'grid' ? 'on' : ''} style={{ padding: '6px 10px' }} onClick={() => setViewMode('grid')}>
                    <Icon name="grid" size={16} />
                  </button>
                  <button className={viewMode === 'list' ? 'on' : ''} style={{ padding: '6px 10px' }} onClick={() => setViewMode('list')}>
                    <Icon name="list" size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Active filter chips */}
          {chips.length > 0 && (
            <div className="row" style={{ gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
              {chips.map((ch, i) => <Chip key={i} label={ch.label} onRemove={ch.remove} />)}
              <button onClick={clearAll} style={{ fontSize: 12.5, color: 'var(--steel)', fontWeight: 500, cursor: 'pointer', textDecoration: 'underline' }}>
                Clear all
              </button>
            </div>
          )}

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="card card-pad" style={{ textAlign: 'center', padding: '64px 32px' }}>
              <div style={{ width: 56, height: 56, borderRadius: 'var(--r-md)', background: 'var(--surface-2)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', color: 'var(--steel)' }}>
                <Icon name="search" size={26} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>No lots match</h3>
              <p className="muted" style={{ fontSize: 14, maxWidth: 360, margin: '0 auto 22px' }}>
                Try adjusting or clearing your filters — new stock is listed daily.
              </p>
              <Btn variant="ghost" onClick={clearAll}>Clear filters</Btn>
            </div>
          ) : viewMode === 'list' && !isMobile ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filtered.map(l => <ListRow key={l.id} listing={l} onNavigate={id => router.push(`/product/${id}`)} />)}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(3,1fr)', gap: isMobile ? 10 : 16 }}>
              {filtered.map(l => <ListingCard key={l.id} listing={l} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {isMobile && drawerOpen && (
        <>
          <div className="drawer-scrim" onClick={() => setDrawerOpen(false)} />
          <div className="drawer left">
            <div className="row" style={{ justifyContent: 'space-between', padding: '16px 18px', borderBottom: '1px solid var(--line)' }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>Filters</span>
              <button onClick={() => setDrawerOpen(false)} style={{ display: 'flex', color: 'var(--steel)' }}>
                <Icon name="x" size={22} />
              </button>
            </div>
            <div className="scroll-y" style={{ flex: 1, padding: '4px 18px 18px' }}>
              {filterPanel}
            </div>
            <div style={{ padding: '14px 18px', borderTop: '1px solid var(--line)' }}>
              <Btn variant="accent" block onClick={() => setDrawerOpen(false)}>
                Show {filtered.length} lots
              </Btn>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
