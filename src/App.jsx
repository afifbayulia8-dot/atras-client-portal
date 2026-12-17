import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck, Lock, User, Eye, EyeOff, ChevronRight, ChevronLeft, LogOut,
  CheckCircle2, FileText, Download, ExternalLink, MapPin, Package, FileCheck2,
  AlertCircle, Activity, Phone, Mail, Video, Building2, Warehouse, Home, Wrench,
  Snowflake, Network, ArrowLeft, ArrowRight, Check, Search, Info, Award, Layers,
  Shield, Truck, Plus, Trash2, ChevronUp, ChevronDown, Camera, Server, Wifi, Zap, Monitor,
  Upload,
} from 'lucide-react';

// ============================================================================
// 1. CLIENT ACCESS CREDENTIALS
// ============================================================================
const SUPPORT_EMAIL = 'support@atras.co.id';
const WEBSITE_URL = 'https://atras.co.id';

const CLIENT_CREDENTIALS = {
  username: 'Believemusic',
  password: 'believetest22!',
};

// ============================================================================
// 2. EDITABLE PROCUREMENT ITEMS (PO Ref: Q-0146 / Q-0138)
// HOW TO UPDATE WHEN ITEMS DELIVER:
// Change `delivered: false` -> `delivered: true` and `eta: 'Delivered'`.
// The progress bar, chart, and item counters update automatically!
// ============================================================================
const TIER_1_RAPID_ITEMS = [
  {
    id: 'T1-01',
    item: 'Cat6 Patch Panel 24-Port 1U',
    spec: 'Indorack Patch Panel CAT6 24 Port',
    qty: '2 Units',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-02',
    item: 'Horizontal Cable Manager 1U',
    spec: 'INDORACK Horizontal Cable Manager 1U',
    qty: '4 Units',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-03',
    item: 'Brush Panel 1U',
    spec: 'INDORACK Brush Panel 1U',
    qty: '1 Unit',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-04',
    item: 'Blanking Panel 1U',
    spec: 'INDORACK Blanking Panel 1U',
    qty: '6 Units',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-05',
    item: 'Rack Shelf (650mm Depth) for 2x Netgate 4200',
    spec: 'Indorack Shelf Depth 650mm',
    qty: '1 Unit',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-06',
    item: 'Roof Fan Unit with Digital Thermostat',
    spec: 'ABBA AR-DIGIT-4F-B Digital Temp Unit w/ 4 Fans',
    qty: '1 Unit',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-07',
    item: 'Included Rack Hardware (Fixed Shelf & M6 Kit)',
    spec: '1x Fixed Shelf + Cage Nuts & Screws M6',
    qty: '1 Set',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-08',
    item: 'Floor-Standing Server Rack 27U (Close Rack)',
    spec: 'Indorack IR9027P Perforated Rack Closed Door 27U 900mm Depth',
    qty: '1 Unit',
    eta: 'Delivered',
    delivered: true,
  },
  {
    id: 'T1-09',
    item: 'APC Easy UPS On-Line 2000VA / 1800W + Rail Kit',
    spec: 'Model: SRV2KRIRK-E (2U Rackmount, Pure Sine Wave)',
    qty: '1 Unit',
    eta: 'December 17th-18th, 2026',
    delivered: false,
  },
  {
    id: 'T1-10',
    item: 'APC UPS Network Management Card',
    spec: 'Model: AP9544 (Gigabit Ethernet SNMP/Web Slot)',
    qty: '1 Lot',
    eta: 'December 17th-18th, 2026',
    delivered: false,
  },
  {
    id: 'T1-11',
    item: 'APC Power Cords C13 to C14 (0.5–1m)',
    spec: 'IEC Power Jumper Cords',
    qty: '10 Units',
    eta: 'December 14th-15th, 2026',
    delivered: false,
  },
  {
    id: 'T1-12',
    item: 'Rack Grounding Kit',
    spec: '33m Supreme Grounding Cable & 1 Copper Busbar',
    qty: '1 Lot',
    eta: 'December 14th-15th, 2026',
    delivered: false,
  },
];

const TIER_2_LONG_ITEMS = [
  {
    id: 'T2-01',
    item: 'Cisco Catalyst 9200L 24-Port PoE+ Switch (w/ Meraki)',
    spec: 'C9200L-24P-4X-M (24x PoE+, 4x 10G Uplinks)',
    qty: '2 Units',
    eta: 'March 22nd – April 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-02',
    item: 'Cisco C9200L Stack Kit & 50cm Stacking Cables',
    spec: 'C9200L-STA-KIT-M-O (2x) & STACK-T4-50CM-O (2x)',
    qty: '2 Sets',
    eta: 'March 22nd – April 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-03',
    item: 'Cisco Meraki AC Power Cords (EU Plug)',
    spec: 'MA-PWR-CORD-EU-FR',
    qty: '4 Units',
    eta: 'March 22nd – April 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-04',
    item: 'Meraki Essentials License for C9200L (3 Years)',
    spec: 'LIC-C9200L-24E-3Y (24-Port, 3-Year Term)',
    qty: '2 Units',
    eta: 'March 22nd– April 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-05',
    item: 'Cisco Meraki Wi-Fi 7 Access Point (CW9172I)',
    spec: 'CW91721RTG — Tri-Radio, Tri-Band 2x2 Global',
    qty: '4 Units',
    eta: 'March 22nd – April 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-06',
    item: 'Cisco Meraki MR Enterprise License (3 Years)',
    spec: 'LIC-ENT-3YR (3-Year Term)',
    qty: '4 Units',
    eta: 'March 22nd – April 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-07',
    item: 'Netgate 4200 MAX pfSense+ Security Gateway',
    spec: 'Intel Atom C1110 4-Core, 4x 2.5GbE, 128GB NVMe, 4GB',
    qty: '2 Units',
    eta: 'March 1st – March 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-08',
    item: 'Netgate pfSense+ TAC Professional Support (1 Yr)',
    spec: 'TAC Professional Support License — 1 Year',
    qty: '2 Units',
    eta: 'March 1st – March 13th 2027',
    delivered: false,
  },
  {
    id: 'T2-09',
    item: 'APC Switched Rack PDU 1U (16A, 208/230V)',
    spec: 'Model: AP7921B — (8) C13 Outlets',
    qty: '2 Units',
    eta: 'March 22nd– April 13th 2027',
    delivered: false,
  },
];

// ============================================================================
// 3. OFFER QUOTATIONS FOR ELECTRICAL & FCU AC
// ============================================================================
const OFFER_QUOTATIONS = {
  'act-electrical': [
    {
      id: 'OFFER-ELEC-01',
      title: 'Quotation — Electrical & Network Tray Works (Relocated Server Room)',
      refCode: 'QUO-ELEC-TRAY-BMI-25F',
      fileName: 'Quotation-Electrical-Network-Tray-Believe-25F.pdf',
      fileUrl: '/docs/Quotation-Electrical-Network-Tray-Believe-25F.pdf',
      expired: true,
      expiryNote: 'Quotation expired, contact us for renew the quotation price and validity',
    },
  ],
  'act-fcu': [
    {
      id: 'OFFER-FCU-01',
      title: 'Quotation — FCU AC Installation for Server Room',
      refCode: 'QUO-FCU-AC-BMI-25F',
      fileName: 'Quotation-FCU-AC-Server-Room-Believe-25F.pdf',
      fileUrl: '/docs/Quotation-FCU-AC-Server-Room-Believe-25F.pdf',
      expired: true,
      expiryNote: 'Quotation expired, contact us for renew the quotation price and validity',
    },
  ],
};

// ============================================================================
// 4. ABOUT US, CLIENT INFO, WORKFLOW PHASES & DOCUMENTS
// ============================================================================
const ABOUT_US_DATA = {
  intro:
    'A strong system foundation is the key to achieving stable, scalable operations capable of sustainably supporting your business needs.',
  history:
    'Established in 2020, Atras Teknologi Inovatif provides tailored solutions for your business needs. Our core competencies include:',
  competencies: ['Network Installation', 'Software Development', 'Software & Hardware Maintenance'],
  businessOverview:
    'Our business focuses on the procurement and maintenance of hardware as well as software development, alongside supplying IT equipment and supporting software. Backed by deep industry insight and experienced specialists, we deliver optimal solutions for your company.',
  officeAddress: {
    label: 'Office Address',
    building: 'Graha Mampang',
    lines: [
      'Jl. Mampang Prapatan. Raya No.KAV.100 Lt.1 suite 101,',
      'RT.2/RW.1, Duren Tiga, Kec. Pancoran, Kota Jakarta Selatan,',
      'Daerah Khusus Ibukota Jakarta 12760',
    ],
  },
  warehouseAddress: {
    label: 'Warehouse Address',
    building: 'Graha Welly Sahat',
    lines: [
      'Jl. Kramat Lontar No. J 155, RT.6/RW.1, Paseban,',
      'Kec. Senen, Kota Jakarta Pusat, DKI Jakarta 10440',
    ],
  },
  whyChoose: [
    {
      title: 'Experienced Specialists',
      desc: 'Our team consists of skilled professionals who are experts in their respective fields.',
      icon: Award,
    },
    {
      title: 'Optimal Network Solutions',
      desc: 'We deliver the best networking solutions tailored to your enterprise or business.',
      icon: Layers,
    },
    {
      title: 'Quality & Value',
      desc: 'We use high-quality hardware and products at competitive prices.',
      icon: ShieldCheck,
    },
    {
      title: 'Service Warranty',
      desc: 'We provide warranties to ensure your peace of mind and confidence in our services.',
      icon: Shield,
    },
  ],
};

const CLIENT_INFO = {
  companyName: 'PT Believe Music Indonesia',
  industry: 'Global Digital Music Distribution & Artist Services',
  building: 'Pacific Century Place, 25th Floor',
  streetAddress: 'Jl. Jend. Sudirman Kav. 52–53, Lot 10, SCBD, Kebayoran Baru',
  city: 'South Jakarta, DKI Jakarta 12190, Indonesia',
  clientPics: [
    {
      name: 'Annisa Nurul Janah',
      role: 'Local Operations & Office PIC (Jakarta)',
      scope: 'Site access coordination, building work permits & local approvals',
    },
    {
      name: 'Feriel Khelfane',
      role: 'Global Site Management (Paris HQ)',
      scope: 'Global IT standards, commercial sign-offs & infrastructure roadmap',
    },
  ],
  contractorInfo: {
    company: 'PT Atras Teknologi Inovatif',
    role: 'System Integrator & Infrastructure Partner',
    projectLead: 'Afif Bayulia',
    leadTitle: 'Project Lead & System Integrator',
    teamSize: '4–6 Field Technical Engineers',
    whatsapp: '+62 813-9511-568',
    whatsappUrl: 'https://wa.me/628139511568',
    email: 'afif@atras.co.id',
  },
};

const PROCUREMENT_WORKFLOW_PHASES = [
  {
    code: 'PHASE 01',
    title: 'DISTRIBUTOR PROCUREMENT & ORDER LOCK-IN',
    status: 'completed',
    description:
      'All confirmed hardware, software licenses, power units, and rack accessories under PO Q-0146 and PO Q-0138 are immediately submitted to authorized distributors to lock factory allocations and serial numbers.',
  },
  {
    code: 'PHASE 02',
    title: 'FLEXIBLE WAREHOUSE STORAGE OR DIRECT OFFICE DELIVERY',
    status: 'active',
    description:
      "Items arriving ahead of site readiness will be safely stored and inventoried at the PT. Atras warehouse at no additional cost—or delivered directly to Believe's Pacific Century Place office whenever your team prefers.",
  },
  {
    code: 'PHASE 03',
    title: 'SITE READINESS (ELECTRICAL & NETWORK TRAY) → RACK STAGING',
    status: 'upcoming',
    description:
      "Phase 3 begins once the electrical infrastructure and dedicated network cable tray works for the relocated server room are completed (currently awaiting Believe's PO and DP approval for that civil/MEP scope). Immediately after electrical and tray works finish, we assemble the 27U server rack first and mount arriving devices sequentially.",
  },
  {
    code: 'PHASE 04',
    title: 'PHYSICAL MOUNTING, VERIFICATION TESTING',
    status: 'upcoming',
    description:
      'On-site physical mounting of switches, Wi-Fi 7 APs, Netgate firewalls, and APC UPS (hardware mounting only—no logical/software configuration), followed by Power-On Test, Insulation Test, Grounding Test, Fluke Test.',
  },
  {
    code: 'PHASE 05',
    title: 'USER ACCEPTANCE TEST, HANDOVER, FINAL PAYMENT',
    status: 'upcoming',
    description:
      'As-Built documentation, UAT handover sign-off. Once handover and UAT are signed off, PT. Atras will issue the final invoice for the remaining 50% balance under PO Q-0146 and PO Q-0138 for settlement per agreed invoice terms.',
  },
];

const STAGING_AND_TESTING_SCOPE = [
  {
    step: '01',
    title: 'Temporary Warehouse Holding or Direct Office Delivery',
    detail:
      "Items arriving early from distributors will be temporarily stored and safeguarded at PT. Atras's warehouse—or delivered directly to Believe's office at Pacific Century Place upon request.",
  },
  {
    step: '02',
    title: 'Prerequisite — Electrical & Network Tray Works (Pending PO & DP)',
    detail:
      "Because the server room is relocating, Phase 3 staging and on-site installation will commence once the dedicated electrical infrastructure and network cable tray works are completed. We are currently awaiting Believe's PO and down payment confirmation for the electrical and network tray package to initiate that prerequisite work.",
  },
  {
    step: '03',
    title: 'Sequential 27U Rack Assembly & Device Mounting',
    detail:
      'Immediately upon completion of electrical and network tray works, our team will assemble and position the 27U server rack first (including PDUs, patch panels, cable managers, roof fan thermostat, and grounding busbar), and continue mounting arriving hardware sequentially as each batch comes in.',
  },
  {
    step: '04',
    title: 'Scope Clarification — Physical Mounting & Testing Only (No Configuration)',
    detail:
      "PT. Atras's scope covers physical unpacking, rack/ceiling mounting, structured cable dressing, and verification testing only—software/network configuration is excluded. All installations will be validated through Power-On Test, Insulation Test, Grounding Test, and Fluke Cabling Test, supported by 4 technicians × 4 days on-site labor and As-Built documentation.",
  },
];

