/* ============================================================
   CORRUTRADE ADMIN — mock data
   ============================================================ */

// ---- Members / businesses (buyers + sellers) ----
const MEMBERS = [
  { id:'B-1043', name:'Midwest Carton Co.', type:'Box plant / converter', role:'seller', loc:'Columbus, OH', status:'active', verified:true, deals:312, gmv:184200, joined:'Mar 2019', contact:'Dana Whitfield', email:'dana@midwestcarton.com', ein:'31-2284417', permit:'OH-RST-0099821', flags:0 },
  { id:'B-1088', name:'Northgate Fulfillment', type:'End user / brand', role:'buyer', loc:'Chicago, IL', status:'active', verified:true, deals:64, gmv:51600, joined:'Jan 2021', contact:'Marcus Lee', email:'m.lee@northgate.co', ein:'36-4471902', permit:'IL-9921-RS', flags:0 },
  { id:'B-1102', name:'Atlas Box & Crating', type:'Box plant / converter', role:'both', loc:'Newark, NJ', status:'active', verified:true, deals:447, gmv:266100, joined:'Aug 2017', contact:'Priya Nair', email:'priya@atlasbox.com', ein:'22-7781204', permit:'NJ-RT-44012', flags:0 },
  { id:'B-1156', name:'PacRim Packaging', type:'Sheet plant', role:'seller', loc:'Tacoma, WA', status:'active', verified:true, deals:188, gmv:118800, joined:'Feb 2020', contact:'Glen Sato', email:'glen@pacrimpkg.com', ein:'91-2204418', permit:'WA-RES-77120', flags:1 },
  { id:'B-1189', name:'EcoPack Solutions', type:'Distributor / broker', role:'buyer', loc:'Atlanta, GA', status:'active', verified:true, deals:41, gmv:33000, joined:'May 2022', contact:'Rosa Iglesias', email:'rosa@ecopack.io', ein:'58-2218890', permit:'GA-9087-RST', flags:0 },
  { id:'B-1204', name:'Lone Star Corrugated', type:'Box plant / converter', role:'seller', loc:'Fort Worth, TX', status:'active', verified:true, deals:96, gmv:60900, joined:'Jul 2021', contact:'Cody Ramsey', email:'cody@lonestarcorr.com', ein:'74-3390021', permit:'TX-RST-220194', flags:0 },
  { id:'B-1241', name:'GreenFiber Mills', type:'Recycler', role:'seller', loc:'Asheville, NC', status:'active', verified:true, deals:54, gmv:39600, joined:'Sep 2022', contact:'Tom Beck', email:'tom@greenfibermills.com', ein:'56-1129044', permit:'NC-RES-33019', flags:0 },
  { id:'B-1290', name:'Cascade Industrial', type:'End user / brand', role:'buyer', loc:'Portland, OR', status:'active', verified:true, deals:28, gmv:22400, joined:'Nov 2023', contact:'Iris Holt', email:'iris@cascadeind.com', ein:'93-4410028', permit:'OR-RST-7781', flags:0 },
  { id:'B-1312', name:'Delta Sheet Plant', type:'Sheet plant', role:'seller', loc:'Memphis, TN', status:'pending', verified:false, deals:0, gmv:0, joined:'Jun 2026', contact:'Will Hartley', email:'will@deltasheet.com', ein:'62-7741123', permit:'TN-RST-90021', flags:0 },
  { id:'B-1318', name:'Sunrise Bakery Group', type:'End user / brand', role:'buyer', loc:'Sacramento, CA', status:'active', verified:true, deals:19, gmv:13300, joined:'Apr 2024', contact:'Nina Park', email:'nina@sunrisebakery.com', ein:'94-2218845', permit:'CA-RST-552190', flags:0 },
  { id:'B-1330', name:'Harbor Freight Crating', type:'Distributor / broker', role:'both', loc:'Miami, FL', status:'active', verified:true, deals:73, gmv:58400, joined:'Oct 2022', contact:'Luis Vega', email:'luis@harborcrating.com', ein:'65-3390217', permit:'FL-RST-118820', flags:0 },
  { id:'B-1351', name:'BoxBarn Liquidators', type:'Distributor / broker', role:'both', loc:'Phoenix, AZ', status:'suspended', verified:true, deals:11, gmv:7200, joined:'Feb 2025', contact:'Hank Doyle', email:'hank@boxbarn.net', ein:'86-1120934', permit:'AZ-RST-44190', flags:3 },
];

