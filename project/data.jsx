/* ============================================================
   CORRUTRADE — mock data
   ============================================================ */

const COND = {
  overrun:  { key:'overrun',  label:'Overrun',     cls:'badge-overrun' },
  returns:  { key:'returns',  label:'Returns',     cls:'badge-returns' },
  seconds:  { key:'seconds',  label:'Seconds',     cls:'badge-seconds' },
  offcuts:  { key:'offcuts',  label:'Off-cuts',    cls:'badge-offcuts' },
  surplus:  { key:'surplus',  label:'New Surplus', cls:'badge-surplus' },
};

const SELLERS = {
  midwest:  { id:'midwest',  name:'Midwest Carton Co.',     loc:'Columbus, OH',     rating:4.9, deals:312, verified:true,  since:2019, kraft:false },
  pacrim:   { id:'pacrim',   name:'PacRim Packaging',       loc:'Tacoma, WA',       rating:4.7, deals:188, verified:true,  since:2020, kraft:true },
  atlas:    { id:'atlas',    name:'Atlas Box & Crating',    loc:'Newark, NJ',       rating:4.8, deals:447, verified:true,  since:2017, kraft:false },
  lonestar: { id:'lonestar', name:'Lone Star Corrugated',   loc:'Fort Worth, TX',   rating:4.6, deals:96,  verified:true,  since:2021, kraft:true },
  greenfib: { id:'greenfib', name:'GreenFiber Mills',       loc:'Asheville, NC',    rating:5.0, deals:54,  verified:true,  since:2022, kraft:false },
  delta:    { id:'delta',    name:'Delta Sheet Plant',      loc:'Memphis, TN',      rating:4.5, deals:131, verified:false, since:2023, kraft:true },
};