const ALL_DOCUMENTS = [
  {
    id: 'DOC-PO-0138',
    category: 'Purchase Order',
    title: 'Purchase Order Q-0138-ATR-05-XI-26',
    date: '05 Nov 2026',
    status: 'Verified',
    fileName: 'Believe PO Q-0138-ATR-05-XI-26.pdf',
    fileUrl: '/docs/Believe%20PO%20Q-0138-ATR-05-XI-26.pdf',
    available: true,
    activityId: 'act-procurement',
  },
  {
    id: 'DOC-PO-0146',
    category: 'Purchase Order',
    title: 'Purchase Order Q-0146-ATR-19-XI-26',
    date: '19 Nov 2026',
    status: 'Verified',
    fileName: 'Believe PO Q-0146-ATR-19-XI-26.pdf',
    fileUrl: '/docs/Believe%20PO%20Q-0146-ATR-19-XI-26.pdf',
    available: true,
    activityId: 'act-procurement',
  },
  {
    id: 'DOC-INV-0057',
    category: 'Invoice',
    title: 'Down Payment Invoice 0057-INV-BMI-ATR-03-XII-2026 (50%)',
    date: '03 Dec 2026',
    status: 'Paid (50% DP)',
    fileName: '0057-INV-BMI-ATR-03-XII-2026.pdf',
    fileUrl: '/docs/0057-INV-BMI-ATR-03-XII-2026.pdf',
    available: true,
    activityId: 'act-procurement',
  },
  {
    id: 'DOC-INV-0058',
    category: 'Invoice',
    title: 'Down Payment Invoice 0058-INV-BMI-ATR-03-XII-2026 (50%)',
    date: '03 Dec 2026',
    status: 'Paid (50% DP)',
    fileName: '0058-INV-BMI-ATR-03-XII-2026.pdf',
    fileUrl: '/docs/0058-INV-BMI-ATR-03-XII-2026.pdf',
    available: true,
    activityId: 'act-procurement',
  },
  {
    id: 'DOC-BENCHMARK',
    category: 'Technical Report',
    title: 'Network Benchmark Test Report (29 July 2026)',
    date: '29 Jul 2026',
    status: 'Completed',
    fileName: 'Network-Benchmark-Test-29-Jul-2026.pdf',
    fileUrl: '/docs/Network-Benchmark-Test-29-Jul-2026.pdf',
    available: true,
    activityId: 'act-benchmark',
  },
  {
    id: 'DOC-FLUKE',
    category: 'Technical Report',
    title: 'Network Infrastructure Assessment & Fluke DSX-8000 Test Report',
    date: '30 Sep 2026',
    status: 'Completed',
    fileName: 'Network-Assessment-Fluke-Test-30-Sep-2026.pdf',
    fileUrl: '/docs/Network-Assessment-Fluke-Test-30-Sep-2026.pdf',
    available: true,
    activityId: 'act-fluke',
  },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Welcome & Overview', icon: Home },
  { id: 'client-info', label: 'Client Information', icon: Building2 },
  { id: 'activities', label: 'Projects', icon: Activity },
  { id: 'documents', label: 'Invoice & Documents', icon: FileCheck2 },
  { id: 'about-us', label: 'About Us', icon: Info },
];

// ============================================================================
// 5. DESIGN SYSTEM (colours, glass panels, buttons, motion)
// Everything visual lives here, so your CSS files do not need any changes.
// ============================================================================
const THEME_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

