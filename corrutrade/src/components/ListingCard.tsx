'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { FluteThumb, CondBadge, Stars, Btn, Icon } from './ui';
import { SELLERS, money } from '@/lib/data';
import { useApp } from '@/contexts/AppContext';
import type { Listing } from '@/lib/types';

export default function ListingCard({ listing: l }: { listing: Listing }) {
  const { saved, toggleSave } = useApp();
  const router = useRouter();
  const isSaved = saved.has(l.id);
  const s = SELLERS[l.seller];

  return (
    <div className="listing" onClick={() => router.push(`/product/${l.id}`)}>
      <FluteThumb listing={l} className="listing-thumb">
        <div className="badge-row"><CondBadge cond={l.cond} /></div>
        <button className={`save ${isSaved ? 'on' : ''}`} onClick={e => { e.stopPropagation(); toggleSave(l.id); }}>
          <Icon name="heart" size={16} fill={isSaved} />
        </button>
        <span className="stamp">{l.flute}-Flute</span>
      </FluteThumb>
      <div className="listing-body">
        <div className="listing-title">{l.title}</div>
        <div className="listing-specs">
          <span className="listing-spec">{l.ect !== '—' ? l.ect : l.wall}</span>
          {l.dimH > 0
            ? <span className="listing-spec">{l.dimL}×{l.dimW}×{l.dimH}"</span>
            : <span className="listing-spec">{l.dimL}×{l.dimW}"</span>}
          <span className="listing-spec">{l.printed ? 'Printed' : 'Plain'}</span>
        </div>
        <div className="seller-line">
          <Icon name="pin" size={13} /> {l.city}, {l.state}
          <span style={{ margin: '0 2px' }}>·</span>
          <Stars value={s.rating} size={11} />
        </div>
        <div className="listing-foot">
          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--steel)' }}>{Number(l.qty).toLocaleString()} {l.unit} · MOQ {Number(l.moq).toLocaleString()}</div>
            <div className="price" style={{ marginTop: 2 }}>
              <span className="amt">{money(l.price)}</span>
              <span className="per">/{l.unit.replace(/s$/, '')}</span>
            </div>
          </div>
          {l.priceType === 'rfq'
            ? <span className="badge" style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)', borderColor: 'transparent' }}>Quote</span>
            : <Btn variant="soft" size="sm" icon="cart" onClick={e => { e.stopPropagation(); router.push(`/product/${l.id}`); }} />}
        </div>
      </div>
    </div>
  );
}