// product image placeholder palettes (kraft variants drawn via .flute)
const LISTINGS = [
  {
    id:'L-4821', title:'32 ECT C-Flute RSC Boxes — 12×10×8"',
    cond:'overrun', flute:'C', wall:'Single Wall', ect:'32 ECT', burst:'200#',
    dimL:12, dimW:10, dimH:8, gsm:186, printed:false, printDesc:'Plain kraft, unprinted',
    qty:4200, unit:'boxes', pallets:6, moq:500,
    price:0.42, priceType:'fixed', seller:'midwest', city:'Columbus', state:'OH',
    posted:'2d ago', featured:true, color:'#C58A4E', saved:false,
    notes:'Overrun from a completed run. Stored indoors, dry. Flat-packed on stretch-wrapped pallets.'
  },
  {
    id:'L-4790', title:'Single Wall B-Flute Sheets — 40×60"',
    cond:'overrun', flute:'B', wall:'Single Wall', ect:'29 ECT', burst:'175#',
    dimL:40, dimW:60, dimH:0, gsm:165, printed:false, printDesc:'Plain kraft',
    qty:8800, unit:'sheets', pallets:11, moq:1000,
    price:0.61, priceType:'fixed', seller:'pacrim', city:'Tacoma', state:'WA',
    posted:'4h ago', featured:true, color:'#B07D45', saved:true,
    notes:'Sheet stock, square-cut. Consistent caliper. Ideal for converting or pad stock.'
  },
  {
    id:'L-4773', title:'Misprint Mailer Boxes — Branded (seconds)',
    cond:'seconds', flute:'E', wall:'Single Wall', ect:'26 ECT', burst:'—',
    dimL:9, dimW:6, dimH:3, gsm:140, printed:true, printDesc:'2-color flexo, "ACME" logo — registration drift',
    qty:1500, unit:'boxes', pallets:2, moq:100,
    price:0.18, priceType:'fixed', seller:'atlas', city:'Newark', state:'NJ',
    posted:'1d ago', featured:false, color:'#A86C3E', saved:false,
    notes:'Print registration out of tolerance for original buyer. Structurally perfect. Great for internal use or re-branding labels.'
  },
  {
    id:'L-4751', title:'Double Wall BC-Flute Pallet Boxes — 48×40×36"',
    cond:'surplus', flute:'BC', wall:'Double Wall', ect:'48 ECT', burst:'350#',
    dimL:48, dimW:40, dimH:36, gsm:0, printed:false, printDesc:'Plain',
    qty:340, unit:'boxes', pallets:4, moq:40,
    price:8.90, priceType:'rfq', seller:'lonestar', city:'Fort Worth', state:'TX',
    posted:'3d ago', featured:true, color:'#9C6533', saved:false,
    notes:'Heavy-duty bulk containers. Surplus from cancelled order. Never used.'
  },
  {
    id:'L-4744', title:'Customer-Return RSC Cases — Assorted 16×12×12"',
    cond:'returns', flute:'C', wall:'Single Wall', ect:'32 ECT', burst:'200#',
    dimL:16, dimW:12, dimH:12, gsm:186, printed:false, printDesc:'Plain',
    qty:2600, unit:'boxes', pallets:5, moq:250,
    price:0.29, priceType:'fixed', seller:'atlas', city:'Newark', state:'NJ',
    posted:'6h ago', featured:false, color:'#C58A4E', saved:false,
    notes:'Unused returns from a distributor de-stock. Minor edge scuffing on outer cartons of each bundle.'
  },
  {
    id:'L-4733', title:'E-Flute Litho-Laminate Off-cuts — Mixed',
    cond:'offcuts', flute:'E', wall:'Single Wall', ect:'—', burst:'—',
    dimL:24, dimW:18, dimH:0, gsm:0, printed:true, printDesc:'Litho-laminated, high-gloss, mixed art',
    qty:5200, unit:'sheets', pallets:3, moq:500,
    price:0.09, priceType:'fixed', seller:'greenfib', city:'Asheville', state:'NC',
    posted:'5d ago', featured:false, color:'#BE8A52', saved:true,
    notes:'Trim off-cuts from die-cutting. Excellent for crafts, prototyping, protective pads. Sold by weight-equivalent.'
  },
  {
    id:'L-4719', title:'42 ECT Triple Wall Crating Sheets — 48×96"',
    cond:'surplus', flute:'AC', wall:'Triple Wall', ect:'67 ECT', burst:'—',
    dimL:48, dimW:96, dimH:0, gsm:0, printed:false, printDesc:'Plain',
    qty:620, unit:'sheets', pallets:5, moq:50,
    price:4.25, priceType:'rfq', seller:'delta', city:'Memphis', state:'TN',
    posted:'1w ago', featured:false, color:'#8F5E30', saved:false,
    notes:'Industrial crating-grade board. Surplus inventory. Forklift loading available.'
  },
  {
    id:'L-4702', title:'B-Flute Die-Cut Trays — Food-grade (overrun)',
    cond:'overrun', flute:'B', wall:'Single Wall', ect:'29 ECT', burst:'175#',
    dimL:14, dimW:10, dimH:2, gsm:165, printed:true, printDesc:'1-color, food-safe inks',
    qty:9400, unit:'units', pallets:7, moq:1000,
    price:0.14, priceType:'fixed', seller:'midwest', city:'Columbus', state:'OH',
    posted:'2d ago', featured:false, color:'#C8965A', saved:false,
    notes:'Produce / bakery trays. Overrun, food-grade certified stock. Nested on pallets.'
  },
  {
    id:'L-4688', title:'Heavy Returns — Wardrobe Moving Boxes 24×21×46"',
    cond:'returns', flute:'BC', wall:'Double Wall', ect:'44 ECT', burst:'275#',
    dimL:24, dimW:21, dimH:46, gsm:0, printed:true, printDesc:'1-color, generic "MOVING" print',
    qty:880, unit:'boxes', pallets:6, moq:60,
    price:1.95, priceType:'fixed', seller:'lonestar', city:'Fort Worth', state:'TX',
    posted:'3d ago', featured:false, color:'#B07D45', saved:false,
    notes:'Returned from a logistics customer. Flat, unassembled. Hang-bar not included.'
  },
  {
    id:'L-4671', title:'C-Flute Sheet Stock — Recycled 100% PCW',
    cond:'surplus', flute:'C', wall:'Single Wall', ect:'32 ECT', burst:'200#',
    dimL:50, dimW:72, dimH:0, gsm:200, printed:false, printDesc:'Plain, recycled liner',
    qty:14000, unit:'sheets', pallets:16, moq:2000,
    price:0.55, priceType:'rfq', seller:'greenfib', city:'Asheville', state:'NC',
    posted:'4d ago', featured:true, color:'#A87B48', saved:false,
    notes:'100% post-consumer waste liner & medium. FSC certified. Mill-direct surplus.'
  },
  {
    id:'L-4655', title:'E-Flute Retail Shippers — Misprint Seconds',
    cond:'seconds', flute:'E', wall:'Single Wall', ect:'26 ECT', burst:'—',
    dimL:11, dimW:8, dimH:4, gsm:140, printed:true, printDesc:'4-color, color shift on panel 2',
    qty:3200, unit:'boxes', pallets:3, moq:300,
    price:0.21, priceType:'fixed', seller:'pacrim', city:'Tacoma', state:'WA',
    posted:'6d ago', featured:false, color:'#C58A4E', saved:false,
    notes:'Color drift outside brand spec. Sound structure. Sold as-is, seconds grade.'
  },
  {
    id:'L-4640', title:'A-Flute Pads & Layer Sheets — 40×48"',
    cond:'offcuts', flute:'A', wall:'Single Wall', ect:'—', burst:'—',
    dimL:40, dimW:48, dimH:0, gsm:0, printed:false, printDesc:'Plain',
    qty:6800, unit:'pads', pallets:4, moq:500,
    price:0.16, priceType:'fixed', seller:'delta', city:'Memphis', state:'TN',
    posted:'1w ago', featured:false, color:'#9C6533', saved:false,
    notes:'Pallet layer pads / tier sheets. Slightly oversized off-cuts, square. Great cushioning stock.'
  },
];

