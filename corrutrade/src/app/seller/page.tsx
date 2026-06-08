'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, StatCard, StatusBadge, CondBadge, FluteThumb } from '@/components/ui';
import { LISTINGS, ORDERS, RFQS, money } from '@/lib/data';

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

const SELLER_LISTINGS = LISTINGS.filter(l => ['midwest', 'atlas'].includes(l.seller));
const SELLER_ORDERS = ORDERS.filter(o => ['midwest', 'atlas'].includes(o.seller));

type SellerTab = 'Overview' | 'Listings' | 'Orders' | 'Offers' | 'Payouts';
const TABS: SellerTab[] = ['Overview', 'Listings', 'Orders', 'Offers', 'Payouts'];

export default function SellerPage() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const [tab, setTab] = useState<SellerTab>('Overview');
  const [listingFilter, setListingFilter] = useState('all');

  return (
    <div className="screen-in" style={{ flex: 1 }}>
      {/* Header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ padding: isMobile ? '18px 16px' : '22px 24px' }}>
          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>Seller workspace</div>
              <h1 className="disp" style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1 }}>
                Northgate Fulfillment
              </h1>
            </div>
            <Btn variant="accent" icon="plus" onClick={() => router.push('/create')}>New listing</Btn>
          </div>

          {/* Tabs */}
          <div className="scroll-tabs" style={{ marginTop: 18, gap: 0, borderBottom: 'none' }}>
            {TABS.map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: '8px 14px', fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap',
                  color: tab === t ? 'var(--ink)' : 'var(--steel)',
                  borderBottom: tab === t ? '2.5px solid var(--accent)' : '2.5px solid transparent',
                  marginBottom: -1, transition: 'color .15s',
                }}
              >{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap" style={{ padding: isMobile ? '16px 16px 48px' : '28px 24px 64px' }}>

        {/* ===== Overview ===== */}
        {tab === 'Overview' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
              <StatCard k="Active listings" v="4" d="+1 this week" delta="up" />
              <StatCard k="30-day revenue" v="$12,480" d="+18% vs last month" delta="up" />
              <StatCard k="Pending orders" v="3" d="2 in transit" />
              <StatCard k="Avg response" v="4.2h" d="vs 6.1h last month" delta="up" />
            </div>

            {/* Recent orders */}
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="row" style={{ justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>Recent orders</h3>
                <button onClick={() => setTab('Orders')} style={{ fontSize: 13, color: 'var(--accent-ink)', fontWeight: 600, cursor: 'pointer' }}>View all</button>
              </div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr><th>Order</th><th>Item</th><th>Buyer</th><th>Qty</th><th>Total</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {SELLER_ORDERS.slice(0, 3).map(o => (
                      <tr key={o.id}>
                        <td><span className="mono" style={{ fontSize: 12 }}>{o.id}</span></td>
                        <td style={{ maxWidth: 180 }}><span style={{ fontSize: 13.5, fontWeight: 500 }}>{o.title}</span></td>
                        <td style={{ color: 'var(--steel)', fontSize: 13 }}>{o.buyer}</td>
                        <td><span className="mono" style={{ fontSize: 13 }}>{Number(o.qty).toLocaleString()}</span></td>
                        <td><span className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{money(o.total)}</span></td>
                        <td><StatusBadge status={o.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Active RFQs */}
            <div className="card">
              <div className="row" style={{ justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>Open RFQs</h3>
                <button onClick={() => setTab('Offers')} style={{ fontSize: 13, color: 'var(--accent-ink)', fontWeight: 600, cursor: 'pointer' }}>View all</button>
              </div>
              <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {RFQS.slice(0, 2).map(r => (
                  <div key={r.id} className="row gap12" style={{ padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="row gap8" style={{ marginBottom: 3 }}>
                        <span className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{r.id}</span>
                        <StatusBadge status={r.status} />
                      </div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 2 }}>{r.title}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--steel)' }}>from {r.buyer} · {Number(r.qty).toLocaleString()} {r.unit}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="mono" style={{ fontSize: 15, fontWeight: 700 }}>{money(r.counter ?? r.offered)}</div>
                      <div className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>/{r.unit.replace(/s$/, '')}</div>
                    </div>
                    <Btn variant="soft" size="sm" onClick={() => router.push('/rfq')}>Reply</Btn>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== Listings ===== */}
        {tab === 'Listings' && (
          <div>
            <div className="row gap10" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
              <div className="seg">
                {(['all', 'active', 'draft', 'sold'] as const).map(f => (
                  <button key={f} className={listingFilter === f ? 'on' : ''} onClick={() => setListingFilter(f)} style={{ padding: '7px 14px', fontSize: 13 }}>
                    {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
              <div className="spacer" />
              <Btn variant="accent" size="sm" icon="plus" onClick={() => router.push('/create')}>New listing</Btn>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {SELLER_LISTINGS.map(l => (
                <div key={l.id} className="card" style={{ display: 'flex', alignItems: 'stretch', overflow: 'hidden' }}>
                  <FluteThumb listing={l} style={{ width: 88, minHeight: 72, flex: 'none', borderRadius: 0 }}>
                    <span className="stamp" style={{ bottom: 5, right: 5, fontSize: 10 }}>{l.flute}</span>
                  </FluteThumb>
                  <div style={{ display: 'flex', flex: 1, alignItems: 'center', padding: '12px 16px', gap: 12, minWidth: 0 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="row gap8" style={{ marginBottom: 4 }}>
                        <CondBadge cond={l.cond} />
                        <span className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{l.id}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{l.title}</div>
                      <div className="mono" style={{ fontSize: 12, color: 'var(--steel)' }}>{Number(l.qty).toLocaleString()} {l.unit} · MOQ {Number(l.moq).toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: 'right', flex: 'none' }}>
                      <div className="price">
                        <span className="amt">{l.priceType === 'rfq' ? 'RFQ' : money(l.price)}</span>
                        {l.priceType === 'fixed' && <span className="per">/{l.unit.replace(/s$/, '')}</span>}
                      </div>
                      <StatusBadge status="Active" />
                    </div>
                    <div className="row gap6">
                      <button className="btn btn-ghost btn-sm btn-icon" onClick={() => router.push(`/product/${l.id}`)}><Icon name="edit" size={15} /></button>
                      <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--bad)' }}><Icon name="trash" size={15} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== Orders ===== */}
        {tab === 'Orders' && (
          <div className="card">
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr><th>Order</th><th>Item</th><th>Buyer</th><th>Qty</th><th>Total</th><th>Date</th><th>ETA</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {SELLER_ORDERS.map(o => (
                    <tr key={o.id} style={{ cursor: 'pointer' }} onClick={() => router.push('/checkout')}>
                      <td><span className="mono" style={{ fontSize: 12 }}>{o.id}</span></td>
                      <td style={{ maxWidth: 200 }}><span style={{ fontSize: 13.5, fontWeight: 500 }}>{o.title}</span></td>
                      <td style={{ fontSize: 13, color: 'var(--steel)' }}>{o.buyer}</td>
                      <td><span className="mono" style={{ fontSize: 13 }}>{Number(o.qty).toLocaleString()} {o.unit}</span></td>
                      <td><span className="mono" style={{ fontWeight: 700 }}>{money(o.total)}</span></td>
                      <td><span className="mono" style={{ fontSize: 12, color: 'var(--steel)' }}>{o.date}</span></td>
                      <td><span className="mono" style={{ fontSize: 12 }}>{o.eta}</span></td>
                      <td><StatusBadge status={o.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== Offers ===== */}
        {tab === 'Offers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {RFQS.map(r => (
              <div key={r.id} className="card card-pad">
                <div className="row gap12" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div className="row gap8" style={{ marginBottom: 4 }}>
                      <span className="mono" style={{ fontSize: 11.5, color: 'var(--steel)' }}>{r.id}</span>
                      <StatusBadge status={r.status} />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{r.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--steel)' }}>
                      from <strong>{r.buyer}</strong> · {Number(r.qty).toLocaleString()} {r.unit}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 12, color: 'var(--steel)', marginBottom: 2 }}>Offer / Counter</div>
                    <div className="row gap6">
                      <span className="mono" style={{ fontSize: 14, color: 'var(--steel)', textDecoration: 'line-through' }}>{money(r.offered)}</span>
                      {r.counter && <><Icon name="arrowR" size={14} /><span className="mono" style={{ fontSize: 16, fontWeight: 700 }}>{money(r.counter)}</span></>}
                    </div>
                  </div>
                </div>
                <div style={{ background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', padding: '12px 14px', border: '1px solid var(--line)', marginBottom: 12 }}>
                  {r.thread.slice(-1).map((m, i) => (
                    <div key={i} style={{ fontSize: 13.5, lineHeight: 1.5 }}>
                      <strong>{m.name}</strong> · <span style={{ color: 'var(--steel)', fontSize: 12 }}>{m.t}</span>
                      <p style={{ margin: '4px 0 0', color: 'var(--ink-soft)' }}>{m.msg}</p>
                    </div>
                  ))}
                </div>
                <div className="row gap8">
                  <Btn variant="accent" size="sm" onClick={() => router.push('/rfq')}>Accept &amp; convert</Btn>
                  <Btn variant="ghost" size="sm" onClick={() => router.push('/rfq')}>Counter offer</Btn>
                  <Btn variant="ghost" size="sm">Decline</Btn>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== Payouts ===== */}
        {tab === 'Payouts' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr', gap: 12, marginBottom: 24 }}>
              <StatCard k="Available balance" v="$4,920" />
              <StatCard k="Pending (escrow)" v="$2,670" d="2 orders in transit" />
              <StatCard k="Paid out (30d)" v="$7,810" d="+22% vs last month" delta="up" />
            </div>

            <div className="card">
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)', fontWeight: 700, fontSize: 15 }}>Payout history</div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr><th>Date</th><th>Description</th><th>Amount</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {[
                      ['Jun 5', 'PO-22710 · B-Flute Die-Cut Trays', '$700.00', 'Paid'],
                      ['May 30', 'PO-22682 · C-Flute RSC Boxes', '$1,428.00', 'Paid'],
                      ['May 22', 'PO-22651 · E-Flute Mailers', '$396.00', 'Paid'],
                      ['May 14', 'PO-22624 · Sheet Stock overrun', '$2,200.00', 'Paid'],
                    ].map(([date, desc, amt, status]) => (
                      <tr key={String(date)}>
                        <td><span className="mono" style={{ fontSize: 12.5, color: 'var(--steel)' }}>{date}</span></td>
                        <td style={{ fontSize: 13.5 }}>{desc}</td>
                        <td><span className="mono" style={{ fontWeight: 700 }}>{amt}</span></td>
                        <td><StatusBadge status={String(status)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card card-pad" style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, marginBottom: 3 }}>Bank account on file</div>
                <div style={{ fontSize: 13.5, color: 'var(--steel)' }}>Chase Business ···· 8842 · ACH payouts weekly</div>
              </div>
              <Btn variant="ghost" size="sm">Edit</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
