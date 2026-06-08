'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Icon, Btn, CondBadge, FluteThumb, Stars, SellerChip } from '@/components/ui';
import ListingCard from '@/components/ListingCard';
import { SELLERS, LISTINGS, money, listingById } from '@/lib/data';
import { useApp } from '@/contexts/AppContext';

function useIsMobile(bp = 760) {
  const [m, setM] = React.useState(false);
  React.useEffect(() => {
    const f = () => setM(window.innerWidth <= bp);
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, [bp]);
  return m;
}

type Tab = 'specs' | 'desc' | 'logistics' | 'seller';

const THUMB_COUNT = 4;

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { saved, toggleSave, addToCart, showToast } = useApp();
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState<Tab>('specs');
  const [activeThumb, setActiveThumb] = useState(0);
  const [qty, setQty] = useState(0);

  if (!params) return null;

  const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = rawId ?? '';
  const listing = listingById(id) ?? LISTINGS[0];
  const l = listing;
  const seller = SELLERS[l.seller];
  const isSaved = saved.has(l.id);

  // Use moq as effective qty when qty hasn't been user-set yet
  const effectiveQty = qty === 0 ? l.moq : qty;

  const lineTotal = l.priceType === 'fixed' ? l.price * effectiveQty : null;

  const related = LISTINGS.filter(x => x.id !== l.id && (x.flute === l.flute || x.cond === l.cond)).slice(0, 4);

  const sellerInitials = seller ? seller.name.split(' ').slice(0, 2).map(w => w[0]).join('') : '??';

  function handleBuyNow() {
    addToCart(l.id, effectiveQty);
    showToast('Added to cart — proceeding to checkout');
    router.push('/checkout');
  }

  function handleRequestQuote() {
    showToast('RFQ submitted — seller will respond shortly');
    router.push('/buyer');
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'specs', label: 'Specifications' },
    { key: 'desc', label: 'Description' },
    { key: 'logistics', label: 'Logistics & freight' },
    { key: 'seller', label: 'About seller' },
  ];

  const specRows: [string, string][] = [
    ['Listing ID', l.id],
    ['Condition', l.cond.charAt(0).toUpperCase() + l.cond.slice(1)],
    ['Flute profile', `${l.flute}-Flute`],
    ['Wall construction', l.wall],
    ['ECT rating', l.ect],
    ['Burst strength', l.burst],
    ['Dimensions', l.dimH > 0 ? `${l.dimL} × ${l.dimW} × ${l.dimH}"` : `${l.dimL} × ${l.dimW}"`],
    ['Basis weight', l.gsm > 0 ? `${l.gsm} gsm` : '—'],
    ['Print', l.printed ? 'Printed' : 'Plain / unprinted'],
    ['Quantity', `${Number(l.qty).toLocaleString()} ${l.unit}`],
    ['Pallets', `${l.pallets} pallets`],
    ['MOQ', `${Number(l.moq).toLocaleString()} ${l.unit}`],
    ['Price type', l.priceType === 'fixed' ? 'Fixed price (Buy now)' : 'Request for quote'],
    ['Location', `${l.city}, ${l.state}`],
    ['Listed', l.posted],
  ];

  /* ---- render ---- */
  return (
    <div className="screen-in" style={{ flex: 1, paddingBottom: isMobile ? 96 : 0 }}>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ padding: isMobile ? '12px 16px' : '14px 24px' }}>
          <div className="row gap8" style={{ fontSize: 13, color: 'var(--steel)' }}>
            <button onClick={() => router.push('/marketplace')} style={{ color: 'var(--steel)', fontWeight: 500, cursor: 'pointer' }}>Marketplace</button>
            <Icon name="chevR" size={13} />
            <button onClick={() => router.push('/marketplace')} style={{ color: 'var(--steel)', fontWeight: 500, cursor: 'pointer' }}>{l.flute}-Flute</button>
            <Icon name="chevR" size={13} />
            <span className="mono" style={{ color: 'var(--ink)', fontWeight: 600 }}>{l.id}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="wrap" style={{ padding: isMobile ? '20px 16px 24px' : '32px 24px 56px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 340px', gap: isMobile ? 24 : 36, alignItems: 'flex-start' }}>

          {/* ===== LEFT: gallery + details ===== */}
          <div className="col gap24">

            {/* Gallery */}
            <div className="col gap12">
              {/* Main image */}
              <div style={{ position: 'relative' }}>
                <FluteThumb listing={l} style={{ height: isMobile ? 240 : 360, borderRadius: 'var(--r-lg)', border: '1px solid var(--line)' }}>
                  {/* dims overlay */}
                  <div style={{ position: 'absolute', bottom: 14, left: 14, background: 'rgba(23,25,29,.72)', color: '#fff', borderRadius: 'var(--r-xs)', padding: '6px 12px', fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, zIndex: 2 }}>
                    {l.dimH > 0 ? `${l.dimL}×${l.dimW}×${l.dimH}"` : `${l.dimL}×${l.dimW}"`}
                  </div>
                  {/* Condition badge + id badge */}
                  <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6, zIndex: 2 }}>
                    <CondBadge cond={l.cond} size="lg" />
                    <span className="badge" style={{ background: 'rgba(23,25,29,.65)', color: '#fff', borderColor: 'transparent', fontSize: 11 }}>{l.id}</span>
                  </div>
                </FluteThumb>
              </div>

              {/* Thumbnail strip */}
              <div className={`scroll-tabs row gap10`} style={{ paddingBottom: 2 }}>
                {Array.from({ length: THUMB_COUNT }).map((_, i) => (
                  <FluteThumb
                    key={i}
                    listing={l}
                    onClick={() => setActiveThumb(i)}
                    style={{
                      width: 72, height: 56, flex: 'none', borderRadius: 'var(--r-sm)',
                      border: `2px solid ${activeThumb === i ? 'var(--ink)' : 'var(--line)'}`,
                      cursor: 'pointer', opacity: activeThumb === i ? 1 : 0.65,
                      transition: 'border-color .15s, opacity .15s',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Title + spec pills */}
            <div className="col gap14">
              <div>
                <h1 className="disp" style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.08, marginBottom: 12 }}>
                  {l.title}
                </h1>
                <div className="row gap8" style={{ flexWrap: 'wrap' }}>
                  <span className="spec-pill"><span className="lbl">Flute</span> <b>{l.flute}</b></span>
                  {l.ect !== '—' && <span className="spec-pill"><span className="lbl">ECT</span> <b>{l.ect}</b></span>}
                  <span className="spec-pill"><span className="lbl">Qty</span> <b>{Number(l.qty).toLocaleString()} {l.unit}</b></span>
                  <span className="spec-pill"><Icon name="pin" size={13} style={{ color: 'var(--steel)' }} /> <b>{l.city}, {l.state}</b></span>
                  <span className="spec-pill"><span className="lbl">Posted</span> <b>{l.posted}</b></span>
                </div>
              </div>

              {/* Tabs */}
              <div>
                <div className="scroll-tabs row" style={{ borderBottom: '2px solid var(--line)', gap: 0, marginBottom: 20 }}>
                  {tabs.map(t => (
                    <button
                      key={t.key}
                      onClick={() => setActiveTab(t.key)}
                      style={{
                        fontWeight: 600, fontSize: 14, padding: '10px 16px', whiteSpace: 'nowrap',
                        borderBottom: activeTab === t.key ? '2px solid var(--accent)' : '2px solid transparent',
                        marginBottom: -2,
                        color: activeTab === t.key ? 'var(--ink)' : 'var(--steel)',
                        transition: 'color .15s',
                        background: 'none', cursor: 'pointer',
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Tab: Specs */}
                {activeTab === 'specs' && (
                  <div className="card" style={{ overflow: 'hidden' }}>
                    <div className="tbl-wrap">
                      <table className="tbl">
                        <tbody>
                          {specRows.map(([k, v]) => (
                            <tr key={k}>
                              <td style={{ color: 'var(--steel)', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', width: '40%', whiteSpace: 'nowrap' }}>{k}</td>
                              <td style={{ fontWeight: 500, fontSize: 14 }}>{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Tab: Description */}
                {activeTab === 'desc' && (
                  <div className="col gap16">
                    <div className="card card-pad">
                      <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--ink-soft)' }}>{l.notes || 'No additional description provided.'}</p>
                    </div>
                    {l.printed && (
                      <div className="card card-pad">
                        <div className="eyebrow" style={{ marginBottom: 10 }}>Print detail</div>
                        <div className="row gap10">
                          <Icon name="tag" size={20} style={{ color: 'var(--steel)', flex: 'none' }} />
                          <p style={{ fontSize: 14.5, lineHeight: 1.5, color: 'var(--ink-soft)' }}>{l.printDesc}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Tab: Logistics */}
                {activeTab === 'logistics' && (
                  <div className="col gap16">
                    <div className="card card-pad col gap12">
                      <div className="eyebrow">Freight & logistics</div>
                      <div className="row gap12" style={{ flexWrap: 'wrap' }}>
                        <div className="row gap8" style={{ fontSize: 14, color: 'var(--ink-soft)' }}>
                          <Icon name="truck" size={18} style={{ color: 'var(--steel)' }} />
                          <span>LTL freight available — buyer arranges or seller can quote</span>
                        </div>
                        <div className="row gap8" style={{ fontSize: 14, color: 'var(--ink-soft)' }}>
                          <Icon name="pin" size={16} style={{ color: 'var(--steel)' }} />
                          <span>Origin: {l.city}, {l.state}</span>
                        </div>
                      </div>
                    </div>
                    <div className="card" style={{ overflow: 'hidden' }}>
                      <div className="tbl-wrap">
                        <table className="tbl">
                          <thead>
                            <tr>
                              <th>Detail</th>
                              <th>Info</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr><td className="muted mono" style={{ fontSize: 12 }}>Pallets</td><td>{l.pallets} pallets</td></tr>
                            <tr><td className="muted mono" style={{ fontSize: 12 }}>Loading</td><td>Forklift or dock required</td></tr>
                            <tr><td className="muted mono" style={{ fontSize: 12 }}>Pickup window</td><td>Mon – Fri, 7am – 4pm local</td></tr>
                            <tr><td className="muted mono" style={{ fontSize: 12 }}>Packaging</td><td>Flat-packed, stretch-wrapped pallets</td></tr>
                            <tr><td className="muted mono" style={{ fontSize: 12 }}>Freight type</td><td>LTL or FTL depending on volume</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab: Seller */}
                {activeTab === 'seller' && seller && (
                  <div className="col gap16">
                    <div className="card card-pad col gap16">
                      <div className="row gap14">
                        <div className={`avatar avatar-lg ${seller.kraft ? 'avatar-kraft' : 'avatar-steel'}`}>{sellerInitials}</div>
                        <div className="col gap4">
                          <div className="row gap8" style={{ flexWrap: 'wrap' }}>
                            <span style={{ fontWeight: 700, fontSize: 17 }}>{seller.name}</span>
                            {seller.verified && (
                              <span className="badge badge-verified">
                                <Icon name="shieldCheck" size={12} /> Verified
                              </span>
                            )}
                          </div>
                          <div className="row gap10" style={{ fontSize: 13, color: 'var(--steel)', flexWrap: 'wrap' }}>
                            <span className="row gap5"><Icon name="pin" size={13} />{seller.loc}</span>
                            <span>·</span>
                            <span>Member since {seller.since}</span>
                          </div>
                          <Stars value={seller.rating} size={14} />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                        {[
                          { k: 'Rating', v: seller.rating.toFixed(1) },
                          { k: 'Deals', v: seller.deals.toString() },
                          { k: 'Since', v: seller.since.toString() },
                        ].map(({ k, v }) => (
                          <div key={k} className="card card-pad col gap4" style={{ alignItems: 'center', textAlign: 'center' }}>
                            <span className="disp" style={{ fontSize: 22, fontWeight: 800 }}>{v}</span>
                            <span className="eyebrow">{k}</span>
                          </div>
                        ))}
                      </div>

                      <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink-soft)' }}>
                        {seller.name} is a {seller.verified ? 'verified' : 'registered'} Corrutrade member specialising in corrugated surplus and overrun stock.
                        {seller.kraft ? ' Kraft and recycled-liner specialist.' : ''}
                        {' '}All listings are inspected and described to platform standards.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ===== RIGHT: buy box (sticky on desktop) ===== */}
          {!isMobile && (
            <div style={{ position: 'sticky', top: 'calc(var(--nav-h) + 20px)', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Price card */}
              <div className="card card-pad col gap16">
                {/* Price + save */}
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div className="price">
                      {l.priceType === 'fixed'
                        ? <><span className="amt" style={{ fontSize: 30 }}>{money(l.price)}</span><span className="per" style={{ fontSize: 13 }}>/{l.unit.replace(/s$/, '')}</span></>
                        : <span className="disp" style={{ fontSize: 22, fontWeight: 800 }}>Request a quote</span>}
                    </div>
                    {l.priceType === 'fixed' && (
                      <div className="mono" style={{ fontSize: 12, color: 'var(--steel)', marginTop: 2 }}>
                        {Number(l.qty).toLocaleString()} {l.unit} available
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => toggleSave(l.id)}
                    style={{ width: 38, height: 38, borderRadius: 'var(--r-sm)', background: 'var(--surface-2)', border: '1.5px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isSaved ? 'var(--bad)' : 'var(--steel)', flex: 'none', transition: 'all .18s', cursor: 'pointer' }}
                  >
                    <Icon name="heart" size={18} fill={isSaved} />
                  </button>
                </div>

                <div className="divider" />

                {/* Qty stepper */}
                <div className="col gap8">
                  <div className="eyebrow">Quantity ({l.unit})</div>
                  <div className="row gap8">
                    <button
                      onClick={() => setQty(Math.max(l.moq, effectiveQty - (l.moq >= 100 ? 100 : l.moq >= 10 ? 10 : 1)))}
                      className="btn btn-ghost btn-icon"
                      style={{ flex: 'none' }}
                    >
                      <span style={{ fontSize: 20, lineHeight: 1, fontWeight: 300 }}>−</span>
                    </button>
                    <input
                      type="number"
                      value={effectiveQty}
                      min={l.moq}
                      max={l.qty}
                      onChange={e => setQty(Math.max(l.moq, Math.min(l.qty, parseInt(e.target.value) || l.moq)))}
                      className="input"
                      style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 16 }}
                    />
                    <button
                      onClick={() => setQty(Math.min(l.qty, effectiveQty + (l.moq >= 100 ? 100 : l.moq >= 10 ? 10 : 1)))}
                      className="btn btn-ghost btn-icon"
                      style={{ flex: 'none' }}
                    >
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                  <div className="mono" style={{ fontSize: 11.5, color: 'var(--steel)' }}>
                    MOQ: {Number(l.moq).toLocaleString()} {l.unit}
                  </div>
                </div>

                {/* Line total */}
                {lineTotal !== null && (
                  <div className="row" style={{ justifyContent: 'space-between', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', padding: '10px 14px' }}>
                    <span style={{ fontSize: 13.5, color: 'var(--steel)', fontWeight: 500 }}>Line total</span>
                    <span className="mono" style={{ fontSize: 16, fontWeight: 700 }}>{money(lineTotal)}</span>
                  </div>
                )}

                {/* Freight note */}
                <div className="row gap6" style={{ fontSize: 12.5, color: 'var(--steel)' }}>
                  <Icon name="truck" size={14} />
                  <span>Freight quoted separately at checkout</span>
                </div>

                {/* CTA buttons */}
                {l.priceType === 'fixed' ? (
                  <Btn variant="accent" size="lg" block icon="cart" onClick={handleBuyNow}>Buy now</Btn>
                ) : (
                  <Btn variant="accent" size="lg" block icon="doc" onClick={handleRequestQuote}>Request a quote</Btn>
                )}
                <Btn variant="ghost" size="lg" block onClick={handleRequestQuote}>Message seller</Btn>

                {/* Buyer protection */}
                <div className="row gap8" style={{ fontSize: 12, color: 'var(--steel)', paddingTop: 4 }}>
                  <Icon name="shieldCheck" size={15} style={{ color: 'var(--ok)', flex: 'none' }} />
                  <span>Buyer protection — funds held until delivery confirmed</span>
                </div>
              </div>

              {/* Seller mini-card */}
              {seller && (
                <div className="card card-pad col gap10">
                  <div className="eyebrow" style={{ marginBottom: 2 }}>Seller</div>
                  <SellerChip id={l.seller} showRating />
                  <Btn variant="ghost" size="sm" block onClick={() => setActiveTab('seller')}>View seller profile</Btn>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Related lots */}
        {related.length > 0 && (
          <div style={{ marginTop: isMobile ? 40 : 56 }}>
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 4 }}>More like this</div>
                <h2 className="disp" style={{ fontSize: isMobile ? 20 : 24, fontWeight: 800, letterSpacing: '-.02em' }}>Related lots</h2>
              </div>
              <Btn variant="ghost" size="sm" iconR="arrowR" onClick={() => router.push('/marketplace')}>Browse all</Btn>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: isMobile ? 10 : 16 }}>
              {related.map(r => <ListingCard key={r.id} listing={r} />)}
            </div>
          </div>
        )}
      </div>

      {/* Mobile sticky buy bar */}
      {isMobile && (
        <div className="mobile-bar">
          <div>
            {l.priceType === 'fixed'
              ? <div className="price"><span className="amt" style={{ fontSize: 22 }}>{money(l.price)}</span><span className="per">/{l.unit.replace(/s$/, '')}</span></div>
              : <span className="disp" style={{ fontSize: 16, fontWeight: 800 }}>Request quote</span>}
          </div>
          <div className="row gap8 grow" style={{ justifyContent: 'flex-end' }}>
            <button
              onClick={() => toggleSave(l.id)}
              style={{ width: 42, height: 42, borderRadius: 'var(--r-sm)', background: 'var(--surface-2)', border: '1.5px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isSaved ? 'var(--bad)' : 'var(--steel)', cursor: 'pointer', flex: 'none' }}
            >
              <Icon name="heart" size={18} fill={isSaved} />
            </button>
            {l.priceType === 'fixed'
              ? <Btn variant="accent" size="lg" icon="cart" onClick={handleBuyNow}>Buy now</Btn>
              : <Btn variant="accent" size="lg" onClick={handleRequestQuote}>Request quote</Btn>}
          </div>
        </div>
      )}
    </div>
  );
}