// orders (buyer + seller share this set, filtered by perspective)
const ORDERS = [
  { id:'PO-22841', listing:'L-4790', title:'Single Wall B-Flute Sheets — 40×60"', buyer:'Northgate Fulfillment', seller:'pacrim', qty:3000, unit:'sheets', total:1830, status:'In transit', date:'Jun 3', eta:'Jun 9', freight:'LTL · 2 pallets', track:'1Z9W84...' },
  { id:'PO-22788', listing:'L-4821', title:'32 ECT C-Flute RSC Boxes — 12×10×8"', buyer:'Bayside Goods', seller:'midwest', qty:2000, unit:'boxes', total:840, status:'Processing', date:'Jun 5', eta:'Jun 11', freight:'LTL · 3 pallets', track:'—' },
  { id:'PO-22754', listing:'L-4744', title:'Customer-Return RSC Cases — 16×12×12"', buyer:'Northgate Fulfillment', seller:'atlas', qty:1000, unit:'boxes', total:290, status:'Delivered', date:'May 28', eta:'Jun 2', freight:'LTL · 2 pallets', track:'1Z771...' },
  { id:'PO-22710', listing:'L-4702', title:'B-Flute Die-Cut Trays — Food-grade', buyer:'Sunrise Bakery Group', seller:'midwest', qty:5000, unit:'units', total:700, status:'Delivered', date:'May 24', eta:'May 30', freight:'LTL · 4 pallets', track:'1Z330...' },
  { id:'PO-22690', listing:'L-4671', title:'C-Flute Sheet Stock — Recycled 100% PCW', buyer:'EcoPack Solutions', seller:'greenfib', qty:6000, unit:'sheets', total:3300, status:'Awaiting pickup', date:'Jun 6', eta:'Jun 12', freight:'FTL · 7 pallets', track:'—' },
];

