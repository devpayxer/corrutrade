export type Condition = 'overrun' | 'returns' | 'seconds' | 'offcuts' | 'surplus';
export type Flute = 'A' | 'B' | 'C' | 'E' | 'F' | 'BC' | 'AC';
export type PriceType = 'fixed' | 'rfq';
export type Role = 'buyer' | 'seller';
export type OrderStatus = 'Processing' | 'Awaiting pickup' | 'In transit' | 'Delivered';
export type RFQStatus = 'Open' | 'Countered' | 'Accepted';

export interface Seller {
  id: string;
  name: string;
  loc: string;
  rating: number;
  deals: number;
  verified: boolean;
  since: number;
  kraft: boolean;
}

export interface Listing {
  id: string;
  title: string;
  cond: Condition;
  flute: Flute;
  wall: string;
  ect: string;
  burst: string;
  dimL: number;
  dimW: number;
  dimH: number;
  gsm: number;
  printed: boolean;
  printDesc: string;
  qty: number;
  unit: string;
  pallets: number;
  moq: number;
  price: number;
  priceType: PriceType;
  seller: string;
  city: string;
  state: string;
  posted: string;
  featured: boolean;
  color: string;
  saved: boolean;
  notes: string;
}

export interface Order {
  id: string;
  listing: string;
  title: string;
  buyer: string;
  seller: string;
  qty: number;
  unit: string;
  total: number;
  status: OrderStatus;
  date: string;
  eta: string;
  freight: string;
  track: string;
}

export interface RFQMessage {
  who: 'buyer' | 'seller';
  name: string;
  t: string;
  msg: string;
}

export interface RFQ {
  id: string;
  listing: string;
  title: string;
  buyer: string;
  seller: string;
  qty: number;
  unit: string;
  status: RFQStatus;
  asked: number;
  offered: number;
  counter: number | null;
  freightAsk: string;
  thread: RFQMessage[];
}

export interface Category {
  key: string;
  label: string;
  count: number;
  icon: string;
}

export interface CondInfo {
  key: string;
  label: string;
  cls: string;
}
