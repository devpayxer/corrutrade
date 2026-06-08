'use client';

import React from 'react';
import Link from 'next/link';
import { Logo, Icon } from './ui';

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

const cols: [string, [string, string][]][] = [
  ['Marketplace', [['Browse all stock', '/marketplace'], ['RSC boxes', '/marketplace'], ['Sheet stock', '/marketplace'], ['Sourcing alerts', '/buyer']]],
  ['Sell', [['List surplus', '/create'], ['Seller workspace', '/seller'], ['Pricing & fees', '/'], ['Freight tools', '/']]],
  ['Company', [['How it works', '/'], ['Verification', '/register'], ['Sustainability', '/'], ['Contact', '/']]],
];

export default function Footer() {
  const isMobile = useIsMobile();
  return (
    <footer className="footer">
      <div className="wrap" style={{ padding: '48px 24px 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : '1.4fr 1fr 1fr 1fr', gap: isMobile ? 28 : 32 }}>
          <div style={isMobile ? { gridColumn: '1 / -1' } : undefined}>
            <Logo />
            <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,.55)', marginTop: 16, maxWidth: 280, lineHeight: 1.55 }}>The B2B exchange for corrugated overruns, returns, seconds and off-cuts. Keep good fiber in circulation.</p>
            <div className="row gap8" style={{ marginTop: 18 }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'transparent', color: 'rgba(255,255,255,.7)' }}><Icon name="shieldCheck" size={12} />SOC 2</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'transparent', color: 'rgba(255,255,255,.7)' }}><Icon name="recycle" size={12} />FSC partner</span>
            </div>
          </div>
          {cols.map(([heading, items]) => (
            <div key={heading}>
              <h5>{heading}</h5>
              <div className="col gap10">
                {items.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
              </div>
            </div>
          ))}
        </div>
        <div className="divider" style={{ margin: '32px 0 20px', background: 'rgba(255,255,255,.1)' }} />
        <div className="row" style={{ justifyContent: 'space-between', fontSize: 12.5, color: 'rgba(255,255,255,.45)', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 14 : 0, alignItems: isMobile ? 'flex-start' : 'center' }}>
          <span>© 2026 Corrutrade, Inc. · A corrugated trade exchange</span>
          <div className="row gap20"><span>Terms</span><span>Privacy</span><span>Carrier network</span></div>
        </div>
      </div>
    </footer>
  );
}
