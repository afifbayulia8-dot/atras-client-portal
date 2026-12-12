import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Lock,
  User,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
  LogOut,
  CheckCircle2,
  FileText,
  Download,
  ExternalLink,
  MapPin,
  Package,
  FileCheck2,
  AlertCircle,
  Activity,
  Phone,
  Mail,
  Video,
  Building2,
  Home,
  Wrench,
  Snowflake,
  Network,
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  Info,
  Award,
  Layers,
  Shield,
  BarChart3
} from 'lucide-react';

// ============================================================================
// 1. CLIENT ACCESS CREDENTIALS
// ============================================================================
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
// 3. ABOUT US, CLIENT INFO, ACTIVITIES, WORKFLOW PHASES & DOCUMENTS
// ============================================================================
const ABOUT_US_DATA = {
  intro:
    'A strong system foundation is the key to achieving stable, scalable operations capable of sustainably supporting your business needs.',
  history:
    'Established in 2020, Atras Teknologi Inovatif provides tailored solutions for your business needs. Our core competencies include:',
  competencies: ['Network Installation', 'Software Development', 'Software & Hardware Maintenance'],
  businessOverview:
    'Our business focuses on the procurement and maintenance of hardware as well as software development, alongside supplying IT equipment and supporting software. Backed by deep industry insight and experienced specialists, we deliver optimal solutions for your company.',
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
      name: 'Mba Annisa',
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
    role: 'Appointed System Integrator & Infrastructure Partner',
    projectLead: 'Afif Bayulia',
    leadTitle: 'Project Lead & System Integrator',
    teamSize: '4–6 Field Technical Engineers',
    whatsapp: '+62 812-0000-0000',
    whatsappUrl: 'https://wa.me/6281200000000',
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
  { id: 'activities', label: 'Activity / Projects', icon: Activity },
  { id: 'documents', label: 'Invoice & Documents', icon: FileCheck2 },
  { id: 'about-us', label: 'About Us', icon: Info },
];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Navigation & Activity Detail State
  const [activeNav, setActiveNav] = useState('home');
  const [selectedActivityId, setSelectedActivityId] = useState(null);
  const [tierFilter, setTierFilter] = useState('ALL');
  const [itemSearch, setItemSearch] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  // Parallax Scroll & Pointer State
  const [scrollY, setScrollY] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const phaseRailRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY || 0);
    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x: nx, y: ny });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Auto-calculate Procurement & Indent Delivery Progress from Tier 1 + Tier 2 items
  const allProcurementItems = [...TIER_1_RAPID_ITEMS, ...TIER_2_LONG_ITEMS];
  const deliveredCount = allProcurementItems.filter((i) => i.delivered).length;
  const totalItemsCount = allProcurementItems.length;
  const procurementProgress = Math.round((deliveredCount / totalItemsCount) * 100);

  const tier1Delivered = TIER_1_RAPID_ITEMS.filter((i) => i.delivered).length;
  const tier1Pct = Math.round((tier1Delivered / TIER_1_RAPID_ITEMS.length) * 100);
  const tier2Delivered = TIER_2_LONG_ITEMS.filter((i) => i.delivered).length;
  const tier2Pct = Math.round((tier2Delivered / TIER_2_LONG_ITEMS.length) * 100);

  // Build Activities List dynamically
  const ACTIVITIES = [
    {
      id: 'act-benchmark',
      date: 'July 29, 2026',
      title: 'Network Benchmark Test',
      category: 'Site Assessment & Baseline',
      statusLabel: 'Completed',
      isDone: true,
      progress: 100,
      icon: Network,
      intro:
        'Comprehensive baseline network performance, throughput, latency, and wireless coverage benchmark testing across PT Believe Music Indonesia’s 25th-floor office at Pacific Century Place to identify bottlenecks prior to infrastructure upgrade.',
      highlights: [
        'Measured wired LAN & Wi-Fi throughput across workstations and meeting rooms',
        'Identified legacy switch uplink & wireless congestion constraints',
        'Baseline report documented and delivered to Believe IT & Global Site Management',
      ],
    },
    {
      id: 'act-fluke',
      date: 'September 30, 2026',
      title: 'Network Infrastructure Assessment & Fluke DSX-8000 Test',
      category: 'Physical Layer Certification',
      statusLabel: 'Completed',
      isDone: true,
      progress: 100,
      icon: ShieldCheck,
      intro:
        'Full physical cabling audit and 100% link certification using Fluke Networks DSX-8000 CableAnalyzer across office data points, accompanied by server room electrical and chilled-water HVAC readiness checks.',
      highlights: [
        '100% Fluke Networks DSX-8000 copper link certification completed',
        'Mapped existing patch panel terminations and rack space constraints',
        'Assessed relocated server room power, grounding, and FCU cooling requirements',
      ],
    },
    {
      id: 'act-procurement',
      date: 'Active • PO Q-0146 & Q-0138',
      title: 'Network Devices & UPS Procurement (Indent & Delivery)',
      category: '50% DP Paid • Distributor Indent Active',
      statusLabel: `In Delivery (${deliveredCount}/${totalItemsCount} Items Delivered)`,
      isDone: deliveredCount === totalItemsCount,
      progress: procurementProgress,
      icon: Package,
      intro:
        '50% Down Payment has been settled under PO Q-0146 and PO Q-0138. All Tier 1 Rapid Delivery and Tier 2 Long Delivery enterprise network devices (Cisco Catalyst 9200L, Meraki Wi-Fi 7, Netgate 4200 MAX) and APC UPS units are locked with distributors—with ready-stock rack items already delivered and remaining batches tracked below.',
      highlights: [
        '50% Down Payment verified across Invoice 0057-INV-BMI & 0058-INV-BMI',
        `${deliveredCount} of ${totalItemsCount} line items already delivered; remaining ETAs tracked in real time`,
        'Early deliveries safely stored at PT Atras warehouse at no extra cost until site readiness',
      ],
    },
    {
      id: 'act-electrical',
      date: 'Pending PO & DP',
      title: 'Electrical & Network Tray Works (Relocated Server Room)',
      category: 'Prerequisite Infrastructure Scope',
      statusLabel: 'Waiting on PO',
      isDone: false,
      progress: 0,
      icon: Wrench,
      intro:
        'Dedicated electrical feeder distribution, grounding busbar tie-in, and separated network cable tray installation for the relocated server room at Pacific Century Place 25th Floor. Currently awaiting Purchase Order and Down Payment approval from PT Believe Music Indonesia to mobilize.',
      highlights: [
        'Separated structured network cable tray routing to the new server room',
        'Dedicated power distribution lines & building management work-permit prep',
        'Prerequisite milestone required before 27U rack assembly & hardware staging begin',
      ],
    },
    {
      id: 'act-fcu',
      date: 'Pending PO & DP',
      title: 'FCU AC Installation for Server Room',
      category: 'Chilled-Water HVAC Cooling Scope',
      statusLabel: 'Waiting on PO',
      isDone: false,
      progress: 0,
      icon: Snowflake,
      intro:
        'Dedicated Chilled-Water Fan Coil Unit (FCU) air-conditioning installation for the relocated server room to maintain 24/7 thermal stability for the Cisco switches, Netgate firewalls, and APC On-Line UPS. Currently awaiting Purchase Order approval from PT Believe Music Indonesia.',
      highlights: [
        'Dedicated server room cooling integrated with Pacific Century Place chilled-water loop',
        'Condensate drain piping, motorized valve, and thermostat control',
        'Awaiting client PO issuance to begin MEP fabrication & building permit submission',
      ],
    },
  ];

  const selectedActivity =
    ACTIVITIES.find((a) => a.id === selectedActivityId) || null;

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      usernameInput.trim() === CLIENT_CREDENTIALS.username &&
      passwordInput === CLIENT_CREDENTIALS.password
    ) {
      setLoginError('');
      setIsAuthenticated(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setLoginError('Invalid Client ID or Access Password. Please verify your credentials.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
    setActiveNav('home');
    setSelectedActivityId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollPhases = (dir) => {
    if (!phaseRailRef.current) return;
    phaseRailRef.current.scrollBy({
      left: dir === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  const handleWheelHorizontal = (e) => {
    if (!phaseRailRef.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      phaseRailRef.current.scrollLeft += e.deltaY;
    }
  };

  const filterItems = (list) =>
    list.filter(
      (row) =>
        row.item.toLowerCase().includes(itemSearch.toLowerCase()) ||
        row.spec.toLowerCase().includes(itemSearch.toLowerCase()) ||
        row.eta.toLowerCase().includes(itemSearch.toLowerCase())
    );

  // ==========================================================================
  // 1. SPLIT-SCREEN MONOCHROME LOGIN PAGE WITH MOVING BEAMING LIGHTS
  // ==========================================================================
  if (!isAuthenticated) {
    return (
      <div className="grid min-h-screen w-full grid-cols-1 bg-[#0b0b0c] text-white lg:grid-cols-12">
        {/* LEFT COLUMN: Clean Obsidian Sign-In Panel (Matches Reference Left) */}
        <div className="relative z-10 flex flex-col justify-between border-b border-zinc-800/80 bg-[#0b0b0c] px-6 py-8 sm:px-12 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-14 lg:py-12">
          {/* Top Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 items-center justify-center rounded-lg bg-white px-3 py-1.5 shadow-sm">
              <img
                src="/atras-logo.png"
                alt="PT Atras Teknologi Inovatif"
                className="h-6 w-auto object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                ATRAS
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                CLIENT PORTAL
              </p>
            </div>
          </div>

          {/* Center Sign-In Form */}
          <div className="mx-auto my-12 w-full max-w-sm lg:my-0">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
              Login to your account
            </h1>
            <p className="mt-1.5 text-xs text-zinc-400 sm:text-sm">
              Enter your assigned Client ID and password to continue.
            </p>

            {/* Clean Segmented Tab Header */}
            <div className="mt-6 grid grid-cols-1 rounded-xl border border-zinc-800 bg-[#121214] p-1">
              <div className="flex items-center justify-center gap-2 rounded-lg bg-[#1c1c1f] py-2 text-xs font-semibold text-white shadow-sm">
                <Lock className="h-3.5 w-3.5 text-zinc-300" />
                <span>Client Credentials</span>
              </div>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-300">
                  Client ID
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Enter your Client ID"
                    required
                    className="w-full rounded-xl border border-zinc-800 bg-[#161618] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-zinc-500 transition focus:border-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-300">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-xl border border-zinc-800 bg-[#161618] py-2.5 pl-10 pr-10 text-sm text-white placeholder-zinc-500 transition focus:border-zinc-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-zinc-500 transition hover:text-white"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-[#18181b] px-3.5 py-2.5 text-xs text-zinc-200">
                  <AlertCircle className="h-4 w-4 shrink-0 text-white" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Crisp Solid White CTA Button (Matches Reference) */}
              <button
                type="submit"
                className="group mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black shadow-[0_10px_30px_-10px_rgba(255,255,255,0.45)] transition hover:bg-zinc-200"
              >
                <span>Sign In</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>

          {/* Bottom Support Line */}
          <p className="text-xs text-zinc-500">
            Need help? Contact{' '}
            <span className="font-medium text-zinc-300">afif@atras.co.id</span>
          </p>
        </div>

        {/* RIGHT COLUMN: Sculpted Graphite Canvas with Moving Beaming Lights */}
        <div className="relative flex min-h-[380px] flex-col justify-end overflow-hidden bg-[#121214] p-8 sm:p-12 lg:col-span-7 lg:p-16">
          {/* Moving Beaming Light Sweeps */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Primary Diagonal Moving Beam */}
            <div
              className="animate-beam-slow absolute -left-1/4 -top-1/4 h-[150%] w-[45%]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)',
                filter: 'blur(36px)',
              }}
            />

            {/* Secondary Cross Beaming Light */}
            <div
              className="animate-beam-reverse absolute -bottom-1/4 right-0 h-[140%] w-[35%]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
                filter: 'blur(44px)',
              }}
            />

            {/* Top-Left Soft Matte Sphere (Matches Reference) */}
            <div
              className="animate-orb-float absolute -left-20 -top-24 h-80 w-80 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 65% 65%, rgba(255,255,255,0.20) 0%, rgba(63,63,70,0.16) 45%, rgba(18,18,20,0) 75%)',
                transform: `translate3d(${mouseOffset.x * -14}px, ${mouseOffset.y * -14}px, 0)`,
              }}
            />

            {/* Bottom-Right Sculpted 3D Sphere (Matches Reference) */}
            <div
              className="animate-orb-float absolute -bottom-24 -right-16 h-[24rem] w-[24rem] rounded-full shadow-[inset_0_0_60px_rgba(255,255,255,0.12)]"
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, rgba(212,212,216,0.34) 0%, rgba(82,82,91,0.24) 38%, rgba(24,24,27,0.85) 75%, #09090b 100%)',
                transform: `translate3d(${mouseOffset.x * 18}px, ${mouseOffset.y * 18}px, 0)`,
              }}
            />

            {/* Fine Architectural Beam Lines */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                backgroundSize: '64px 64px',
              }}
            />
          </div>

          {/* Bottom-Left Hero Brand & Headline (Matches Reference Placement) */}
          <div
            className="relative z-10 max-w-lg space-y-4 transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${mouseOffset.x * -6}px, ${mouseOffset.y * -6}px, 0)`,
            }}
          >
            <div className="inline-flex items-center gap-3">
              <div className="flex h-9 items-center justify-center rounded-lg bg-white px-2.5 py-1">
                <img
                  src="/atras-logo.png"
                  alt="PT Atras Teknologi Inovatif"
                  className="h-5 w-auto object-contain"
                />
              </div>
              <div className="leading-tight">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                  PT. ATRAS
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                  TEKNOLOGI INOVATIF
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold leading-[1.18] tracking-tight text-white sm:text-4xl">
              Client Portal - Track every Milestone of your Project with Us
            </h2>

            <p className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Track network assessments, live hardware delivery ETAs, site readiness works, and
              verified project documents in one secure workspace.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // 2. AUTHENTICATED CLIENT PORTAL (MATCHING MONOCHROME CHARCOAL & WHITE VIBE)
  // ==========================================================================
  const chartWorkstreams = [
    { label: 'Jul 29 Benchmark', value: 100, tag: '100% Done' },
    { label: 'Sep 30 Fluke Audit', value: 100, tag: '100% Done' },
    {
      label: 'Tier 1 Rapid Rack/UPS',
      value: tier1Pct,
      tag: `${tier1Delivered}/${TIER_1_RAPID_ITEMS.length}`,
    },
    {
      label: 'Tier 2 Indent Devices',
      value: tier2Pct,
      tag: `${tier2Delivered}/${TIER_2_LONG_ITEMS.length}`,
    },
    { label: 'Electrical & Tray', value: 0, tag: 'Awaiting PO' },
    { label: 'FCU Server AC', value: 0, tag: 'Awaiting PO' },
  ];

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#09090b] text-white">
      {/* Subtle Ambient Beaming Light Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="animate-beam-slow absolute -left-1/4 top-0 h-[120%] w-[35%] opacity-20"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)',
            filter: 'blur(48px)',
          }}
        />
        <div
          className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(161,161,170,0.18) 0%, rgba(24,24,27,0) 70%)',
            transform: `translate3d(0, ${scrollY * -0.08}px, 0)`,
          }}
        />
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/90 bg-[#09090b]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-9 items-center justify-center rounded-lg bg-white px-2.5 py-1">
              <img
                src="/atras-logo.png"
                alt="PT Atras Teknologi Inovatif"
                className="h-5 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                ATRAS <span className="text-zinc-400">CLIENT PORTAL</span>
              </p>
              <p className="font-mono text-[10px] text-zinc-400">{CLIENT_INFO.companyName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-zinc-800 bg-[#141416] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Live Project Space
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#141416] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout with Left Sidebar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="flex shrink-0 flex-col gap-4 lg:w-64">
          <nav className="horizontal-scroll-track flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeNav === id;
              return (
                <button
                  key={id}
                  onClick={() => {
                    setActiveNav(id);
                    setSelectedActivityId(null);
                  }}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-3 text-left text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-white font-semibold text-black shadow-sm'
                      : 'border border-transparent text-zinc-400 hover:bg-[#141416] hover:text-white'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-black' : 'text-zinc-500'}`} />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Project Lead Quick Contact */}
          <div className="mt-auto hidden rounded-2xl border border-zinc-800/90 bg-[#111113] p-4 lg:block">
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Appointed Project Lead
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              {CLIENT_INFO.contractorInfo.projectLead}
            </p>
            <p className="text-[11px] text-zinc-400">{CLIENT_INFO.contractorInfo.company}</p>
            <div className="mt-3 space-y-1.5 border-t border-zinc-800 pt-3 font-mono text-[11px] text-zinc-300">
              <a
                href={CLIENT_INFO.contractorInfo.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-zinc-400" />
                <span>{CLIENT_INFO.contractorInfo.whatsapp}</span>
              </a>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-zinc-400" />
                <span>{CLIENT_INFO.contractorInfo.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Video className="h-3.5 w-3.5 text-zinc-400" />
                <span>Google Meet / Teams Ready</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Panel */}
        <main className="min-w-0 flex-1 space-y-6">
          {/* ================================================================
              1. HOMEPAGE: WELCOME BELIEVE & THANK YOU MESSAGE
             ================================================================ */}
          {activeNav === 'home' && (
            <div className="space-y-6">
              {/* Welcome & Thank You Card with Sculpted Sphere & Beam Accent */}
              <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113] p-6 sm:p-8">
                <div
                  className="animate-beam-slow pointer-events-none absolute -left-10 -top-10 h-[140%] w-[35%] opacity-25"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
                    filter: 'blur(32px)',
                  }}
                />
                <div
                  className="pointer-events-none absolute -bottom-16 -right-12 h-56 w-56 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, rgba(212,212,216,0.22) 0%, rgba(63,63,70,0.14) 45%, rgba(17,17,19,0) 75%)',
                    transform: `translate3d(${mouseOffset.x * -10}px, ${scrollY * 0.1}px, 0)`,
                  }}
                />
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#18181b] px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    PT Believe Music Indonesia • Dedicated Workspace
                  </div>

                  <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Welcome, PT Believe Music Indonesia
                  </h1>

                  <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
                    Thank you for entrusting{' '}
                    <strong className="text-white">PT Atras Teknologi Inovatif</strong> with your
                    office network, server room, electrical, and cooling infrastructure refresh at{' '}
                    <strong className="text-white">Pacific Century Place, 25th Floor</strong>. This
                    is your personal space to track your project live—from completed network
                    assessments and Fluke certifications to real-time hardware delivery ETAs,
                    upcoming site readiness works, and verified project documents.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => setActiveNav('activities')}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-zinc-200"
                    >
                      <span>Explore Activity & Live Deliveries</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setActiveNav('documents')}
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-[#18181b] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-white"
                    >
                      <span>Open Invoice & Documents</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* 4-Card Summary Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Assessments
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-zinc-300" />
                  </div>
                  <p className="mt-2.5 text-2xl font-extrabold text-white">2 / 2</p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-300">100% Completed</p>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Items Delivered
                    </span>
                    <Package className="h-4 w-4 text-zinc-300" />
                  </div>
                  <p className="mt-2.5 text-2xl font-extrabold text-white">
                    {deliveredCount} / {totalItemsCount}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-300">
                    {procurementProgress}% of Invoiced List
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Hardware & UPS DP
                    </span>
                    <FileCheck2 className="h-4 w-4 text-zinc-300" />
                  </div>
                  <p className="mt-2.5 text-2xl font-extrabold text-white">50% Paid</p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-400">
                    PO Q-0146 & Q-0138
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Electrical, Tray & FCU
                    </span>
                    <Wrench className="h-4 w-4 text-zinc-300" />
                  </div>
                  <p className="mt-2.5 text-2xl font-extrabold text-white">Pending PO</p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-400">
                    Awaiting Client PO & DP
                  </p>
                </div>
              </div>

              {/* Visual Progress Chart + Workstream Breakdown Grid */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <section className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                      <div>
                        <h2 className="text-sm font-bold text-white">Workstream Completion</h2>
                        <p className="text-[11px] text-zinc-400">
                          Live progress across audits, procurement & MEP
                        </p>
                      </div>
                      <BarChart3 className="h-4 w-4 text-zinc-400" />
                    </div>

                    <div className="mt-5 space-y-3.5">
                      {chartWorkstreams.map((item) => (
                        <div key={item.label} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-zinc-200">{item.label}</span>
                            <span className="font-mono text-[11px] font-semibold text-white">
                              {item.tag}
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#18181b]">
                            <div
                              className="h-full rounded-full bg-white transition-all duration-500"
                              style={{ width: `${item.value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-zinc-800 bg-[#18181b] px-3.5 py-2.5 font-mono text-[10px] text-zinc-400">
                    Updating item delivery status automatically moves the progress bars above.
                  </div>
                </section>

                {/* Quick Clickable Activity List */}
                <section className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 lg:col-span-7">
                  <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
                    <div>
                      <h2 className="text-sm font-bold text-white">Project Activities</h2>
                      <p className="text-[11px] text-zinc-400">
                        Click any row to open introduction, status & attached documents
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveNav('activities')}
                      className="text-xs font-semibold text-white underline-offset-4 hover:underline"
                    >
                      All Activities →
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {ACTIVITIES.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => {
                          setActiveNav('activities');
                          setSelectedActivityId(act.id);
                        }}
                        className="flex w-full flex-col justify-between gap-3 rounded-xl border border-zinc-800/90 bg-[#161618] p-3.5 text-left transition hover:border-zinc-500 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] text-zinc-400">{act.date}</span>
                          <p className="mt-0.5 text-xs font-bold text-white sm:text-sm">
                            {act.title}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 sm:w-52">
                          <div className="flex-1">
                            <div className="mb-1 flex justify-between font-mono text-[10px]">
                              <span className="truncate text-zinc-400">{act.statusLabel}</span>
                              <span className="ml-1 font-bold text-white">{act.progress}%</span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                              <div
                                className="h-full rounded-full bg-white"
                                style={{ width: `${act.progress}%` }}
                              />
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* ================================================================
              2. CLIENT INFORMATION SIDEBAR VIEW
             ================================================================ */}
          {activeNav === 'client-info' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-bold text-white sm:text-2xl">Client Information</h1>
                <p className="mt-1 text-xs text-zinc-400">
                  Registered corporate profile, site location, client PICs, and PT Atras project management team.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
                  <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                    <Building2 className="h-4 w-4 text-zinc-300" />
                    <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                      Client Organization & Office Address
                    </h2>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="rounded-xl border border-zinc-800 bg-[#161618] p-3.5">
                      <span className="font-mono text-[10px] uppercase text-zinc-400">
                        Company Name
                      </span>
                      <p className="mt-1 text-sm font-bold text-white">
                        {CLIENT_INFO.companyName}
                      </p>
                      <p className="mt-0.5 text-zinc-400">{CLIENT_INFO.industry}</p>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-[#161618] p-3.5">
                      <span className="font-mono text-[10px] uppercase text-zinc-400">
                        Deployment Site Address
                      </span>
                      <p className="mt-1 flex items-start gap-2 font-semibold text-white">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                        <span>
                          {CLIENT_INFO.building}
                          <span className="block font-normal text-zinc-300">
                            {CLIENT_INFO.streetAddress}
                          </span>
                          <span className="block font-normal text-zinc-400">
                            {CLIENT_INFO.city}
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
                  <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                    <User className="h-4 w-4 text-zinc-300" />
                    <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                      Believe Music Persons in Charge (PIC)
                    </h2>
                  </div>

                  <div className="space-y-3 text-xs">
                    {CLIENT_INFO.clientPics.map((pic, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-zinc-800 bg-[#161618] p-3.5"
                      >
                        <p className="text-sm font-bold text-white">{pic.name}</p>
                        <p className="font-mono text-[11px] text-zinc-300">{pic.role}</p>
                        <p className="mt-1.5 text-zinc-400">{pic.scope}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
                <div className="flex items-center gap-2.5 border-b border-zinc-800 pb-3">
                  <ShieldCheck className="h-4 w-4 text-zinc-300" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    Project Management & System Integrator Team
                  </h2>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                  <div className="rounded-xl border border-zinc-800 bg-[#161618] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-zinc-400">
                      Appointed Contractor
                    </span>
                    <p className="mt-1 text-sm font-bold text-white">
                      {CLIENT_INFO.contractorInfo.company}
                    </p>
                    <p className="mt-0.5 text-zinc-400">{CLIENT_INFO.contractorInfo.role}</p>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-[#161618] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-zinc-400">
                      Project Lead & Field Team
                    </span>
                    <p className="mt-1 text-sm font-bold text-white">
                      {CLIENT_INFO.contractorInfo.projectLead}
                    </p>
                    <p className="mt-0.5 text-zinc-400">
                      {CLIENT_INFO.contractorInfo.leadTitle} • {CLIENT_INFO.contractorInfo.teamSize}
                    </p>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-[#161618] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-zinc-400">
                      Direct Contact Channels
                    </span>
                    <p className="mt-1 font-mono text-white">
                      WhatsApp: {CLIENT_INFO.contractorInfo.whatsapp}
                    </p>
                    <p className="mt-0.5 font-mono text-zinc-300">
                      Email: {CLIENT_INFO.contractorInfo.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              3. ACTIVITY / PROJECTS (LIST VIEW + CLICK-IN DETAIL VIEW)
             ================================================================ */}
          {activeNav === 'activities' && !selectedActivity && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-white sm:text-2xl">Activity / Projects</h1>
                <p className="mt-1 text-xs text-zinc-400">
                  Select any project activity below to view its introduction, live completion
                  progress, attached documents, and itemized delivery schedule.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {ACTIVITIES.map((act) => {
                  const Icon = act.icon;
                  const attachedCount = ALL_DOCUMENTS.filter(
                    (d) => d.activityId === act.id
                  ).length;

                  return (
                    <div
                      key={act.id}
                      onClick={() => setSelectedActivityId(act.id)}
                      className="group cursor-pointer rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 transition hover:border-zinc-500"
                    >
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-[#18181b] text-white">
                            <Icon className="h-5 w-5 text-zinc-200" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded border border-zinc-800 bg-[#18181b] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                                {act.date}
                              </span>
                              <span className="font-mono text-[10px] uppercase text-zinc-400">
                                {act.category}
                              </span>
                            </div>
                            <h2 className="mt-1.5 text-base font-bold text-white group-hover:text-zinc-200">
                              {act.title}
                            </h2>
                            <p className="mt-1 line-clamp-2 max-w-2xl text-xs text-zinc-400">
                              {act.intro}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 border-t border-zinc-800 pt-3 lg:w-72 lg:border-t-0 lg:pt-0">
                          <div className="flex items-center justify-between font-mono text-[11px]">
                            <span className="text-zinc-300">{act.statusLabel}</span>
                            <span className="font-bold text-white">{act.progress}%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                            <div
                              className="h-full rounded-full bg-white transition-all duration-500"
                              style={{ width: `${act.progress}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-zinc-400">
                            <span>{attachedCount} Attached Doc(s)</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-white">
                              Open Details <ChevronRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              3B. ACTIVITY DETAIL VIEW
             ================================================================ */}
          {activeNav === 'activities' && selectedActivity && (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => setSelectedActivityId(null)}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111113] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to All Activities</span>
              </button>

              {/* Activity Header & Progress Card */}
              <section className="rounded-2xl border border-zinc-800 bg-[#111113] p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-zinc-800 bg-[#18181b] px-2.5 py-0.5 font-mono text-[10px] font-bold text-zinc-200">
                        {selectedActivity.date}
                      </span>
                      <span className="rounded-full border border-zinc-700 bg-[#18181b] px-3 py-0.5 font-mono text-[10px] font-semibold text-white">
                        {selectedActivity.isDone ? 'DONE • 100%' : selectedActivity.statusLabel}
                      </span>
                    </div>
                    <h1 className="text-xl font-bold text-white sm:text-2xl">
                      {selectedActivity.title}
                    </h1>
                    <p className="max-w-3xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {selectedActivity.intro}
                    </p>
                  </div>

                  {/* Progress Box */}
                  <div className="w-full rounded-xl border border-zinc-800 bg-[#161618] p-4 lg:w-72">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">Completion Status</span>
                      <span className="font-mono text-base font-extrabold text-white">
                        {selectedActivity.progress}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-white transition-all duration-500"
                        style={{ width: `${selectedActivity.progress}%` }}
                      />
                    </div>
                    <p className="mt-2 font-mono text-[10px] text-zinc-300">
                      {selectedActivity.statusLabel}
                    </p>
                  </div>
                </div>

                {/* Key Highlights */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-zinc-800 pt-4 sm:grid-cols-3">
                  {selectedActivity.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-xl border border-zinc-800 bg-[#161618] p-3 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Attached Documents */}
              <section className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
                <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Attached Documents for This Activity
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ALL_DOCUMENTS.filter((d) => d.activityId === selectedActivity.id).length > 0 ? (
                    ALL_DOCUMENTS.filter((d) => d.activityId === selectedActivity.id).map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#161618] p-3.5 text-xs"
                      >
                        <div className="min-w-0 pr-3">
                          <span className="font-mono text-[10px] text-zinc-400">
                            {doc.category} • {doc.date}
                          </span>
                          <p className="truncate font-bold text-white">{doc.title}</p>
                          <p className="truncate font-mono text-[10px] text-zinc-400">
                            {doc.fileName}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <a
                            href={doc.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => triggerToast(`Opening ${doc.fileName}...`)}
                            className="rounded-lg border border-zinc-700 bg-[#18181b] px-2.5 py-1.5 font-semibold text-white hover:border-white"
                          >
                            View
                          </a>
                          <a
                            href={doc.fileUrl}
                            download={doc.fileName}
                            onClick={() => triggerToast(`Downloading ${doc.fileName}...`)}
                            className="rounded-lg bg-white px-2.5 py-1.5 font-semibold text-black hover:bg-zinc-200"
                          >
                            PDF
                          </a>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-zinc-400">
                      Documents will be attached once PO & Down Payment for this scope are issued.
                    </p>
                  )}
                </div>
              </section>

              {/* ============================================================
                  DETAILED PROCUREMENT VIEW (ONLY FOR NETWORK DEVICES & UPS)
                 ============================================================ */}
              {selectedActivity.id === 'act-procurement' && (
                <div className="space-y-6">
                  {/* Horizontal Scrollable 5-Phase Workflow */}
                  <section className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
                    <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
                      <div>
                        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                          Procurement & Deployment Execution Flow (Phases 01 – 05)
                        </h2>
                        <p className="text-[11px] text-zinc-400">
                          Scroll horizontally to inspect each phase from distributor lock-in to final 50% settlement
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => scrollPhases('left')}
                          className="rounded-lg border border-zinc-800 bg-[#161618] p-1.5 text-zinc-300 hover:border-white hover:text-white"
                          aria-label="Scroll left"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollPhases('right')}
                          className="rounded-lg border border-zinc-800 bg-[#161618] p-1.5 text-zinc-300 hover:border-white hover:text-white"
                          aria-label="Scroll right"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div
                      ref={phaseRailRef}
                      onWheel={handleWheelHorizontal}
                      className="horizontal-scroll-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
                    >
                      {PROCUREMENT_WORKFLOW_PHASES.map((ph) => (
                        <div
                          key={ph.code}
                          className={`flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-2xl border p-4 sm:w-[340px] ${
                            ph.status === 'active'
                              ? 'border-white/60 bg-[#18181b]'
                              : 'border-zinc-800 bg-[#161618]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] font-bold text-zinc-300">
                                {ph.code}
                              </span>
                              <span className="rounded-full border border-zinc-700 bg-[#111113] px-2.5 py-0.5 font-mono text-[9px] uppercase text-white">
                                {ph.status}
                              </span>
                            </div>
                            <h3 className="mt-2 text-xs font-bold leading-snug text-white">
                              {ph.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                              {ph.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Site Readiness, Staging Sequence & Verification Testing Scope */}
                  <section className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
                    <h2 className="border-b border-zinc-800 pb-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
                      Site Readiness, Staging Sequence & Verification Testing Scope
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                      {STAGING_AND_TESTING_SCOPE.map((sc) => (
                        <div
                          key={sc.step}
                          className="rounded-xl border border-zinc-800 bg-[#161618] p-4"
                        >
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white font-mono text-[10px] font-bold text-black">
                              {sc.step}
                            </span>
                            <h3 className="text-xs font-bold text-white">{sc.title}</h3>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                            {sc.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Itemized Delivery Schedule: Tier 1 Rapid & Tier 2 Long Delivery */}
                  <section className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
                    <div className="flex flex-col justify-between gap-3 border-b border-zinc-800 pb-4 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                          Invoiced Equipment & Distributor Delivery Schedule (PO Ref: Q-0146 / Q-0138)
                        </h2>
                        <p className="mt-0.5 text-[11px] text-zinc-400">
                          {deliveredCount} of {totalItemsCount} items delivered ({procurementProgress}%) • Live ETA tracking
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <div className="relative">
                          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-500" />
                          <input
                            type="text"
                            value={itemSearch}
                            onChange={(e) => setItemSearch(e.target.value)}
                            placeholder="Filter equipment or ETA..."
                            className="rounded-lg border border-zinc-800 bg-[#161618] py-1.5 pl-8 pr-3 text-xs text-white placeholder-zinc-500 focus:border-zinc-500 focus:outline-none"
                          />
                        </div>

                        {['ALL', 'TIER 1', 'TIER 2'].map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setTierFilter(tab)}
                            className={`rounded-lg px-2.5 py-1.5 font-mono text-[10px] font-semibold transition ${
                              tierFilter === tab
                                ? 'bg-white text-black'
                                : 'border border-zinc-800 bg-[#161618] text-zinc-400 hover:text-white'
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* TIER 1 TABLE */}
                    {(tierFilter === 'ALL' || tierFilter === 'TIER 1') && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#18181b] px-3.5 py-2">
                          <span className="font-mono text-[11px] font-bold text-white">
                            ■ TIER 1 — RAPID DELIVERY (LOCAL / READY-STOCK ITEMS)
                          </span>
                          <span className="font-mono text-[10px] text-zinc-300">
                            PO Ref: Q-0146 / Q-0138 • {tier1Delivered}/{TIER_1_RAPID_ITEMS.length} Delivered
                          </span>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-zinc-800">
                          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-800 bg-[#161618] font-mono text-[10px] uppercase text-zinc-400">
                                <th className="px-4 py-3">Item / Equipment</th>
                                <th className="px-4 py-3">Part Number / Specification</th>
                                <th className="px-4 py-3">Qty</th>
                                <th className="px-4 py-3">Expected Delivery</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filterItems(TIER_1_RAPID_ITEMS).map((row) => (
                                <tr
                                  key={row.id}
                                  className="border-b border-zinc-800/70 bg-[#0d0d0f] last:border-0"
                                >
                                  <td className="px-4 py-3 font-semibold text-white">{row.item}</td>
                                  <td className="px-4 py-3 text-zinc-300">{row.spec}</td>
                                  <td className="px-4 py-3 font-mono text-zinc-200">{row.qty}</td>
                                  <td className="px-4 py-3">
                                    <span
                                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                        row.delivered
                                          ? 'bg-white text-black'
                                          : 'border border-zinc-700 bg-[#18181b] text-zinc-300'
                                      }`}
                                    >
                                      {row.delivered && <Check className="h-3 w-3" />}
                                      {row.eta}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* TIER 2 TABLE */}
                    {(tierFilter === 'ALL' || tierFilter === 'TIER 2') && (
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#18181b] px-3.5 py-2">
                          <span className="font-mono text-[11px] font-bold text-white">
                            ■ TIER 2 — LONG DELIVERY (INDENT ENTERPRISE NETWORK DEVICES)
                          </span>
                          <span className="font-mono text-[10px] text-zinc-300">
                            PO Ref: Q-0146 / Q-0138 • {tier2Delivered}/{TIER_2_LONG_ITEMS.length} Delivered
                          </span>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-zinc-800">
                          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-zinc-800 bg-[#161618] font-mono text-[10px] uppercase text-zinc-400">
                                <th className="px-4 py-3">Item / Equipment</th>
                                <th className="px-4 py-3">Part Number / Specification</th>
                                <th className="px-4 py-3">Qty</th>
                                <th className="px-4 py-3">Expected Delivery</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filterItems(TIER_2_LONG_ITEMS).map((row) => (
                                <tr
                                  key={row.id}
                                  className="border-b border-zinc-800/70 bg-[#0d0d0f] last:border-0"
                                >
                                  <td className="px-4 py-3 font-semibold text-white">{row.item}</td>
                                  <td className="px-4 py-3 text-zinc-300">{row.spec}</td>
                                  <td className="px-4 py-3 font-mono text-zinc-200">{row.qty}</td>
                                  <td className="px-4 py-3">
                                    <span
                                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                        row.delivered
                                          ? 'bg-white text-black'
                                          : 'border border-zinc-700 bg-[#18181b] text-zinc-300'
                                      }`}
                                    >
                                      {row.delivered && <Check className="h-3 w-3" />}
                                      {row.eta}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </section>
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              4. INVOICE & DOCUMENTS SIDEBAR VIEW
             ================================================================ */}
          {activeNav === 'documents' && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-white sm:text-2xl">
                  Invoice & Project Documents
                </h1>
                <p className="mt-1 text-xs text-zinc-400">
                  Verified Purchase Orders, 50% Down Payment Invoices, and Technical Assessment Reports.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {ALL_DOCUMENTS.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 transition hover:border-zinc-500"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded border border-zinc-700 bg-[#18181b] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-zinc-200">
                          {doc.category}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-black">
                          {doc.status}
                        </span>
                      </div>

                      <h3 className="mt-3 text-sm font-bold text-white">{doc.title}</h3>
                      <p className="mt-1 font-mono text-[11px] text-zinc-400">
                        Date: {doc.date} • File: {doc.fileName}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-zinc-800 pt-3.5">
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => triggerToast(`Opening ${doc.fileName}...`)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#18181b] px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> View
                      </a>
                      <a
                        href={doc.fileUrl}
                        download={doc.fileName}
                        onClick={() => triggerToast(`Downloading ${doc.fileName}...`)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-zinc-200"
                      >
                        <Download className="h-3.5 w-3.5" /> Download PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================
              5. ABOUT US SIDEBAR VIEW
             ================================================================ */}
          {activeNav === 'about-us' && (
            <div className="space-y-6">
              <section className="rounded-2xl border border-zinc-800 bg-[#111113] p-6 sm:p-8">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  About Us
                </span>
                <h1 className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">
                  PT Atras Teknologi Inovatif
                </h1>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
                  {ABOUT_US_DATA.intro}
                </p>
              </section>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <section className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
                  <h2 className="border-b border-zinc-800 pb-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
                    Company History
                  </h2>
                  <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {ABOUT_US_DATA.history}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {ABOUT_US_DATA.competencies.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-[#161618] px-3.5 py-2.5 text-xs font-semibold text-white"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
                  <h2 className="border-b border-zinc-800 pb-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
                    Business Overview
                  </h2>
                  <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {ABOUT_US_DATA.businessOverview}
                  </p>
                </section>
              </div>

              <section className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
                <h2 className="border-b border-zinc-800 pb-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Why Choose Atras?
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {ABOUT_US_DATA.whyChoose.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-zinc-800 bg-[#161618] p-4"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">
                            <Icon className="h-4 w-4" />
                          </div>
                          <h3 className="text-xs font-bold text-white sm:text-sm">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </main>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-zinc-700 bg-[#18181b] px-4 py-3 text-xs font-medium text-white shadow-2xl">
          <FileText className="h-4 w-4 text-white" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
