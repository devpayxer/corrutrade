'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, StatCard, StatusBadge, CondBadge } from '@/components/ui';
import ListingCard from '@/components/ListingCard';
import { LISTINGS, ORDERS, RFQS, money } from '@/lib/data';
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

type BuyerTab = 'Overview' | 'Orders' | 'Saved' | 'RFQs' | 'Alerts';
const TABS: BuyerTab[] = ['Overview', 'Orders', 'Saved', 'RFQs', 'Alerts'];

const BUYER_ORDERS = ORDERS.filter(o => o.buyer === 'Northgate Fulfillment');
const ALERTS = [
  { id: 'A-01', query: 'C-Flute 32 ECT RSC · 12×10×8"', moq: 500, maxPrice: 0.50, freq: 'Daily', hits: 3 },
  { id: 'A-02', query: 'E-Flute mailers plain · Single Wall', moq: 200, maxPrice: 0.25, freq: 'Instant', hits: 0 },
  { id: 'A-03', query: 'BC-Flute sheet stock · Double Wall', moq: 1000, maxPrice: 2.00, freq: 'Weekly', hits: 7 },
];

export default function BuyerPage() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const { saved } = useApp();
  const [tab, setTab] = useState<BuyerTab>('Overview');

  const savedListings = LISTINGS.filter(l => saved.has(l.id));

  return (
    <div className="screen-in" style={{ flex: 1 }}>
      {/* Header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ padding: isMobile ? '18px 16px' : '22px 24px' }}>
          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>Buyer dashboard</div>
              <h1 className="disp" style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1 }}>
                Northgate Fulfillment
              </h1>
            </div>
            <Btn variant="accent" icon="search" onClick={() => router.push('/marketplace')}>Browse stock</Btn>
          </div>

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
              >
                {t}
                {t === 'Saved' && saved.size > 0 && (
                  <span className="mono" style={{ marginLeft: 6, fontSize: 11, background: 'var(--accent)', color: 'var(--accent-ink)', padding: '1px 5px', borderRadius: 8, fontWeight: 700 }}>
                    {saved.size}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap" style={{ padding: isMobile ? '16px 16px 48px' : '28px 24px 64px' }}>

        {/* ===== Overview ===== */}
        {tab === 'Overview' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
              <StatCard k="Open orders" v="2" d="1 in transit" />
              <StatCard k="Spend (30d)" v="$2,120" d="+34% vs last month" delta="up" />
              <StatCard k="Saved lots" v={String(Math.max(saved.size, 3))} d="3 new this week" delta="up" />
              <StatCard k="Active RFQs" v="1" d="1 awaiting response" />
            </div>

            {/* Orders summary */}
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="row" style={{ justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>My orders</h3>
                <button onClick={() => setTab('Orders')} style={{ fontSize: 13, color: 'var(--accent-ink)', fontWeight: 600, cursor: 'pointer' }}>View all</button>
              </div>
              <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {BUYER_ORDERS.map(o => (
                  <div key={o.id} className="row gap12" style={{ padding: '12px 14px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)', cursor: 'pointer' }} onClick={() => router.push('/checkout')}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="row gap8" style={{ marginBottom: 3 }}>
                        <span className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{o.id}</span>
                        <StatusBadge status={o.status} />
                      </div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{o.title}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--steel)', marginTop: 2 }}>
                        {Number(o.qty).toLocaleString()} {o.unit} · ETA {o.eta}
                      </div>
                    </div>
                    <div className="mono" style={{ fontSize: 15, fontWeight: 700, flex: 'none' }}>{money(o.total)}</div>
                    <Icon name="chevR" size={15} style={{ color: 'var(--steel)', flex: 'none' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Saved lots preview */}
            {saved.size > 0 && (
              <div className="card">
                <div className="row" style={{ justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700 }}>Saved lots</h3>
                  <button onClick={() => setTab('Saved')} style={{ fontSize: 13, color: 'var(--accent-ink)', fontWeight: 600, cursor: 'pointer' }}>View all</button>
                </div>
                <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(3,1fr)', gap: 12 }}>
                  {savedListings.slice(0, 3).map(l => <ListingCard key={l.id} listing={l} />)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== Orders ===== */}
        {tab === 'Orders' && (
          <div className="card">
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr><th>Order</th><th>Item</th><th>Qty</th><th>Total</th><th>Date</th><th>ETA</th><th>Freight</th><th>Status</th><th></th></tr>
                </thead>
                <tbody>
                  {ORDERS.map(o => (
                    <tr key={o.id} style={{ cursor: 'pointer' }} onClick={() => router.push('/checkout')}>
                      <td><span className="mono" style={{ fontSize: 12 }}>{o.id}</span></td>
                      <td style={{ maxWidth: 180, fontSize: 13.5, fontWeight: 500 }}>{o.title}</td>
                      <td><span className="mono" style={{ fontSize: 13 }}>{Number(o.qty).toLocaleString()} {o.unit}</span></td>
                      <td><span className="mono" style={{ fontWeight: 700 }}>{money(o.total)}</span></td>
                      <td><span className="mono" style={{ fontSize: 12, color: 'var(--steel)' }}>{o.date}</span></td>
                      <td><span className="mono" style={{ fontSize: 12 }}>{o.eta}</span></td>
                      <td style={{ fontSize: 12.5, color: 'var(--steel)' }}>{o.freight}</td>
                      <td><StatusBadge status={o.status} /></td>
                      <td><Icon name="chevR" size={14} style={{ color: 'var(--steel)' }} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== Saved ===== */}
        {tab === 'Saved' && (
          <div>
            {saved.size === 0 ? (
              <div className="card card-pad" style={{ textAlign: 'center', padding: '64px 32px' }}>
                <div style={{ width: 52, height: 52, borderRadius: 'var(--r-md)', background: 'var(--surface-2)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--steel)' }}>
                  <Icon name="heart" size={24} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>No saved lots</h3>
                <p className="muted" style={{ fontSize: 14, maxWidth: 340, margin: '0 auto 20px' }}>
                  Browse the marketplace and save lots you're interested in.
                </p>
                <Btn variant="accent" onClick={() => router.push('/marketplace')}>Browse stock</Btn>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(3,1fr)', gap: isMobile ? 10 : 16 }}>
                {savedListings.map(l => <ListingCard key={l.id} listing={l} />)}
              </div>
            )}
          </div>
        )}

        {/* ===== RFQs ===== */}
        {tab === 'RFQs' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {RFQS.map(r => (
              <div key={r.id} className="card card-pad" style={{ cursor: 'pointer' }} onClick={() => router.push('/rfq')}>
                <div className="row gap12" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div className="row gap8" style={{ marginBottom: 4 }}>
                      <span className="mono" style={{ fontSize: 11.5, color: 'var(--steel)' }}>{r.id}</span>
                      <StatusBadge status={r.status} />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{r.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--steel)' }}>
                      Seller: <strong>{r.seller}</strong> · {Number(r.qty).toLocaleString()} {r.unit}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11.5, color: 'var(--steel)', marginBottom: 3 }}>Asking → Offered</div>
                    <div className="row gap6">
                      <span className="mono" style={{ fontSize: 14 }}>{money(r.asked)}</span>
                      <Icon name="arrowR" size={13} />
                      <span className="mono" style={{ fontSize: 15, fontWeight: 700 }}>{money(r.offered)}</span>
                    </div>
                  </div>
                </div>
                <div style={{ background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', padding: '10px 14px', border: '1px solid var(--line)' }}>
                  <div style={{ fontSize: 12.5, color: 'var(--steel)', marginBottom: 3 }}>Latest message</div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.5 }}>{r.thread[r.thread.length - 1].msg}</div>
                </div>
                <div className="row gap8" style={{ marginTop: 12 }}>
                  <Btn variant="accent" size="sm" onClick={e => { e.stopPropagation(); router.push('/rfq'); }}>Open thread</Btn>
                  {r.status === 'Accepted' && <Btn variant="ghost" size="sm">Convert to PO</Btn>}
                </div>
              </div>
            ))}
            <div style={{ textAlign: 'center', paddingTop: 8 }}>
              <Btn variant="ghost" icon="plus" onClick={() => router.push('/marketplace')}>Start new RFQ</Btn>
            </div>
          </div>
        )}

        {/* ===== Alerts ===== */}
        {tab === 'Alerts' && (
          <div>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>Sourcing alerts</h3>
                <p className="muted" style={{ fontSize: 13, marginTop: 3 }}>Get notified when matching stock is listed.</p>
              </div>
              <Btn variant="accent" size="sm" icon="plus">New alert</Btn>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ALERTS.map(a => (
                <div key={a.id} className="card card-pad">
                  <div className="row gap12">
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 4 }}>{a.query}</div>
                      <div className="row gap12" style={{ fontSize: 12.5, color: 'var(--steel)', flexWrap: 'wrap' }}>
                        <span>MOQ ≤ {a.moq.toLocaleString()}</span>
                        <span>·</span>
                        <span>Max {money(a.maxPrice)}/unit</span>
                        <span>·</span>
                        <span>{a.freq} alerts</span>
                      </div>
                    </div>
                    {a.hits > 0 && (
                      <div style={{ textAlign: 'center' }}>
                        <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: 'var(--ok)' }}>{a.hits}</div>
                        <div className="mono" style={{ fontSize: 10, color: 'var(--steel)', marginTop: 2 }}>NEW</div>
                      </div>
                    )}
                    <div className="row gap6">
                      <button className="btn btn-ghost btn-sm btn-icon"><Icon name="edit" size={14} /></button>
                      <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--bad)' }}><Icon name="trash" size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