.cp-root { font-family: 'Inter', system-ui, sans-serif; background: #030813; color: #fff; color-scheme: dark; }
.cp-mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }
.cp-accent { color: #5b9bff; }
.cp-glow-text { color: #5b9bff; text-shadow: 0 0 24px rgba(59,130,246,.55); }
.cp-muted { color: #93a2bd; }
button.cp-muted:hover { color: #fff; }

.cp-card {
  background: linear-gradient(160deg, rgba(17,27,48,.78), rgba(8,14,28,.82));
  border: 1px solid rgba(120,150,210,.17);
  border-radius: 18px;
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 24px 60px -36px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.03);
}
.cp-card-link { transition: border-color .2s, box-shadow .2s; cursor: pointer; }
.cp-card-link:hover { border-color: rgba(91,155,255,.65); box-shadow: 0 0 34px -12px rgba(59,130,246,.65); }
.cp-tile { background: rgba(10,18,36,.72); border: 1px solid rgba(120,150,210,.15); border-radius: 12px; }
.cp-tile-active { background: rgba(24,52,110,.42); border: 1px solid rgba(91,155,255,.6); border-radius: 12px; box-shadow: 0 0 30px -14px rgba(59,130,246,.9); }
.cp-line { border-color: rgba(120,150,210,.15); }

.cp-input {
  width: 100%; background: rgba(8,14,28,.7); border: 1px solid rgba(120,150,210,.22);
  border-radius: 10px; color: #fff; outline: none; transition: border-color .2s, box-shadow .2s;
}
.cp-input::placeholder { color: #66758f; }
.cp-input:focus { border-color: #4c8dff; box-shadow: 0 0 0 3px rgba(59,130,246,.22); }

.cp-btn { display: inline-flex; align-items: center; justify-content: center; gap: .5rem; border-radius: 10px; font-weight: 600; transition: filter .2s, box-shadow .2s, border-color .2s; }
.cp-btn-primary { background: linear-gradient(100deg, #326bc8, #1a3d8a); color: #fff; box-shadow: 0 14px 30px -18px rgba(59,130,246,1); }
.cp-btn-primary:hover { filter: brightness(1.14); box-shadow: 0 0 28px -8px rgba(59,130,246,.9); }
.cp-btn-ghost { border: 1px solid rgba(91,155,255,.35); background: rgba(10,20,42,.6); color: #e5edff; }
.cp-btn-ghost:hover { border-color: #5b9bff; box-shadow: 0 0 22px -10px rgba(59,130,246,.9); }

.cp-pill { display: inline-flex; align-items: center; gap: .5rem; border: 1px solid rgba(91,155,255,.55); border-radius: 999px; background: rgba(10,22,48,.65); box-shadow: 0 0 22px -8px rgba(59,130,246,.8), inset 0 0 14px -8px rgba(91,155,255,.8); color: #dbe7ff; }
.cp-badge { display: inline-flex; align-items: center; gap: .375rem; border-radius: 999px; padding: .18rem .65rem; font-size: 11px; font-weight: 500; border: 1px solid rgba(120,150,210,.28); color: #c6d3ea; }
.cp-badge-blue { border-color: rgba(91,155,255,.5); background: rgba(37,99,235,.16); color: #a9c8ff; }
.cp-badge-done { border-color: rgba(74,222,170,.4); background: rgba(16,185,129,.12); color: #8ff0c8; }
.cp-badge-wait { border-color: rgba(251,191,86,.4); background: rgba(245,158,11,.11); color: #ffd48a; }

.cp-dot { width: 7px; height: 7px; border-radius: 999px; background: #5b9bff; box-shadow: 0 0 10px 2px rgba(91,155,255,.8); }
.cp-track { height: 6px; border-radius: 999px; background: rgba(120,150,210,.14); }
.cp-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #1d4ed8, #6aa8ff); box-shadow: 0 0 12px rgba(91,155,255,.75); transition: width .6s ease; }

.cp-nav { color: #93a2bd; border: 1px solid transparent; border-radius: 10px; transition: background .2s, color .2s; }
.cp-nav:hover { background: rgba(91,155,255,.09); color: #fff; }
.cp-nav-on, .cp-nav-on:hover { background: linear-gradient(100deg, #326bc8, #1a3d8a); color: #fff; box-shadow: 0 12px 28px -16px rgba(59,130,246,1); }

.cp-node { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; flex-shrink: 0; border-radius: 999px; background: #081123; border: 1.5px solid rgba(120,150,210,.35); color: #7d8da9; }
.cp-node-done { border-color: #5b9bff; background: #13306b; color: #fff; box-shadow: 0 0 22px -4px rgba(91,155,255,.9); }
.cp-node-live { border-color: #5b9bff; color: #9cc2ff; animation: cp-pulse 2.4s ease-out infinite; }

/* soft, out-of-focus background decoration */
.cp-soft { filter: blur(5px); transform: scale(1.04); }
.cp-scroll { scrollbar-width: thin; scrollbar-color: rgba(91,155,255,.35) transparent; }
.cp-root a:focus-visible, .cp-root button:focus-visible { outline: 2px solid #8ab8ff; outline-offset: 2px; }

.cp-signal { stroke-dasharray: 46 900; animation: cp-travel 7s linear infinite; }
.cp-rise { animation: cp-rise .5s ease-out both; }
@keyframes cp-travel { from { stroke-dashoffset: 946; } to { stroke-dashoffset: 0; } }
@keyframes cp-pulse { 0% { box-shadow: 0 0 0 0 rgba(91,155,255,.55); } 70%, 100% { box-shadow: 0 0 0 13px rgba(91,155,255,0); } }
@keyframes cp-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

/* press feedback on every button and link */
.cp-root button, .cp-root a { transition: scale .15s ease, filter .2s, box-shadow .2s, border-color .2s, background-color .2s, color .2s; -webkit-tap-highlight-color: transparent; }
.cp-root button:active, .cp-root a:active { scale: .95; }
.cp-root button.cp-card-link:active { scale: .985; }
.cp-ripple { position: fixed; z-index: 90; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 999px; border: 2px solid #8ab8ff; box-shadow: 0 0 16px rgba(91,155,255,.9); pointer-events: none; animation: cp-ripple .55s ease-out forwards; }

/* page change inside the portal */
.cp-page > * { animation: cp-page-in .5s cubic-bezier(.2,.7,.2,1) backwards; }
.cp-page > *:nth-child(2) { animation-delay: .07s; }
.cp-page > *:nth-child(3) { animation-delay: .14s; }
.cp-page > *:nth-child(4) { animation-delay: .21s; }
.cp-page > *:nth-child(n+5) { animation-delay: .28s; }
.cp-pagebar { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 80; pointer-events: none; transform-origin: left; background: linear-gradient(90deg, transparent, #3b82f6, #b9d4ff); box-shadow: 0 0 12px #3b82f6; animation: cp-pagebar .7s ease-out forwards; }

/* intro animation */
.cp-anim { animation-duration: .9s; animation-fill-mode: both; animation-timing-function: cubic-bezier(.2,.7,.2,1); }
.cp-fade { animation-name: cp-fade; animation-duration: 2s; }
.cp-up { animation-name: cp-rise; }
.cp-draw { stroke-dasharray: 1; animation-name: cp-draw; animation-duration: 1.8s; }
.cp-node-flash { animation-name: cp-fade; animation-duration: .4s; filter: drop-shadow(0 0 8px #5b9bff); }
.cp-logo-in { animation-name: cp-logo-in; animation-duration: 1.2s; filter: drop-shadow(0 0 28px rgba(59,130,246,.45)); }
.cp-ring { position: absolute; top: 0; left: 50%; width: 112px; height: 112px; margin-left: -56px; border-radius: 999px; border: 1.5px solid #6aa8ff; opacity: 0; animation-name: cp-ring; animation-duration: 1.5s; pointer-events: none; }
.cp-beam { background: linear-gradient(90deg, transparent, #8ab8ff, transparent); box-shadow: 0 0 14px #3b82f6; animation-name: cp-beam; }
.cp-spread { letter-spacing: .24em; padding-left: .24em; animation-name: cp-spread; animation-duration: 1.1s; }
.cp-shine { position: relative; overflow: hidden; }
.cp-shine::after { content: ''; position: absolute; top: 0; bottom: 0; width: 40%; left: -60%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.35), transparent); animation: cp-shine 3s ease-in-out 5.2s infinite; }
.cp-leave { animation-name: cp-leave; animation-duration: .4s; }
.cp-skipped .cp-anim, .cp-skipped .cp-shine::after { animation-delay: 0s !important; }
.cp-skipped .cp-anim { animation-duration: .01s !important; }

/* transitions between screens */
.cp-slat { position: absolute; top: -5%; bottom: -5%; left: -30%; width: 160%; transform: translateX(-115%) skewX(-14deg); animation: cp-slat 1.3s cubic-bezier(.7,0,.25,1) forwards; }
.cp-portal { background: radial-gradient(circle at 50% 50%, #102a63, #030813 62%); animation: cp-portal 2.1s cubic-bezier(.7,0,.25,1) both; }
.cp-load { width: 100%; transform-origin: left; animation: cp-load 1.3s .35s cubic-bezier(.4,0,.2,1) both; }

@keyframes cp-ripple { to { transform: scale(4.5); opacity: 0; } }
@keyframes cp-page-in { from { opacity: 0; transform: translateY(18px) scale(.985); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes cp-pagebar { 0% { transform: scaleX(0); opacity: 1; } 70% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1); opacity: 0; } }
@keyframes cp-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes cp-leave { from { opacity: 1; } to { opacity: 0; visibility: hidden; } }
@keyframes cp-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes cp-logo-in { from { opacity: 0; transform: scale(1.25); clip-path: inset(-60px 100% -60px -60px); } 40% { opacity: 1; } to { opacity: 1; transform: none; clip-path: inset(-60px); } }
@keyframes cp-ring { 0% { opacity: .9; transform: scale(.4); } 100% { opacity: 0; transform: scale(4.2); } }
@keyframes cp-beam { from { opacity: 0; transform: scaleX(0); } to { opacity: 1; transform: none; } }
@keyframes cp-spread { from { opacity: 0; letter-spacing: .6em; filter: blur(8px); } to { opacity: 1; filter: none; } }
@keyframes cp-shine { 0% { left: -60%; } 45%, 100% { left: 130%; } }
@keyframes cp-slat { 0% { transform: translateX(-115%) skewX(-14deg); } 45%, 55% { transform: translateX(0) skewX(-14deg); } 100% { transform: translateX(115%) skewX(-14deg); } }
@keyframes cp-portal { 0% { clip-path: circle(0% at 50% 60%); } 30%, 80% { clip-path: circle(120% at 50% 60%); opacity: 1; } 100% { clip-path: circle(120% at 50% 60%); opacity: 0; } }
@keyframes cp-load { from { transform: scaleX(0); } to { transform: scaleX(1); } }

@media (prefers-reduced-motion: reduce) {
  .cp-signal, .cp-rise, .cp-node-live, .cp-page > *, .cp-anim, .cp-shine::after { animation: none !important; }
  .cp-signal, .cp-ripple, .cp-pagebar, .cp-ring, .cp-leave { display: none; }
}
`;

// Circuit-board lines, the signature motif of the portal
function CircuitTraces({ paths, nodes, viewBox, className }) {
  return (
    <svg viewBox={viewBox} className={className} fill="none" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} stroke="#3f7fe0" strokeOpacity="0.45" strokeWidth="1.3" />
      ))}
      <path className="cp-signal" d={paths[0]} stroke="#9cc6ff" strokeWidth="2" strokeLinecap="round" />
      {nodes.map(([x, y, solid]) => (
        <g key={`${x}-${y}`}>
          {solid && <circle cx={x} cy={y} r="11" fill="#3b82f6" opacity="0.25" />}
          <circle cx={x} cy={y} r="4.5" fill={solid ? '#6aa8ff' : '#050c1c'} stroke="#5b9bff" strokeWidth="1.4" />
        </g>
      ))}
    </svg>
  );
}

function Backdrop({ calm = false }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 620px at 82% 12%, rgba(30,64,160,.30), transparent 70%), radial-gradient(700px 500px at 0% 100%, rgba(20,44,110,.22), transparent 70%), #030813',
        }}
      />
      <div className="cp-soft absolute inset-0">
      <div
        className="absolute inset-y-0 right-0 w-2/3"
        style={{
          backgroundImage: 'radial-gradient(rgba(91,155,255,.30) 1px, transparent 1.4px)',
          backgroundSize: '46px 46px',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 60%)',
          maskImage: 'linear-gradient(90deg, transparent, #000 60%)',
        }}
      />
      <div
        className="absolute -right-32 -top-48 h-[28rem] w-[28rem] rounded-full"
        style={{ background: 'linear-gradient(200deg, rgba(39,66,160,.50), rgba(14,28,74,.18))' }}
      />
      <div
        className="absolute -bottom-72 -right-28 h-[34rem] w-[34rem] rounded-full"
        style={{
          background: 'radial-gradient(circle at 30% 20%, rgba(30,76,180,.42), rgba(6,14,34,.9) 62%)',
          boxShadow: 'inset 2px 2px 0 rgba(91,155,255,.20), 0 0 80px -20px rgba(59,130,246,.35)',
        }}
      />
      <div style={{ opacity: calm ? 0.45 : 1 }}>
        <CircuitTraces
          viewBox="0 0 480 240"
          className="absolute right-[24%] top-0 hidden w-[30rem] md:block"
          paths={[
            'M20 0 L150 108 V164 H282 L310 198 H374',
            'M0 40 L116 138 V198 H224',
            'M110 60 H162 L207 101 H261',
            'M198 135 H343',
          ]}
          nodes={[[224, 198, true], [374, 198], [261, 101], [343, 135]]}
        />
        <CircuitTraces
          viewBox="0 0 600 180"
          className="absolute bottom-10 right-0 hidden w-[36rem] md:block"
          paths={[
            'M600 34 H136',
            'M38 72 H232 L270 36',
            'M600 72 H318 L272 118 H130 L88 160',
            'M180 160 H520',
          ]}
          nodes={[[136, 34, true], [33, 72]]}
        />
        <div className="absolute bottom-16 right-10 hidden gap-3 md:flex">
          {[0.35, 0.8, 0.45, 0.3, 0.18].map((o, i) => (
            <span
              key={i}
              className="h-6 w-7 -skew-x-[40deg]"
              style={{ background: '#1e4fa8', opacity: o }}
            />
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

// Shows your logo in its own colours. Only black or grey lettering is turned white,
// so it stays readable on the dark background. The blue mark is left untouched.
const LOGO_SOURCES = ['/atras-logo-white.png', '/atras-logo.png'];
let logoCache = null;

function prepareLogo() {
  if (logoCache) return logoCache;
  const load = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  logoCache = load(LOGO_SOURCES[0])
    .catch(() => load(LOGO_SOURCES[1]))
    .then((img) => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const px = data.data;
        for (let i = 0; i < px.length; i += 4) {
          const max = Math.max(px[i], px[i + 1], px[i + 2]);
          const min = Math.min(px[i], px[i + 1], px[i + 2]);
          const isGrey = max < 190 && (max - min) / (max || 1) < 0.28;
          if (isGrey || max < 60) px[i] = px[i + 1] = px[i + 2] = 255;
        }
        ctx.putImageData(data, 0, 0);
        return canvas.toDataURL();
      } catch {
        return img.src;
      }
    })
    .catch(() => LOGO_SOURCES[1]);
  return logoCache;
}

function Logo({ className, align = 'items-center' }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    let alive = true;
    prepareLogo().then((url) => alive && setSrc(url));
    return () => {
      alive = false;
    };
  }, []);
  return (
    <span className={`inline-flex shrink-0 flex-col gap-1 ${align}`}>
      {src ? (
        <img src={src} alt="Atras" className={`w-auto object-contain ${className}`} />
      ) : (
        <span className={`inline-block ${className}`} />
      )}
      <a href={WEBSITE_URL} target="_blank" rel="noreferrer" className="cp-mono cp-accent rounded text-[10px] leading-none tracking-wider hover:underline">
        atras.co.id
      </a>
    </span>
  );
}

// ---------- Opening animation ----------
const INTRO_PATHS = [
  'M0 150 H250 L340 240 H500 L560 300 H640',
  'M0 420 H180 L240 360 H470 L520 400 H610',
  'M0 640 H320 L430 530 H600 L660 470',
  'M1440 190 H1150 L1060 280 H900 L850 330 H800',
  'M1440 470 H1220 L1150 400 H960 L900 450 H830',
  'M1440 700 H1100 L990 590 H860 L790 520',
];
const INTRO_NODES = [[640, 300], [610, 400], [660, 470], [800, 330], [830, 450], [790, 520]];

function Intro({ onStart }) {
  const [skipped, setSkipped] = useState(false);
  const at = (seconds) => ({ animationDelay: `${seconds}s` });

  return (
    <div className={`cp-root relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center ${skipped ? 'cp-skipped' : ''}`}>
      <div className="cp-anim cp-fade absolute inset-0" style={at(0.2)}>
        <Backdrop calm />
      </div>

      <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="cp-soft pointer-events-none absolute inset-0 hidden h-full w-full md:block" fill="none" aria-hidden="true">
        {INTRO_PATHS.map((d, i) => (
          <path key={d} d={d} pathLength="1" className="cp-anim cp-draw" style={at(0.15 + (i % 3) * 0.2)} stroke="#3f7fe0" strokeOpacity="0.55" strokeWidth="1.5" />
        ))}
        {INTRO_NODES.map(([x, y], i) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className="cp-anim cp-node-flash" style={at(1.7 + (i % 3) * 0.2)} fill="#8ab8ff" />
        ))}
      </svg>

      {/* soft dark centre so the lines never cross the lettering */}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 36% 46% at 50% 50%, #040a18 45%, transparent 100%)' }} />

      <div className="relative flex flex-col items-center">
        <span className="cp-anim cp-ring" style={at(2.1)} aria-hidden="true" />
        <div className="cp-anim cp-logo-in relative" style={at(2.1)}>
          <Logo className="h-20 sm:h-28" />
        </div>
        <div className="cp-anim cp-beam mt-8 h-0.5 w-56" style={at(2.9)} />
        <p className="cp-anim cp-spread mt-7 text-xs font-bold sm:text-base" style={at(3.1)}>
          PT. ATRAS TEKNOLOGI INOVATIF
        </p>
        <h1 className="cp-anim cp-spread cp-glow-text cp-mono mt-3 text-2xl font-medium sm:text-4xl" style={at(3.6)}>
          CLIENT PORTAL
        </h1>
        <div className="cp-anim cp-up mt-12" style={at(4.4)}>
          <button type="button" onClick={onStart} className="cp-btn cp-btn-primary cp-shine px-9 py-4 text-base">
            Track Your Project <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {!skipped && (
        <button type="button" onClick={() => setSkipped(true)} className="cp-anim cp-leave cp-muted absolute bottom-6 right-6 rounded px-3 py-2 text-xs" style={at(4.4)}>
          Skip intro
        </button>
      )}
    </div>
  );
}

// ---------- Screen transitions ----------
const WIPE_SWAP = 700; // when the next screen is put in place, behind the cover
const WIPE_END = { sweep: 1500, portal: 2100 };

function Transition({ type }) {
  if (type === 'sweep') {
    return (
      <div className="fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
        {[
          ['#2f6fd6', 0],
          ['#14316e', 0.08],
          ['#040a18', 0.16],
        ].map(([color, delay]) => (
          <span key={color} className="cp-slat" style={{ background: color, animationDelay: `${delay}s` }} />
        ))}
      </div>
    );
  }
  return (
    <div role="status" className="cp-portal fixed inset-0 z-[100] flex flex-col items-center justify-center text-white">
      <Logo className="h-16" />
      <div className="cp-track mt-8 w-56 overflow-hidden">
        <div className="cp-fill cp-load" />
      </div>
      <p className="cp-mono cp-muted mt-4 text-xs tracking-[0.2em]">OPENING YOUR WORKSPACE</p>
    </div>
  );
}

function PageHeader({ title, text }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
      <div className="mt-3 h-0.5 w-20" style={{ background: 'linear-gradient(90deg,#1d4ed8,#6aa8ff,transparent)' }} />
      <p className="cp-muted mt-3 max-w-2xl text-sm leading-relaxed">{text}</p>
    </div>
  );
}

function CardTitle({ icon: Icon, title, text, children }) {
  return (
    <div className="cp-line flex flex-wrap items-center justify-between gap-3 border-b pb-4">
      <div className="flex min-w-0 items-center gap-3">
        {Icon && <Icon className="cp-accent h-5 w-5 shrink-0" />}
        <div className="min-w-0">
          <h2 className="text-base font-semibold">{title}</h2>
          {text && <p className="cp-muted mt-0.5 text-xs">{text}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function Progress({ value }) {
  return (
    <div className="cp-track w-full">
      {value > 0 && <div className="cp-fill" style={{ width: `${value}%` }} />}
    </div>
  );
}

// Reads the first date of an ETA such as "March 22nd – April 13th 2027"
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const etaStart = (eta) => {
  const start = eta.match(/([A-Za-z]+)\s+(\d{1,2})/);
  const year = eta.match(/\d{4}/);
  if (!start || !year) return null;
  const month = MONTHS.indexOf(start[1].toLowerCase());
  return month < 0 ? null : new Date(Number(year[0]), month, Number(start[2]));
};

const daysAway = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((date - today) / 86400000);
};

// ============================================================================
// 6. SAVED DATA
// The constants above are the starting content. After an admin presses "Save",
// the saved copy in this browser is used instead.
// ============================================================================
const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123!' };
const STORE_KEY = 'atras-portal-data-v1';

const uid = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

// Icons an admin can pick for a project
const ICON_CHOICES = [
  ['network', 'Network', Network], ['shield', 'Shield', ShieldCheck], ['package', 'Package', Package],
  ['wrench', 'Wrench', Wrench], ['snow', 'Cooling', Snowflake], ['server', 'Server', Server],
  ['wifi', 'Wi-Fi', Wifi], ['camera', 'CCTV', Camera], ['power', 'Power', Zap],
  ['monitor', 'Computer', Monitor], ['file', 'Document', FileText],
];
const ICONS = Object.fromEntries(ICON_CHOICES.map(([id, , Icon]) => [id, Icon]));

// Every project owns its equipment, deployment flow and testing scope
const projectExtras = (a = {}) => ({
  poRef: a.poRef || '',
  tier1Title: a.tier1Title || 'Tier 1: rapid delivery',
  tier1Chart: a.tier1Chart || 'Tier 1 delivery',
  tier1: a.tier1 || [],
  tier2Title: a.tier2Title || 'Tier 2: long delivery',
  tier2Chart: a.tier2Chart || 'Tier 2 delivery',
  tier2: a.tier2 || [],
  phases: a.phases || [],
  steps: a.steps || [],
});

// Content saved by the previous version kept one equipment list per client.
// Move it into the project that was following it, so no edits are lost.
const OLD_KEYS = Object.keys(projectExtras());
function upgradeClient(client) {
  const { ...next } = client;
  let activities = [...next.activities];
  const hasOld = ['tier1', 'tier2', 'phases', 'steps'].some((k) => next[k]?.length);
  if (hasOld && activities.length === 0) {
    activities = [{ id: uid('act'), title: 'Devices procurement', shortName: 'Devices', icon: 'package', tracksDelivery: true, hasOfferTab: false, progress: 0, statusLabel: '', date: '', category: '', paymentStatus: '', intro: '', highlights: [] }];
  }
  const owner = Math.max(0, activities.findIndex((a) => a.tracksDelivery));
  next.activities = activities.map((a, i) => ({
    ...a,
    ...projectExtras(hasOld && i === owner && !a.tier1?.length && !a.phases?.length ? next : a),
  }));
  OLD_KEYS.forEach((k) => delete next[k]);
  return next;
}
const upgradeStore = (data) => ({ ...data, projects: data.projects.map(upgradeClient) });

const believeProject = () => ({
  id: 'believe',
  shortName: 'Believe Music',
  login: { ...CLIENT_CREDENTIALS },
  client: CLIENT_INFO,
  welcome: `Thank you for entrusting **PT Atras Teknologi Inovatif** with your office network, server room, electrical, and cooling infrastructure refresh at **${CLIENT_INFO.building}**. This is your personal space to track your project live, from completed network assessments and Fluke certifications to hardware delivery ETAs, upcoming site readiness works, and verified project documents.`,
  cards: [
    { label: 'Assessments', value: '2 / 2', note: 'Paid 100%, completed' },
    { label: 'Items delivered', value: '{delivered} / {total}', note: '{percent}% of invoiced list' },
    { label: 'Hardware & UPS payment', value: '50% paid', note: 'Down payment, PO Q-0146 & Q-0138' },
    { label: 'Electrical, tray & FCU', value: 'Pending PO', note: 'Quotations in the Offer tab' },
  ],
  poRef: 'Q-0146 / Q-0138',
  tier1Title: 'Tier 1: rapid delivery (local / ready stock)',
  tier1Chart: 'Tier 1 Rapid Rack/UPS',
  tier1: TIER_1_RAPID_ITEMS,
  tier2Title: 'Tier 2: long delivery (indent enterprise devices)',
  tier2Chart: 'Tier 2 Indent Devices',
  tier2: TIER_2_LONG_ITEMS,
  activities: [
    {
      id: 'act-benchmark', shortName: 'Network benchmark', chartLabel: 'Jul 29 Benchmark', icon: 'network',
      date: 'July 29, 2026', title: 'Network Benchmark Test', category: 'Site Assessment & Baseline',
      statusLabel: 'Completed', paymentStatus: 'Paid 100%', progress: 100, hasOfferTab: false, tracksDelivery: false,
      intro: 'Comprehensive baseline network performance, throughput, latency, and wireless coverage benchmark testing across PT Believe Music Indonesia’s 25th-floor office at Pacific Century Place to identify bottlenecks prior to infrastructure upgrade.',
      highlights: [
        'Measured wired LAN & Wi-Fi throughput across workstations and meeting rooms',
        'Identified legacy switch uplink & wireless congestion constraints',
        'Baseline report documented and delivered to Believe IT & Global Site Management',
      ],
    },
    {
      id: 'act-fluke', shortName: 'Fluke certification', chartLabel: 'Sep 30 Fluke Audit', icon: 'shield',
      date: 'September 30, 2026', title: 'Network Infrastructure Assessment & Fluke DSX-8000 Test', category: 'Physical Layer Certification',
      statusLabel: 'Completed', paymentStatus: 'Paid 100%', progress: 100, hasOfferTab: false, tracksDelivery: false,
      intro: 'Full physical cabling audit and 100% link certification using Fluke Networks DSX-8000 CableAnalyzer across office data points, accompanied by server room electrical and chilled-water HVAC readiness checks.',
      highlights: [
        '100% Fluke Networks DSX-8000 copper link certification completed',
        'Mapped existing patch panel terminations and rack space constraints',
        'Assessed relocated server room power, grounding, and FCU cooling requirements',
      ],
    },
    {
      id: 'act-procurement', shortName: 'Devices & UPS', chartLabel: '', icon: 'package',
      date: 'Active • PO Q-0146 & Q-0138', title: 'Network Devices & UPS Procurement (Indent & Delivery)', category: '50% DP Paid • Distributor Indent Active',
      statusLabel: '', paymentStatus: '50% Down Payment', progress: 0, hasOfferTab: false, tracksDelivery: true,
      intro: '50% Down Payment has been settled under PO Q-0146 and PO Q-0138. All Tier 1 Rapid Delivery and Tier 2 Long Delivery enterprise network devices (Cisco Catalyst 9200L, Meraki Wi-Fi 7, Netgate 4200 MAX) and APC UPS units are locked with distributors—with ready-stock rack items already delivered and remaining batches tracked below.',
      highlights: [
        '50% Down Payment verified across Invoice 0057-INV-BMI & 0058-INV-BMI',
        '{delivered} of {total} line items already delivered; remaining ETAs tracked in real time',
        'Early deliveries safely stored at PT Atras warehouse at no extra cost until site readiness',
      ],
    },
    {
      id: 'act-electrical', shortName: 'Electrical & tray', chartLabel: 'Electrical & Tray', icon: 'wrench',
      date: 'Pending PO & DP', title: 'Electrical & Network Tray Works (Relocated Server Room)', category: 'Prerequisite Infrastructure Scope',
      statusLabel: 'Waiting on PO', paymentStatus: 'Pending Quotation / PO', progress: 0, hasOfferTab: true, tracksDelivery: false,
      intro: 'Dedicated electrical feeder distribution, grounding busbar tie-in, and separated network cable tray installation for the relocated server room at Pacific Century Place 25th Floor. Currently awaiting Purchase Order and Down Payment approval from PT Believe Music Indonesia to mobilize.',
      highlights: [
        'Separated structured network cable tray routing to the new server room',
        'Dedicated power distribution lines & building management work-permit prep',
        'Prerequisite milestone required before 27U rack assembly & hardware staging begin',
      ],
    },
    {
      id: 'act-fcu', shortName: 'FCU server AC', chartLabel: 'FCU Server AC', icon: 'snow',
      date: 'Pending PO & DP', title: 'FCU AC Installation for Server Room', category: 'Chilled-Water HVAC Cooling Scope',
      statusLabel: 'Waiting on PO', paymentStatus: 'Pending Quotation / PO', progress: 0, hasOfferTab: true, tracksDelivery: false,
      intro: 'Dedicated Chilled-Water Fan Coil Unit (FCU) air-conditioning installation for the relocated server room to maintain 24/7 thermal stability for the Cisco switches, Netgate firewalls, and APC On-Line UPS. Currently awaiting Purchase Order approval from PT Believe Music Indonesia.',
      highlights: [
        'Dedicated server room cooling integrated with Pacific Century Place chilled-water loop',
        'Condensate drain piping, motorized valve, and thermostat control',
        'Awaiting client PO issuance to begin MEP fabrication & building permit submission',
      ],
    },
  ],
  quotations: Object.entries(OFFER_QUOTATIONS).flatMap(([activityId, list]) =>
    list.map((q) => ({ ...q, activityId }))
  ),
  documents: ALL_DOCUMENTS,
  phases: PROCUREMENT_WORKFLOW_PHASES,
  steps: STAGING_AND_TESTING_SCOPE,
});

const emptyProject = ({ companyName, shortName, username, password }) => ({
  id: uid('project'),
  shortName,
  login: { username, password },
  client: {
    companyName, industry: '', building: '', streetAddress: '', city: '', clientPics: [],
    contractorInfo: { ...CLIENT_INFO.contractorInfo },
  },
  welcome: 'Thank you for entrusting **PT Atras Teknologi Inovatif** with your project. This is your personal space to track progress and find your project documents.',
  cards: [{ label: 'Items delivered', value: '{delivered} / {total}', note: '{percent}% of the list' }],
  activities: [], quotations: [], documents: [],
});

const defaultStore = () =>
  upgradeStore(
    JSON.parse(
      JSON.stringify({
        projects: [believeProject()],
        about: { ...ABOUT_US_DATA, whyChoose: ABOUT_US_DATA.whyChoose.map(({ title, desc }) => ({ title, desc })) },
      })
    )
  );

const isValidStore = (data) =>
  Array.isArray(data?.projects) &&
  data.projects.every((p) => p?.login && p?.client?.contractorInfo && Array.isArray(p.activities)) &&
  Array.isArray(data?.about?.competencies);

function loadStore() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORE_KEY));
    if (isValidStore(saved)) return upgradeStore(saved);
  } catch {
    /* storage unavailable or damaged: fall back to the starting content */
  }
  return defaultStore();
}

function saveStore(data) {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

// Shows a client's uploaded logo, or a building icon until one is added
function ClientLogo({ client, size = 'h-11 w-11' }) {
  return client.logo ? (
    <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl p-1 ${size}`} style={{ background: '#fff' }}>
      <img src={client.logo} alt={`${client.companyName} logo`} className="max-h-full max-w-full object-contain" />
    </span>
  ) : (
    <span className={`cp-tile flex shrink-0 items-center justify-center ${size}`}>
      <Building2 className="cp-accent h-1/2 w-1/2" />
    </span>
  );
}

// Shrinks the chosen picture so it fits in browser storage
function readLogo(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 400 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('not an image'));
    };
    img.src = url;
  });
}

function LogoField({ field, value, onChange }) {
  const [error, setError] = useState('');
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setError('');
      onChange(await readLogo(file));
    } catch {
      setError('That file is not a picture. Choose a PNG or JPG.');
    }
  };
  return (
    <div className="space-y-2 sm:col-span-2">
      <p className="text-xs font-medium">{field.label}</p>
      <div className="flex flex-wrap items-center gap-3">
        <ClientLogo client={{ logo: value, companyName: 'Client' }} size="h-20 w-20" />
        <label className="cp-btn cp-btn-ghost cursor-pointer px-4 py-2 text-xs">
          <Upload className="h-3.5 w-3.5" /> {value ? 'Change logo' : 'Upload logo'}
          <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={pick} className="sr-only" />
        </label>
        {value && (
          <button type="button" onClick={() => onChange('')} className="cp-btn cp-btn-ghost px-4 py-2 text-xs">
            <Trash2 className="h-3.5 w-3.5" /> Remove
          </button>
        )}
      </div>
      {error && <p role="alert" className="text-xs" style={{ color: '#ffd48a' }}>{error}</p>}
    </div>
  );
}

// PDFs are too large for localStorage, so uploads go into IndexedDB
const MAX_FILE_MB = 10;

function fileStore(mode, action) {
  return new Promise((resolve, reject) => {
    const open = window.indexedDB.open('atras-portal-files', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('files');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('files', mode);
      const request = action(tx.objectStore('files'));
      tx.oncomplete = () => {
        db.close();
        resolve(request.result);
      };
      tx.onerror = tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}

const putFile = (id, blob) => fileStore('readwrite', (files) => files.put(blob, id));
const getFile = (id) => fileStore('readonly', (files) => files.get(id));

async function uploadFile(file) {
  const allowed = file.type === 'application/pdf' || /^image\/(png|jpe?g|webp)$/.test(file.type);
  if (!allowed) throw new Error('Choose a PDF, PNG or JPG file.');
  if (file.size > MAX_FILE_MB * 1024 * 1024) throw new Error(`The file is larger than ${MAX_FILE_MB} MB.`);
  const fileId = uid('file');
  try {
    await putFile(fileId, file);
  } catch {
    throw new Error('This browser could not store the file. It may be full or in private mode.');
  }
  return { fileId, fileName: file.name, fileUrl: '' };
}

// Returns a link for an uploaded file, or the typed link for files in /public
function useFileLink({ fileId, fileUrl }) {
  const [stored, setStored] = useState({ id: null, url: '' });
  useEffect(() => {
    if (!fileId) return undefined;
    let url = '';
    let alive = true;
    getFile(fileId)
      .catch(() => null)
      .then((blob) => {
        if (!alive) return;
        url = blob ? URL.createObjectURL(blob) : '';
        setStored({ id: fileId, url });
      });
    return () => {
      alive = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [fileId]);
  if (!fileId) return { url: fileUrl, loading: false };
  return { url: stored.id === fileId ? stored.url : '', loading: stored.id !== fileId };
}

function FileActions({ file, viewLabel = 'View', onToast = () => {} }) {
  const { url, loading } = useFileLink(file);
  if (loading) return <span className="cp-badge">Loading…</span>;
  if (!url) return <span className="cp-badge">{file.fileId ? 'File is not on this device' : 'File not added yet'}</span>;
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2">
      <a href={url} target="_blank" rel="noreferrer" onClick={() => onToast(`Opening ${file.fileName}...`)} className="cp-btn cp-btn-ghost px-3.5 py-2 text-xs">
        <ExternalLink className="h-3.5 w-3.5" /> {viewLabel}
      </a>
      <a href={url} download={file.fileName} onClick={() => onToast(`Downloading ${file.fileName}...`)} className="cp-btn cp-btn-primary px-3.5 py-2 text-xs">
        <Download className="h-3.5 w-3.5" /> Download
      </a>
    </div>
  );
}

// A button that opens the file picker and hands back the stored file
function UploadButton({ label, onDone, primary }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onDone(await uploadFile(file));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };
  return (
    <span className="inline-flex flex-col gap-1">
      <label className={`cp-btn cursor-pointer px-4 py-2 text-xs ${primary ? 'cp-btn-primary' : 'cp-btn-ghost'}`}>
        <Upload className="h-3.5 w-3.5" /> {busy ? 'Uploading…' : label}
        <input type="file" accept="application/pdf,image/png,image/jpeg,image/webp" onChange={pick} disabled={busy} className="sr-only" />
      </label>
      {error && <span role="alert" className="text-xs" style={{ color: '#ffd48a' }}>{error}</span>}
    </span>
  );
}

const DOCUMENT_TYPES = ['Quotation', 'Purchase Order', 'Invoice', 'Technical Report', 'Other'];
const byType = (a, b) => {
  const rank = (d) => (DOCUMENT_TYPES.indexOf(d.category) + 1 || DOCUMENT_TYPES.length + 1);
  return rank(a) - rank(b);
};

// The three quick upload buttons on a project's Documents tab
function DocumentUploads({ documents, onChange }) {
  const add = (category, status) => (file) =>
    onChange([
      ...documents,
      {
        id: uid('doc'),
        category,
        status,
        title: file.fileName.replace(/\.[^.]+$/, ''),
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        available: true,
        ...file,
      },
    ]);
  return (
    <div className="flex flex-wrap items-start gap-3 sm:col-span-2">
      <UploadButton primary label="Upload quotation" onDone={add('Quotation', 'Done')} />
      <UploadButton primary label="Upload purchase order" onDone={add('Purchase Order', 'Received')} />
      <UploadButton primary label="Upload invoice" onDone={add('Invoice', 'Issued')} />
      <p className="cp-muted w-full text-[11px]">PDF, PNG or JPG up to {MAX_FILE_MB} MB. After uploading, press Save changes.</p>
    </div>
  );
}

// The file slot inside one document or quotation
function FileField({ field, item, onChange }) {
  return (
    <div className="space-y-2 sm:col-span-2">
      <p className="text-xs font-medium">{field.label}</p>
      <div className="flex flex-wrap items-center gap-2">
        {(item.fileId || item.fileUrl) && <FileActions file={item} />}
        <UploadButton label={item.fileId || item.fileUrl ? 'Replace file' : 'Upload file'} onDone={onChange} />
      </div>
      {item.fileName && <p className="cp-mono cp-muted break-all text-[11px]">{item.fileName}</p>}
    </div>
  );
}

// ============================================================================
// 7. ADMIN PAGES
// ============================================================================
function AdminHeader({ subtitle, client, children }) {
  return (
    <header className="cp-line sticky top-0 z-30 border-b backdrop-blur-xl" style={{ background: 'rgba(3,8,19,.82)' }}>
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Logo className="h-7" />
          {client?.logo && <ClientLogo client={client} size="h-9 w-9" />}
          <div className="cp-line min-w-0 border-l pl-4">
            <p className="truncate text-xs font-semibold">{subtitle}</p>
            <p className="cp-mono cp-accent text-[10px] tracking-[0.25em]">ADMIN</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      </div>
    </header>
  );
}

function AdminProjects({ store, onOpen, onAdd, onDelete, onRestore, onReset, onLogout }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ companyName: '', shortName: '', username: '', password: '' });
  const [message, setMessage] = useState('');
  const fileRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    const values = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    if (Object.values(values).some((v) => !v)) return setMessage('Fill in all four fields.');
    const taken = [ADMIN_CREDENTIALS.username, ...store.projects.map((p) => p.login.username)];
    if (taken.some((name) => name.toLowerCase() === values.username.toLowerCase())) {
      return setMessage('That client ID is already used. Choose another one.');
    }
    setMessage('');
    onAdd(emptyProject(values));
  };

  const backup = async () => {
    const files = {};
    const ids = store.projects.flatMap((p) => [...p.documents, ...p.quotations].map((d) => d.fileId).filter(Boolean));
    for (const id of ids) {
      const blob = await getFile(id).catch(() => null);
      if (blob) {
        files[id] = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(blob);
        });
      }
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify({ ...store, files })], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `atras-portal-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const restore = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!isValidStore(data)) throw new Error('wrong shape');
      if (!window.confirm('Replace all current content with this backup?')) return;
      const { files = {}, ...content } = data;
      for (const [id, dataUrl] of Object.entries(files)) {
        await putFile(id, await (await fetch(dataUrl)).blob());
      }
      onRestore(upgradeStore(content));
    } catch {
      setMessage('That file is not a portal backup.');
    }
  };

  return (
    <div key="admin-projects" className="cp-root relative min-h-screen">
      <Backdrop calm />
      <AdminHeader subtitle="PT Atras Teknologi Inovatif">
        <button type="button" onClick={onLogout} className="cp-btn cp-btn-ghost px-3.5 py-2 text-xs">
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </AdminHeader>

      <main className="cp-page relative z-10 mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
        <PageHeader title="Choose a client" text="Open a client to edit their logo, projects and portal." />

        <div className="space-y-4">
          {store.projects.map((p) => {
            const items = p.activities.flatMap((a) => [...a.tier1, ...a.tier2]);
            return (
              <div key={p.id} className="cp-card cp-card-link flex items-center gap-3 p-2 pr-4">
                <button type="button" onClick={() => onOpen(p.id)} className="flex min-w-0 flex-1 items-center gap-4 rounded-xl p-3 text-left">
                  <ClientLogo client={p.client} size="h-12 w-12" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-base font-semibold">{p.client.companyName}</span>
                    <span className="cp-muted mt-1 block text-xs">
                      Client ID: {p.login.username}. {p.activities.length} projects, {items.filter((i) => i.delivered).length}/{items.length} items delivered.
                    </span>
                  </span>
                  <ChevronRight className="cp-accent h-5 w-5 shrink-0" />
                </button>
                {p.id !== 'believe' && (
                  <button type="button" onClick={() => window.confirm(`Delete ${p.client.companyName}? This cannot be undone.`) && onDelete(p.id)} className="cp-btn cp-btn-ghost p-2" aria-label={`Delete ${p.client.companyName}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {adding ? (
          <form onSubmit={submit} className="cp-card space-y-4 p-5 sm:p-6">
            <CardTitle icon={Plus} title="New client" text="The client signs in with the ID and password you set here." />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[['companyName', 'Company name'], ['shortName', 'Short name'], ['username', 'Client ID'], ['password', 'Client password']].map(([key, label]) => (
                <label key={key} className="block text-xs font-medium">
                  {label}
                  <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="cp-input mt-2 px-3 py-2.5 text-sm" autoComplete="off" />
                </label>
              ))}
            </div>
            <div className="flex gap-3">
              <button type="submit" className="cp-btn cp-btn-primary px-5 py-2.5 text-sm">Create client</button>
              <button type="button" onClick={() => setAdding(false)} className="cp-btn cp-btn-ghost px-5 py-2.5 text-sm">Cancel</button>
            </div>
          </form>
        ) : (
          <button type="button" onClick={() => setAdding(true)} className="cp-btn cp-btn-ghost w-full border-dashed py-5 text-sm">
            <Plus className="h-4 w-4" /> Add client
          </button>
        )}

        {message && <p role="alert" className="cp-tile-active px-4 py-3 text-xs">{message}</p>}

        <section className="cp-card space-y-3 p-5">
          <CardTitle icon={FileText} title="Your saved content" text="Changes are stored in this browser only. Keep a backup, or use it to move them to another computer." />
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={backup} className="cp-btn cp-btn-ghost px-4 py-2 text-xs"><Download className="h-3.5 w-3.5" /> Download backup</button>
            <button type="button" onClick={() => fileRef.current.click()} className="cp-btn cp-btn-ghost px-4 py-2 text-xs">Restore backup</button>
            <button type="button" onClick={() => window.confirm('Discard every saved change and added client, and go back to the content written in App.jsx?') && onReset()} className="cp-btn cp-btn-ghost px-4 py-2 text-xs">Reset to original content</button>
            <input ref={fileRef} type="file" accept=".json,application/json" onChange={restore} className="hidden" />
          </div>
        </section>
      </main>
    </div>
  );
}

// ---------- The edit form, described as data ----------
const text = (key, label, extra) => ({ key, label, type: 'text', ...extra });
const area = (key, label, extra) => ({ key, label, type: 'textarea', wide: true, ...extra });
const lines = (key, label) => ({ key, label, type: 'lines', wide: true, hint: 'One per line.' });
const check = (key, label, extra) => ({ key, label, type: 'checkbox', ...extra });
const select = (key, label, options) => ({ key, label, type: 'select', options });
const group = (key, label, fields) => ({ key, label, type: 'group', fields });
const list = (key, label, fields, make, name) => ({ key, label, type: 'list', fields, make, name });
const logo = (key, label) => ({ key, label, type: 'logo' });
const icons = (key, label) => ({ key, label, type: 'icon' });
const fileSlot = { key: 'upload', label: 'File', type: 'file', apply: ({ upload, ...item }) => ({ ...item, ...upload }) };
const fileLink = text('fileUrl', 'Or a file link', { wide: true, hint: 'Only for files already in public/docs on GitHub, for example /docs/YourFile.pdf', apply: (item) => (item.fileUrl ? { ...item, fileId: '' } : item) });

const equipmentFields = [
  check('delivered', 'Delivered', { apply: (item) => (!item.delivered && item.eta === 'Delivered' ? { ...item, eta: '' } : item) }),
  text('item', 'Item / equipment'),
  text('spec', 'Part number / specification'),
  text('qty', 'Quantity'),
  text('eta', 'Expected delivery', { hint: 'For example: December 14th-15th, 2026' }),
];
const newItem = () => ({ id: uid('item'), item: '', spec: '', qty: '1 Unit', eta: '', delivered: false });

const addressFields = [text('label', 'Label'), text('building', 'Building'), lines('lines', 'Address lines')];

const EDITOR_SECTIONS = [
  { id: 'client', label: 'Client & logo', icon: Building2 },
  { id: 'home', label: 'Home page', icon: Home },
  { id: 'projects', label: 'Projects', icon: Activity },
  { id: 'about', label: 'About Us', icon: Info },
];

const CLIENT_FIELDS = [
  group('client', 'Company', [
    logo('logo', 'Company logo'),
    text('companyName', 'Company name'), text('industry', 'Industry'), text('building', 'Building'),
    text('streetAddress', 'Street address'), text('city', 'City'),
    list('clientPics', 'Persons in charge', [text('name', 'Name'), text('role', 'Role'), area('scope', 'Responsibility')], () => ({ name: '', role: '', scope: '' }), (p) => p.name),
    group('contractorInfo', 'Atras team', [
      text('company', 'Company'), text('role', 'Role'), text('projectLead', 'Project lead'), text('leadTitle', 'Lead title'),
      text('teamSize', 'Team size'), text('whatsapp', 'WhatsApp number'), text('whatsappUrl', 'WhatsApp link'), text('email', 'Email'),
    ]),
  ]),
  text('shortName', 'Short name'),
  group('login', 'Client login', [text('username', 'Client ID'), text('password', 'Password')]),
];

const HOME_FIELDS = [
  area('welcome', 'Welcome message', { hint: 'Put **two stars** around words to make them bold.' }),
  list('cards', 'Summary cards', [text('label', 'Label'), text('value', 'Value'), text('note', 'Note')], () => ({ label: '', value: '', note: '' }), (c) => c.label),
];

const ABOUT_FIELDS = [
  area('intro', 'Introduction'), area('history', 'Company history'), lines('competencies', 'Core competencies'), area('businessOverview', 'Business overview'),
  group('officeAddress', 'Office', addressFields), group('warehouseAddress', 'Warehouse', addressFields),
  list('whyChoose', 'Why choose Atras', [text('title', 'Title'), area('desc', 'Description')], () => ({ title: '', desc: '' }), (w) => w.title),
];

// ---------- One project: its own tabs ----------
const equipmentName = (i) => `${i.delivered ? '✓ ' : ''}${i.item}`;

const PROJECT_TABS = [
  {
    id: 'details', label: 'Details', icon: Info,
    fields: [
      icons('icon', 'Icon'),
      text('title', 'Title'), text('shortName', 'Short name (milestone track)'),
      text('date', 'Date'), text('category', 'Category'), text('paymentStatus', 'Payment status'),
      text('statusLabel', 'Status text'), { key: 'progress', label: 'Progress (%)', type: 'number' }, text('chartLabel', 'Chart label'),
      check('tracksDelivery', 'Calculate progress from this project’s equipment', { hint: 'Replaces the status text and progress number above.' }),
      check('hasOfferTab', 'Show the Offer tab to the client'),
      area('intro', 'Introduction'), lines('highlights', 'Highlights'),
    ],
  },
  {
    id: 'equipment', label: 'Equipment', icon: Package,
    fields: [
      text('poRef', 'PO reference'),
      text('tier1Title', 'Tier 1 heading'), text('tier1Chart', 'Tier 1 chart label'),
      list('tier1', 'Tier 1 items', equipmentFields, newItem, equipmentName),
      text('tier2Title', 'Tier 2 heading'), text('tier2Chart', 'Tier 2 chart label'),
      list('tier2', 'Tier 2 items', equipmentFields, newItem, equipmentName),
    ],
  },
  {
    id: 'documents', label: 'Documents', icon: FileCheck2, owned: 'documents',
    fields: [
      { key: 'documents', label: 'Upload', type: 'uploads' },
      list('documents', 'Quotations, purchase orders, invoices and reports', [
        fileSlot,
        text('title', 'Title'), select('category', 'Type', DOCUMENT_TYPES.map((t) => [t, t])), text('date', 'Date'), text('status', 'Status'),
        text('fileName', 'File name'), fileLink,
      ], () => ({ id: uid('doc'), title: '', category: 'Invoice', date: '', status: '', fileName: '', fileUrl: '', available: true }), (d) => `${d.category}: ${d.title}`),
    ],
  },
  {
    id: 'quotations', label: 'Quotations', icon: FileText, owned: 'quotations',
    fields: [
      list('quotations', 'Offer quotations', [
        text('title', 'Title'), text('refCode', 'Reference code'),
        fileSlot,
        check('expired', 'Expired'), text('expiryNote', 'Note to client', { wide: true }),
        text('fileName', 'File name'), fileLink,
      ], () => ({ id: uid('quo'), title: '', refCode: '', expired: false, expiryNote: '', fileName: '', fileUrl: '' }), (q) => q.title),
    ],
  },
  {
    id: 'flow', label: 'Deployment flow', icon: Truck,
    fields: [
      list('phases', 'Phases', [text('code', 'Code'), select('status', 'Status', [['completed', 'Completed'], ['active', 'Active'], ['upcoming', 'Upcoming']]), text('title', 'Title', { wide: true }), area('description', 'Description')], () => ({ code: 'PHASE', title: '', status: 'upcoming', description: '' }), (p) => `${p.code} ${p.title}`),
      list('steps', 'Site readiness and testing steps', [text('step', 'Number'), text('title', 'Title'), area('detail', 'Detail')], () => ({ step: '', title: '', detail: '' }), (s) => `${s.step} ${s.title}`),
    ],
  },
];

const newActivity = () => ({
  id: uid('act'), title: 'New project', shortName: '', chartLabel: '', date: '', category: '', paymentStatus: '',
  statusLabel: 'Not started', progress: 0, icon: 'file', tracksDelivery: false, hasOfferTab: false, intro: '', highlights: [],
  ...projectExtras(),
});

// Puts edited entries back without disturbing the order of other projects' entries
function mergeOwned(all, activityId, edited) {
  const queue = edited.map((entry) => ({ ...entry, activityId }));
  const merged = all.flatMap((entry) => (entry.activityId !== activityId ? [entry] : queue.length ? [queue.shift()] : []));
  return [...merged, ...queue];
}

function ProjectList({ client, onChange, onOpen }) {
  const { activities } = client;
  const move = (from, to) => {
    const next = [...activities];
    [next[from], next[to]] = [next[to], next[from]];
    onChange({ ...client, activities: next });
  };
  const remove = (act) => {
    if (!window.confirm(`Remove "${act.title}" with its equipment, documents and quotations?`)) return;
    onChange({
      ...client,
      activities: activities.filter((a) => a.id !== act.id),
      documents: client.documents.filter((d) => d.activityId !== act.id),
      quotations: client.quotations.filter((q) => q.activityId !== act.id),
    });
  };
  const add = () => {
    const act = newActivity();
    onChange({ ...client, activities: [...activities, act] });
    onOpen(act.id);
  };

  return (
    <div className="space-y-3">
      {activities.map((act, index) => {
        const Icon = ICONS[act.icon] || FileText;
        const items = act.tier1.length + act.tier2.length;
        const docs = client.documents.filter((d) => d.activityId === act.id).length;
        return (
          <div key={act.id} className="cp-card cp-card-link flex flex-wrap items-center gap-2 p-2 sm:flex-nowrap sm:pr-4">
            <button type="button" onClick={() => onOpen(act.id)} className="flex w-full min-w-0 items-center gap-4 rounded-xl p-3 text-left sm:flex-1">
              <span className="cp-node cp-node-done"><Icon className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{act.title || 'Untitled project'}</span>
                <span className="cp-muted mt-1 block text-xs">{items} equipment, {docs} documents, {act.phases.length} phases</span>
              </span>
              <ChevronRight className="cp-accent h-5 w-5 shrink-0" />
            </button>
            <div className="ml-auto flex">
              <button type="button" disabled={index === 0} onClick={() => move(index, index - 1)} className="cp-nav p-1.5 disabled:opacity-30" aria-label={`Move ${act.title} up`}><ChevronUp className="h-4 w-4" /></button>
              <button type="button" disabled={index === activities.length - 1} onClick={() => move(index, index + 1)} className="cp-nav p-1.5 disabled:opacity-30" aria-label={`Move ${act.title} down`}><ChevronDown className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(act)} className="cp-nav p-1.5" aria-label={`Remove ${act.title}`}><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        );
      })}
      <button type="button" onClick={add} className="cp-btn cp-btn-ghost w-full border-dashed py-4 text-sm"><Plus className="h-4 w-4" /> Add project</button>
    </div>
  );
}

function ProjectEditor({ client, activity, tabId, onTab, onBack, onChange }) {
  const tab = PROJECT_TABS.find((t) => t.id === tabId) || PROJECT_TABS[0];
  const Icon = ICONS[activity.icon] || FileText;
  const value = tab.owned
    ? { [tab.owned]: client[tab.owned].filter((entry) => entry.activityId === activity.id) }
    : activity;

  const change = (next) =>
    onChange(
      tab.owned
        ? { ...client, [tab.owned]: mergeOwned(client[tab.owned], activity.id, next[tab.owned]) }
        : { ...client, activities: client.activities.map((a) => (a.id === activity.id ? next : a)) }
    );

  return (
    <div className="space-y-4">
      <button type="button" onClick={onBack} className="cp-btn cp-btn-ghost px-4 py-2 text-xs"><ArrowLeft className="h-3.5 w-3.5" /> All projects</button>
      <div className="flex items-center gap-4">
        <span className="cp-node cp-node-done"><Icon className="h-5 w-5" /></span>
        <h2 className="min-w-0 text-lg font-semibold">{activity.title || 'Untitled project'}</h2>
      </div>
      <div className="cp-tile cp-scroll flex gap-1 overflow-x-auto p-1">
        {PROJECT_TABS.map(({ id, label, icon: TabIcon }) => (
          <button key={id} type="button" onClick={() => onTab(id)} aria-pressed={tab.id === id} className={`cp-nav flex shrink-0 items-center gap-2 px-3.5 py-2 text-xs font-semibold ${tab.id === id ? 'cp-nav-on' : ''}`}>
            <TabIcon className="h-3.5 w-3.5" /> {label}
          </button>
        ))}
      </div>
      <section key={`${activity.id}-${tab.id}`} className="cp-card p-4 sm:p-6">
        <FieldGrid fields={tab.fields} value={value} onChange={change} />
      </section>
    </div>
  );
}

function Field({ field, item, value, onChange }) {
  if (field.type === 'file') return <FileField field={field} item={item} onChange={onChange} />;
  if (field.type === 'group') {
    return (
      <fieldset className="cp-tile p-4 sm:col-span-2">
        <legend className="px-2 text-sm font-semibold">{field.label}</legend>
        <FieldGrid fields={field.fields} value={value} onChange={onChange} />
      </fieldset>
    );
  }
  if (field.type === 'list') return <ListField field={field} items={value || []} onChange={onChange} />;
  if (field.type === 'uploads') return <DocumentUploads documents={value || []} onChange={onChange} />;
  if (field.type === 'logo') return <LogoField field={field} value={value} onChange={onChange} />;
  if (field.type === 'icon') {
    return (
      <div className="sm:col-span-2">
        <p className="text-xs font-medium">{field.label}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {ICON_CHOICES.map(([id, label, Icon]) => (
            <button key={id} type="button" onClick={() => onChange(id)} aria-pressed={value === id} className={`flex w-[4.75rem] flex-col items-center gap-1.5 py-3 text-[11px] ${value === id ? 'cp-tile-active' : 'cp-tile cp-muted'}`}>
              <Icon className="h-5 w-5" /> {label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const hint = field.hint && <span className="cp-muted mt-1 block text-[11px] font-normal">{field.hint}</span>;
  if (field.type === 'checkbox') {
    return (
      <label className="flex items-start gap-3 text-xs font-medium sm:col-span-2">
        <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 shrink-0" />
        <span>{field.label}{hint}</span>
      </label>
    );
  }

  const shared = { className: 'cp-input mt-1.5 px-3 py-2 text-sm font-normal' };
  let control;
  if (field.type === 'textarea' || field.type === 'lines') {
    const isLines = field.type === 'lines';
    control = (
      <textarea {...shared} rows={4} value={isLines ? (value || []).join('\n') : value || ''} onChange={(e) => onChange(isLines ? e.target.value.split('\n') : e.target.value)} />
    );
  } else if (field.type === 'select') {
    control = (
      <select {...shared} value={value || ''} onChange={(e) => onChange(e.target.value)}>
        {!field.options.some(([id]) => id === value) && <option value={value || ''}>Choose…</option>}
        {field.options.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
    );
  } else if (field.type === 'number') {
    control = (
      <input {...shared} type="number" min="0" max="100" value={value ?? 0} onChange={(e) => onChange(Math.min(100, Math.max(0, Number(e.target.value) || 0)))} />
    );
  } else {
    control = <input {...shared} type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} />;
  }

  return (
    <label className={`block text-xs font-medium ${field.wide ? 'sm:col-span-2' : ''}`}>
      {field.label}
      {control}
      {hint}
    </label>
  );
}

function FieldGrid({ fields, value, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {fields.map((field) => (
        <Field
          key={`${field.key}-${field.type}`}
          field={field}
          item={value}
          value={value?.[field.key]}
          onChange={(next) => {
            const updated = { ...value, [field.key]: next };
            onChange(field.apply ? field.apply(updated) : updated);
          }}
        />
      ))}
    </div>
  );
}

function ListField({ field, items, onChange }) {
  const [keys, setKeys] = useState(() => items.map(() => uid('row')));
  const [openKey, setOpenKey] = useState(null);

  const move = (from, to) => {
    const next = [...items];
    const nextKeys = [...keys];
    [next[from], next[to]] = [next[to], next[from]];
    [nextKeys[from], nextKeys[to]] = [nextKeys[to], nextKeys[from]];
    setKeys(nextKeys);
    onChange(next);
  };

  const add = () => {
    const key = uid('row');
    setKeys([...keys, key]);
    setOpenKey(key);
    onChange([...items, field.make()]);
  };

  const remove = (index) => {
    if (!window.confirm('Remove this entry?')) return;
    setKeys(keys.filter((_, i) => i !== index));
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2 sm:col-span-2">
      <p className="text-sm font-semibold">{field.label}</p>
      {items.map((item, index) => {
        const key = keys[index] ?? index;
        const open = openKey === key;
        return (
          <div key={key} className={open ? 'cp-tile-active' : 'cp-tile'}>
            <div className="flex items-center gap-1 p-2">
              <button type="button" onClick={() => setOpenKey(open ? null : key)} aria-expanded={open} className="flex min-w-0 flex-1 items-center gap-2 rounded px-1 py-1 text-left text-xs font-medium">
                <ChevronRight className={`cp-accent h-4 w-4 shrink-0 ${open ? 'rotate-90' : ''}`} />
                <span className="truncate">{field.name(item)?.trim() || 'New entry'}</span>
              </button>
              <button type="button" disabled={index === 0} onClick={() => move(index, index - 1)} className="cp-nav p-1.5 disabled:opacity-30" aria-label="Move up"><ChevronUp className="h-4 w-4" /></button>
              <button type="button" disabled={index === items.length - 1} onClick={() => move(index, index + 1)} className="cp-nav p-1.5 disabled:opacity-30" aria-label="Move down"><ChevronDown className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(index)} className="cp-nav p-1.5" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
            </div>
            {open && (
              <div className="cp-line border-t p-4">
                <FieldGrid fields={field.fields} value={item} onChange={(next) => onChange(items.map((it, i) => (i === index ? next : it)))} />
              </div>
            )}
          </div>
        );
      })}
      <button type="button" onClick={add} className="cp-btn cp-btn-ghost px-4 py-2 text-xs"><Plus className="h-3.5 w-3.5" /> Add</button>
    </div>
  );
}

function AdminEditor({ draft, dirty, section, openId, tabId, onOpenProject, onTab, onSection, onChange, onSave, onDiscard, onBack, onPreview, onLogout, notice }) {
  const current = EDITOR_SECTIONS.find((s) => s.id === section) || EDITOR_SECTIONS[0];
  const client = draft.project;
  const setClient = (project) => onChange({ ...draft, project });
  const activity = current.id === 'projects' ? client.activities.find((a) => a.id === openId) : null;

  return (
    <div key="admin-editor" className="cp-root relative min-h-screen">
      <Backdrop calm />
      <AdminHeader subtitle={draft.project.client.companyName} client={draft.project.client}>
        <button type="button" onClick={onBack} className="cp-btn cp-btn-ghost px-3 py-2 text-xs"><ArrowLeft className="h-3.5 w-3.5" /> Projects</button>
        <button type="button" onClick={onPreview} className="cp-btn cp-btn-ghost px-3 py-2 text-xs"><Eye className="h-3.5 w-3.5" /> Preview</button>
        <button type="button" onClick={onSave} disabled={!dirty} className="cp-btn cp-btn-primary px-4 py-2 text-xs disabled:opacity-40">{dirty ? 'Save changes' : 'Saved'}</button>
        <button type="button" onClick={onLogout} className="cp-btn cp-btn-ghost px-3 py-2 text-xs" aria-label="Sign Out"><LogOut className="h-3.5 w-3.5" /></button>
      </AdminHeader>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
        <aside className="shrink-0 lg:w-60">
          <nav className="cp-card cp-scroll flex gap-1 overflow-x-auto p-2 lg:sticky lg:top-[5.5rem] lg:flex-col">
            {EDITOR_SECTIONS.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" onClick={() => onSection(id)} className={`cp-nav flex shrink-0 items-center gap-3 px-3.5 py-3 text-left text-[13px] font-medium ${current.id === id ? 'cp-nav-on' : ''}`}>
                <Icon className="h-4 w-4 shrink-0" /> {label}
              </button>
            ))}
          </nav>
        </aside>

        <main key={current.id} className="cp-page min-w-0 flex-1 space-y-5">
          {!activity && (
            <PageHeader
              title={current.label}
              text={
                current.id === 'about' ? 'This page is the same for every client.'
                  : current.id === 'projects' ? 'Open a project to edit its details, equipment, documents, quotations and deployment flow.'
                    : 'Edit below, then press Save changes.'
              }
            />
          )}
          {notice && <p role="status" className="cp-tile-active px-4 py-3 text-xs">{notice}</p>}
          {current.id === 'projects' ? (
            activity ? (
              <ProjectEditor client={client} activity={activity} tabId={tabId} onTab={onTab} onBack={() => onOpenProject(null)} onChange={setClient} />
            ) : (
              <ProjectList client={client} onChange={setClient} onOpen={onOpenProject} />
            )
          ) : (
            <section className="cp-card p-4 sm:p-6">
              {current.id === 'client' && <FieldGrid fields={CLIENT_FIELDS} value={client} onChange={setClient} />}
              {current.id === 'home' && <FieldGrid fields={HOME_FIELDS} value={client} onChange={setClient} />}
              {current.id === 'about' && <FieldGrid fields={ABOUT_FIELDS} value={draft.about} onChange={(about) => onChange({ ...draft, about })} />}
            </section>
          )}
          {dirty && (
            <div className="flex gap-3">
              <button type="button" onClick={onSave} className="cp-btn cp-btn-primary px-5 py-2.5 text-sm">Save changes</button>
              <button type="button" onClick={onDiscard} className="cp-btn cp-btn-ghost px-5 py-2.5 text-sm">Discard changes</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// ============================================================================
// 8. CLIENT PORTAL (shows one project)
// ============================================================================
const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);

function ClientPortal({ project, about, preview, onExit }) {
  const [activeNav, setActiveNav] = useState('home');
  const [selectedActivityId, setSelectedActivityId] = useState(null);
  const [activityDetailTab, setActivityDetailTab] = useState('overview'); // 'overview' | 'offer'
  const [tierFilter, setTierFilter] = useState('ALL');
  const [itemSearch, setItemSearch] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const phaseRailRef = useRef(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeNav, selectedActivityId]);

  const CLIENT_INFO = project.client;
  const ABOUT_US_DATA = about;
  const ALL_DOCUMENTS = [...project.documents].sort(byType);

  // Totals across every project
  const allProcurementItems = project.activities.flatMap((a) =>
    [...a.tier1, ...a.tier2].map((row) => ({ ...row, activityId: a.id }))
  );
  const deliveredCount = allProcurementItems.filter((i) => i.delivered).length;
  const totalItemsCount = allProcurementItems.length;
  const countDelivered = (rows) => rows.filter((i) => i.delivered).length;

  // Fills {delivered}, {total} and {percent} in texts written by the admin
  const fill = (value = '', done = deliveredCount, total = totalItemsCount) =>
    value
      .replaceAll('{delivered}', done)
      .replaceAll('{total}', total)
      .replaceAll('{percent}', percent(done, total));

  const ACTIVITIES = project.activities.map((a) => {
    const items = [...a.tier1, ...a.tier2];
    const done = countDelivered(items);
    const progress = a.tracksDelivery ? percent(done, items.length) : a.progress;
    return {
      ...a,
      progress,
      isDone: progress >= 100,
      statusLabel: a.tracksDelivery ? `In Delivery (${done}/${items.length} Items Delivered)` : a.statusLabel,
      highlights: a.highlights.filter(Boolean).map((h) => fill(h, done, items.length)),
      icon: ICONS[a.icon] || FileText,
    };
  });

  const chartWorkstreams = ACTIVITIES.flatMap((a) =>
    a.tracksDelivery && a.tier1.length + a.tier2.length > 0
      ? [[a.tier1Chart, a.tier1], [a.tier2Chart, a.tier2]]
          .filter(([, rows]) => rows.length > 0)
          .map(([label, rows]) => ({ label, value: percent(countDelivered(rows), rows.length), tag: `${countDelivered(rows)}/${rows.length}` }))
      : [{
          label: a.chartLabel || a.shortName || a.title,
          value: a.progress,
          tag: a.isDone ? '100% Done' : a.progress > 0 ? `${a.progress}%` : a.statusLabel === 'Waiting on PO' ? 'Awaiting PO' : a.statusLabel,
        }]
  );

  const selectedActivity = ACTIVITIES.find((a) => a.id === selectedActivityId) || null;

  // The open project's own equipment and deployment flow
  const TIER_1_RAPID_ITEMS = selectedActivity?.tier1 || [];
  const TIER_2_LONG_ITEMS = selectedActivity?.tier2 || [];
  const PROCUREMENT_WORKFLOW_PHASES = selectedActivity?.phases || [];
  const STAGING_AND_TESTING_SCOPE = selectedActivity?.steps || [];
  const projectItems = [...TIER_1_RAPID_ITEMS, ...TIER_2_LONG_ITEMS];

  const openActivityDetail = (actId, tab = 'overview') => {
    setActiveNav('activities');
    setSelectedActivityId(actId);
    setActivityDetailTab(tab);
    setTierFilter('ALL');
    setItemSearch('');
  };

  const triggerToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToastMsg(msg);
    toastTimer.current = setTimeout(() => setToastMsg(''), 3500);
  };

  const goTo = (id) => {
    setActiveNav(id);
    setSelectedActivityId(null);
    setActivityDetailTab('overview');
  };

  const scrollPhases = (dir) => {
    phaseRailRef.current?.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
  };

  const filterItems = (rows) => {
    const q = itemSearch.toLowerCase();
    return rows.filter((row) => `${row.item} ${row.spec} ${row.delivered ? 'Delivered' : row.eta}`.toLowerCase().includes(q));
  };

  const lead = CLIENT_INFO.contractorInfo;

  const stateOf = (act) => (act.isDone ? 'done' : act.progress > 0 ? 'live' : 'wait');
  const stateBadge = { done: 'cp-badge-done', live: 'cp-badge-blue', wait: 'cp-badge-wait' };
  const stateText = (act) =>
    ({ done: 'Completed', live: 'In progress', wait: act.statusLabel || 'Not started' })[stateOf(act)];

  const completedCount = ACTIVITIES.filter((a) => a.isDone).length;

  // Undelivered items grouped by arrival window, soonest first
  const arrivals = Object.values(
    allProcurementItems
      .filter((i) => !i.delivered)
      .reduce((groups, row) => {
        const date = etaStart(row.eta);
        const key = date ? date.getTime() : row.eta;
        groups[key] = groups[key] || { date, eta: row.eta, items: [] };
        groups[key].items.push(row);
        return groups;
      }, {})
  ).sort((a, b) => (a.date ? a.date.getTime() : Infinity) - (b.date ? b.date.getTime() : Infinity));

  const activeOffers = selectedActivity ? project.quotations.filter((q) => q.activityId === selectedActivity.id) : [];
  const activityDocs = selectedActivity
    ? ALL_DOCUMENTS.filter((d) => d.activityId === selectedActivity.id)
    : [];

  const fileActions = (file, viewLabel) => <FileActions file={file} viewLabel={viewLabel} onToast={triggerToast} />;

  const renderTier = (title, rows, delivered) => {
    const visible = filterItems(rows);
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold">{title}</h3>
          <span className="cp-mono cp-accent text-xs">{delivered}/{rows.length} delivered</span>
        </div>
        <div className="cp-tile cp-scroll overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="cp-line cp-muted border-b">
                <th className="px-4 py-3 font-medium">Item / equipment</th>
                <th className="px-4 py-3 font-medium">Part number / specification</th>
                <th className="px-4 py-3 font-medium">Qty</th>
                <th className="px-4 py-3 font-medium">Expected delivery</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id} className="cp-line border-b last:border-0 hover:bg-white/[0.03]">
                  <td className="px-4 py-3 font-medium">{row.item}</td>
                  <td className="cp-muted px-4 py-3">{row.spec}</td>
                  <td className="cp-mono whitespace-nowrap px-4 py-3">{row.qty}</td>
                  <td className="px-4 py-3">
                    <span className={`cp-badge ${row.delivered ? 'cp-badge-done' : 'cp-badge-blue'}`}>
                      {row.delivered && <Check className="h-3 w-3" />}
                      {row.delivered ? 'Delivered' : row.eta || 'To be confirmed'}
                    </span>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={4} className="cp-muted px-4 py-6 text-center">
                    No equipment matches “{itemSearch}”. Try another name, part number or month.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div key="portal" className="cp-root relative flex min-h-screen flex-col">
      <Backdrop calm />

      {/* Header */}
      <header className="cp-line sticky top-0 z-30 border-b backdrop-blur-xl" style={{ background: 'rgba(3,8,19,.78)' }}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <Logo className="h-7" />
            {CLIENT_INFO.logo && <ClientLogo client={CLIENT_INFO} size="h-9 w-9" />}
            <div className="cp-line min-w-0 border-l pl-4">
              <p className="truncate text-xs font-semibold">{CLIENT_INFO.companyName}</p>
              <p className="cp-mono cp-accent whitespace-nowrap text-[10px] tracking-[0.08em] sm:tracking-[0.25em]">CLIENT PORTAL</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden md:block">
              <span className="cp-pill cp-mono px-4 py-1.5 text-[10px] tracking-[0.12em]">
                <span className="cp-dot" />
                LIVE PROJECT WORKSPACE
              </span>
            </div>
            <button type="button" onClick={onExit} className="cp-btn cp-btn-ghost px-3.5 py-2 text-xs">
              {preview ? <ArrowLeft className="h-3.5 w-3.5" /> : <LogOut className="h-3.5 w-3.5" />}
              <span className="sr-only sm:not-sr-only">{preview ? 'Back to admin' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
        {/* Sidebar */}
        <aside className="shrink-0 lg:w-60">
          <div className="flex flex-col gap-4 lg:sticky lg:top-[5.5rem]">
            <nav className="cp-card cp-scroll flex gap-1 overflow-x-auto p-2 lg:flex-col">
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => goTo(id)}
                  aria-current={activeNav === id ? 'page' : undefined}
                  className={`cp-nav flex shrink-0 items-center gap-3 px-3.5 py-3 text-left text-[13px] font-medium ${activeNav === id ? 'cp-nav-on' : ''}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              ))}
            </nav>

            <div className="cp-card hidden p-4 lg:block">
              <p className="cp-muted text-xs">Your project lead</p>
              <p className="mt-1 text-sm font-semibold">{lead.projectLead}</p>
              <p className="cp-muted text-xs">{lead.company}</p>
              <div className="cp-line mt-3 space-y-2 border-t pt-3 text-xs">
                <a href={lead.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline">
                  <Phone className="cp-accent h-3.5 w-3.5" /> {lead.whatsapp}
                </a>
                <a href={`mailto:${lead.email}`} className="flex items-center gap-2 hover:underline">
                  <Mail className="cp-accent h-3.5 w-3.5" /> {lead.email}
                </a>
                <p className="flex items-center gap-2">
                  <Video className="cp-accent h-3.5 w-3.5" /> Google Meet / Teams Ready
                </p>
              </div>
            </div>
          </div>
        </aside>

        <span key={`bar-${activeNav}-${selectedActivityId}-${activityDetailTab}`} className="cp-pagebar" aria-hidden="true" />
        <main key={`${activeNav}-${selectedActivityId}-${activityDetailTab}`} className="cp-page min-w-0 flex-1 space-y-6">
          {/* ===================== HOME ===================== */}
          {activeNav === 'home' && (
            <>
              <section className="cp-card relative overflow-hidden p-6 sm:p-9">
                <CircuitTraces
                  viewBox="0 0 260 200"
                  className="pointer-events-none absolute right-0 top-0 hidden h-full xl:block"
                  paths={['M260 40 H170 L120 90 H60', 'M260 74 H196 L150 120 V168 H100', 'M260 146 H206 L184 168']}
                  nodes={[[60, 90, true], [100, 168], [184, 168]]}
                />
                <div className="relative max-w-2xl">
                  {CLIENT_INFO.logo && (
                    <div className="mb-5"><ClientLogo client={CLIENT_INFO} size="h-20 w-20" /></div>
                  )}
                  <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                    Welcome,<br />
                    <span className="cp-glow-text">{CLIENT_INFO.companyName}</span>
                  </h1>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {project.welcome.split('**').map((part, i) =>
                      i % 2 ? <strong key={i} className="text-white">{part}</strong> : part
                    )}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" onClick={() => goTo('activities')} className="cp-btn cp-btn-primary px-5 py-3 text-sm">
                      Track deliveries <ArrowRight className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => goTo('documents')} className="cp-btn cp-btn-ghost px-5 py-3 text-sm">
                      Open invoices & documents
                    </button>
                  </div>
                </div>
              </section>

              {/* Milestone track */}
              <section className="cp-card p-5 sm:p-6">
                <CardTitle title="Project milestones" text="Select a milestone to see its scope, payment status and documents">
                  <span className="cp-mono cp-accent text-xs">{completedCount} of {ACTIVITIES.length} completed</span>
                </CardTitle>
{ACTIVITIES.length === 0 && <p className="cp-muted mt-4 text-sm">No milestones yet.</p>}
                <ol className="mt-6 flex flex-col md:flex-row">
                  {ACTIVITIES.map((act, i) => {
                    const Icon = act.icon;
                    const state = stateOf(act);
                    const next = ACTIVITIES[i + 1];
                    return (
                      <li key={act.id} className="relative md:flex-1">
                        {next && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[21px] top-11 h-[calc(100%-2.75rem)] w-0.5 md:left-[calc(50%+22px)] md:top-[21px] md:h-0.5 md:w-[calc(100%-44px)]"
                            style={{ background: act.isDone ? '#3b82f6' : 'rgba(120,150,210,.22)' }}
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => openActivityDetail(act.id)}
                          className="group flex w-full items-start gap-4 rounded-xl pb-6 text-left md:flex-col md:items-center md:gap-3 md:px-1 md:pb-0 md:text-center"
                        >
                          <span className={`cp-node ${state === 'done' ? 'cp-node-done' : ''} ${state === 'live' ? 'cp-node-live' : ''}`}>
                            {state === 'done' ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                          </span>
                          <span className="flex flex-col gap-1.5 md:items-center">
                            <span className="text-[13px] font-semibold group-hover:underline">{act.shortName || act.title}</span>
                            <span className={`cp-badge ${stateBadge[state]} self-start md:self-center`}>
                              {state === 'live' ? `${act.progress}% ${act.tracksDelivery ? 'delivered' : 'done'}` : stateText(act)}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* Summary */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {project.cards.map((card, i) => {
                  const Icon = [CheckCircle2, Package, FileCheck2, Wrench][i % 4];
                  return (
                    <div key={i} className="cp-card p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="cp-muted text-xs">{card.label}</span>
                        <Icon className="cp-accent h-4 w-4 shrink-0" />
                      </div>
                      <p className="mt-3 text-2xl font-semibold tracking-tight">{fill(card.value)}</p>
                      <p className="cp-muted mt-1 text-xs">{fill(card.note)}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <section className="cp-card p-5 sm:p-6">
                  <CardTitle icon={Activity} title="Workstream completion" text="Audits, procurement and site works" />
{chartWorkstreams.length === 0 && <p className="cp-muted mt-4 text-sm">No workstreams yet.</p>}
                  <div className="mt-5 space-y-4">
                    {chartWorkstreams.map((item, i) => (
                      <div key={i}>
                        <div className="mb-2 flex justify-between gap-3 text-xs">
                          <span className="font-medium">{item.label}</span>
                          <span className="cp-mono cp-muted">{item.tag}</span>
                        </div>
                        <Progress value={item.value} />
                      </div>
                    ))}
                  </div>
                </section>

                <section className="cp-card p-5 sm:p-6">
                  <CardTitle icon={Truck} title="Next arrivals" text="Hardware still on the way" />
                  <div className="mt-4 space-y-3">
                    {arrivals.length === 0 && <p className="cp-muted text-sm">{totalItemsCount ? 'All items have been delivered.' : 'No equipment listed yet.'}</p>}
                    {arrivals.slice(0, 3).map((group, i) => {
                      const days = group.date ? daysAway(group.date) : null;
                      return (
                        <button
                          type="button"
                          key={group.eta}
                          onClick={() => openActivityDetail(group.items[0].activityId)}
                          className={`block w-full p-4 text-left ${i === 0 ? 'cp-tile-active' : 'cp-tile'}`}
                        >
                          <span className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-semibold">{group.eta || 'Date to be confirmed'}</span>
                            {days !== null && days >= 0 && (
                              <span className="cp-badge cp-badge-blue">
                                {days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`}
                              </span>
                            )}
                          </span>
                          <span className="cp-muted mt-1.5 block text-xs leading-relaxed">
                            {group.items[0].item}
                            {group.items.length > 1 && ` and ${group.items.length - 1} more`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            </>
          )}

          {/* ===================== CLIENT INFORMATION ===================== */}
          {activeNav === 'client-info' && (
            <>
              <PageHeader title="Client information" text="Company profile, site location, your persons in charge, and the Atras project team." />

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <section className="cp-card p-5 sm:p-6">
                  <CardTitle icon={Building2} title="Organization & office" />
                  <div className="mt-4 space-y-3">
                    <div className="cp-tile flex items-center gap-4 p-4">
                      <ClientLogo client={CLIENT_INFO} size="h-14 w-14" />
                      <div className="min-w-0">
                        <p className="text-base font-semibold">{CLIENT_INFO.companyName}</p>
                        <p className="cp-muted mt-1 text-xs">{CLIENT_INFO.industry}</p>
                      </div>
                    </div>
                    <div className="cp-tile flex gap-3 p-4 text-xs leading-relaxed">
                      <MapPin className="cp-accent mt-0.5 h-4 w-4 shrink-0" />
                      <div>
                        <p className="cp-muted">Deployment site</p>
                        <p className="mt-1 text-sm font-semibold">{CLIENT_INFO.building}</p>
                        <p className="text-slate-300">{CLIENT_INFO.streetAddress}</p>
                        <p className="cp-muted">{CLIENT_INFO.city}</p>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="cp-card p-5 sm:p-6">
                  <CardTitle icon={User} title={`${project.shortName} persons in charge`} />
                  <div className="mt-4 space-y-3">
                    {CLIENT_INFO.clientPics.map((pic, i) => (
                      <div key={i} className="cp-tile p-4 text-xs">
                        <p className="text-sm font-semibold">{pic.name}</p>
                        <p className="cp-accent mt-0.5">{pic.role}</p>
                        <p className="cp-muted mt-2 leading-relaxed">{pic.scope}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <section className="cp-card p-5 sm:p-6">
                <CardTitle icon={ShieldCheck} title="Project management & system integrator team" />
                <div className="mt-4 grid grid-cols-1 gap-3 text-xs md:grid-cols-3">
                  <div className="cp-tile p-4">
                    <p className="cp-muted">Appointed contractor</p>
                    <p className="mt-1.5 text-sm font-semibold">{lead.company}</p>
                    <p className="cp-muted mt-1">{lead.role}</p>
                  </div>
                  <div className="cp-tile p-4">
                    <p className="cp-muted">Project lead & field team</p>
                    <p className="mt-1.5 text-sm font-semibold">{lead.projectLead}</p>
                    <p className="cp-muted mt-1">{lead.leadTitle}, {lead.teamSize}</p>
                  </div>
                  <div className="cp-tile p-4">
                    <p className="cp-muted">Direct contact</p>
                    <a href={lead.whatsappUrl} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 hover:underline">
                      <Phone className="cp-accent h-3.5 w-3.5" /> {lead.whatsapp}
                    </a>
                    <a href={`mailto:${lead.email}`} className="mt-2 flex items-center gap-2 hover:underline">
                      <Mail className="cp-accent h-3.5 w-3.5" /> {lead.email}
                    </a>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* ===================== ACTIVITY LIST ===================== */}
          {activeNav === 'activities' && !selectedActivity && (
            <>
              <PageHeader title="Projects" text="Open a project to see its scope, payment status, progress, documents and quotations." />
{ACTIVITIES.length === 0 && <p className="cp-card cp-muted p-5 text-sm">No projects have been added yet.</p>}
              <div className="space-y-4">
                {ACTIVITIES.map((act) => {
                  const Icon = act.icon;
                  const state = stateOf(act);
                  const attached = ALL_DOCUMENTS.filter((d) => d.activityId === act.id).length;
                  return (
                    <button
                      type="button"
                      key={act.id}
                      onClick={() => openActivityDetail(act.id)}
                      className="cp-card cp-card-link flex w-full flex-col gap-5 p-5 text-left xl:flex-row xl:items-center"
                    >
                      <span className={`cp-node ${state === 'done' ? 'cp-node-done' : ''} ${state === 'live' ? 'cp-node-live' : ''}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="block min-w-0 flex-1">
                        <span className="cp-muted block text-xs">{act.date}</span>
                        <span className="mt-1 block text-base font-semibold">{act.title}</span>
                        <span className="cp-muted mt-1 line-clamp-2 text-xs leading-relaxed">{act.intro}</span>
                        <span className="mt-3 flex flex-wrap gap-2">
                          <span className={`cp-badge ${stateBadge[state]}`}>{stateText(act)}</span>
                          <span className="cp-badge">Payment: {act.paymentStatus}</span>
                          <span className="cp-badge">{act.hasOfferTab ? 'Offer available' : `${attached} document(s)`}</span>
                        </span>
                      </span>
                      <span className="block shrink-0 xl:w-64">
                        <span className="mb-2 flex justify-between gap-3 text-xs">
                          <span className="cp-muted">{act.statusLabel}</span>
                          <span className="cp-mono font-semibold">{act.progress}%</span>
                        </span>
                        <Progress value={act.progress} />
                        <span className="cp-accent mt-3 flex items-center justify-end gap-1 text-xs font-semibold">
                          Open details <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* ===================== ACTIVITY DETAIL ===================== */}
          {activeNav === 'activities' && selectedActivity && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => goTo('activities')} className="cp-btn cp-btn-ghost px-4 py-2.5 text-xs">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to all projects
                </button>
                {(selectedActivity.hasOfferTab || activeOffers.length > 0) && (
                  <div className="cp-tile flex gap-1 p-1">
                    {[['overview', 'Scope & status'], ['offer', 'Offer']].map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActivityDetailTab(id)}
                        aria-pressed={activityDetailTab === id}
                        className={`cp-nav px-4 py-1.5 text-xs font-semibold ${activityDetailTab === id ? 'cp-nav-on' : ''}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <section className="cp-card p-5 sm:p-7">
                <div className="flex flex-wrap gap-2">
                  <span className="cp-badge">{selectedActivity.date}</span>
                  <span className="cp-badge cp-badge-blue">Payment: {selectedActivity.paymentStatus}</span>
                  <span className={`cp-badge ${stateBadge[stateOf(selectedActivity)]}`}>{selectedActivity.statusLabel}</span>
                </div>
                <h1 className="mt-4 text-2xl font-semibold tracking-tight">{selectedActivity.title}</h1>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">{selectedActivity.intro}</p>
                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="cp-muted">{selectedActivity.category}</span>
                    <span className="cp-mono font-semibold">{selectedActivity.progress}% complete</span>
                  </div>
                  <Progress value={selectedActivity.progress} />
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {selectedActivity.highlights.map((h, i) => (
                    <li key={i} className="cp-tile flex items-start gap-2.5 p-3.5 text-xs leading-relaxed text-slate-300">
                      <CheckCircle2 className="cp-accent mt-0.5 h-4 w-4 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </section>

              {activityDetailTab === 'offer' ? (
                <section className="cp-card space-y-4 p-5 sm:p-6">
                  <CardTitle icon={FileText} title="Offer" text={`Quotation files for ${selectedActivity.title}`}>
                    {activeOffers.some((q) => q.expired) && (
                      <span className="cp-badge cp-badge-wait">
                        <AlertCircle className="h-3.5 w-3.5" /> Quotation expired
                      </span>
                    )}
                  </CardTitle>

                  {activeOffers.some((q) => q.expired) && (
                  <div className="cp-tile-active flex items-start gap-3 p-4 text-xs leading-relaxed">
                    <AlertCircle className="cp-accent mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-semibold">To renew the price and validity, contact {lead.projectLead}.</p>
                      <p className="mt-1 text-slate-300">
                        Email <a href={`mailto:${lead.email}`} className="cp-accent underline">{lead.email}</a> or
                        WhatsApp <a href={lead.whatsappUrl} target="_blank" rel="noreferrer" className="cp-accent underline">{lead.whatsapp}</a>.
                      </p>
                    </div>
                  </div>
                  )}
                  {activeOffers.length === 0 && <p className="cp-muted text-xs">No quotation has been added yet.</p>}

                  {activeOffers.map((q) => (
                    <div key={q.id} className="cp-tile flex flex-col gap-4 p-5">
                      <div>
                        <div className="flex flex-wrap gap-2">
                          <span className="cp-badge">Ref: {q.refCode}</span>
                          {q.expired && <span className="cp-badge cp-badge-wait">Expired</span>}
                        </div>
                        <h3 className="mt-3 text-sm font-semibold">{q.title}</h3>
                        <p className="cp-mono cp-muted mt-1 break-all text-[11px]">{q.fileName}</p>
                        <p className="cp-accent mt-2 text-xs">{q.expiryNote}</p>
                      </div>
                      {fileActions(q, 'View quotation')}
                    </div>
                  ))}
                </section>
              ) : (
                <>
                  <section className="cp-card p-5 sm:p-6">
                    <CardTitle icon={FileCheck2} title="Attached documents" />
                    <div className="mt-4 space-y-3">
                      {activityDocs.map((doc) => (
                        <div key={doc.id} className="cp-tile flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                          <div className="min-w-0">
                            <p className="cp-muted text-xs">{doc.category}, {doc.date}</p>
                            <p className="mt-1 text-sm font-semibold">{doc.title}</p>
                          </div>
                          {fileActions(doc)}
                        </div>
                      ))}
                      {activityDocs.length === 0 && (
                        <div className="cp-tile flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                          <p className="cp-muted text-xs">
                            {selectedActivity.hasOfferTab
                              ? 'The quotation is in the Offer tab.'
                              : 'Documents will be attached once the PO and down payment for this scope are issued.'}
                          </p>
                          {selectedActivity.hasOfferTab && (
                            <button type="button" onClick={() => setActivityDetailTab('offer')} className="cp-btn cp-btn-primary shrink-0 px-4 py-2 text-xs">
                              Open Offer tab <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </section>

                  {PROCUREMENT_WORKFLOW_PHASES.length > 0 && (
                      <section className="cp-card p-5 sm:p-6">
                        <CardTitle title="Deployment flow" text="Phase by phase, from start to handover">
                          <div className="flex gap-2">
                            <button type="button" onClick={() => scrollPhases('left')} className="cp-btn cp-btn-ghost p-2" aria-label="Previous phase">
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button type="button" onClick={() => scrollPhases('right')} className="cp-btn cp-btn-ghost p-2" aria-label="Next phase">
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        </CardTitle>
                        <div ref={phaseRailRef} className="cp-scroll mt-6 flex snap-x overflow-x-auto pb-4">
                          {PROCUREMENT_WORKFLOW_PHASES.map((ph, i) => (
                            <div key={i} className="flex w-[280px] shrink-0 snap-start flex-col sm:w-[320px]">
                              <div className="flex items-center">
                                <span className={`cp-node cp-mono text-sm ${ph.status === 'completed' ? 'cp-node-done' : ''} ${ph.status === 'active' ? 'cp-node-live' : ''}`} style={{ margin: '14px 0 14px 14px' }}>
                                  {ph.status === 'completed' ? <Check className="h-5 w-5" /> : i + 1}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="h-0.5 flex-1"
                                  style={{
                                    background: ph.status === 'completed' ? '#3b82f6' : 'rgba(120,150,210,.22)',
                                    visibility: i === PROCUREMENT_WORKFLOW_PHASES.length - 1 ? 'hidden' : 'visible',
                                  }}
                                />
                              </div>
                              <div className={`mr-4 flex-1 p-4 ${ph.status === 'active' ? 'cp-tile-active' : 'cp-tile'}`}>
                                <span className={`cp-badge capitalize ${ph.status === 'completed' ? 'cp-badge-done' : ''} ${ph.status === 'active' ? 'cp-badge-blue' : ''}`}>
                                  {ph.status}
                                </span>
                                <h3 className="mt-3 text-xs font-semibold leading-snug">{ph.title}</h3>
                                <p className="cp-muted mt-2 text-xs leading-relaxed">{ph.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                  )}

                  {STAGING_AND_TESTING_SCOPE.length > 0 && (
                      <section className="cp-card p-5 sm:p-6">
                        <CardTitle icon={Wrench} title="Site readiness, staging and testing scope" />
                        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                          {STAGING_AND_TESTING_SCOPE.map((sc) => (
                            <div key={sc.title} className="cp-tile p-4">
                              <div className="flex items-start gap-3">
                                <span className="cp-mono cp-accent text-sm font-semibold">{sc.step}</span>
                                <h3 className="text-xs font-semibold leading-relaxed">{sc.title}</h3>
                              </div>
                              <p className="cp-muted mt-2 text-xs leading-relaxed">{sc.detail}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                  )}

                  {projectItems.length > 0 && (
                      <section className="cp-card space-y-5 p-5 sm:p-6">
                        <CardTitle
                          icon={Package}
                          title="Equipment delivery schedule"
                          text={`${countDelivered(projectItems)} of ${projectItems.length} items delivered (${percent(countDelivered(projectItems), projectItems.length)}%)${selectedActivity.poRef ? `, PO ${selectedActivity.poRef}` : ''}`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="relative">
                              <Search className="cp-muted absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
                              <input
                                type="text"
                                value={itemSearch}
                                onChange={(e) => setItemSearch(e.target.value)}
                                placeholder="Search equipment or ETA"
                                aria-label="Search equipment or ETA"
                                className="cp-input py-2 pl-9 pr-3 text-xs"
                              />
                            </div>
                            <div className="cp-tile flex gap-1 p-1">
                              {[['ALL', 'All'], ['TIER 1', 'Tier 1'], ['TIER 2', 'Tier 2']].map(([id, label]) => (
                                <button
                                  key={id}
                                  type="button"
                                  onClick={() => setTierFilter(id)}
                                  aria-pressed={tierFilter === id}
                                  className={`cp-nav px-3 py-1 text-xs font-medium ${tierFilter === id ? 'cp-nav-on' : ''}`}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </CardTitle>
                        {tierFilter !== 'TIER 2' && TIER_1_RAPID_ITEMS.length > 0 && renderTier(selectedActivity.tier1Title, TIER_1_RAPID_ITEMS, countDelivered(TIER_1_RAPID_ITEMS))}
                        {tierFilter !== 'TIER 1' && TIER_2_LONG_ITEMS.length > 0 && renderTier(selectedActivity.tier2Title, TIER_2_LONG_ITEMS, countDelivered(TIER_2_LONG_ITEMS))}
                      </section>
                  )}
                </>
              )}
            </>
          )}

          {/* ===================== DOCUMENTS ===================== */}
          {activeNav === 'documents' && (
            <>
              <PageHeader title="Invoices & documents" text="Quotations, purchase orders, invoices and reports." />
{ALL_DOCUMENTS.length === 0 && <p className="cp-card cp-muted p-5 text-sm">No documents have been added yet.</p>}
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {ALL_DOCUMENTS.map((doc) => (
                  <article key={doc.id} className="cp-card flex flex-col justify-between gap-5 p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="cp-badge cp-badge-blue">{doc.category}</span>
                        {doc.status && <span className="cp-badge cp-badge-done">{doc.status}</span>}
                      </div>
                      <h2 className="mt-4 text-sm font-semibold leading-relaxed">{doc.title}</h2>
                      <p className="cp-muted mt-1.5 text-xs">{doc.date}</p>
                      <p className="cp-mono cp-muted mt-1 break-all text-[11px]">{doc.fileName}</p>
                    </div>
                    <div className="cp-line flex justify-end border-t pt-4">{fileActions(doc)}</div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* ===================== ABOUT US ===================== */}
          {activeNav === 'about-us' && (
            <>
              <section className="cp-card relative overflow-hidden p-6 sm:p-9">
                <CircuitTraces
                  viewBox="0 0 260 200"
                  className="pointer-events-none absolute right-0 top-0 hidden h-full xl:block"
                  paths={['M260 50 H180 L130 100 H70', 'M260 90 H206 L170 126 V160 H120']}
                  nodes={[[70, 100, true], [120, 160]]}
                />
                <div className="relative max-w-2xl">
                  <Logo className="h-11" />
                  <h1 className="mt-4 text-2xl font-semibold tracking-tight">PT Atras Teknologi Inovatif</h1>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{ABOUT_US_DATA.intro}</p>
                </div>
              </section>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <section className="cp-card p-5 sm:p-6">
                  <CardTitle title="Company history" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{ABOUT_US_DATA.history}</p>
                  <ul className="mt-4 space-y-2">
                    {ABOUT_US_DATA.competencies.filter(Boolean).map((item, i) => (
                      <li key={i} className="cp-tile flex items-center gap-2.5 px-4 py-3 text-xs font-medium">
                        <CheckCircle2 className="cp-accent h-4 w-4 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="cp-card p-5 sm:p-6">
                  <CardTitle title="Business overview" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{ABOUT_US_DATA.businessOverview}</p>
                </section>
              </div>

              <section className="cp-card p-5 sm:p-6">
                <CardTitle icon={MapPin} title="Office & warehouse" />
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {[[ABOUT_US_DATA.officeAddress, Building2], [ABOUT_US_DATA.warehouseAddress, Warehouse]].map(([place, Icon]) => (
                    <div key={place.label} className="cp-tile flex gap-3 p-4">
                      <Icon className="cp-accent h-5 w-5 shrink-0" />
                      <div className="text-xs leading-relaxed">
                        <p className="cp-muted">{place.label}</p>
                        <p className="mt-1 text-sm font-semibold">{place.building}</p>
                        {place.lines.map((line, i) => (
                          <p key={i} className="text-slate-300">{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="cp-card p-5 sm:p-6">
                <CardTitle icon={Award} title="Why choose Atras?" />
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ABOUT_US_DATA.whyChoose.map(({ title, desc }, i) => {
                    const Icon = [Award, Layers, ShieldCheck, Shield][i % 4];
                    return (
                    <div key={i} className="cp-tile p-4">
                      <div className="flex items-center gap-3">
                        <Icon className="cp-accent h-5 w-5 shrink-0" />
                        <h3 className="text-sm font-semibold">{title}</h3>
                      </div>
                      <p className="cp-muted mt-2 text-xs leading-relaxed">{desc}</p>
                    </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}
        </main>
      </div>

      {toastMsg && (
        <div role="status" className="cp-card fixed bottom-5 right-5 z-50 flex max-w-[90vw] items-center gap-2 px-4 py-3 text-xs font-medium">
          <FileText className="cp-accent h-4 w-4 shrink-0" />
          <span className="break-all">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. APP: intro, login, and who sees what
// ============================================================================
export default function App() {
  const [store, setStore] = useState(loadStore);
  const [session, setSession] = useState(null); // null | { role: 'admin' } | { role: 'client', projectId }
  const [adminView, setAdminView] = useState('projects'); // 'projects' | 'editor' | 'preview'
  const [draft, setDraft] = useState(null); // the project being edited
  const [dirty, setDirty] = useState(false);
  const [section, setSection] = useState('client');
  const [openProjectId, setOpenProjectId] = useState(null);
  const [projectTab, setProjectTab] = useState('details');
  const [notice, setNotice] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [transition, setTransition] = useState(null); // 'sweep' | 'portal' | null
  const transitionTimers = useRef([]);
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [session, showIntro, adminView, section, openProjectId]);

  useEffect(() => {
    prepareLogo();
    return () => transitionTimers.current.forEach(clearTimeout);
  }, []);

  // Warn before closing the tab with unsaved edits
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  // Covers the screen, swaps the page underneath, then reveals it
  const changeScreen = (type, swap) => {
    if (transition) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swap();
      return;
    }
    setTransition(type);
    transitionTimers.current = [
      setTimeout(swap, WIPE_SWAP),
      setTimeout(() => setTransition(null), WIPE_END[type]),
    ];
  };

  // Ring of light wherever a button or link is pressed
  const ripple = (e) => {
    if (!e.target.closest('button, a')) return;
    const dot = document.createElement('span');
    dot.className = 'cp-ripple';
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    e.currentTarget.appendChild(dot);
    setTimeout(() => dot.remove(), 600);
  };

  const commit = (next) => {
    setStore(next);
    const stored = saveStore(next);
    setNotice(stored ? 'Saved. The client portal now shows these changes on this computer.' : 'Not stored: browser storage is full or blocked. Use a smaller logo image, then save again.');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const name = usernameInput.trim();
    const isAdmin = name === ADMIN_CREDENTIALS.username && passwordInput === ADMIN_CREDENTIALS.password;
    const project = store.projects.find((p) => p.login.username === name && p.login.password === passwordInput);
    if (!isAdmin && !project) {
      setLoginError('Client ID or password is incorrect. Please check and try again.');
      return;
    }
    setLoginError('');
    changeScreen('portal', () => {
      setAdminView('projects');
      setSession(isAdmin ? { role: 'admin' } : { role: 'client', projectId: project.id });
    });
  };

  const openProject = (project) => {
    setDraft(JSON.parse(JSON.stringify({ project, about: store.about })));
    setDirty(false);
    setSection('client');
    setOpenProjectId(null);
    setNotice('');
    setAdminView('editor');
  };

  const saveDraft = () => {
    const { login, id } = draft.project;
    const username = login.username.trim();
    const clash = [ADMIN_CREDENTIALS.username, ...store.projects.filter((p) => p.id !== id).map((p) => p.login.username)]
      .some((other) => other.toLowerCase() === username.toLowerCase());
    if (!username || !login.password || clash) {
      setNotice('Not saved. Every client needs a password and a client ID that nobody else uses.');
      return;
    }
    const project = { ...draft.project, login: { ...login, username } };
    setDraft({ ...draft, project });
    setDirty(false);
    commit({ about: draft.about, projects: store.projects.map((p) => (p.id === id ? project : p)) });
  };

  const confirmLeave = () => !dirty || window.confirm('You have unsaved changes. Leave without saving?');

  const handleLogout = () => {
    if (!confirmLeave()) return;
    changeScreen('sweep', () => {
      setSession(null);
      setDraft(null);
      setDirty(false);
      setUsernameInput('');
      setPasswordInput('');
      setShowPassword(false);
    });
  };

  // Shared wrapper: styles, press effect and the screen transition
  const frame = (screen) => (
    <div onPointerDown={ripple}>
      <style>{THEME_CSS}</style>
      {screen}
      {transition && <Transition type={transition} />}
    </div>
  );

  if (showIntro && !session) {
    return frame(<Intro key="intro" onStart={() => changeScreen('sweep', () => setShowIntro(false))} />);
  }

  if (!session) {
    return frame(
      <div key="login" className="cp-root relative min-h-screen w-full">
        <Backdrop />

        <div className="relative z-10 grid min-h-screen grid-cols-1 gap-10 p-4 sm:p-8 lg:grid-cols-[minmax(0,42%)_1fr] lg:gap-16 lg:p-12">
          {/* Sign-in card */}
          <div className="cp-card flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
            <div className="mx-auto flex w-full max-w-md flex-col">
              <Logo className="h-14" align="items-start self-start" />
              <p className="mt-4 text-sm font-bold tracking-[0.16em]">PT. ATRAS TEKNOLOGI INOVATIF</p>
              <p className="cp-mono cp-accent mt-1 text-sm tracking-[0.3em]">CLIENT PORTAL</p>

              <h1 className="mt-12 text-3xl font-bold tracking-tight">Welcome back</h1>
              <p className="cp-muted mt-2 text-sm">Login to your account to continue</p>

              <form onSubmit={handleLogin} className="mt-9 space-y-5">
                <div>
                  <label htmlFor="cp-user" className="mb-2 block text-sm font-medium">Client ID</label>
                  <div className="relative">
                    <User className="cp-muted absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2" />
                    <input
                      id="cp-user"
                      type="text"
                      autoComplete="username"
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder="Enter your Client ID"
                      required
                      className="cp-input py-3.5 pl-12 pr-4 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cp-pass" className="mb-2 block text-sm font-medium">Password</label>
                  <div className="relative">
                    <Lock className="cp-muted absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2" />
                    <input
                      id="cp-pass"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Enter your password"
                      required
                      className="cp-input py-3.5 pl-12 pr-12 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="cp-muted absolute right-4 top-1/2 -translate-y-1/2 rounded hover:text-white"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div role="alert" className="cp-tile-active flex items-center gap-2 px-4 py-3 text-xs">
                    <AlertCircle className="cp-accent h-4 w-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button type="submit" className="cp-btn cp-btn-primary w-full py-4 text-base">
                  Sign In <ArrowRight className="h-5 w-5" />
                </button>
              </form>

              <p className="cp-muted mt-12 text-sm">
                Need help? Contact{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="cp-accent font-semibold hover:underline">
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* Headline */}
          <div className="cp-rise flex flex-col justify-center px-2 pb-14 lg:pb-0">
            <h2 className="max-w-2xl text-4xl font-medium leading-[1.18] tracking-tight xl:text-5xl">
              <span className="xl:block"><span className="cp-glow-text">Track</span> Every Milestone Of </span>
              <span className="xl:block">Your Project With Us</span>
            </h2>
            <div className="mt-8 h-0.5 w-32" style={{ background: 'linear-gradient(90deg,#1d4ed8,#8ab8ff,#1d4ed8)', boxShadow: '0 0 12px #3b82f6' }} />
          </div>
          <p className="cp-muted absolute bottom-4 right-5 text-[11px]">Powered By Atras Teknologi Inovatif</p>
        </div>
      </div>
    );
  }

  if (session.role === 'client') {
    const project = store.projects.find((p) => p.id === session.projectId);
    return frame(<ClientPortal key={project.id} project={project} about={store.about} onExit={handleLogout} />);
  }

  if (adminView === 'preview') {
    return frame(
      <ClientPortal key="preview" preview project={draft.project} about={draft.about} onExit={() => changeScreen('sweep', () => setAdminView('editor'))} />
    );
  }

  if (adminView === 'editor') {
    return frame(
      <AdminEditor
        draft={draft}
        dirty={dirty}
        section={section}
        openId={openProjectId}
        tabId={projectTab}
        onOpenProject={(id) => {
          setOpenProjectId(id);
          setProjectTab('details');
        }}
        onTab={setProjectTab}
        notice={notice}
        onSection={(id) => {
          setSection(id);
          setOpenProjectId(null);
          setNotice('');
        }}
        onChange={(next) => {
          setDraft(next);
          setDirty(true);
          setNotice('');
        }}
        onSave={saveDraft}
        onDiscard={() => {
          if (!window.confirm('Discard your unsaved changes?')) return;
          const saved = store.projects.find((p) => p.id === draft.project.id);
          setDraft(JSON.parse(JSON.stringify({ project: saved, about: store.about })));
          setDirty(false);
          setOpenProjectId(null);
        }}
        onBack={() => {
          if (!confirmLeave()) return;
          setDirty(false);
          setAdminView('projects');
        }}
        onPreview={() => changeScreen('sweep', () => setAdminView('preview'))}
        onLogout={handleLogout}
      />
    );
  }

  return frame(
    <AdminProjects
      store={store}
      onOpen={(id) => changeScreen('sweep', () => openProject(store.projects.find((p) => p.id === id)))}
      onAdd={(project) => {
        commit({ ...store, projects: [...store.projects, project] });
        openProject(project);
      }}
      onDelete={(id) => commit({ ...store, projects: store.projects.filter((p) => p.id !== id) })}
      onRestore={commit}
      onReset={() => commit(defaultStore())}
      onLogout={handleLogout}
    />
  );
}
