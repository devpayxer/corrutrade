'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, CondBadge, FluteThumb, StatusBadge } from '@/components/ui';
import { RFQS, LISTINGS, listingById, money } from '@/lib/data';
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

export default function RFQPage() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const { showToast } = useApp();
  const [activeRFQ, setActiveRFQ] = useState(RFQS[0]);
  const [message, setMessage] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [showOffer, setShowOffer] = useState(false);
  const [sent, setSent] = useState(false);

  const listing = listingById(activeRFQ.listing) ?? LISTINGS[0];

  const handleSend = () => {
    if (!message.trim()) return;
    showToast('Message sent');
    setMessage('');
    setSent(true);
  };

  const handleOffer = () => {
    if (!offerPrice) return;
    showToast('Counter-offer sent · ' + money(parseFloat(offerPrice)));
    setShowOffer(false);
    setOfferPrice('');
  };

  const handleAccept = () => {
    showToast('RFQ accepted — converting to purchase order');
    setTimeout(() => router.push('/checkout'), 1000);
  };

  return (
    <div className="screen-in" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ padding: isMobile ? '16px 16px' : '20px 24px' }}>
          <div className="row" style={{ justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 3 }}>Negotiations</div>
              <h1 className="disp" style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, letterSpacing: '-.02em' }}>
                RFQ threads
              </h1>
            </div>
            <Btn variant="ghost" size="sm" onClick={() => router.push('/buyer')}>← Buyer dashboard</Btn>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' }}>
        {/* Thread list sidebar */}
        {!isMobile && (
          <div style={{ width: 320, flex: 'none', borderRight: '1px solid var(--line)', overflowY: 'auto', background: 'var(--surface)' }}>
            {RFQS.map(r => (
              <button
                key={r.id}
                onClick={() => { setActiveRFQ(r); setSent(false); }}
                style={{
                  width: '100%', padding: '16px 20px', textAlign: 'left', borderBottom: '1px solid var(--line)',
                  background: activeRFQ.id === r.id ? 'var(--surface-2)' : 'transparent',
                  borderLeft: activeRFQ.id === r.id ? '3px solid var(--accent)' : '3px solid transparent',
                  transition: 'background .15s',
                }}
              >
                <div className="row gap8" style={{ marginBottom: 4 }}>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{r.id}</span>
                  <StatusBadge status={r.status} />
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.3, marginBottom: 4 }}>{r.title}</div>
                <div style={{ fontSize: 12.5, color: 'var(--steel)' }}>
                  {r.buyer} · {Number(r.qty).toLocaleString()} {r.unit}
                </div>
                <div className="row" style={{ justifyContent: 'space-between', marginTop: 6 }}>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{money(r.offered)}</span>
                  <span style={{ fontSize: 12, color: 'var(--steel)' }}>{r.thread[r.thread.length - 1].t}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Chat area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: 'var(--paper)' }}>
          {/* RFQ info bar */}
          <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)', padding: '12px 20px' }}>
            <div className="row gap12" style={{ flexWrap: 'wrap' }}>
              <FluteThumb listing={listing} style={{ width: 52, height: 42, borderRadius: 'var(--r-xs)', flex: 'none' }}>
                <span className="stamp" style={{ bottom: 3, right: 4, fontSize: 9 }}>{listing.flute}</span>
              </FluteThumb>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="row gap8" style={{ marginBottom: 2 }}>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{activeRFQ.id}</span>
                  <StatusBadge status={activeRFQ.status} />
                  <CondBadge cond={listing.cond} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{activeRFQ.title}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2, flex: 'none' }}>
                <div className="row gap6">
                  <span style={{ fontSize: 12, color: 'var(--steel)' }}>Ask</span>
                  <span className="mono" style={{ fontWeight: 700, fontSize: 15 }}>{money(activeRFQ.asked)}</span>
                </div>
                <div className="row gap6">
                  <span style={{ fontSize: 12, color: 'var(--steel)' }}>Offer</span>
                  <span className="mono" style={{ fontWeight: 700, fontSize: 15, color: 'var(--ok)' }}>{money(activeRFQ.offered)}</span>
                </div>
                {activeRFQ.counter && (
                  <div className="row gap6">
                    <span style={{ fontSize: 12, color: 'var(--steel)' }}>Counter</span>
                    <span className="mono" style={{ fontWeight: 700, fontSize: 15, color: 'var(--accent-ink)' }}>{money(activeRFQ.counter)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="scroll-y" style={{ flex: 1, padding: '20px' }}>
            {activeRFQ.thread.map((m, i) => {
              const isMe = m.who === 'buyer';
              return (
                <div key={i} style={{ display: 'flex', flexDirection: isMe ? 'row-reverse' : 'row', gap: 10, marginBottom: 18, alignItems: 'flex-start' }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: isMe ? 'var(--accent)' : 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', fontSize: 11, fontWeight: 700, color: isMe ? 'var(--accent-ink)' : '#fff' }}>
                    {m.name.split(' ').slice(0, 2).map((w: string) => w[0]).join('')}
                  </div>
                  <div style={{ maxWidth: '72%' }}>
                    <div style={{ fontSize: 12, color: 'var(--steel)', marginBottom: 4, textAlign: isMe ? 'right' : 'left' }}>
                      {m.name} · {m.t}
                    </div>
                    <div style={{
                      background: isMe ? 'var(--accent)' : 'var(--surface)',
                      color: isMe ? 'var(--accent-ink)' : 'var(--ink)',
                      borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      padding: '12px 16px',
                      fontSize: 14, lineHeight: 1.55,
                      border: isMe ? 'none' : '1px solid var(--line)',
                      boxShadow: 'var(--sh-sm)',
                    }}>
                      {m.msg}
                    </div>
                  </div>
                </div>
              );
            })}

            {sent && (
              <div style={{ display: 'flex', flexDirection: 'row-reverse', gap: 10, marginBottom: 18, alignItems: 'flex-start' }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', fontSize: 11, fontWeight: 700, color: 'var(--accent-ink)' }}>NF</div>
                <div style={{ maxWidth: '72%' }}>
                  <div style={{ fontSize: 12, color: 'var(--steel)', marginBottom: 4, textAlign: 'right' }}>Northgate Fulfillment · just now</div>
                  <div style={{ background: 'var(--accent)', color: 'var(--accent-ink)', borderRadius: '16px 16px 4px 16px', padding: '12px 16px', fontSize: 14, lineHeight: 1.55 }}>
                    Thanks for getting back to me. Looking forward to finalizing the details.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Offer builder */}
          {showOffer && (
            <div style={{ borderTop: '1px solid var(--line)', padding: '14px 20px', background: 'var(--surface-2)' }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Counter-offer price per {activeRFQ.unit.replace(/s$/, '')}</div>
              <div className="row gap8">
                <div className="row gap0" style={{ flex: 1, border: '1.5px solid var(--line-2)', borderRadius: 'var(--r-sm)', overflow: 'hidden' }}>
                  <span style={{ padding: '0 10px', background: 'var(--surface)', borderRight: '1px solid var(--line-2)', fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', color: 'var(--steel)' }}>$</span>
                  <input
                    className="input"
                    type="number"
                    step={0.01}
                    placeholder={String(activeRFQ.offered)}
                    value={offerPrice}
                    onChange={e => setOfferPrice(e.target.value)}
                    style={{ border: 'none', borderRadius: 0, flex: 1, fontFamily: 'var(--font-mono)', fontWeight: 700 }}
                    autoFocus
                  />
                </div>
                <Btn variant="accent" onClick={handleOffer}>Send offer</Btn>
                <Btn variant="ghost" onClick={() => setShowOffer(false)}>Cancel</Btn>
              </div>
            </div>
          )}

          {/* Input area */}
          <div style={{ borderTop: '1px solid var(--line)', padding: '12px 20px', background: 'var(--surface)' }}>
            <div className="row gap10" style={{ marginBottom: 10, flexWrap: 'wrap' }}>
              <Btn variant="soft" size="sm" icon="check" onClick={handleAccept}>Accept offer</Btn>
              <Btn variant="ghost" size="sm" icon="tag" onClick={() => setShowOffer(true)}>Counter</Btn>
              <Btn variant="ghost" size="sm" onClick={() => router.push(`/product/${listing.id}`)}>View listing</Btn>
            </div>
            <div className="row gap8">
              <textarea
                className="input"
                rows={2}
                placeholder="Write a message…"
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                style={{ flex: 1, resize: 'none', fontFamily: 'var(--font-ui)' }}
              />
              <Btn variant="accent" icon="arrowR" onClick={handleSend} disabled={!message.trim()} />
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--steel)', marginTop: 6 }}>Press Enter to send · Shift+Enter for new line</div>
          </div>
        </div>
      </div>
    </div>
  );
}
