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
  Clock,
  CircleDot,
  FileText,
  Download,
  ExternalLink,
  Server,
  MapPin,
  Package,
  Receipt,
  FileCheck2,
  Sparkles,
  AlertCircle,
  Layers,
  Warehouse,
  Activity,
  Phone,
  Mail,
  Video,
  LayoutGrid,
  Table as TableIcon,
  ArrowRight
} from 'lucide-react';

// ============================================================================
// DEMO CREDENTIALS & CLIENT PROJECT DATA
// Update this section sequentially as milestones progress, then push to GitHub.
// ============================================================================
const DEMO_CREDENTIALS = {
  username: 'Believemusic',
  password: 'believetest22!',
};

const INITIAL_PROJECT_DATA = {
  clientName: 'PT Believe Music Indonesia',
  projectTitle: 'Office Network Hardware & 27U Server Rack Refresh',
  location: 'Pacific Century Place, 25th Floor — SCBD, South Jakarta',
  contractor: 'PT Atras Teknologi Inovatif',
  kickoffDate: 'December 2026',
  overallProgress: 35,
  currentStageLabel: 'Phase 2 — Distributor Procurement & Indent Active',
  paymentStatus: '50% Down Payment Verified (2 Invoices Settled)',
  picClient: [
    { name: 'Feriel Khelfane', role: 'Global Site Management (Paris)' },
    { name: 'Annisa Nurul Jannah', role: 'Local Operations PIC (Jakarta)' },
  ],
  picAtras: {
    lead: 'Afif Bayulia',
    role: 'Project Lead & System Integrator',
    whatsapp: '+62 813-9511-568',
    email: 'afif@atras.co.id',
  },

  // Sequential Project Phases (Update status: 'completed' | 'in-progress' | 'upcoming')
  phases: [
    {
      id: 'phase-1',
      code: 'PHASE 01',
      title: 'Site Survey, Fluke DSX-8000 Audit, PO & Down Payment',
      period: 'Sep – Dec 2026',
      status: 'completed',
      progress: 100,
      summary:
        'Completed 100% Fluke Networks DSX-8000 link certification, electrical & network infrastructure site surveys, Purchase Order issuance, and 50% Down Payment settlement across two invoices.',
      checklist: [
        { label: 'On-site Network Infrastructure Audit & 100% Fluke DSX-8000 Certification', done: true },
        { label: 'Electrical & Chilled-Water HVAC Site Survey (25th Floor)', done: true },
        { label: 'Purchase Order Approved & Issued by PT Believe Music Indonesia', done: true },
        { label: 'Down Payment (50%) Verified across Invoice #1 & Invoice #2', done: true },
      ],
    },
    {
      id: 'phase-2',
      code: 'PHASE 02',
      title: 'Distributor Hardware Procurement & Lead-Time Tracking',
      period: 'Dec 2026 – Q1 2027',
      status: 'in-progress',
      progress: 60,
      summary:
        'Hardware orders placed with official distributors across rapid, medium, and long-indent lead times. Arriving items are securely stored in PT Atras warehouse or scheduled for site delivery.',
      checklist: [
        { label: 'Rapid Stock (3–4 Days): APC Easy UPS On-Line SRV2KRIRK-E Secured', done: true },
        { label: 'Medium Stock (2–4 Weeks): 27U Server Cabinet & Rack Accessories Ordered', done: true },
        { label: 'Long Indent (10–12 Weeks): Netgate 4200 MAX pfSense+ Firewall in Queue', done: false },
        { label: 'Long Indent (Up to 16 Weeks): Cisco Catalyst 9200L & Meraki CW9172I Wi-Fi 7', done: false },
      ],
    },
    {
      id: 'phase-3',
      code: 'PHASE 03',
      title: 'New Server Room Prep, Separated Cable Tray & Electrical Works',
      period: 'Pending Building Permit & Phase 3 PO',
      status: 'upcoming',
      progress: 0,
      summary:
        'Building management work-permit submission for Pacific Century Place, separated network cable tray installation, dedicated electrical lines, and relocating the 22U cabinet into the new dedicated server room.',
      checklist: [
        { label: 'Phase 3 PO & DP Approval for Civil, Electrical & Tray Works', done: false },
        { label: 'Pacific Century Place Building Management Work Permit (After-Hours)', done: false },
        { label: 'Separated Network Cable Tray & Dedicated Power Distribution', done: false },
        { label: 'Server Room Relocation Prep (Replacing Existing Storage Room Setup)', done: false },
      ],
    },
    {
      id: 'phase-4',
      code: 'PHASE 04',
      title: 'Hardware Staging, Physical Mounting & Baseline Testing',
      period: 'Upon Indent Arrival',
      status: 'upcoming',
      progress: 0,
      summary:
        '27U rack assembly, physical hardware mounting (pre-configuration staging), power-on verification, insulation & grounding resistance test, and end-to-end Fluke link testing.',
      checklist: [
        { label: '27U Server Rack Assembly & Physical Device Mounting (No Config)', done: false },
        { label: 'Power-On Verification & UPS Load Check', done: false },
        { label: 'Electrical Insulation & Grounding Audit', done: false },
        { label: 'Post-Installation Fluke Networks Certification & Port Labeling', done: false },
      ],
    },
    {
      id: 'phase-5',
      code: 'PHASE 05',
      title: 'Cutover, UAT Sign-Off, Handover & Final Settlement (50%)',
      period: 'Final Milestone',
      status: 'upcoming',
      progress: 0,
      summary:
        'Live cutover coordination with Believe Global IT, User Acceptance Testing (UAT), as-built documentation handover, and remaining 50% balance invoice.',
      checklist: [
        { label: 'Controlled Cutover & Wi-Fi 7 / Firewall Commissioning', done: false },
        { label: 'User Acceptance Testing (UAT) & Final BAST Sign-Off', done: false },
        { label: 'As-Built Topology, Fluke Reports & Warranty Handover', done: false },
        { label: 'Final 50% Balance Payment Settlement', done: false },
      ],
    },
  ],

  // Hardware & Indent Tracking Items
  procurementItems: [
    {
      id: 'HW-01',
      item: 'APC Easy UPS On-Line 2000VA (SRV2KRIRK-E)',
      category: 'Power & Backup',
      tier: 'Rapid (3–4 Days)',
      status: 'Delivered / Warehouse Safe-Keep',
      badge: 'emerald',
    },
    {
      id: 'HW-02',
      item: '27U Heavy-Duty Server Cabinet + PDU & Patch Management',
      category: 'Rack Infrastructure',
      tier: 'Medium (2–4 Weeks)',
      status: 'Distributor Processing',
      badge: 'sky',
    },
    {
      id: 'HW-03',
      item: 'Netgate 4200 MAX with pfSense+ Security Gateway',
      category: 'Network Security',
      tier: 'Indent (10–12 Weeks)',
      status: 'Factory Indent Ordered',
      badge: 'amber',
    },
    {
      id: 'HW-04',
      item: 'Cisco Catalyst 9200L Series Managed Switches',
      category: 'Core Switching',
      tier: 'Indent (Up to 16 Weeks)',
      status: 'Cisco Indent Ordered',
      badge: 'amber',
    },
    {
      id: 'HW-05',
      item: 'Cisco Meraki CW9172I Enterprise Wi-Fi 7 Access Points',
      category: 'Wireless Infrastructure',
      tier: 'Indent (Up to 16 Weeks)',
      status: 'Cisco Indent Ordered',
      badge: 'amber',
    },
  ],

  // Matched to exact files uploaded in public/docs/
  documents: [
    {
      id: 'DOC-01',
      type: 'Purchase Order',
      title: 'Believe Purchase Order (Q-0138-ATR-05-XI-26)',
      refNo: 'Q-0138-ATR-05-XI-26',
      date: '05 Nov 2026',
      status: 'Verified',
      fileUrl: '/docs/Believe%20PO%20Q-0138-ATR-05-XI-26.pdf',
      fileName: 'Believe PO Q-0138-ATR-05-XI-26.pdf',
      notes: 'Client Purchase Order document hosted in /public/docs/ for PT Believe Music Indonesia.',
    },
    {
      id: 'DOC-02',
      type: 'Purchase Order',
      title: 'Believe Purchase Order (Q-0146-ATR-19-XI-26)',
      refNo: 'Q-0146-ATR-19-XI-26',
      date: '19 Nov 2026',
      status: 'Verified',
      fileUrl: '/docs/Believe%20PO%20Q-0146-ATR-19-XI-26.pdf',
      fileName: 'Believe PO Q-0146-ATR-19-XI-26.pdf',
      notes: 'Client Purchase Order document hosted in /public/docs/ for PT Believe Music Indonesia.',
    },
    {
      id: 'DOC-03',
      type: 'Invoice',
      title: 'Invoice 0057-INV-BMI-ATR-03-XII-2026',
      refNo: '0057-INV-BMI-ATR-03-XII-2026',
      date: '03 Dec 2026',
      status: 'Paid',
      fileUrl: '/docs/0057-INV-BMI-ATR-03-XII-2026.pdf',
      fileName: '0057-INV-BMI-ATR-03-XII-2026.pdf',
      notes: 'Project invoice document hosted in /public/docs/ for PT Believe Music Indonesia.',
    },
    {
      id: 'DOC-04',
      type: 'Invoice',
      title: 'Invoice 0058-INV-BMI-ATR-03-XII-2026',
      refNo: '0058-INV-BMI-ATR-03-XII-2026',
      date: '03 Dec 2026',
      status: 'Paid',
      fileUrl: '/docs/0058-INV-BMI-ATR-03-XII-2026.pdf',
      fileName: '0058-INV-BMI-ATR-03-XII-2026.pdf',
      notes: 'Project invoice document hosted in /public/docs/ for PT Believe Music Indonesia.',
    },
  ],
};

