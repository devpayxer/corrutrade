/* ============================================================
   CORRUTRADE — Staff & permissions (shared by Admin + Agent)
   Persisted to localStorage so admin grants reflect in the
   agent dashboard on reload.
   ============================================================ */

// Sections an admin can grant to staff (key must match a module screen)
const SECTION_CATALOG = [
  { key:'verification', label:'Verification queue', icon:'shield',   group:'Operations', desc:'Approve / reject business sign-ups' },
  { key:'members',      label:'Members',            icon:'building',  group:'Operations', desc:'View & manage businesses' },
  { key:'listings',     label:'Listings',           icon:'box',       group:'Operations', desc:'Moderate & flag lots' },
  { key:'orders',       label:'Orders & escrow',    icon:'truck',     group:'Operations', desc:'Track orders, release/refund escrow' },
  { key:'rfqs',         label:'RFQs & offers',      icon:'chat',      group:'Trade',      desc:'Oversee negotiations' },
  { key:'disputes',     label:'Disputes',           icon:'bolt',      group:'Trade',      desc:'Resolve buyer / seller disputes' },
  { key:'finance',      label:'Finance & payouts',  icon:'scale',     group:'Finance',    desc:'Revenue, fees & payouts' },
  { key:'taxonomy',     label:'Taxonomy',           icon:'layers',    group:'Configure',  desc:'Edit categories & specs' },
  { key:'content',      label:'Site content',       icon:'edit',      group:'Configure',  desc:'Homepage CMS' },
  { key:'settings',     label:'Settings',           icon:'user',      group:'Configure',  desc:'Platform configuration' },
];

const STAFF_ROLES = [
  'Verification Specialist','Marketplace Moderator','Trade & Disputes Agent',
  'Finance Clerk','Support Lead','Onboarding Agent','Custom',
];

const STAFF_DEFAULTS = [
  { id:'S-01', name:'Maya Okonkwo',  role:'Verification Specialist', email:'maya@corrutrade.com',   status:'active',  access:['verification','members'], assigned:7, resolvedToday:12, sla:98, avatar:'MO', kraft:false, lastActive:'2 min ago' },
  { id:'S-02', name:'Devin Cruz',    role:'Marketplace Moderator',   email:'devin@corrutrade.com',  status:'active',  access:['listings','content'], assigned:5, resolvedToday:9, sla:95, avatar:'DC', kraft:true, lastActive:'just now' },
  { id:'S-03', name:'Priya Raman',   role:'Trade & Disputes Agent',  email:'priya@corrutrade.com',  status:'active',  access:['orders','rfqs','disputes'], assigned:6, resolvedToday:5, sla:92, avatar:'PR', kraft:false, lastActive:'18 min ago' },
  { id:'S-04', name:'Tobias Lund',   role:'Finance Clerk',           email:'tobias@corrutrade.com', status:'active',  access:['finance','orders'], assigned:3, resolvedToday:8, sla:99, avatar:'TL', kraft:true, lastActive:'1 hr ago' },
  { id:'S-05', name:'Grace Bauer',   role:'Support Lead',            email:'grace@corrutrade.com',  status:'active',  access:['verification','members','listings','orders','rfqs','disputes'], assigned:11, resolvedToday:16, sla:97, avatar:'GB', kraft:false, lastActive:'now' },
  { id:'S-06', name:'Owen Park',     role:'Onboarding Agent',        email:'owen@corrutrade.com',   status:'invited', access:['members'], assigned:0, resolvedToday:0, sla:0, avatar:'OP', kraft:true, lastActive:'invited' },
];

const STAFF_KEY = 'ct_staff_v1';
function loadStaff(){
  try { const s = JSON.parse(localStorage.getItem(STAFF_KEY)); if(Array.isArray(s) && s.length) return s; } catch(e){}
  return JSON.parse(JSON.stringify(STAFF_DEFAULTS));
}
function saveStaff(arr){ try { localStorage.setItem(STAFF_KEY, JSON.stringify(arr)); } catch(e){} }

const CUR_AGENT_KEY = 'ct_agent_id';
function getCurrentAgentId(){ try { return localStorage.getItem(CUR_AGENT_KEY) || 'S-05'; } catch(e){ return 'S-05'; } }
function setCurrentAgentId(id){ try { localStorage.setItem(CUR_AGENT_KEY, id); } catch(e){} }

function sectionMeta(key){ return SECTION_CATALOG.find(s=>s.key===key); }

Object.assign(window, {
  SECTION_CATALOG, STAFF_ROLES, STAFF_DEFAULTS, STAFF_KEY,
  loadStaff, saveStaff, getCurrentAgentId, setCurrentAgentId, sectionMeta,
});
