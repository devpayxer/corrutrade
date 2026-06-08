'use client';

import React from 'react';
import Icon from './Icon';
import { COND, SELLERS } from '@/lib/data';
import type { Listing } from '@/lib/types';

export { default as Icon } from './Icon';

/* ===== Logo ===== */
export function Logo({ size = 22, onLight = false }: { size?: number; onLight?: boolean }) {
  const ink = onLight ? 'var(--ink)' : '#fff';
  return (
    <div className="row gap8" style={{ cursor: 'pointer' }}>
      <svg width={size + 6} height={size + 6} viewBox="0 0 32 32" aria-hidden="true">
        <rect x="1.5" y="1.5" width="29" height="29" rx="5" fill="var(--accent)" />
        <path d="M6 20.5c0-1.2.9-2 2-2.5 1.6 1 3 1.6 4.5 1.6 1.4 0 2.3-.6 2.3-1.6 0-2.7-8.3-1.2-8.3-6.6 0-2.6 2.2-4.4 5.6-4.4 1.7 0 3.2.4 4.4 1.1v3.2c-1.4-.9-2.8-1.4-4.2-1.4-1.3 0-2.1.5-2.1 1.4 0 2.5 8.4 1 8.4 6.6 0 2.8-2.4 4.6-6 4.6" fill="none" />
        <g stroke="var(--accent-ink)" strokeWidth="2" strokeLinecap="round">
          <path d="M9 11.5c0 4 0 5 0 9" />
          <path d="M13 9.5c2-.6 4-.6 6 0" />
          <path d="M13 22.5c2 .6 4 .6 6 0" />
          <path d="M22 12.5c0 3 0 4 0 7" opacity=".55" />
          <path d="M24.5 13c0 2.6 0 3.4 0 6" opacity=".3" />
        </g>
      </svg>
      <span className="disp" style={{ fontWeight: 800, fontSize: size * 0.82, letterSpacing: '-.02em', color: ink }}>
        Corru<span style={{ color: 'var(--accent)' }}>trade</span>
      </span>
    </div>
  );
}

/* ===== Button ===== */
interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'accent' | 'ink' | 'ghost' | 'soft';
  size?: 'sm' | 'lg';
  icon?: string;
  iconR?: string;
  block?: boolean;
}
export function Btn({ variant = 'ghost', size, icon, iconR, children, className = '', block, disabled, ...rest }: BtnProps) {
  const cls = ['btn', `btn-${variant}`, size ? `btn-${size}` : '', block ? 'btn-block' : '', !children ? 'btn-icon' : '', className].filter(Boolean).join(' ');
  return (
    <button className={cls} disabled={disabled} {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 15 : 17} />}
      {children}
      {iconR && <Icon name={iconR} size={size === 'sm' ? 15 : 17} />}
    </button>
  );
}

/* ===== CondBadge ===== */
export function CondBadge({ cond, size }: { cond: string; size?: 'lg' }) {
  const c = COND[cond];
  if (!c) return null;
  return (
    <span className={`badge ${c.cls}`} style={size === 'lg' ? { fontSize: 12, padding: '4px 10px' } : undefined}>
      <span className="dot" />{c.label}
    </span>
  );
}

/* ===== Stars ===== */
export function Stars({ value, size = 13 }: { value: number; size?: number }) {
  return (
    <span className="row gap4 mono" style={{ fontSize: 12.5, fontWeight: 600 }}>
      <Icon name="star_f" size={size} fill style={{ color: 'var(--accent)' }} />
      {value.toFixed(1)}
    </span>
  );
}

/* ===== FluteThumb ===== */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

export function FluteThumb({ listing, className = '', style, children, onClick }: {
  listing?: { color?: string };
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  const kraft = listing?.color || '#C58A4E';
  return (
    <div
      className={`flute ${className}`}
      style={{ '--kraft': kraft, '--kraft-deep': shade(kraft, -28), '--kraft-soft': shade(kraft, 46), ...style } as React.CSSProperties}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

/* ===== SellerChip ===== */
export function SellerChip({ id, showRating = true }: { id: string; showRating?: boolean }) {
  const s = SELLERS[id];
  if (!s) return null;
  const initials = s.name.split(' ').slice(0, 2).map(w => w[0]).join('');
  return (
    <div className="row gap8">
      <div className={`avatar avatar-sm ${s.kraft ? 'avatar-kraft' : 'avatar-steel'}`}>{initials}</div>
      <div className="col" style={{ gap: 1 }}>
        <div className="row gap6" style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.1 }}>
          {s.name}
          {s.verified && <Icon name="shieldCheck" size={13} style={{ color: 'var(--ok)' }} />}
        </div>
        {showRating && (
          <div className="row gap8" style={{ fontSize: 11, color: 'var(--steel)' }}>
            <Stars value={s.rating} size={11} />
            <span>·</span><span>{s.loc}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Field ===== */
export function Field({ label, hint, children, style }: {
  label?: string;
  hint?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className="field" style={style}>
      {label && <label>{label}</label>}
      {children}
      {hint && <span className="hint">{hint}</span>}
    </div>
  );
}

/* ===== Check ===== */
export function Check({ checked, onChange, children }: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={e => onChange?.(e.target.checked)} />
      <span className="box"><Icon name="check" size={13} stroke={3} /></span>
      <span>{children}</span>
    </label>
  );
}

/* ===== StatusBadge ===== */
export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Delivered': 'badge-ok', 'In transit': 'badge-overrun', 'Processing': 'badge-seconds',
    'Awaiting pickup': 'badge-returns', 'Active': 'badge-ok', 'Draft': 'badge-surplus',
    'Sold out': 'badge-surplus', 'Countered': 'badge-seconds', 'Accepted': 'badge-ok', 'Open': 'badge-overrun'
  };
  return <span className={`badge ${map[status] || 'badge-surplus'}`}><span className="dot" />{status}</span>;
}

/* ===== StatCard ===== */
export function StatCard({ k, v, d, delta }: { k: string; v: string; d?: string; delta?: 'up' | 'down' | '' }) {
  return (
    <div className="card card-pad stat">
      <span className="k">{k}</span>
      <span className="v">{v}</span>
      {d && (
        <span className={`d ${delta === 'up' ? 'delta-up' : delta === 'down' ? 'delta-down' : ''}`}>
          {delta && <Icon name="trend" size={13} style={{ display: 'inline', verticalAlign: -2, marginRight: 3, transform: delta === 'down' ? 'scaleY(-1)' : 'none' }} />}
          {d}
        </span>
      )}
    </div>
  );
}