// ---- Verification queue ----
const VERIF_QUEUE = [
  { id:'V-2041', member:'Delta Sheet Plant', type:'Sheet plant', loc:'Memphis, TN', submitted:'2 hrs ago', ein:'62-7741123', permit:'TN-RST-90021', docs:['W-9.pdf','Resale-cert.pdf'], risk:'low', wants:'sell', contact:'Will Hartley', email:'will@deltasheet.com', einMatch:true, permitMatch:true },
  { id:'V-2038', member:'Kestrel Mailing Co.', type:'Box plant / converter', loc:'Denver, CO', submitted:'5 hrs ago', ein:'84-2290117', permit:'CO-RST-77120', docs:['Business-license.pdf'], risk:'medium', wants:'both', contact:'Amy Cho', email:'amy@kestrelmail.com', einMatch:true, permitMatch:false },
  { id:'V-2035', member:'Reliant Repack LLC', type:'Distributor / broker', loc:'Columbus, OH', submitted:'1 day ago', ein:'31-9982041', permit:'—', docs:['W-9.pdf'], risk:'high', wants:'buy', contact:'Dell Pruitt', email:'dell@reliantrepack.com', einMatch:false, permitMatch:false },
  { id:'V-2031', member:'Coastal Carton Outlet', type:'Box plant / converter', loc:'Charleston, SC', submitted:'1 day ago', ein:'57-4410028', permit:'SC-RES-22019', docs:['W-9.pdf','Resale-cert.pdf','License.pdf'], risk:'low', wants:'sell', contact:'Renee Ash', email:'renee@coastalcarton.com', einMatch:true, permitMatch:true },
  { id:'V-2028', member:'Pallet & Pad Supply', type:'Sheet plant', loc:'Indianapolis, IN', submitted:'2 days ago', ein:'35-2284410', permit:'IN-RST-55021', docs:['Resale-cert.pdf'], risk:'low', wants:'both', contact:'Owen Frye', email:'owen@palletpad.com', einMatch:true, permitMatch:true },
];

// ---- Listing moderation status (keyed to LISTINGS ids) ----
const LISTING_STATUS = {
  'L-4821':{status:'live', flags:0}, 'L-4790':{status:'live', flags:0},
  'L-4773':{status:'flagged', flags:2, reason:'Buyer reported print not as described'},
  'L-4751':{status:'live', flags:0}, 'L-4744':{status:'live', flags:0},
  'L-4733':{status:'review', flags:1, reason:'New seller — first food-contact-adjacent lot'},
  'L-4719':{status:'live', flags:0}, 'L-4702':{status:'live', flags:0},
  'L-4688':{status:'paused', flags:0}, 'L-4671':{status:'live', flags:0},
  'L-4655':{status:'flagged', flags:1, reason:'Possible misgraded ECT'}, 'L-4640':{status:'live', flags:0},
};

// ---- Disputes ----
const DISPUTES = [
  { id:'D-308', order:'PO-22754', type:'Not as described', buyer:'Northgate Fulfillment', seller:'Atlas Box & Crating', amount:290, status:'reviewing', opened:'Jun 4', desc:'Buyer reports heavier edge scuffing than listed on 18% of cartons.', escrow:'held' },
  { id:'D-305', order:'PO-22610', type:'Freight damage', buyer:'Cascade Industrial', seller:'Lone Star Corrugated', amount:1640, status:'open', opened:'Jun 6', desc:'Two pallets crushed in transit. Carrier claim filed; buyer requests partial refund.', escrow:'held' },
  { id:'D-301', order:'PO-22489', type:'Short shipment', buyer:'EcoPack Solutions', seller:'GreenFiber Mills', amount:430, status:'resolved', opened:'May 29', desc:'1,000 sheets short on a 6,000 order. Seller issued credit.', escrow:'released', resolution:'Partial refund $430 to buyer' },
  { id:'D-298', order:'PO-22377', type:'Non-delivery', buyer:'Sunrise Bakery Group', seller:'BoxBarn Liquidators', amount:880, status:'reviewing', opened:'Jun 2', desc:'Pickup never scheduled after 7 days. Buyer requests full refund.', escrow:'held' },
];

