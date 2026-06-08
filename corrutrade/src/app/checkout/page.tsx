'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, Field, StatusBadge, FluteThumb } from '@/components/ui';
import { ORDERS, LISTINGS, money } from '@/lib/data';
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

type CheckoutStep = 'review' | 'freight' | 'payment' | 'confirmed';

const FREIGHT_OPTIONS = [
  { key: 'pickup', label: 'Pickup', desc: "I'll arrange pickup at seller's dock", price: 0 },
  { key: 'ltl', label: 'LTL freight', desc: 'Less-than-truckload · ~5 business days', price: 148 },
  { key: 'ftl', label: 'FTL freight', desc: 'Full truckload · 2–3 business days · best for 8+ pallets', price: 380 },
];

export default function CheckoutPage() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const { cart, showToast } = useApp();
  const [step, setStep] = useState<CheckoutStep>('review');
  const [freight, setFreight] = useState('ltl');
  const [card, setCard] = useState({ num: '', exp: '', cvv: '', name: '' });
  const [trackTab, setTrackTab] = useState(0);

  // Use first cart item or demo order
  const demoOrder = ORDERS[0];
  const demoListing = LISTINGS.find(l => l.id === demoOrder.listing) ?? LISTINGS[0];
  const qty = cart[0]?.qty ?? demoOrder.qty;
  const pricePerUnit = demoListing.price;
  const subtotal = qty * pricePerUnit;
  const selectedFreight = FREIGHT_OPTIONS.find(f => f.key === freight)!;
  const freightCost = selectedFreight.price;
  const fee = Math.round(subtotal * 0.035 * 100) / 100;
  const total = subtotal + freightCost + fee;

  const handleConfirm = () => {
    showToast('Order placed · ' + demoOrder.id);
    setStep('confirmed');
  };

  if (step === 'confirmed') {
    return (
      <div className="screen-in" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-2)' }}>
        <div style={{ maxWidth: 540, width: '100%', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Icon name="check" size={32} stroke={3} style={{ color: 'var(--accent-ink)' }} />
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-.02em', marginBottom: 10 }}>Order confirmed!</h1>
            <p className="muted" style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 4 }}>
              Your purchase order <span className="mono" style={{ fontWeight: 700 }}>{demoOrder.id}</span> has been placed.
            </p>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.6 }}>
              Payment is held in escrow until delivery is confirmed. ETA: <strong>{demoOrder.eta}</strong>
            </p>
          </div>

          {/* Tracking */}
          <div className="card card-pad" style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Shipment tracking</div>

            <div className="scroll-tabs" style={{ marginBottom: 20, gap: 0 }}>
              {['Timeline', 'Details'].map((t, i) => (
                <button
                  key={t}
                  onClick={() => setTrackTab(i)}
                  style={{ padding: '7px 14px', fontSize: 13.5, fontWeight: 600, color: trackTab === i ? 'var(--ink)' : 'var(--steel)', borderBottom: trackTab === i ? '2px solid var(--accent)' : '2px solid transparent', marginBottom: -1 }}
                >{t}</button>
              ))}
            </div>

            {trackTab === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  { label: 'Order placed', desc: 'Payment received & held in escrow', time: 'Jun 8, 9:14 AM', done: true },
                  { label: 'Seller preparing', desc: 'Seller is palletizing your order', time: 'Jun 8, 11:00 AM', done: true },
                  { label: 'Picked up by carrier', desc: 'LTL carrier has the freight', time: 'Jun 9, 8:30 AM', active: true },
                  { label: 'In transit', desc: 'Columbus → your facility', time: 'Est. Jun 10–12', done: false },
                  { label: 'Delivered', desc: 'Escrow released to seller', time: `Est. ${demoOrder.eta}`, done: false },
                ].map((ev, i) => (
                  <div key={ev.label} style={{ display: 'flex', gap: 14, paddingBottom: i < 4 ? 20 : 0 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 'none', width: 22 }}>
                      <div style={{
                        width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
                        background: ev.done ? 'var(--ok)' : ev.active ? 'var(--accent)' : 'var(--surface-2)',
                        border: ev.done || ev.active ? 'none' : '2px solid var(--line-2)',
                      }}>
                        {ev.done ? <Icon name="check" size={11} stroke={3} style={{ color: '#fff' }} /> :
                          ev.active ? <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-ink)' }} /> :
                          null}
                      </div>
                      {i < 4 && <div style={{ width: 2, flex: 1, marginTop: 4, background: ev.done ? 'var(--ok)' : 'var(--line-2)' }} />}
                    </div>
                    <div style={{ paddingBottom: 4 }}>
                      <div style={{ fontWeight: 600, fontSize: 13.5, color: ev.active ? 'var(--ink)' : ev.done ? 'var(--ink)' : 'var(--steel)' }}>{ev.label}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--steel)', marginTop: 2 }}>{ev.desc}</div>
                      <div className="mono" style={{ fontSize: 11.5, color: ev.done || ev.active ? 'var(--ink-soft)' : 'var(--steel-2)', marginTop: 3 }}>{ev.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {trackTab === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ['Order ID', demoOrder.id],
                  ['Listing', demoOrder.listing],
                  ['Qty', Number(demoOrder.qty).toLocaleString() + ' ' + demoOrder.unit],
                  ['Seller', demoOrder.seller],
                  ['Freight', demoOrder.freight],
                  ['Tracking #', demoOrder.track],
                  ['ETA', demoOrder.eta],
                  ['Total paid', money(total)],
                ].map(([k, v]) => (
                  <div key={k} className="row" style={{ justifyContent: 'space-between', fontSize: 13.5, padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
                    <span style={{ color: 'var(--steel)' }}>{k}</span>
                    <span className="mono" style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="row gap10" style={{ justifyContent: 'center' }}>
            <Btn variant="accent" onClick={() => router.push('/buyer')}>Go to orders</Btn>
            <Btn variant="ghost" onClick={() => router.push('/marketplace')}>Continue browsing</Btn>
          </div>
        </div>
      </div>
    );
  }

  const steps = ['review', 'freight', 'payment'] as const;
  const stepIdx = steps.indexOf(step as typeof steps[number]);

  return (
    <div className="screen-in" style={{ flex: 1 }}>
      {/* Header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ padding: isMobile ? '16px 16px' : '20px 24px' }}>
          <div className="eyebrow" style={{ marginBottom: 4 }}>Checkout</div>
          <div className="row gap0" style={{ gap: 0 }}>
            {(['Review order', 'Freight', 'Payment'] as const).map((s, i) => (
              <React.Fragment key={s}>
                <span style={{ fontSize: 13.5, fontWeight: i === stepIdx ? 700 : 500, color: i === stepIdx ? 'var(--ink)' : i < stepIdx ? 'var(--ok)' : 'var(--steel)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {i < stepIdx && <Icon name="check" size={13} stroke={3} style={{ color: 'var(--ok)' }} />}
                  {s}
                </span>
                {i < 2 && <span style={{ margin: '0 10px', color: 'var(--steel)' }}>→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap" style={{ padding: isMobile ? '16px 16px 80px' : '32px 24px 64px', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 340px', gap: 24, alignItems: 'flex-start' }}>

        {/* Main panel */}
        <div>
          {/* ===== Review ===== */}
          {step === 'review' && (
            <div className="card card-pad">
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 18 }}>Review your order</h2>
              <div style={{ display: 'flex', alignItems: 'stretch', borderRadius: 'var(--r-sm)', overflow: 'hidden', border: '1px solid var(--line)', marginBottom: 20 }}>
                <FluteThumb listing={demoListing} style={{ width: 100, flex: 'none', borderRadius: 0 }}>
                  <span className="stamp" style={{ bottom: 6, right: 6, fontSize: 10 }}>{demoListing.flute}</span>
                </FluteThumb>
                <div style={{ flex: 1, padding: '14px 16px' }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{demoListing.title}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 8 }}>
                    <span className="listing-spec">{demoListing.flute}-Flute</span>
                    <span className="listing-spec">{demoListing.wall}</span>
                    <span className="listing-spec">{demoListing.ect !== '—' ? demoListing.ect : demoListing.wall}</span>
                  </div>
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <span className="mono" style={{ fontSize: 13, color: 'var(--steel)' }}>
                      {Number(qty).toLocaleString()} {demoListing.unit} × {money(pricePerUnit)}
                    </span>
                    <span className="mono" style={{ fontSize: 15, fontWeight: 700 }}>{money(subtotal)}</span>
                  </div>
                </div>
              </div>

              <div className="row gap8" style={{ padding: '12px 14px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)', marginBottom: 20 }}>
                <Icon name="pin" size={14} style={{ color: 'var(--steel)', flex: 'none' }} />
                <div style={{ fontSize: 13.5 }}>
                  <strong>Pickup location:</strong> {demoListing.city}, {demoListing.state} · {demoListing.pallets} pallets
                </div>
              </div>

              <div style={{ background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)', padding: '12px 16px' }}>
                <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 8 }}>Delivery address</div>
                <div style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                  Northgate Fulfillment<br />
                  1200 Commerce Pkwy, Suite 400<br />
                  Columbus, OH 43215
                </div>
              </div>

              <Btn variant="accent" block size="lg" style={{ marginTop: 20 }} iconR="arrowR" onClick={() => setStep('freight')}>
                Continue to freight
              </Btn>
            </div>
          )}

          {/* ===== Freight ===== */}
          {step === 'freight' && (
            <div className="card card-pad">
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Select freight option</h2>
              <p className="muted" style={{ fontSize: 14, marginBottom: 20 }}>Choose how you'd like to receive your order.</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {FREIGHT_OPTIONS.map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => setFreight(opt.key)}
                    style={{
                      padding: '16px 18px', borderRadius: 'var(--r-sm)', textAlign: 'left', cursor: 'pointer',
                      border: freight === opt.key ? '2px solid var(--accent)' : '1.5px solid var(--line-2)',
                      background: freight === opt.key ? 'var(--accent-soft)' : 'var(--surface)',
                      transition: 'all .15s',
                    }}
                  >
                    <div className="row" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{opt.label}</div>
                      <div className="mono" style={{ fontWeight: 700, fontSize: 15 }}>
                        {opt.price === 0 ? 'Free' : '+' + money(opt.price)}
                      </div>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--steel)' }}>{opt.desc}</div>
                  </button>
                ))}
              </div>

              <div className="row gap8" style={{ padding: '12px 14px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)', marginBottom: 20 }}>
                <Icon name="truck" size={15} style={{ color: 'var(--steel)', flex: 'none' }} />
                <span style={{ fontSize: 13 }}>Freight quotes are estimates. Final cost confirmed at time of shipment.</span>
              </div>

              <div className="row gap10">
                <Btn variant="ghost" onClick={() => setStep('review')} icon="chevL">Back</Btn>
                <Btn variant="accent" block size="lg" iconR="arrowR" onClick={() => setStep('payment')}>Continue to payment</Btn>
              </div>
            </div>
          )}

          {/* ===== Payment ===== */}
          {step === 'payment' && (
            <div className="card card-pad">
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Payment</h2>
              <p className="muted" style={{ fontSize: 14, marginBottom: 20 }}>Your payment is held securely in escrow and released when you confirm delivery.</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
                <Field label="Name on card">
                  <input className="input" placeholder="Jane Smith" value={card.name} onChange={e => setCard(c => ({ ...c, name: e.target.value }))} />
                </Field>
                <Field label="Card number">
                  <input className="input" placeholder="4242 4242 4242 4242" maxLength={19} value={card.num} onChange={e => setCard(c => ({ ...c, num: e.target.value }))} />
                </Field>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <Field label="Expiry">
                    <input className="input" placeholder="MM / YY" maxLength={7} value={card.exp} onChange={e => setCard(c => ({ ...c, exp: e.target.value }))} />
                  </Field>
                  <Field label="CVV">
                    <input className="input" placeholder="•••" maxLength={4} type="password" value={card.cvv} onChange={e => setCard(c => ({ ...c, cvv: e.target.value }))} />
                  </Field>
                </div>
              </div>

              <div style={{ padding: '12px 16px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)', marginBottom: 20 }}>
                <div className="row gap8">
                  <Icon name="shield" size={15} style={{ color: 'var(--ok)', flex: 'none' }} />
                  <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
                    <strong>Escrow protection:</strong> Payment is held securely and released to the seller only after you confirm receipt.
                  </div>
                </div>
              </div>

              <div style={{ padding: '12px 16px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)', marginBottom: 20 }}>
                <div className="row gap8">
                  <Icon name="building" size={15} style={{ color: 'var(--steel)', flex: 'none' }} />
                  <div style={{ fontSize: 13 }}>
                    <strong>ACH / Wire:</strong> <span style={{ color: 'var(--steel)' }}>Contact us for orders over $10,000</span>
                  </div>
                </div>
              </div>

              <div className="row gap10">
                <Btn variant="ghost" onClick={() => setStep('freight')} icon="chevL">Back</Btn>
                <Btn variant="accent" block size="lg" icon="shield" onClick={handleConfirm}>Place order · {money(total)}</Btn>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div style={{ position: isMobile ? 'static' : 'sticky', top: 'calc(var(--nav-h) + 16px)' }}>
          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Order summary</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {[
                ['Stock', money(subtotal), false],
                ['Freight (' + selectedFreight.label + ')', freightCost === 0 ? 'Free' : money(freightCost), false],
                ['Corrutrade fee (3.5%)', money(fee), false],
              ].map(([label, val, bold]) => (
                <div key={String(label)} className="row" style={{ justifyContent: 'space-between', fontSize: 13.5 }}>
                  <span style={{ color: 'var(--steel)' }}>{label}</span>
                  <span className="mono" style={{ fontWeight: bold ? 700 : 500 }}>{val}</span>
                </div>
              ))}
            </div>

            <div className="divider" style={{ margin: '0 0 12px' }} />

            <div className="row" style={{ justifyContent: 'space-between', fontSize: 16, fontWeight: 800 }}>
              <span>Total</span>
              <span className="mono" style={{ fontSize: 20 }}>{money(total)}</span>
            </div>

            <div style={{ marginTop: 14, padding: '10px 12px', background: 'var(--accent-soft)', borderRadius: 'var(--r-xs)', border: '1px solid var(--accent)', fontSize: 12.5 }}>
              <div className="row gap6">
                <Icon name="shield" size={13} />
                Payment held in escrow
              </div>
            </div>

            <div className="divider" style={{ margin: '14px 0' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                ['box', demoOrder.listing + ' · ' + Number(demoOrder.qty).toLocaleString() + ' ' + demoOrder.unit],
                ['pin', demoListing.city + ', ' + demoListing.state],
                ['truck', selectedFreight.label],
                ['clock', 'ETA ' + demoOrder.eta],
              ].map(([ic, text]) => (
                <div key={String(text)} className="row gap8" style={{ fontSize: 12.5, color: 'var(--steel)' }}>
                  <Icon name={String(ic)} size={13} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
