'use client';

import React from 'react';

const ICONS: Record<string, string> = {
  search:'M11 4a7 7 0 1 0 4.2 12.6l4.1 4.1 1.4-1.4-4.1-4.1A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
  box:'M12 2 3 6.5v11L12 22l9-4.5v-11L12 2Zm0 2.2 6.2 3.1L12 10.4 5.8 7.3 12 4.2ZM5 9.1l6 3v7.3l-6-3V9.1Zm14 0v7.3l-6 3v-7.3l6-3Z',
  sheet:'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 3v12h12V6H6Zm2 2h8v2H8V8Zm0 4h8v2H8v-2Z',
  mailer:'M3 7l9-4 9 4v2l-9 4-9-4V7Zm0 5 9 4 9-4v6l-9 4-9-4v-6Z',
  pallet:'M3 14h18v2H3v-2Zm0 4h4v2H3v-2Zm7 0h4v2h-4v-2Zm7 0h4v2h-4v-2ZM5 5h14v7h-2V7H7v5H5V5Z',
  pad:'M4 5h16v3H4V5Zm0 5.5h16v3H4v-3ZM4 16h16v3H4v-3Z',
  star:'M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8 2.9-6Z',
  heart:'M12 21s-7.5-4.7-10-9.2C.4 8.6 1.6 5 5 5c2 0 3 1.2 3.8 2.3C9.5 6.2 10.5 5 12.5 5 16 5 17 8.6 15.5 11.8 13 16.3 12 21 12 21Z',
  chevR:'M9 5l7 7-7 7',
  chevD:'M5 9l7 7 7-7',
  chevL:'M15 5l-7 7 7 7',
  arrowR:'M5 12h14M13 6l6 6-6 6',
  check:'M5 12l5 5L20 6',
  plus:'M12 5v14M5 12h14',
  filter:'M3 5h18M6 12h12M10 19h4',
  pin:'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z',
  truck:'M3 6h11v9H3V6Zm11 3h4l3 3v3h-7V9ZM7 18.5A1.5 1.5 0 1 0 7 15.5a1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  shield:'M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3Zm0 2.2L6 6.4V11c0 3.7 2.4 6.5 6 8.6 3.6-2.1 6-4.9 6-8.6V6.4l-6-2.2Z',
  shieldCheck:'M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3Zm-1 12.5 5-5L14.6 8 11 11.6 9.4 10 8 11.5l3 3Z',
  bolt:'M13 2 4 14h6l-1 8 9-12h-6l1-8Z',
  tag:'M11 2 21 12l-9 9L2 11V4a2 2 0 0 1 2-2h7ZM7 6.5A1.5 1.5 0 1 0 7 9.5 1.5 1.5 0 0 0 7 6.5Z',
  doc:'M6 2h8l4 4v16H6V2Zm7 1.5V7h3.5L13 3.5ZM8 12h8v1.6H8V12Zm0 3.5h8v1.6H8v-1.6Z',
  user:'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5Z',
  bell:'M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Zm0 19a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Z',
  cart:'M3 4h2l2.4 12.2A2 2 0 0 0 9.36 18H18a2 2 0 0 0 1.96-1.6L21.5 8H7M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  chat:'M4 4h16v12H8l-4 4V4Z',
  grid:'M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z',
  list:'M8 5h13M8 12h13M8 19h13M3.5 5h.01M3.5 12h.01M3.5 19h.01',
  trend:'M3 17l6-6 4 4 7-7M21 8v5M21 8h-5',
  clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm1 4v5l3.5 2.1-.8 1.3L11 13V7h2Z',
  edit:'M4 16.5 14.5 6 18 9.5 7.5 20H4v-3.5ZM16 4.5 17.5 3 21 6.5 19.5 8 16 4.5Z',
  trash:'M5 6h14M9 6V4h6v2m-7 0v13h8V6M10 9v8M14 9v8',
  upload:'M12 3v12M7 8l5-5 5 5M5 21h14',
  x:'M5 5l14 14M19 5 5 19',
  recycle:'M7 7l2-3.5 3 5M17 11l2 3.5h-6M9 17l-2 3.5h7l-1.8-3.5M12 6.5 9 7l1-3.4M19.5 14l-1 3.4-3-1.5M6.5 13l-1.5 3 3.4.9',
  scale:'M12 3v3m0 0L5 9m7-3 7 3M5 9l-3 6h6L5 9Zm14 0-3 6h6l-3-6ZM9 20h6',
  star_f:'M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8 2.9-6Z',
  menu:'M3 6h18M3 12h18M3 18h18',
  building:'M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M15 9h4a1 1 0 0 1 1 1v11M7 7h2M7 11h2M7 15h2M18 13h.01M18 17h.01',
  layers:'M12 3 2 8l10 5 10-5-10-5Zm0 11L2 9m10 5 10-5M2 14l10 5 10-5',
  gear:'M19.4 13a7.8 7.8 0 0 0 0-2l2-1.5-2-3.5-2.4 1a7.6 7.6 0 0 0-1.7-1l-.4-2.5h-4l-.4 2.5a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.5L4.6 11a7.8 7.8 0 0 0 0 2l-2 1.5 2 3.5 2.4-1c.5.4 1.1.8 1.7 1l.4 2.5h4l.4-2.5c.6-.2 1.2-.6 1.7-1l2.4 1 2-3.5-2-1.5ZM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z',
  key:'M14 7a4 4 0 1 0-3.5 6.9L9 15.5V18H6.5L4 20.5 2 18.5l7.1-7.1A4 4 0 0 1 14 7Zm1.5 2.5h.01',
};

interface IconProps {
  name: string;
  size?: number;
  stroke?: number;
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export default function Icon({ name, size = 18, stroke = 1.8, fill = false, style, className }: IconProps) {
  const d = ICONS[name];
  if (!d) return null;
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke={fill ? 'none' : 'currentColor'}
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={style} className={className} aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