// ---- Activity feed ----
const ACTIVITY = [
  { t:'4 min ago', who:'PacRim Packaging', icon:'upload', kind:'listing', msg:'listed a new lot — B-Flute Sheets 40×60"', tone:'' },
  { t:'22 min ago', who:'Northgate Fulfillment', icon:'cart', kind:'order', msg:'placed order PO-22841 · $1,830', tone:'ok' },
  { t:'1 hr ago', who:'Delta Sheet Plant', icon:'shield', kind:'verif', msg:'submitted business verification', tone:'warn' },
  { t:'2 hrs ago', who:'Cascade Industrial', icon:'chat', kind:'dispute', msg:'opened dispute D-305 · freight damage', tone:'bad' },
  { t:'3 hrs ago', who:'EcoPack Solutions', icon:'check', kind:'rfq', msg:'accepted quote RFQ-1174 · $3,300', tone:'ok' },
  { t:'5 hrs ago', who:'System', icon:'bolt', kind:'payout', msg:'released $2,630 payout to Midwest Carton Co.', tone:'' },
  { t:'6 hrs ago', who:'Atlas Box & Crating', icon:'edit', kind:'listing', msg:'updated price on 3 lots', tone:'' },
];

// ---- Finance ----
const FINANCE = {
  gmv30:'$214,800', revenue30:'$6,444', escrowHeld:'$28,910', payoutsPending:'$11,240',
  feeRate:3.0,
  gmvSeries:[128,142,119,165,178,156,189,201,176,214], // last 10 weeks ($k)
  revenueByType:[['Buyer protection',4280],['Listing promotions',980],['Freight margin',0],['Seller fees',1184]],
  payouts:[
    ['Jun 6','Midwest Carton Co.','PO-22788','$840','pending'],
    ['Jun 5','PacRim Packaging','PO-22841','$1,830','scheduled'],
    ['Jun 2','Atlas Box & Crating','PO-22754','$290','held'],
    ['May 30','GreenFiber Mills','PO-22690','$3,300','paid'],
    ['May 28','Lone Star Corrugated','PO-22655','$1,640','paid'],
  ],
};

// ---- Analytics ----
const ANALYTICS = {
  categoryMix:[['RSC Boxes',38],['Sheet Stock',27],['Die-Cut / Mailers',14],['Pallet & Bulk',9],['Pads & Layer',7],['Specialty',5]],
  conditionMix:[['Overrun',41],['New Surplus',22],['Returns',16],['Seconds',13],['Off-cuts',8]],
  newMembers:[3,5,4,7,6,9,8,11,9,12],
};

// ---- Taxonomy (editable in admin) ----
const TAXONOMY = {
  categories: CATEGORIES.map(c=>({...c, active:true})),
  flutes: FLUTES.map(f=>({ code:f, name:{A:'A-Flute (~5mm)',B:'B-Flute (~3mm)',C:'C-Flute (~4mm)',E:'E-Flute (~1.5mm)',F:'F-Flute (~0.8mm)',BC:'BC double wall',AC:'AC double wall'}[f]||f, active:true })),
  conditions: CONDITIONS.map(c=>({ key:c, label:COND[c].label, active:true })),
  units: ['boxes','sheets','units','pads','bundles','pallets'],
};

// ---- Site content (CMS) ----
const CONTENT = {
  heroTitle1:'Move surplus board.', heroTitle2:'Source it for less.',
  heroSub:'The B2B marketplace where box plants and converters sell overruns, customer returns, seconds and off-cuts — and buyers find quality corrugated at a fraction of mill price.',
  bannerOn:true, bannerText:'New: instant freight quotes at checkout — no markup.',
  stats:[['2,400+','active lots'],['38%','avg. below mill'],['1,100+','verified businesses'],['72hr','median sell time']],
  featured:['L-4821','L-4790','L-4751','L-4671'],
};

// ---- Settings ----
const SETTINGS = {
  platformName:'Corrutrade',
  feeRate:3.0, listingPromo:9, freightMarkup:0,
  reqEIN:true, reqPermit:true, reqDoc:true, autoApproveLow:false,
  flags:{ rfq:true, auctions:false, instantFreight:true, sustainability:true, escrow:true },
  theme:'default',
};

function statusTone(s){
  return { live:'ok', active:'ok', resolved:'ok', paid:'ok', scheduled:'info',
    review:'warn', reviewing:'warn', pending:'warn', held:'warn', paused:'surplus',
    flagged:'bad', open:'bad', suspended:'bad' }[s] || 'surplus';
}

Object.assign(window, { MEMBERS, VERIF_QUEUE, LISTING_STATUS, DISPUTES, ACTIVITY, FINANCE, ANALYTICS, TAXONOMY, CONTENT, SETTINGS, statusTone });
