'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, Field, CondBadge, FluteThumb } from '@/components/ui';
import { FLUTES, CONDITIONS, money } from '@/lib/data';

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

const STEPS = ['Stock type', 'Dimensions & specs', 'Quantity & pricing', 'Photos & description', 'Review & publish'];

interface Draft {
  cond: string;
  flute: string;
  wall: string;
  ect: string;
  printed: boolean;
  dimL: string;
  dimW: string;
  dimH: string;
  qty: string;
  moq: string;
  pallets: string;
  priceType: 'fixed' | 'rfq';
  price: string;
  title: string;
  notes: string;
  city: string;
  state: string;
}

const INITIAL: Draft = {
  cond: '', flute: '', wall: 'Single Wall', ect: '', printed: false,
  dimL: '', dimW: '', dimH: '',
  qty: '', moq: '', pallets: '',
  priceType: 'fixed', price: '',
  title: '', notes: '',
  city: '', state: '',
};

export default function CreatePage() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(INITIAL);
  const [published, setPublished] = useState(false);

  const set = (k: keyof Draft, v: Draft[keyof Draft]) => setDraft(d => ({ ...d, [k]: v }));

  const canNext = () => {
    if (step === 0) return draft.cond !== '' && draft.flute !== '';
    if (step === 1) return draft.dimL !== '' && draft.dimW !== '';
    if (step === 2) return draft.qty !== '' && draft.moq !== '' && (draft.priceType === 'rfq' || draft.price !== '');
    if (step === 3) return draft.notes !== '';
    return true;
  };

  const handlePublish = () => setPublished(true);

  if (published) {
    return (
      <div className="screen-in" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 440, padding: '0 24px' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Icon name="check" size={32} stroke={3} style={{ color: 'var(--accent-ink)' }} />
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-.02em', marginBottom: 12 }}>Listing published!</h1>
          <p className="muted" style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 28 }}>
            Your surplus is now live on the Corrutrade marketplace. We'll notify you when buyers show interest.
          </p>
          <div className="row gap10" style={{ justifyContent: 'center' }}>
            <Btn variant="accent" onClick={() => router.push('/seller')}>Go to workspace</Btn>
            <Btn variant="ghost" onClick={() => { setDraft(INITIAL); setStep(0); setPublished(false); }}>List another</Btn>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-in" style={{ flex: 1 }}>
      {/* Header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ padding: isMobile ? '18px 16px' : '22px 24px' }}>
          <div className="eyebrow" style={{ marginBottom: 4 }}>Seller workspace</div>
          <h1 className="disp" style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1, marginBottom: 20 }}>
            List surplus stock
          </h1>

          {/* Step indicator */}
          <div className="steps">
            {STEPS.map((s, i) => (
              <div key={s} className={`step${i < step ? ' done' : i === step ? ' active' : ''}`}>
                <div className="step-dot">
                  {i < step ? <Icon name="check" size={13} stroke={3} /> : <span>{i + 1}</span>}
                </div>
                {!isMobile && <span className="step-label">{s}</span>}
                {i < STEPS.length - 1 && <div className="step-line" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap" style={{ padding: isMobile ? '24px 16px 48px' : '36px 24px 64px', maxWidth: 720 }}>

        {/* ===== Step 0: Stock type ===== */}
        {step === 0 && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>What type of stock are you listing?</h2>
            <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>Select the condition and flute profile of your surplus.</p>

            <Field label="Condition" style={{ marginBottom: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
                {CONDITIONS.map(c => (
                  <button
                    key={c}
                    onClick={() => set('cond', c)}
                    style={{
                      padding: '14px 16px', borderRadius: 'var(--r-sm)', textAlign: 'left', cursor: 'pointer',
                      border: draft.cond === c ? '2px solid var(--accent)' : '1.5px solid var(--line-2)',
                      background: draft.cond === c ? 'var(--accent-soft)' : 'var(--surface)',
                      transition: 'all .15s',
                    }}
                  >
                    <CondBadge cond={c} />
                    <div style={{ fontSize: 12.5, color: 'var(--steel)', marginTop: 6, lineHeight: 1.4 }}>
                      {c === 'overrun' && 'Excess from a production run — full-quality'}
                      {c === 'returns' && 'Customer-returned, unused or lightly used'}
                      {c === 'seconds' && 'Minor cosmetic defects, structural integrity intact'}
                      {c === 'offcuts' && 'Trim and off-fall from die-cutting or converting'}
                      {c === 'surplus' && 'New stock, excess inventory or cancelled orders'}
                    </div>
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Flute profile" style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {FLUTES.map(f => (
                  <button
                    key={f}
                    onClick={() => set('flute', f)}
                    style={{
                      fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, padding: '10px 18px',
                      borderRadius: 'var(--r-sm)', border: '1.5px solid',
                      borderColor: draft.flute === f ? 'var(--ink)' : 'var(--line-2)',
                      background: draft.flute === f ? 'var(--ink)' : 'transparent',
                      color: draft.flute === f ? '#fff' : 'var(--ink)',
                      transition: 'all .15s', cursor: 'pointer',
                    }}
                  >{f}</button>
                ))}
              </div>
            </Field>

            <Field label="Wall construction">
              <div className="seg" style={{ width: '100%' }}>
                {['Single Wall', 'Double Wall', 'Triple Wall'].map(w => (
                  <button key={w} className={draft.wall === w ? 'on' : ''} style={{ flex: 1 }} onClick={() => set('wall', w)}>
                    {w.replace(' Wall', '')}
                  </button>
                ))}
              </div>
            </Field>
          </div>
        )}

        {/* ===== Step 1: Dimensions & specs ===== */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Dimensions &amp; specifications</h2>
            <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>Enter measurements in inches (L×W×H). Leave H blank for flat sheets.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
              <Field label="Length (in)">
                <input className="input" type="number" placeholder="e.g. 12" value={draft.dimL} onChange={e => set('dimL', e.target.value)} />
              </Field>
              <Field label="Width (in)">
                <input className="input" type="number" placeholder="e.g. 10" value={draft.dimW} onChange={e => set('dimW', e.target.value)} />
              </Field>
              <Field label="Height (in)">
                <input className="input" type="number" placeholder="0 = flat" value={draft.dimH} onChange={e => set('dimH', e.target.value)} />
              </Field>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
              <Field label="ECT rating" hint="e.g. 32 ECT, 44 ECT">
                <input className="input" placeholder="32 ECT" value={draft.ect} onChange={e => set('ect', e.target.value)} />
              </Field>
              <Field label="Print">
                <div className="seg" style={{ width: '100%' }}>
                  <button className={!draft.printed ? 'on' : ''} style={{ flex: 1 }} onClick={() => set('printed', false)}>Plain</button>
                  <button className={draft.printed ? 'on' : ''} style={{ flex: 1 }} onClick={() => set('printed', true)}>Printed</button>
                </div>
              </Field>
            </div>

            {/* Preview */}
            {draft.flute && (
              <div style={{ padding: '16px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--steel)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.08em' }}>Preview</div>
                <div className="row gap12" style={{ flexWrap: 'wrap' }}>
                  <FluteThumb listing={{ color: '#C58A4E' }} style={{ width: 80, height: 64, borderRadius: 'var(--r-xs)', flex: 'none' }}>
                    <span className="stamp" style={{ bottom: 5, right: 5, fontSize: 10 }}>{draft.flute}</span>
                  </FluteThumb>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {draft.cond && <CondBadge cond={draft.cond} />}
                      {draft.flute && <span className="listing-spec">{draft.flute}-Flute</span>}
                      {draft.wall && <span className="listing-spec">{draft.wall}</span>}
                      {draft.ect && <span className="listing-spec">{draft.ect}</span>}
                      {draft.dimL && draft.dimW && (
                        <span className="listing-spec">
                          {draft.dimL}×{draft.dimW}{draft.dimH ? `×${draft.dimH}` : ''}"
                        </span>
                      )}
                      <span className="listing-spec">{draft.printed ? 'Printed' : 'Plain'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== Step 2: Quantity & pricing ===== */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Quantity &amp; pricing</h2>
            <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>Set your available quantity, MOQ, and how you'd like to price your stock.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
              <Field label="Total qty available" hint="Number of boxes / sheets / units">
                <input className="input" type="number" placeholder="e.g. 4200" value={draft.qty} onChange={e => set('qty', e.target.value)} />
              </Field>
              <Field label="Minimum order qty" hint="Smallest order you'll accept">
                <input className="input" type="number" placeholder="e.g. 500" value={draft.moq} onChange={e => set('moq', e.target.value)} />
              </Field>
              <Field label="No. of pallets">
                <input className="input" type="number" placeholder="e.g. 6" value={draft.pallets} onChange={e => set('pallets', e.target.value)} />
              </Field>
            </div>

            <Field label="Pricing type" style={{ marginBottom: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {(['fixed', 'rfq'] as const).map(v => {
                  const label = v === 'fixed' ? 'Fixed price' : 'Request for quote';
                  const desc = v === 'fixed' ? 'Buyers can purchase immediately at your set price' : 'Buyers submit offers; you negotiate privately';
                  return (
                    <button
                      key={v}
                      onClick={() => set('priceType', v)}
                      style={{
                        padding: '14px 16px', borderRadius: 'var(--r-sm)', textAlign: 'left', cursor: 'pointer',
                        border: draft.priceType === v ? '2px solid var(--accent)' : '1.5px solid var(--line-2)',
                        background: draft.priceType === v ? 'var(--accent-soft)' : 'var(--surface)',
                        transition: 'all .15s',
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{label}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--steel)', lineHeight: 1.4 }}>{desc}</div>
                    </button>
                  );
                })}
              </div>
            </Field>

            {draft.priceType === 'fixed' && (
              <Field label="Price per unit" hint="Set a competitive price — compare similar lots on the marketplace">
                <div className="row gap0" style={{ border: '1.5px solid var(--line-2)', borderRadius: 'var(--r-sm)', overflow: 'hidden' }}>
                  <span style={{ padding: '0 12px', background: 'var(--surface-2)', borderRight: '1px solid var(--line-2)', fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', color: 'var(--steel)' }}>$</span>
                  <input
                    className="input"
                    type="number"
                    step={0.01}
                    placeholder="0.42"
                    value={draft.price}
                    onChange={e => set('price', e.target.value)}
                    style={{ border: 'none', borderRadius: 0, flex: 1 }}
                  />
                  <span style={{ padding: '0 12px', background: 'var(--surface-2)', borderLeft: '1px solid var(--line-2)', fontSize: 13, color: 'var(--steel)', display: 'flex', alignItems: 'center' }}>/unit</span>
                </div>
                {draft.price && draft.qty && (
                  <div style={{ marginTop: 8, fontSize: 13, color: 'var(--steel)' }}>
                    Total lot value: <strong style={{ color: 'var(--ink)' }}>{money(parseFloat(draft.price) * parseFloat(draft.qty))}</strong>
                  </div>
                )}
              </Field>
            )}

            <div style={{ marginTop: 20, padding: '14px 16px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)' }}>
              <div className="row gap8">
                <Icon name="bolt" size={15} style={{ color: 'var(--accent-ink)', flex: 'none' }} />
                <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
                  Corrutrade charges a <strong>3.5% success fee</strong> on completed sales. No listing fee, no monthly charge.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===== Step 3: Photos & description ===== */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Photos &amp; description</h2>
            <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>Good photos and clear descriptions sell faster. Add any known defects or storage conditions.</p>

            {/* Photo upload */}
            <div style={{ border: '2px dashed var(--line-2)', borderRadius: 'var(--r-md)', padding: '36px 24px', textAlign: 'center', marginBottom: 20, background: 'var(--surface-2)', cursor: 'pointer' }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--r-sm)', background: 'var(--surface)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', color: 'var(--steel)' }}>
                <Icon name="upload" size={22} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 6 }}>Drag photos here or click to upload</div>
              <div style={{ fontSize: 13, color: 'var(--steel)' }}>JPG, PNG · Max 20 MB each · Up to 8 photos</div>
            </div>

            <Field label="Listing title" hint="Be specific — flute type, condition, dimensions. Max 80 chars." style={{ marginBottom: 16 }}>
              <input
                className="input"
                placeholder={'e.g. 32 ECT C-Flute RSC Boxes — 12×10×8" (overrun)'}
                value={draft.title}
                onChange={e => set('title', e.target.value)}
                maxLength={80}
              />
              <div style={{ textAlign: 'right', fontSize: 12, color: 'var(--steel)', marginTop: 4 }}>{draft.title.length}/80</div>
            </Field>

            <Field label="Description" hint="Include storage conditions, known defects, packing method, any certifications." style={{ marginBottom: 16 }}>
              <textarea
                className="input"
                rows={5}
                placeholder="e.g. Overrun from a completed run. Stored indoors, dry. Flat-packed on stretch-wrapped pallets. No damage to any bales."
                value={draft.notes}
                onChange={e => set('notes', e.target.value)}
                style={{ resize: 'vertical', minHeight: 100 }}
              />
            </Field>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="City">
                <input className="input" placeholder="Columbus" value={draft.city} onChange={e => set('city', e.target.value)} />
              </Field>
              <Field label="State (abbrev)">
                <input className="input" placeholder="OH" maxLength={2} value={draft.state} onChange={e => set('state', e.target.value.toUpperCase())} />
              </Field>
            </div>
          </div>
        )}

        {/* ===== Step 4: Review ===== */}
        {step === 4 && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Review &amp; publish</h2>
            <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>Double-check everything before going live.</p>

            <div className="card" style={{ marginBottom: 20, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'stretch' }}>
                <FluteThumb listing={{ color: '#C58A4E' }} style={{ width: 120, flex: 'none', borderRadius: 0 }}>
                  {draft.cond && <div className="badge-row" style={{ top: 10, left: 10 }}><CondBadge cond={draft.cond} /></div>}
                  {draft.flute && <span className="stamp">{draft.flute}-Flute</span>}
                </FluteThumb>
                <div style={{ padding: '18px 20px', flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
                    {draft.title || `${draft.flute}-Flute ${draft.wall} ${draft.cond ? draft.cond.charAt(0).toUpperCase() + draft.cond.slice(1) : ''}`}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
                    {draft.cond && <CondBadge cond={draft.cond} />}
                    {draft.flute && <span className="listing-spec">{draft.flute}-Flute</span>}
                    {draft.ect && <span className="listing-spec">{draft.ect}</span>}
                    {draft.dimL && draft.dimW && (
                      <span className="listing-spec">{draft.dimL}×{draft.dimW}{draft.dimH ? `×${draft.dimH}` : ''}"</span>
                    )}
                    <span className="listing-spec">{draft.printed ? 'Printed' : 'Plain'}</span>
                  </div>
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <div className="mono" style={{ fontSize: 12, color: 'var(--steel)' }}>
                      {draft.qty ? Number(draft.qty).toLocaleString() : '—'} units · MOQ {draft.moq ? Number(draft.moq).toLocaleString() : '—'}
                    </div>
                    <div className="price">
                      <span className="amt" style={{ fontSize: 20 }}>{draft.priceType === 'rfq' ? 'RFQ' : draft.price ? money(parseFloat(draft.price)) : '—'}</span>
                      {draft.priceType === 'fixed' && draft.price && <span className="per">/unit</span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--line)', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)', overflow: 'hidden', marginBottom: 20 }}>
              {[
                ['Condition', draft.cond || '—'],
                ['Flute', draft.flute || '—'],
                ['Wall', draft.wall],
                ['ECT', draft.ect || '—'],
                ['Dimensions', draft.dimL && draft.dimW ? `${draft.dimL}×${draft.dimW}${draft.dimH ? `×${draft.dimH}` : ''}"` : '—'],
                ['Qty', draft.qty ? Number(draft.qty).toLocaleString() : '—'],
                ['MOQ', draft.moq ? Number(draft.moq).toLocaleString() : '—'],
                ['Price', draft.priceType === 'rfq' ? 'RFQ' : draft.price ? money(parseFloat(draft.price)) + '/unit' : '—'],
                ['Location', draft.city && draft.state ? `${draft.city}, ${draft.state}` : '—'],
                ['Print', draft.printed ? 'Printed' : 'Plain'],
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'var(--surface)', padding: '10px 14px' }}>
                  <div className="mono" style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--steel-2)', marginBottom: 2 }}>{k}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ padding: '14px 16px', background: 'var(--accent-soft)', borderRadius: 'var(--r-sm)', border: '1px solid var(--accent)', marginBottom: 20 }}>
              <div className="row gap8">
                <Icon name="check" size={16} style={{ color: 'var(--accent-ink)', flex: 'none' }} stroke={3} />
                <div style={{ fontSize: 13.5, color: 'var(--ink)' }}>
                  By publishing, you agree to the <strong>Corrutrade Seller Terms</strong>. Your listing will be live within seconds.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 32 }}>
          {step > 0
            ? <Btn variant="ghost" icon="chevL" onClick={() => setStep(s => s - 1)}>Back</Btn>
            : <Btn variant="ghost" onClick={() => router.push('/seller')}>Cancel</Btn>
          }
          {step < STEPS.length - 1
            ? <Btn variant="accent" iconR="chevR" onClick={() => setStep(s => s + 1)} disabled={!canNext()}>Continue</Btn>
            : <Btn variant="accent" icon="upload" onClick={handlePublish}>Publish listing</Btn>
          }
        </div>
      </div>
    </div>
  );
}
