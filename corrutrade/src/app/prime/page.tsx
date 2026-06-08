'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Btn, Logo, FluteThumb } from '@/components/ui';
import { LISTINGS, money } from '@/lib/data';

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

const PRIME_FEATURES = [
  {
    icon: 'shieldCheck',
    title: 'First-quality only',
    desc: 'Every lot is grade-A stock — mill-fresh overruns and certified surplus. No seconds, no unknowns.',
  },
  {
    icon: 'bolt',
    title: 'Priority sourcing alerts',
    desc: 'Get instant notifications before stock hits the public marketplace. First-look access to new lots.',
  },
  {
    icon: 'scale',
    title: 'Price lock guarantee',
    desc: 'Lock in pricing for up to 90 days on recurring stock. No surprises, predictable procurement cost.',
  },
  {
    icon: 'user',
    title: 'Dedicated account manager',
    desc: 'A dedicated Corrutrade rep who knows your spec requirements and sources on your behalf.',
  },
  {
    icon: 'truck',
    title: 'Managed freight',
    desc: 'We arrange and negotiate LTL/FTL freight for you. Integrated tracking, one invoice.',
  },
  {
    icon: 'recycle',
    title: 'FSC & sustainability reports',
    desc: 'Monthly sustainability reports for your procurement records. FSC chain-of-custody documented.',
  },
];

const PLANS = [
  {
    key: 'starter',
    name: 'Prime Starter',
    price: 299,
    period: 'month',
    features: ['Priority alerts (daily)', 'First-quality filter', 'Dedicated account rep (email)', 'Basic sustainability reports', 'Up to $50K/month volume'],
    cta: 'Get started',
    highlight: false,
  },
  {
    key: 'growth',
    name: 'Prime Growth',
    price: 799,
    period: 'month',
    features: ['Priority alerts (instant)', 'First-quality filter', 'Dedicated account rep (phone + email)', 'Price lock (30 days)', 'Managed freight (discounted)', 'Full sustainability reporting', 'Up to $250K/month volume'],
    cta: 'Most popular',
    highlight: true,
  },
  {
    key: 'enterprise',
    name: 'Prime Enterprise',
    price: null,
    period: '',
    features: ['Everything in Growth', 'Custom sourcing SLAs', 'Price lock (90 days)', 'Dedicated freight desk', 'Multi-facility support', 'API access & ERP integration', 'Unlimited volume'],
    cta: 'Contact sales',
    highlight: false,
  },
];

const PRIME_LISTINGS = LISTINGS.filter(l => l.cond === 'overrun' || l.cond === 'surplus').slice(0, 4);

