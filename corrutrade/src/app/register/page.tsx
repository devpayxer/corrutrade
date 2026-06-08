'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, Field, Logo } from '@/components/ui';

function useIsMobile(bp = 900) {
  const [m, setM] = React.useState(false);
  React.useEffect(() => {
    const f = () => setM(window.innerWidth <= bp);
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, [bp]);
  return m;
}

const STEPS = ['Business info', 'Role & volume', 'Verification', 'Review'];

interface RegForm {
  bizName: string;
  ein: string;
  website: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  role: 'buyer' | 'seller' | 'both' | '';
  annualVol: string;
  certFSC: boolean;
  certRecycled: boolean;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  docUploaded: boolean;
}

const INIT: RegForm = {
  bizName: '', ein: '', website: '', street: '', city: '', state: '', zip: '',
  role: '', annualVol: '',
  certFSC: false, certRecycled: false,
  firstName: '', lastName: '', email: '', phone: '',
  docUploaded: false,
};

export default function RegisterPage() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<RegForm>(INIT);
  const [done, setDone] = useState(false);

  const set = <K extends keyof RegForm>(k: K, v: RegForm[K]) => setForm(f => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 0) return form.bizName && form.ein && form.city && form.state;
    if (step === 1) return form.role !== '' && form.annualVol !== '';
    if (step === 2) return form.firstName && form.lastName && form.email;
    return true;
  };

  if (done) {
    return (
      <div className="screen-in" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-2)' }}>
        <div style={{ textAlign: 'center', maxWidth: 480, padding: '0 24px' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--ok)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Icon name="shieldCheck" size={36} style={{ color: '#fff' }} />
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-.02em', marginBottom: 12 }}>Application submitted</h1>
          <p className="muted" style={{ fontSize: 15, lineHeight: 1.65, marginBottom: 8 }}>
            Our team will review your business documents within <strong>1–2 business days</strong>.
          </p>
          <p className="muted" style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 28 }}>
            Once verified, you'll receive full access to buy and list surplus corrugated on Corrutrade.
          </p>
          <div className="row gap10" style={{ justifyContent: 'center' }}>
            <Btn variant="accent" onClick={() => router.push('/')}>Back to home</Btn>
            <Btn variant="ghost" onClick={() => router.push('/marketplace')}>Browse stock</Btn>
          </div>
        </div>
      </div>
    );
  }

  const formPanel = (
    <div style={{ padding: isMobile ? '28px 20px 48px' : '48px 56px', flex: 1, overflowY: 'auto' }}>
      {/* Mobile logo */}
      {isMobile && (
        <div style={{ marginBottom: 28 }}>
          <Logo onLight size={20} />
        </div>
      )}

      {/* Steps */}
      <div className="row gap0" style={{ marginBottom: 32, gap: 0 }}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700,
                background: i < step ? 'var(--ok)' : i === step ? 'var(--ink)' : 'var(--surface-2)',
                color: i <= step ? '#fff' : 'var(--steel)',
                border: i > step ? '1.5px solid var(--line-2)' : 'none',
                transition: 'all .2s',
              }}>
                {i < step ? <Icon name="check" size={13} stroke={3} /> : i + 1}
              </div>
              {!isMobile && <span style={{ fontSize: 11, color: i === step ? 'var(--ink)' : 'var(--steel)', fontWeight: i === step ? 600 : 400, whiteSpace: 'nowrap' }}>{s}</span>}
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ flex: 1, height: 1.5, background: i < step ? 'var(--ok)' : 'var(--line-2)', margin: isMobile ? '14px 4px 0' : '13px 8px 18px', transition: 'background .2s' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 0 */}
      {step === 0 && (
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Tell us about your business</h2>
          <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>All information is kept confidential and used for verification only.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label="Legal business name">
              <input className="input" placeholder="Northgate Fulfillment LLC" value={form.bizName} onChange={e => set('bizName', e.target.value)} />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="EIN / Tax ID" hint="XX-XXXXXXX">
                <input className="input" placeholder="12-3456789" value={form.ein} onChange={e => set('ein', e.target.value)} />
              </Field>
              <Field label="Website (optional)">
                <input className="input" placeholder="https://..." value={form.website} onChange={e => set('website', e.target.value)} />
              </Field>
            </div>
            <Field label="Street address">
              <input className="input" placeholder="123 Commerce Blvd" value={form.street} onChange={e => set('street', e.target.value)} />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 10 }}>
              <Field label="City">
                <input className="input" placeholder="Columbus" value={form.city} onChange={e => set('city', e.target.value)} />
              </Field>
              <Field label="State">
                <input className="input" placeholder="OH" maxLength={2} value={form.state} onChange={e => set('state', e.target.value.toUpperCase())} style={{ width: 64 }} />
              </Field>
              <Field label="ZIP">
                <input className="input" placeholder="43215" maxLength={5} value={form.zip} onChange={e => set('zip', e.target.value)} style={{ width: 88 }} />
              </Field>
            </div>
          </div>
        </div>
      )}

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>How will you use Corrutrade?</h2>
          <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>This helps us match you with relevant listings and sellers.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label="I want to…">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  ['buyer', 'Buy surplus', 'Source corrugated for production or resale'],
                  ['seller', 'Sell surplus', 'List overruns, returns, and off-cuts'],
                  ['both', 'Buy & sell', 'Both — full marketplace access'],
                ] .map(([v, label, desc]) => (
                  <button
                    key={v}
                    onClick={() => set('role', v as RegForm['role'])}
                    style={{
                      padding: '14px 16px', borderRadius: 'var(--r-sm)', textAlign: 'left', cursor: 'pointer',
                      border: form.role === v ? '2px solid var(--accent)' : '1.5px solid var(--line-2)',
                      background: form.role === v ? 'var(--accent-soft)' : 'var(--surface)',
                      gridColumn: v === 'both' ? '1 / -1' : undefined,
                      transition: 'all .15s',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--steel)', lineHeight: 1.4 }}>{desc}</div>
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Annual corrugated volume (est.)" hint="Helps sellers gauge order fit">
              <select className="select" value={form.annualVol} onChange={e => set('annualVol', e.target.value)}>
                <option value="">Select range…</option>
                <option value="under250k">Under $250K</option>
                <option value="250k-1m">$250K – $1M</option>
                <option value="1m-5m">$1M – $5M</option>
                <option value="5m+">$5M+</option>
              </select>
            </Field>

            <Field label="Certifications (select all that apply)">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ['certFSC', 'FSC certified purchasing program'],
                  ['certRecycled', '100% recycled content preference'],
                ].map(([k, label]) => (
                  <label key={k} className="check">
                    <input type="checkbox" checked={Boolean(form[k as keyof RegForm])} onChange={e => set(k as keyof RegForm, e.target.checked as any)} style={{ display: 'none' }} />
                    <span className="box"><Icon name="check" size={13} stroke={3} /></span>
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </Field>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Contact &amp; identity verification</h2>
          <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>We need a primary contact and a business document to verify your account.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="First name">
                <input className="input" placeholder="Jane" value={form.firstName} onChange={e => set('firstName', e.target.value)} />
              </Field>
              <Field label="Last name">
                <input className="input" placeholder="Smith" value={form.lastName} onChange={e => set('lastName', e.target.value)} />
              </Field>
            </div>
            <Field label="Business email">
              <input className="input" type="email" placeholder="jane@northgatefulfillment.com" value={form.email} onChange={e => set('email', e.target.value)} />
            </Field>
            <Field label="Phone number">
              <input className="input" type="tel" placeholder="+1 (614) 555-0190" value={form.phone} onChange={e => set('phone', e.target.value)} />
            </Field>
            <Field label="Business document" hint="State registration, articles of incorporation, or W-9. PDF / JPG.">
              <div
                style={{ border: '2px dashed var(--line-2)', borderRadius: 'var(--r-sm)', padding: '24px', textAlign: 'center', cursor: 'pointer', background: form.docUploaded ? 'var(--accent-soft)' : 'var(--surface-2)', transition: 'background .15s' }}
                onClick={() => set('docUploaded', true)}
              >
                {form.docUploaded ? (
                  <div className="row gap8" style={{ justifyContent: 'center', color: 'var(--ok)' }}>
                    <Icon name="shieldCheck" size={20} />
                    <span style={{ fontWeight: 600, fontSize: 14 }}>northgate_reg.pdf uploaded</span>
                  </div>
                ) : (
                  <>
                    <Icon name="upload" size={22} style={{ color: 'var(--steel)', marginBottom: 8 }} />
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Upload document</div>
                    <div style={{ fontSize: 12.5, color: 'var(--steel)' }}>PDF, JPG, PNG · Max 20 MB</div>
                  </>
                )}
              </div>
            </Field>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Review &amp; submit</h2>
          <p className="muted" style={{ fontSize: 14, marginBottom: 24 }}>Everything look right? We'll review within 1–2 business days.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--line)', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)', overflow: 'hidden', marginBottom: 20 }}>
            {[
              ['Business', form.bizName || '—'],
              ['EIN', form.ein || '—'],
              ['Location', form.city && form.state ? `${form.city}, ${form.state}` : '—'],
              ['Role', form.role || '—'],
              ['Annual vol.', form.annualVol || '—'],
              ['Contact', form.firstName && form.lastName ? `${form.firstName} ${form.lastName}` : '—'],
              ['Email', form.email || '—'],
              ['Document', form.docUploaded ? '✓ Uploaded' : 'Not uploaded'],
            ].map(([k, v]) => (
              <div key={k} style={{ background: 'var(--surface)', padding: '10px 14px' }}>
                <div className="mono" style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--steel-2)', marginBottom: 2 }}>{k}</div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{ padding: '14px 16px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--line)' }}>
            <div className="row gap8">
              <Icon name="shield" size={15} style={{ color: 'var(--steel)', flex: 'none' }} />
              <div style={{ fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                By submitting, you agree to Corrutrade's <strong>Terms of Service</strong> and <strong>Privacy Policy</strong>. Your information is encrypted and never sold.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 32 }}>
        {step > 0
          ? <Btn variant="ghost" icon="chevL" onClick={() => setStep(s => s - 1)}>Back</Btn>
          : <Btn variant="ghost" onClick={() => router.push('/')}>Cancel</Btn>
        }
        {step < STEPS.length - 1
          ? <Btn variant="accent" iconR="chevR" onClick={() => setStep(s => s + 1)} disabled={!canNext()}>Continue</Btn>
          : <Btn variant="accent" icon="shieldCheck" onClick={() => setDone(true)}>Submit application</Btn>
        }
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className="screen-in" style={{ flex: 1, background: 'var(--surface)' }}>
        {formPanel}
      </div>
    );
  }

  return (
    <div className="screen-in" style={{ flex: 1, display: 'grid', gridTemplateColumns: '360px 1fr', minHeight: 0 }}>
      {/* Left panel — dark */}
      <div style={{ background: 'var(--nav-bg)', display: 'flex', flexDirection: 'column', padding: '48px 40px', position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}>
        <div style={{ marginBottom: 40 }}>
          <Logo size={22} />
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: '-.02em', lineHeight: 1.2, marginBottom: 16 }}>
            Join the corrugated surplus exchange
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,.6)', lineHeight: 1.65, marginBottom: 32 }}>
            Corrutrade connects corrugated mills, converters, and buyers to move surplus quickly and profitably — keeping good fiber in circulation.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              ['shieldCheck', 'Verified B2B only', 'Every business is identity-verified before trading.'],
              ['bolt', 'Sell in minutes', 'List surplus in 5 steps. Buyers find you immediately.'],
              ['scale', 'Escrow payments', 'Funds held in escrow, released on delivery confirmation.'],
              ['recycle', 'FSC & recycled', 'Flag certified stock for eco-conscious buyers.'],
            ].map(([ic, h, d]) => (
              <div key={String(h)} className="row gap12" style={{ alignItems: 'flex-start' }}>
                <div style={{ width: 34, height: 34, borderRadius: 'var(--r-xs)', background: 'rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', color: 'var(--accent)' }}>
                  <Icon name={String(ic)} size={17} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#fff', marginBottom: 2 }}>{h}</div>
                  <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.5)', lineHeight: 1.5 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,.1)', fontSize: 12.5, color: 'rgba(255,255,255,.4)' }}>
          Already have an account?{' '}
          <button onClick={() => router.push('/')} style={{ color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}>Sign in</button>
        </div>
      </div>

      {/* Right panel — form */}
      {formPanel}
    </div>
  );
}
