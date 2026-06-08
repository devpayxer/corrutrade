'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Logo, Icon, Btn } from './ui';
import { useApp } from '@/contexts/AppContext';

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

export default function Nav() {
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const { saved, role, setRole } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const isMobile = useIsMobile();

  const links: [string, string][] = [
    ['/marketplace', 'Marketplace'],
    ['/create', 'Sell surplus'],
    ['/', 'How it works'],
  ];

  const navLinks: [string, string, string][] = [
    ['/marketplace', 'Marketplace', 'grid'],
    ['/create', 'Sell surplus', 'plus'],
    ['/', 'How it works', 'doc'],
    ['/buyer', 'Buyer dashboard', 'cart'],
    ['/seller', 'Seller workspace', 'upload'],
    ['/register', 'Account & verification', 'shield'],
  ];

  const handleNav = (href: string) => {
    router.push(href);
    setDrawer(false);
    setMenu(false);
  };

  if (isMobile) {
    return (
      <>
        <nav className="nav">
          <div className="wrap" style={{ gap: 12 }}>
            <Link href="/"><Logo size={19} /></Link>
            <div className="spacer" />
            <button className="nav-link" style={{ display: 'flex' }} onClick={() => router.push('/marketplace')}>
              <Icon name="search" size={21} />
            </button>
            <button className="nav-link" style={{ position: 'relative', display: 'flex' }} onClick={() => router.push('/buyer')}>
              <Icon name="heart" size={21} />
              {saved.size > 0 && (
                <span style={{ position: 'absolute', top: -6, right: -7, background: 'var(--accent)', color: 'var(--accent-ink)', fontSize: 9, fontWeight: 700, fontFamily: 'var(--font-mono)', borderRadius: 8, padding: '1px 4px', lineHeight: 1.4 }}>
                  {saved.size}
                </span>
              )}
            </button>
            <button className="nav-link" style={{ display: 'flex' }} onClick={() => setDrawer(true)}>
              <Icon name="menu" size={23} />
            </button>
          </div>
        </nav>
        {drawer && (
          <>
            <div className="drawer-scrim" onClick={() => setDrawer(false)} />
            <div className="drawer right">
              <div className="row" style={{ justifyContent: 'space-between', padding: '16px 18px', borderBottom: '1px solid var(--line)' }}>
                <Logo size={20} onLight />
                <button onClick={() => setDrawer(false)} style={{ display: 'flex', color: 'var(--steel)' }}><Icon name="x" size={22} /></button>
              </div>
              <div className="scroll-y" style={{ flex: 1, padding: '18px' }}>
                <div className="row gap12" style={{ padding: '4px 4px 16px' }}>
                  <div className="avatar avatar-lg">NF</div>
                  <div><div style={{ fontWeight: 700, fontSize: 14.5 }}>Northgate Fulfillment</div><div className="muted" style={{ fontSize: 12.5 }}>Verified · buyer + seller</div></div>
                </div>
                <div className="eyebrow" style={{ margin: '8px 0 10px' }}>I want to</div>
                <div className="role-toggle" style={{ width: '100%', background: 'var(--surface-2)', border: '1px solid var(--line)' }}>
                  {([['buyer', 'Buy'], ['seller', 'Sell']] as [string, string][]).map(([k, l]) => (
                    <button key={k} style={{ flex: 1, color: role === k ? 'var(--accent-ink)' : 'var(--steel)' }} className={role === k ? 'on' : ''} onClick={() => { setRole(k as 'buyer' | 'seller'); handleNav(k === 'seller' ? '/seller' : '/buyer'); }}>{l}</button>
                  ))}
                </div>
                <div className="divider" style={{ margin: '18px 0' }} />
                {navLinks.map(([href, label, ic]) => (
                  <button key={href + label} className="row gap12" style={{ width: '100%', padding: '13px 6px', borderBottom: '1px solid var(--line)', fontSize: 15, fontWeight: 600, color: pathname === href ? 'var(--ink)' : 'var(--ink-soft)' }} onClick={() => handleNav(href)}>
                    <Icon name={ic} size={19} style={{ color: pathname === href ? 'var(--accent-ink)' : 'var(--steel)' }} />{label}
                    {pathname === href && <span className="spacer" style={{ textAlign: 'right' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} /></span>}
                  </button>
                ))}
              </div>
              <div style={{ padding: '14px 18px', borderTop: '1px solid var(--line)' }}>
                <Btn variant="accent" block icon="plus" onClick={() => handleNav('/create')}>List surplus</Btn>
              </div>
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <nav className="nav">
      <div className="wrap">
        <Link href="/"><Logo /></Link>
        <div className="row gap20" style={{ marginLeft: 8 }}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={`nav-link ${pathname === href ? 'on' : ''}`}>{label}</Link>
          ))}
        </div>
        <div className="nav-search">
          <Icon name="search" size={17} />
          <input placeholder="Search C-flute, 32 ECT, sheet stock…" onKeyDown={e => e.key === 'Enter' && router.push('/marketplace')} />
        </div>
        <div className="row gap12">
          <div className="role-toggle">
            {([['buyer', 'Buy'], ['seller', 'Sell']] as [string, string][]).map(([k, l]) => (
              <button key={k} className={role === k ? 'on' : ''} onClick={() => { setRole(k as 'buyer' | 'seller'); router.push(k === 'seller' ? '/seller' : '/buyer'); }}>{l}</button>
            ))}
          </div>
          <button className="nav-link" style={{ position: 'relative', display: 'flex' }} onClick={() => router.push('/buyer')}>
            <Icon name="heart" size={20} />
            {saved.size > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -8, background: 'var(--accent)', color: 'var(--accent-ink)', fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-mono)', borderRadius: 8, padding: '1px 5px', lineHeight: 1.4 }}>
                {saved.size}
              </span>
            )}
          </button>
          <button className="nav-link" style={{ display: 'flex' }}><Icon name="bell" size={20} /></button>
          <div style={{ position: 'relative' }}>
            <button onClick={() => setMenu(!menu)} className="row gap8" style={{ paddingLeft: 4 }}>
              <div className="avatar avatar-sm" style={{ width: 32, height: 32 }}>NF</div>
              <Icon name="chevD" size={14} style={{ color: 'rgba(255,255,255,.6)' }} />
            </button>
            {menu && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 60 }} onClick={() => setMenu(false)} />
                <div className="card" style={{ position: 'absolute', top: 46, right: 0, width: 228, zIndex: 61, padding: 7, boxShadow: 'var(--sh-pop)' }}>
                  <div style={{ padding: '9px 11px' }}>
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>Northgate Fulfillment</div>
                    <div className="muted" style={{ fontSize: 12 }}>Verified · buyer + seller</div>
                  </div>
                  <div className="divider" style={{ margin: '5px 0' }} />
                  {([
                    ['/buyer', 'Buyer dashboard', 'cart'],
                    ['/seller', 'Seller workspace', 'upload'],
                    ['/create', 'New listing', 'plus'],
                    ['/register', 'Account & verification', 'shield'],
                  ] as [string, string, string][]).map(([href, label, ic]) => (
                    <button key={href} className="row gap10" style={{ width: '100%', padding: '9px 11px', borderRadius: 'var(--r-xs)', fontSize: 13.5, fontWeight: 500, color: 'var(--ink)', transition: 'background .15s' }}
                      onClick={() => { setMenu(false); router.push(href); }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                      <Icon name={ic} size={16} style={{ color: 'var(--steel)' }} />{label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
