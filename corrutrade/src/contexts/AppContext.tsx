'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { LISTINGS } from '@/lib/data';
import type { Role } from '@/lib/types';

interface CartItem { id: string; qty: number; }

interface AppContextValue {
  saved: Set<string>;
  cart: CartItem[];
  role: Role;
  toast: string | null;
  setRole: (r: Role) => void;
  toggleSave: (id: string) => void;
  addToCart: (id: string, qty: number) => void;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<Set<string>>(() => new Set(LISTINGS.filter(l => l.saved).map(l => l.id)));
  const [cart, setCart] = useState<CartItem[]>([]);
  const [role, setRole] = useState<Role>('buyer');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const toggleSave = useCallback((id: string) => {
    setSaved(s => {
      const n = new Set(s);
      if (n.has(id)) { n.delete(id); }
      else { n.add(id); showToast('Saved to your lots'); }
      return n;
    });
  }, [showToast]);

  const addToCart = useCallback((id: string, qty: number) => {
    setCart([{ id, qty }]);
  }, []);

  return (
    <AppContext.Provider value={{ saved, cart, role, toast, setRole, toggleSave, addToCart, showToast }}>
      {children}
      {toast && (
        <div className="toast">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)' }}>
            <path d="M5 12l5 5L20 6" />
          </svg>
          {toast}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