const NAV_ITEMS = [
  { id: 'overview', label: 'Project Overview', icon: Activity },
  { id: 'roadmap', label: 'Sequential Roadmap', icon: Layers },
  { id: 'procurement', label: 'Hardware & Indent', icon: Package },
  { id: 'documents', label: 'Quotations, PO & Invoices', icon: FileCheck2 },
];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [docFilter, setDocFilter] = useState('All');
  const [hardwareViewMode, setHardwareViewMode] = useState('horizontal');
  const [toastMsg, setToastMsg] = useState('');

  // Parallax Scroll & Pointer State
  const [scrollY, setScrollY] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Horizontal Scroll Container Refs
  const timelineRailRef = useRef(null);
  const hardwareRailRef = useRef(null);

  const project = INITIAL_PROJECT_DATA;

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY || 0);
    };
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

  const scrollHorizontal = (ref, direction) => {
    if (!ref.current) return;
    const distance = direction === 'left' ? -340 : 340;
    ref.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  // Convert vertical wheel over horizontal rails into smooth horizontal scrolling
  const handleHorizontalWheel = (e, ref) => {
    if (!ref.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      ref.current.scrollLeft += e.deltaY;
    }
  };

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      usernameInput.trim() === DEMO_CREDENTIALS.username &&
      passwordInput === DEMO_CREDENTIALS.password
    ) {
      setLoginError('');
      setIsAuthenticated(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setLoginError('Invalid Client ID or Access Password. Please check your credentials.');
    }
  };

  const fillDemoLogin = () => {
    setUsernameInput(DEMO_CREDENTIALS.username);
    setPasswordInput(DEMO_CREDENTIALS.password);
    setLoginError('');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
    setActiveTab('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================================
  // 1. LANDING & CLIENT ACCESS PORTAL LOGIN VIEW (WITH MULTI-LAYER PARALLAX)
  // ==========================================================================
  if (!isAuthenticated) {
    return (
      <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#060913] text-slate-100">
        {/* Multi-Layer Parallax Background */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          {/* Layer 1: Deep Blue Ambient Orb (Slow Parallax + Pointer Drift) */}
          <div
            className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[130px] transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${mouseOffset.x * -18}px, ${
                scrollY * 0.18 + mouseOffset.y * -18
              }px, 0)`,
            }}
          />
          {/* Layer 2: Cyan Accent Orb (Reverse Parallax) */}
          <div
            className="absolute -bottom-32 right-0 h-[32rem] w-[32rem] rounded-full bg-sky-500/15 blur-[140px] transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${mouseOffset.x * 24}px, ${
                scrollY * -0.14 + mouseOffset.y * 24
              }px, 0)`,
            }}
          />
          {/* Layer 3: Parallax Architectural Grid */}
          <div
            className="absolute -inset-12 opacity-[0.055] transition-transform duration-200 ease-out"
            style={{
              backgroundImage:
                'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              transform: `translate3d(${mouseOffset.x * -8}px, ${scrollY * 0.28}px, 0)`,
            }}
          />
          {/* Layer 4: Subtle Giant Watermark Typography */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-mono text-[11vw] font-black uppercase tracking-[0.2em] text-sky-400/[0.025]"
            style={{
              transform: `translate3d(calc(-50% + ${mouseOffset.x * 14}px), calc(-50% + ${
                scrollY * -0.12
              }px), 0)`,
            }}
          >
            ATRAS PORTAL
          </div>
        </div>

        {/* Top Brand Bar */}
        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 items-center justify-center rounded-xl border border-sky-400/30 bg-white px-3 py-1.5 shadow-[0_0_25px_-6px_rgba(56,189,248,0.5)]">
              <img
                src="/atras-logo.png"
                alt="PT Atras Teknologi Inovatif"
                className="h-6 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                Atras <span className="text-sky-400">Client Portal</span>
              </p>
              <p className="font-mono text-[10px] text-slate-400">
                PT. Atras Teknologi Inovatif
              </p>
            </div>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] text-sky-300 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
            Verified Client Workspace
          </span>
        </header>

        {/* Center Split: Portal Description + Login Box */}
        <main className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-8 lg:grid-cols-12">
          {/* Left Column: Portal Description (Subtle Parallax Lift) */}
          <div
            className="space-y-6 transition-transform duration-200 ease-out lg:col-span-7"
            style={{ transform: `translate3d(0, ${scrollY * -0.06}px, 0)` }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              Post-Payment Project Transparency & Live Tracking
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Track every milestone of your{' '}
              <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-blue-600 bg-clip-text text-transparent">
                infrastructure deployment.
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Welcome to the dedicated client workspace by{' '}
              <strong className="text-slate-200">PT Atras Teknologi Inovatif</strong>. Once your
              project down payment is confirmed, use your assigned client credentials to monitor
              sequential engineering progress, hardware indent timelines, approved quotations,
              Purchase Orders, and settlement invoices in real time.
            </p>

            {/* Horizontal-Scrollable Feature Strip on Mobile / 3-Col Grid on Desktop */}
            <div className="horizontal-scroll-track flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 pt-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
              <div className="min-w-[230px] snap-start rounded-xl border border-slate-800 bg-[#0b1120]/85 p-3.5 backdrop-blur transition hover:border-sky-500/40 sm:min-w-0">
                <Layers className="mb-2 h-4 w-4 text-sky-400" />
                <p className="text-xs font-semibold text-white">Sequential Progress</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Phase-by-phase updates from indent to UAT handover.
                </p>
              </div>
              <div className="min-w-[230px] snap-start rounded-xl border border-slate-800 bg-[#0b1120]/85 p-3.5 backdrop-blur transition hover:border-sky-500/40 sm:min-w-0">
                <FileCheck2 className="mb-2 h-4 w-4 text-sky-400" />
                <p className="text-xs font-semibold text-white">Verified Documents</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Instant access to approved Quotes, POs & DP Invoices.
                </p>
              </div>
              <div className="min-w-[230px] snap-start rounded-xl border border-slate-800 bg-[#0b1120]/85 p-3.5 backdrop-blur transition hover:border-sky-500/40 sm:min-w-0">
                <Server className="mb-2 h-4 w-4 text-sky-400" />
                <p className="text-xs font-semibold text-white">Hardware & Staging</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Live status of distributor stock, warehouse & rack tests.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Login Card (Foreground Parallax Layer) */}
          <div
            className="transition-transform duration-200 ease-out lg:col-span-5"
            style={{
              transform: `translate3d(${mouseOffset.x * 6}px, ${
                scrollY * 0.04 + mouseOffset.y * 6
              }px, 0)`,
            }}
          >
            <div className="rounded-2xl border border-blue-500/25 bg-[#0b1120]/90 p-6 shadow-[0_0_50px_-12px_rgba(37,99,235,0.45)] backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-white">Client Portal Sign In</h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Enter your project access code to continue
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
                  <Lock className="h-5 w-5" />
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Client ID / Login Code
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <input
                      type="text"
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder="Enter Client ID"
                      required
                      className="w-full rounded-xl border border-slate-700/80 bg-[#060913] py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Access Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="••••••••••••"
                      required
                      className="w-full rounded-xl border border-slate-700/80 bg-[#060913] py-2.5 pl-9 pr-10 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_25px_-4px_rgba(56,189,248,0.6)] transition-all hover:brightness-110"
                >
                  <span>Access Project Dashboard</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>

              {/* Demo Credentials Box */}
              <div className="mt-6 rounded-xl border border-sky-500/25 bg-[#060913]/90 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                    Demo Client Credentials
                  </span>
                  <button
                    type="button"
                    onClick={fillDemoLogin}
                    className="rounded-md border border-sky-400/30 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300 transition hover:bg-sky-500/25"
                  >
                    Auto-Fill Demo
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5">
                    <span className="block text-[9px] text-slate-500">LOGIN</span>
                    <span className="text-slate-200">{DEMO_CREDENTIALS.username}</span>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5">
                    <span className="block text-[9px] text-slate-500">PASSWORD</span>
                    <span className="text-sky-300">{DEMO_CREDENTIALS.password}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-slate-800/70 py-4 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Powered by <span className="font-semibold text-sky-400">PT. Atras Teknologi Inovatif</span> • System Integrator & Infrastructure
          </p>
        </footer>
      </div>
    );
  }

  // ==========================================================================
  // 2. AUTHENTICATED CLIENT PORTAL DASHBOARD (PARALLAX HERO + HORIZONTAL RAILS)
  // ==========================================================================
  const filteredDocs =
    docFilter === 'All'
      ? project.documents
      : project.documents.filter((d) => d.type.toLowerCase().includes(docFilter.toLowerCase()));

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#060913] text-slate-100">
      {/* Subtle Fixed Parallax Ambient Backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute right-[-10%] top-[-10%] h-[26rem] w-[26rem] rounded-full bg-blue-600/10 blur-[130px]"
          style={{ transform: `translate3d(0, ${scrollY * 0.15}px, 0)` }}
        />
        <div
          className="absolute bottom-[-15%] left-[-5%] h-[24rem] w-[24rem] rounded-full bg-sky-500/10 blur-[130px]"
          style={{ transform: `translate3d(0, ${scrollY * -0.1}px, 0)` }}
        />
      </div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/90 bg-[#060913]/85 px-4 backdrop-blur-xl sm:px-6">
        <div className="flex items-center gap-3.5">
          <div className="flex h-9 items-center justify-center rounded-lg border border-sky-400/30 bg-white px-2.5 py-1 shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)]">
            <img
              src="/atras-logo.png"
              alt="Atras Logo"
              className="h-5 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                Atras <span className="text-sky-400">Client Portal</span>
              </span>
              <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                ACTIVE PROJECT
              </span>
            </div>
            <p className="font-mono text-[11px] text-slate-400">{project.clientName}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right md:block">
            <p className="text-xs font-semibold text-white">{project.clientName}</p>
            <p className="font-mono text-[10px] text-sky-400">ID: {DEMO_CREDENTIALS.username}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="flex shrink-0 flex-col gap-4 lg:w-64">
          <nav className="horizontal-scroll-track flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                    active
                      ? 'border border-blue-400/35 bg-blue-500/15 font-semibold text-sky-300 shadow-[0_0_24px_-6px_rgba(59,130,246,0.7)]'
                      : 'border border-transparent text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-sky-400' : 'text-slate-500'}`} />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Project Lead Contact Card */}
          <div className="mt-auto hidden rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-4 backdrop-blur lg:block">
            <p className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
              Dedicated Project Lead
            </p>
            <p className="mt-1 text-sm font-bold text-white">{project.picAtras.lead}</p>
            <p className="text-[11px] text-slate-400">{project.picAtras.role}</p>
            <div className="mt-3 space-y-1.5 border-t border-slate-800 pt-3 font-mono text-[11px] text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-sky-400" />
                <span>{project.picAtras.whatsapp}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-sky-400" />
                <span>{project.picAtras.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Video className="h-3.5 w-3.5 text-sky-400" />
                <span>Google Meet / Teams Ready</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1 space-y-6">
          {/* Parallax Project Hero Banner */}
          <section className="relative overflow-hidden rounded-2xl border border-blue-500/25 bg-gradient-to-br from-[#0d162c] via-[#0a1020] to-[#060913] p-5 shadow-[0_0_45px_-15px_rgba(37,99,235,0.45)] sm:p-6">
            {/* Internal Parallax Layer inside Hero */}
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl transition-transform duration-200 ease-out"
              style={{
                transform: `translate3d(${mouseOffset.x * -15}px, ${
                  scrollY * 0.22 + mouseOffset.y * -15
                }px, 0)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, #38bdf8 1px, transparent 0)',
                backgroundSize: '24px 24px',
                transform: `translate3d(0, ${scrollY * 0.12}px, 0)`,
              }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                    {project.kickoffDate}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" /> {project.paymentStatus}
                  </span>
                </div>
                <h1 className="text-xl font-bold text-white sm:text-2xl">
                  {project.projectTitle}
                </h1>
                <p className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span>{project.location}</span>
                </p>
              </div>

              {/* Overall Completion Gauge */}
              <div className="w-full rounded-xl border border-slate-800 bg-[#060913]/85 p-3.5 backdrop-blur lg:w-72">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Overall Completion</span>
                  <span className="font-mono text-sm font-bold text-sky-300">
                    {project.overallProgress}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                    style={{ width: `${project.overallProgress}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] text-sky-300">
                  {project.currentStageLabel}
                </p>
              </div>
            </div>
          </section>

          {/* ================================================================
              TAB 1: PROJECT OVERVIEW (WITH HORIZONTAL SCROLL TIMELINE RAIL)
             ================================================================ */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-slate-800 bg-[#0b1120]/90 p-4 transition hover:-translate-y-0.5 hover:border-sky-500/35">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs">Current Milestone</span>
                    <Clock className="h-4 w-4 text-sky-400" />
                  </div>
                  <p className="mt-2 text-base font-bold text-white">Phase 02 / 05</p>
                  <p className="mt-1 font-mono text-[11px] text-sky-300">
                    Distributor Indent Active
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0b1120]/90 p-4 transition hover:-translate-y-0.5 hover:border-emerald-500/35">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs">Billing & Settlement</span>
                    <Receipt className="h-4 w-4 text-emerald-400" />
                  </div>
                  <p className="mt-2 text-base font-bold text-emerald-300">50% DP Paid</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    50% Balance upon UAT & BAST
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0b1120]/90 p-4 transition hover:-translate-y-0.5 hover:border-sky-500/35">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs">Project Documents</span>
                    <FileText className="h-4 w-4 text-sky-400" />
                  </div>
                  <p className="mt-2 text-base font-bold text-white">
                    {project.documents.length} Files Ready
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    2 POs & 2 Invoices in /docs
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0b1120]/90 p-4 transition hover:-translate-y-0.5 hover:border-amber-500/35">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs">Logistics & Staging</span>
                    <Warehouse className="h-4 w-4 text-amber-400" />
                  </div>
                  <p className="mt-2 text-base font-bold text-white">Atras Safe-Keep</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    Ready stock held until site prep
                  </p>
                </div>
              </div>

              {/* HORIZONTAL SCROLL: SEQUENTIAL MILESTONE RAIL */}
              <section className="rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                      Sequential Phase Track (Horizontal Scroll)
                    </h2>
                    <p className="text-[11px] text-slate-400">
                      Scroll horizontally or use arrows to inspect Phases 01–05
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollHorizontal(timelineRailRef, 'left')}
                      className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                      aria-label="Scroll left"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollHorizontal(timelineRailRef, 'right')}
                      className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                      aria-label="Scroll right"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setActiveTab('roadmap')}
                      className="ml-1 text-xs font-semibold text-sky-400 hover:underline"
                    >
                      Full Details →
                    </button>
                  </div>
                </div>

                {/* Horizontal Snap Carousel */}
                <div
                  ref={timelineRailRef}
                  onWheel={(e) => handleHorizontalWheel(e, timelineRailRef)}
                  className="horizontal-scroll-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
                >
                  {project.phases.map((phase, index) => (
                    <div
                      key={phase.id}
                      className={`group relative flex w-[290px] shrink-0 snap-start flex-col justify-between rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 sm:w-[320px] ${
                        phase.status === 'in-progress'
                          ? 'border-sky-500/50 bg-gradient-to-b from-sky-500/10 to-[#060913] shadow-[0_0_28px_-10px_rgba(56,189,248,0.5)]'
                          : phase.status === 'completed'
                          ? 'border-emerald-500/35 bg-gradient-to-b from-emerald-500/10 to-[#060913]'
                          : 'border-slate-800 bg-[#060913]/85 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold text-sky-400">
                            {phase.code} • {phase.period}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                              phase.status === 'completed'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : phase.status === 'in-progress'
                                ? 'bg-sky-500/20 text-sky-300'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {phase.status === 'completed'
                              ? 'Completed'
                              : phase.status === 'in-progress'
                              ? 'In Progress'
                              : 'Upcoming'}
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-sm font-bold text-white">{phase.title}</h3>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
                          {phase.summary}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-slate-800/80 pt-3">
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span className="text-slate-400">Stage Progress</span>
                          <span className="font-bold text-sky-300">{phase.progress}%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full ${
                              phase.status === 'completed'
                                ? 'bg-emerald-400'
                                : 'bg-gradient-to-r from-blue-500 to-sky-400'
                            }`}
                            style={{ width: `${phase.progress}%` }}
                          />
                        </div>
                        {index < project.phases.length - 1 && (
                          <div className="mt-2.5 flex items-center justify-end gap-1 font-mono text-[10px] text-slate-500">
                            <span>Next: PHASE 0{index + 2}</span>
                            <ArrowRight className="h-3 w-3" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Stakeholders & Quick Docs */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5 lg:col-span-5">
                  <h2 className="border-b border-slate-800 pb-3 text-sm font-bold uppercase tracking-wider text-white">
                    Project Stakeholders
                  </h2>
                  <div className="mt-3 space-y-3 text-xs">
                    <div className="rounded-xl border border-slate-800 bg-[#060913]/70 p-3">
                      <span className="font-mono text-[10px] uppercase text-sky-400">
                        Client Representatives
                      </span>
                      {project.picClient.map((p, idx) => (
                        <div key={idx} className="mt-1.5 flex items-center justify-between">
                          <span className="font-semibold text-white">{p.name}</span>
                          <span className="text-[11px] text-slate-400">{p.role}</span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#060913]/70 p-3">
                      <span className="font-mono text-[10px] uppercase text-sky-400">
                        System Integrator Execution
                      </span>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="font-semibold text-white">{project.contractor}</span>
                        <span className="text-[11px] text-slate-400">4–6 Field Engineers</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5 lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                      Verified Project Files (/public/docs)
                    </h2>
                    <button
                      onClick={() => setActiveTab('documents')}
                      className="text-xs font-semibold text-sky-400 hover:underline"
                    >
                      All Files →
                    </button>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.documents.map((doc) => (
                      <a
                        key={doc.id}
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => triggerToast(`Opening ${doc.fileName}...`)}
                        className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#060913]/80 px-3.5 py-2.5 text-xs transition hover:border-sky-500/40"
                      >
                        <div className="min-w-0 pr-2">
                          <p className="truncate font-semibold text-white">{doc.title}</p>
                          <p className="font-mono text-[10px] text-slate-400">{doc.refNo}</p>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 2: SEQUENTIAL ROADMAP (DETAILED PHASES)
             ================================================================ */}
          {activeTab === 'roadmap' && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Sequential Implementation Roadmap
                  </h2>
                  <p className="text-xs text-slate-400">
                    Detailed milestone progression from initial Fluke audit and indent procurement to UAT handover.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {project.phases.map((phase) => (
                  <div
                    key={phase.id}
                    className={`rounded-2xl border p-5 transition ${
                      phase.status === 'in-progress'
                        ? 'border-sky-500/40 bg-[#0b1326] shadow-[0_0_30px_-12px_rgba(56,189,248,0.4)]'
                        : 'border-slate-800 bg-[#0b1120]/90'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                            {phase.code}
                          </span>
                          <span className="font-mono text-xs text-slate-400">{phase.period}</span>
                        </div>
                        <h3 className="mt-1.5 text-base font-bold text-white">{phase.title}</h3>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-sky-300">
                          {phase.progress}%
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                            phase.status === 'completed'
                              ? 'border border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                              : phase.status === 'in-progress'
                              ? 'border border-sky-500/35 bg-sky-500/15 text-sky-300'
                              : 'border border-slate-700 bg-slate-800 text-slate-400'
                          }`}
                        >
                          {phase.status === 'completed'
                            ? 'Completed'
                            : phase.status === 'in-progress'
                            ? 'In Progress'
                            : 'Upcoming'}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-300">{phase.summary}</p>

                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {phase.checklist.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-[#060913]/80 p-3 text-xs"
                        >
                          {item.done ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <div className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-slate-600" />
                          )}
                          <span className={item.done ? 'text-slate-200' : 'text-slate-400'}>
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 3: HARDWARE & INDENT TRACKER (HORIZONTAL CARDS + TABLE)
             ================================================================ */}
          {activeTab === 'procurement' && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Hardware Procurement & Distributor Lead-Time Tracker
                  </h2>
                  <p className="text-xs text-slate-400">
                    Swipe horizontally across hardware packages or switch to full table view.
                  </p>
                </div>

                {/* View Mode Toggle + Horizontal Scroll Controls */}
                <div className="flex items-center gap-2">
                  {hardwareViewMode === 'horizontal' && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => scrollHorizontal(hardwareRailRef, 'left')}
                        className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                        aria-label="Scroll hardware left"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollHorizontal(hardwareRailRef, 'right')}
                        className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                        aria-label="Scroll hardware right"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <div className="flex rounded-lg border border-slate-800 bg-[#0b1120] p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setHardwareViewMode('horizontal')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition ${
                        hardwareViewMode === 'horizontal'
                          ? 'bg-sky-500/20 text-sky-300'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" /> Cards
                    </button>
                    <button
                      type="button"
                      onClick={() => setHardwareViewMode('table')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition ${
                        hardwareViewMode === 'table'
                          ? 'bg-sky-500/20 text-sky-300'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <TableIcon className="h-3.5 w-3.5" /> Table
                    </button>
                  </div>
                </div>
              </div>

              {hardwareViewMode === 'horizontal' ? (
                <div
                  ref={hardwareRailRef}
                  onWheel={(e) => handleHorizontalWheel(e, hardwareRailRef)}
                  className="horizontal-scroll-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
                >
                  {project.procurementItems.map((hw) => (
                    <div
                      key={hw.id}
                      className="flex w-[295px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1120]/95 p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-500/45 sm:w-[320px]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                            {hw.id}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">{hw.category}</span>
                        </div>
                        <h3 className="mt-3 text-sm font-bold leading-snug text-white">
                          {hw.item}
                        </h3>
                      </div>

                      <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-3.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Lead-Time Tier</span>
                          <span className="font-mono font-semibold text-slate-200">{hw.tier}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Status</span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                              hw.badge === 'emerald'
                                ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                                : hw.badge === 'sky'
                                ? 'border-sky-500/35 bg-sky-500/15 text-sky-300'
                                : 'border-amber-500/35 bg-amber-500/15 text-amber-300'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                hw.badge === 'emerald'
                                  ? 'bg-emerald-400'
                                  : hw.badge === 'sky'
                                  ? 'bg-sky-400'
                                  : 'bg-amber-400'
                              }`}
                            />
                            {hw.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120]/90 shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 bg-[#060913] font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          <th className="px-4 py-3.5">Code</th>
                          <th className="px-4 py-3.5">Equipment / Infrastructure Item</th>
                          <th className="px-4 py-3.5">Category</th>
                          <th className="px-4 py-3.5">Lead-Time Tier</th>
                          <th className="px-4 py-3.5">Current Fulfillment Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.procurementItems.map((hw) => (
                          <tr
                            key={hw.id}
                            className="border-b border-slate-800/60 last:border-0 hover:bg-blue-500/[0.04]"
                          >
                            <td className="px-4 py-3.5 font-mono font-bold text-sky-400">{hw.id}</td>
                            <td className="px-4 py-3.5 font-semibold text-white">{hw.item}</td>
                            <td className="px-4 py-3.5 text-slate-400">{hw.category}</td>
                            <td className="px-4 py-3.5 font-mono text-slate-300">{hw.tier}</td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                  hw.badge === 'emerald'
                                    ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                                    : hw.badge === 'sky'
                                    ? 'border-sky-500/35 bg-sky-500/15 text-sky-300'
                                    : 'border-amber-500/35 bg-amber-500/15 text-amber-300'
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    hw.badge === 'emerald'
                                      ? 'bg-emerald-400'
                                      : hw.badge === 'sky'
                                      ? 'bg-sky-400'
                                      : 'bg-amber-400'
                                  }`}
                                />
                                {hw.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-4 text-xs text-slate-300">
                <strong className="text-sky-300">Logistics & Staging Policy:</strong> Ready-stock
                units arriving ahead of Phase 3 server-room readiness are stored in{' '}
                <strong className="text-white">PT Atras Teknologi Inovatif’s secured warehouse</strong>{' '}
                or delivered directly to Pacific Century Place upon client request. Staging covers
                27U rack assembly, physical mounting, power-on verification, insulation/grounding
                checks, and Fluke link certification.
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 4: QUOTATIONS, PO & INVOICES (public/docs/)
             ================================================================ */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Approved Quotations, Purchase Orders & Invoices
                  </h2>
                  <p className="text-xs text-slate-400">
                    Official project documentation hosted directly in{' '}
                    <code className="font-mono text-sky-300">/public/docs/</code> for instant review or PDF download.
                  </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-1.5">
                  {['All', 'Quotation', 'Purchase Order', 'Invoice'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setDocFilter(cat)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        docFilter === cat
                          ? 'border border-sky-500/40 bg-sky-500/20 text-sky-300'
                          : 'border border-slate-800 bg-[#0b1120] text-slate-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1120]/90 p-5 transition hover:-translate-y-0.5 hover:border-sky-500/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-sky-300">
                          {doc.type}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                            doc.status === 'Paid' || doc.status === 'Approved' || doc.status === 'Verified'
                              ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                              : 'border border-sky-500/30 bg-sky-500/15 text-sky-300'
                          }`}
                        >
                          {doc.status}
                        </span>
                      </div>

                      <h3 className="mt-3 text-sm font-bold text-white">{doc.title}</h3>
                      <p className="mt-1 font-mono text-[11px] text-sky-400">
                        Ref: {doc.refNo} • {doc.date}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{doc.notes}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3.5">
                      <span className="truncate font-mono text-[10px] text-slate-500">
                        {doc.fileName}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => triggerToast(`Opening ${doc.fileName} in new tab...`)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> View
                        </a>
                        <a
                          href={doc.fileUrl}
                          download={doc.fileName}
                          onClick={() => triggerToast(`Downloading ${doc.fileName}...`)}
                          className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
                        >
                          <Download className="h-3.5 w-3.5" /> PDF
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-sky-400/40 bg-[#0b1326]/95 px-4 py-3 text-xs font-medium text-sky-200 shadow-2xl backdrop-blur">
          <FileText className="h-4 w-4 text-sky-400" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