// RFQ / quote threads
const RFQS = [
  {
    id:'RFQ-1180', listing:'L-4751', title:'Double Wall BC-Flute Pallet Boxes — 48×40×36"',
    buyer:'Cascade Industrial', seller:'lonestar', qty:200, unit:'boxes', status:'Countered',
    asked:8.90, offered:7.50, counter:8.20, freightAsk:'Buyer arranges pickup',
    thread:[
      { who:'buyer', name:'Cascade Industrial', t:'2 days ago', msg:'Interested in your full lot of 200. Can you do $7.50/unit if we pick up within the week?' },
      { who:'seller', name:'Lone Star Corrugated', t:'1 day ago', msg:'We can come down to $8.20/unit for the full lot, pickup by Friday. These are unused, cancelled-order stock.' },
      { who:'buyer', name:'Cascade Industrial', t:'4 hours ago', msg:'Appreciate it. Can you split into two pickups? Half this week, half next.' },
    ]
  },
  {
    id:'RFQ-1174', listing:'L-4671', title:'C-Flute Sheet Stock — Recycled 100% PCW',
    buyer:'EcoPack Solutions', seller:'greenfib', qty:6000, unit:'sheets', status:'Accepted',
    asked:0.55, offered:0.55, counter:0.55, freightAsk:'Seller arranges FTL',
    thread:[
      { who:'buyer', name:'EcoPack Solutions', t:'5 days ago', msg:'Need 6,000 sheets for a recurring order. FSC cert copy please.' },
      { who:'seller', name:'GreenFiber Mills', t:'5 days ago', msg:'Cert attached. $0.55/sheet holds at this volume. FTL freight quoted separately.' },
      { who:'buyer', name:'EcoPack Solutions', t:'4 days ago', msg:'Accepted. Converting to PO now.' },
    ]
  },
  {
    id:'RFQ-1169', listing:'L-4719', title:'42 ECT Triple Wall Crating Sheets — 48×96"',
    buyer:'Harbor Freight Crating', seller:'delta', qty:300, unit:'sheets', status:'Open',
    asked:4.25, offered:3.80, counter:null, freightAsk:'Quote freight to 33101',
    thread:[
      { who:'buyer', name:'Harbor Freight Crating', t:'6 hours ago', msg:'Can you hold 300 sheets at $3.80? Need a freight quote to Miami 33101.' },
    ]
  },
];

const CATEGORIES = [
  { key:'rsc', label:'RSC Boxes', count:148, icon:'box' },
  { key:'sheets', label:'Sheet Stock', count:96, icon:'sheet' },
  { key:'diecut', label:'Die-Cut / Mailers', count:74, icon:'mailer' },
  { key:'pallet', label:'Pallet & Bulk', count:41, icon:'pallet' },
  { key:'pads', label:'Pads & Layer Sheets', count:38, icon:'pad' },
  { key:'specialty', label:'Specialty / Litho', count:29, icon:'star' },
];

const FLUTES = ['A','B','C','E','F','BC','AC'];
const CONDITIONS = ['overrun','returns','seconds','offcuts','surplus'];

function listingById(id){ return LISTINGS.find(l=>l.id===id); }
function sellerOf(l){ return SELLERS[typeof l==='string'?l:l.seller]; }
function condOf(l){ return COND[typeof l==='string'?l:l.cond]; }
function money(n){ return '$'+Number(n).toLocaleString('en-US',{minimumFractionDigits: n<10?2:0, maximumFractionDigits:2}); }
function fmtQty(l){ return Number(l.qty).toLocaleString('en-US')+' '+l.unit; }

Object.assign(window, {
  COND, SELLERS, LISTINGS, ORDERS, RFQS, CATEGORIES, FLUTES, CONDITIONS,
  listingById, sellerOf, condOf, money, fmtQty
});