export default function PrimePage() {
  const router = useRouter();
  const isMobile = useIsMobile();

  return (
    <div className="screen-in" style={{ flex: 1 }}>
      {/* Hero */}
      <section style={{ background: 'var(--nav-bg)', color: '#fff', padding: isMobile ? '60px 20px 50px' : '80px 24px 64px', textAlign: 'center' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div className="row gap10" style={{ justifyContent: 'center', marginBottom: 20 }}>
            <Logo size={20} />
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--accent)', letterSpacing: '.06em' }}>PRIME</span>
          </div>
          <h1 className="disp" style={{ fontSize: isMobile ? 32 : 52, fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.1, marginBottom: 18 }}>
            First-quality corrugated,<br />
            <span style={{ color: 'var(--accent)' }}>sourced for you</span>
          </h1>
          <p style={{ fontSize: isMobile ? 15 : 18, color: 'rgba(255,255,255,.65)', lineHeight: 1.6, maxWidth: 600, margin: '0 auto 32px' }}>
            Corrutrade Prime gives high-volume buyers first-look access to certified first-quality surplus — with dedicated support, managed freight, and price-lock guarantees.
          </p>
          <div className="row gap12" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            <Btn variant="accent" size="lg" iconR="arrowR" onClick={() => {}}>Start free trial</Btn>
            <Btn size="lg" style={{ color: 'rgba(255,255,255,.8)', borderColor: 'rgba(255,255,255,.2)' }} onClick={() => {}}>Talk to sales</Btn>
          </div>
          <div className="row gap20" style={{ justifyContent: 'center', marginTop: 28, flexWrap: 'wrap' }}>
            {['No setup fee', '14-day free trial', 'Cancel anytime'].map(t => (
              <div key={t} className="row gap6" style={{ fontSize: 13.5, color: 'rgba(255,255,255,.55)' }}>
                <Icon name="check" size={13} stroke={3} style={{ color: 'var(--accent)' }} />
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: isMobile ? '48px 20px' : '72px 24px', background: 'var(--paper)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Why Prime</div>
            <h2 className="disp" style={{ fontSize: isMobile ? 26 : 36, fontWeight: 800, letterSpacing: '-.02em' }}>
              Built for serious corrugated buyers
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: 20 }}>
            {PRIME_FEATURES.map(f => (
              <div key={f.title} className="card card-pad">
                <div style={{ width: 44, height: 44, borderRadius: 'var(--r-sm)', background: 'var(--accent-soft)', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14, color: 'var(--accent-ink)' }}>
                  <Icon name={f.icon} size={22} />
                </div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prime listings preview */}
      <section style={{ padding: isMobile ? '48px 20px' : '64px 24px', background: 'var(--surface-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Prime stock</div>
              <h2 className="disp" style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, letterSpacing: '-.02em' }}>
                First-quality lots, available now
              </h2>
            </div>
            <div className="row gap8">
              <span className="badge badge-ok"><span className="dot" />First-quality only</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: isMobile ? 10 : 16 }}>
            {PRIME_LISTINGS.map(l => (
              <div key={l.id} className="listing" style={{ cursor: 'pointer' }} onClick={() => router.push(`/product/${l.id}`)}>
                <FluteThumb listing={l} className="listing-thumb">
                  <div className="badge-row">
                    <span className="badge" style={{ background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'transparent', fontSize: 10, fontWeight: 700 }}>PRIME</span>
                  </div>
                  <span className="stamp">{l.flute}-Flute</span>
                </FluteThumb>
                <div className="listing-body">
                  <div className="listing-title">{l.title}</div>
                  <div className="listing-specs">
                    <span className="listing-spec">{l.ect !== '—' ? l.ect : l.wall}</span>
                    {l.dimH > 0
                      ? <span className="listing-spec">{l.dimL}×{l.dimW}×{l.dimH}"</span>
                      : <span className="listing-spec">{l.dimL}×{l.dimW}"</span>}
                  </div>
                  <div className="listing-foot">
                    <div>
                      <div className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{Number(l.qty).toLocaleString()} {l.unit}</div>
                      <div className="price" style={{ marginTop: 2 }}>
                        <span className="amt">{money(l.price)}</span>
                        <span className="per">/{l.unit.replace(/s$/, '')}</span>
                      </div>
                    </div>
                    <Btn variant="soft" size="sm" icon="arrowR" onClick={e => { e.stopPropagation(); router.push(`/product/${l.id}`); }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <Btn variant="ghost" iconR="arrowR" onClick={() => router.push('/marketplace')}>View all first-quality stock</Btn>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: isMobile ? '48px 20px 60px' : '72px 24px 80px', background: 'var(--paper)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Pricing</div>
            <h2 className="disp" style={{ fontSize: isMobile ? 26 : 36, fontWeight: 800, letterSpacing: '-.02em', marginBottom: 12 }}>
              Plans for every volume
            </h2>
            <p className="muted" style={{ fontSize: 15 }}>14-day free trial on all plans. No credit card required to start.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: 16 }}>
            {PLANS.map(plan => (
              <div
                key={plan.key}
                className="card card-pad"
                style={{
                  border: plan.highlight ? '2px solid var(--accent)' : '1px solid var(--line)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {plan.highlight && (
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'var(--accent)', padding: '5px 0', textAlign: 'center', fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--accent-ink)' }}>
                    Most popular
                  </div>
                )}
                <div style={{ marginTop: plan.highlight ? 24 : 0, marginBottom: 20 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{plan.name}</div>
                  {plan.price !== null ? (
                    <div className="row gap4" style={{ alignItems: 'baseline' }}>
                      <span className="mono" style={{ fontSize: 32, fontWeight: 800 }}>{money(plan.price)}</span>
                      <span style={{ fontSize: 14, color: 'var(--steel)' }}>/{plan.period}</span>
                    </div>
                  ) : (
                    <div className="disp" style={{ fontSize: 24, fontWeight: 800 }}>Custom</div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                  {plan.features.map(feat => (
                    <div key={feat} className="row gap8" style={{ fontSize: 13.5, alignItems: 'flex-start' }}>
                      <Icon name="check" size={14} stroke={3} style={{ color: 'var(--ok)', flex: 'none', marginTop: 2 }} />
                      <span style={{ lineHeight: 1.4 }}>{feat}</span>
                    </div>
                  ))}
                </div>

                <Btn
                  variant={plan.highlight ? 'accent' : 'ghost'}
                  block
                  onClick={() => plan.key === 'enterprise' ? undefined : router.push('/register')}
                >
                  {plan.key === 'enterprise' ? 'Contact sales' : 'Start free trial'}
                </Btn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section style={{ background: 'var(--nav-bg)', padding: isMobile ? '48px 20px' : '64px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <h2 className="disp" style={{ fontSize: isMobile ? 22 : 30, fontWeight: 800, letterSpacing: '-.02em', color: '#fff', marginBottom: 40 }}>
            Trusted by corrugated professionals
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: 20 }}>
            {[
              { quote: '"We source 40,000 RSC cases a month through Prime. The price lock alone saves us hours of negotiation."', author: 'COO, Bayside Goods', rating: 5 },
              { quote: '"The instant alerts mean we get first pick on quality C-flute overruns before they go public. Game changer."', author: 'Procurement, EcoPack Solutions', rating: 5 },
              { quote: '"Our account manager knows our spec inside out. We\'ve never received a wrong grade since switching to Prime."', author: 'Ops Director, Cascade Industrial', rating: 5 },
            ].map((t, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,.06)', borderRadius: 'var(--r-md)', padding: '24px 22px', border: '1px solid rgba(255,255,255,.1)', textAlign: 'left' }}>
                <div className="row gap2" style={{ marginBottom: 14 }}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Icon key={j} name="star_f" size={14} fill style={{ color: 'var(--accent)' }} />
                  ))}
                </div>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,.8)', lineHeight: 1.65, marginBottom: 16, fontStyle: 'italic' }}>{t.quote}</p>
                <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.45)', fontWeight: 600 }}>{t.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--accent)', padding: isMobile ? '48px 20px' : '64px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 className="disp" style={{ fontSize: isMobile ? 26 : 36, fontWeight: 800, letterSpacing: '-.02em', color: 'var(--accent-ink)', marginBottom: 14 }}>
            Start your 14-day free trial
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(0,0,0,.6)', lineHeight: 1.6, marginBottom: 28 }}>
            No credit card, no commitment. Cancel anytime.
          </p>
          <div className="row gap12" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            <Btn variant="ink" size="lg" iconR="arrowR" onClick={() => router.push('/register')}>Create Prime account</Btn>
            <Btn size="lg" style={{ borderColor: 'rgba(0,0,0,.2)', color: 'var(--accent-ink)' }} onClick={() => router.push('/marketplace')}>Browse Prime stock first</Btn>
          </div>
        </div>
      </section>
    </div>
  );
}
