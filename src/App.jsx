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
  Check,
  Clock,
  FileText,
  Download,
  ExternalLink,
  Server,
  Package,
  FileCheck2,
  AlertCircle,
  Layers,
  Phone,
  Video,
  Truck,
  Calendar,
  FolderOpen,
  Zap,
  Flag,
  LayoutGrid,
  Bell
} from 'lucide-react';

// ============================================================================
// CLIENT ACCESS CREDENTIALS & PROJECT DATA
// Update values sequentially as milestones progress, then push to GitHub.
// ============================================================================
const CLIENT_CREDENTIALS = {
  username: 'Believemusic',
  password: 'believetest22!',
};

const INITIAL_PROJECT_DATA = {
  clientName: 'PT BELIEVE MUSIC INDONESIA',
  locationShort: 'Pacific Century Place 25F, SCBD',
  projectTitle: 'Office Infrastructure Refresh',
  subtitle: 'Pacific Century Place, SCBD — 25th Floor • Infrastructure Refresh Project',
  targetCompletion: 'Target Completion: Q1 2027',
  overallProgress: 35,
  currentStageLabel: 'Phase 2: Procurement & Indent',
  picClient: [
    { name: 'Feriel Khelfane', role: 'Global Site Management (Paris)' },
    { name: 'Mba Annisa', role: 'Local Operations PIC (Jakarta)' },
  ],
  picAtras: {
    lead: 'Afif',
    fullName: 'Afif Bayulia',
    role: 'Project Lead & System Integrator',
    whatsappUrl: 'https://wa.me/6281200000000',
    meetUrl: 'https://meet.google.com',
  },

  // Left Column Mini Summary Cards
  summaryTiles: [
    {
      id: 'tile-1',
      title: 'Hardware Procured',
      value: '4 / 6 Batches',
      icon: Truck,
    },
    {
      id: 'tile-2',
      title: 'Project Timeline',
      value: 'On Track',
      icon: Calendar,
    },
    {
      id: 'tile-3',
      title: 'Document Vault',
      value: '4 Verified Docs',
      icon: FolderOpen,
    },
  ],

  // 5-Step Horizontal Milestone Nodes (01 - 05)
  milestones: [
    {
      step: '01',
      title: 'Kick-Off & DP',
      statusText: 'Completed',
      state: 'completed',
      progress: 100,
      period: 'Sep – Dec 2026',
      detail: '100% Fluke DSX-8000 audit, site surveys, PO issuance, and 50% DP verified.',
      icon: Check,
    },
    {
      step: '02',
      title: 'Procurement & Indent',
      statusText: 'In Progress • 55%',
      state: 'active',
      progress: 55,
      period: 'Dec 2026 – Q1 2027',
      detail: 'Distributor orders active across rapid, medium, and factory-indent tiers.',
      icon: Package,
    },
    {
      step: '03',
      title: 'Electrical & FCU',
      statusText: 'Pending Approval',
      state: 'upcoming',
      progress: 0,
      period: 'Phase 3 PO & Permit',
      detail: 'Dedicated power, separated cable tray, and chilled-water FCU prep.',
      icon: Zap,
    },
    {
      step: '04',
      title: 'Physical Staging',
      statusText: 'Scheduled',
      state: 'upcoming',
      progress: 0,
      period: 'Upon Indent Arrival',
      detail: '27U rack assembly, hardware mounting, grounding & Fluke link tests.',
      icon: Server,
    },
    {
      step: '05',
      title: 'Handover & UAT',
      statusText: 'Upcoming',
      state: 'upcoming',
      progress: 0,
      period: 'Final Milestone',
      detail: 'Cutover, UAT sign-off, as-built docs, and remaining 50% settlement.',
      icon: Flag,
    },
  ],

  // Procurement & Indent Tracker Bars
  procurementTracks: [
    {
      id: 'TRK-01',
      title: 'Rapid & Core Network: Switches, APs & Gateway',
      subtitle: 'Cisco Catalyst 9200L, Cisco Meraki CW9172I, Netgate 4200 MAX',
      badge: 'Indent Active',
      percent: 60,
    },
    {
      id: 'TRK-02',
      title: 'Medium Indent: Core Rack & Power Infrastructure',
      subtitle: '27U Server Cabinet, APC Easy UPS SRV2KRIRK-E & PDU',
      badge: 'Warehoused • Ready',
      percent: 100,
    },
    {
      id: 'TRK-03',
      title: 'Phase 3 Scope: Electrical, Trays & Server Room Prep',
      subtitle: 'AC FCU Integration, Separated Cable Tray & Power Feed Tracing',
      badge: 'Awaiting PO/DP',
      percent: 10,
    },
  ],

  // Document Vault (Exact files uploaded in /public/docs/)
  documents: [
    {
      id: 'DOC-01',
      code: 'PO Q-0138-ATR',
      subtitle: 'Network Hardware',
      status: 'Approved',
      date: '05 Nov 2026',
      fileUrl: '/docs/Believe%20PO%20Q-0138-ATR-05-XI-26.pdf',
      fileName: 'Believe PO Q-0138-ATR-05-XI-26.pdf',
    },
    {
      id: 'DOC-02',
      code: 'PO Q-0146-ATR',
      subtitle: 'APC UPS & 27U Rack',
      status: 'Approved',
      date: '19 Nov 2026',
      fileUrl: '/docs/Believe%20PO%20Q-0146-ATR-19-XI-26.pdf',
      fileName: 'Believe PO Q-0146-ATR-19-XI-26.pdf',
    },
    {
      id: 'DOC-03',
      code: '0057-INV-BMI',
      subtitle: 'Hardware Down Payment',
      status: 'Paid',
      date: '03 Dec 2026',
      fileUrl: '/docs/0057-INV-BMI-ATR-03-XII-2026.pdf',
      fileName: '0057-INV-BMI-ATR-03-XII-2026.pdf',
    },
    {
      id: 'DOC-04',
      code: '0058-INV-BMI',
      subtitle: 'Server Rack Down Payment',
      status: 'Paid',
      date: '03 Dec 2026',
      fileUrl: '/docs/0058-INV-BMI-ATR-03-XII-2026.pdf',
      fileName: '0058-INV-BMI-ATR-03-XII-2026.pdf',
    },
  ],
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [selectedMilestone, setSelectedMilestone] = useState(INITIAL_PROJECT_DATA.milestones[1]);
  const [toastMsg, setToastMsg] = useState('');

  // Parallax Scroll & Pointer State
  const [scrollY, setScrollY] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Horizontal Scroll Rail Ref
  const milestoneRailRef = useRef(null);

  const project = INITIAL_PROJECT_DATA;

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

  const scrollHorizontal = (direction) => {
    if (!milestoneRailRef.current) return;
    milestoneRailRef.current.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  const handleHorizontalWheel = (e) => {
    if (!milestoneRailRef.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      milestoneRailRef.current.scrollLeft += e.deltaY;
    }
  };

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================================
  // 1. LANDING & CLIENT SIGN-IN VIEW (BLACK, WHITE & DARK BLUE ONLY)
  // ==========================================================================
  if (!isAuthenticated) {
    return (
      <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#050811] text-white">
        {/* Parallax Dark-Blue & Black Layers */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div
            className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[#172554]/35 blur-[130px] transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${mouseOffset.x * -18}px, ${
                scrollY * 0.18 + mouseOffset.y * -18
              }px, 0)`,
            }}
          />
          <div
            className="absolute -bottom-32 right-0 h-[30rem] w-[30rem] rounded-full bg-[#1e3a8a]/25 blur-[140px] transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${mouseOffset.x * 22}px, ${
                scrollY * -0.14 + mouseOffset.y * 22
              }px, 0)`,
            }}
          />
          <div
            className="absolute -inset-12 opacity-[0.06] transition-transform duration-200 ease-out"
            style={{
              backgroundImage:
                'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              transform: `translate3d(${mouseOffset.x * -8}px, ${scrollY * 0.25}px, 0)`,
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-mono text-[11vw] font-black uppercase tracking-[0.22em] text-white/[0.02]"
            style={{
              transform: `translate3d(calc(-50% + ${mouseOffset.x * 14}px), calc(-50% + ${
                scrollY * -0.12
              }px), 0)`,
            }}
          >
            ATRAS PORTAL
          </div>
        </div>

        {/* Top Brand Header */}
        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 items-center justify-center rounded-xl border border-[#1e3a8a]/60 bg-white px-3 py-1.5">
              <img
                src="/atras-logo.png"
                alt="PT Atras Teknologi Inovatif"
                className="h-6 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                ATRAS <span className="text-[#60a5fa]">CLIENT PORTAL</span>
              </p>
              <p className="font-mono text-[10px] text-slate-400">
                PT. Atras Teknologi Inovatif
              </p>
            </div>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full border border-[#1e3a8a]/70 bg-[#0b132b] px-3.5 py-1 font-mono text-[11px] text-slate-200 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-[#60a5fa]" />
            Verified Client Workspace
          </span>
        </header>

        {/* Center Split: Description + Clean Login Card */}
        <main className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-8 lg:grid-cols-12">
          {/* Left Column */}
          <div
            className="space-y-6 transition-transform duration-200 ease-out lg:col-span-7"
            style={{ transform: `translate3d(0, ${scrollY * -0.05}px, 0)` }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1e3a8a]/70 bg-[#0b132b] px-3.5 py-1 text-xs font-medium text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Post-Payment Project Transparency & Live Tracking
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Track every milestone of your{' '}
              <span className="text-[#60a5fa]">infrastructure deployment.</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Welcome to the dedicated client workspace by{' '}
              <strong className="text-white">PT Atras Teknologi Inovatif</strong>. Once your
              project down payment is confirmed, sign in with your assigned client credentials to
              monitor sequential engineering progress, hardware indent timelines, Purchase Orders,
              and settlement invoices.
            </p>

            {/* Horizontal-Scrollable Feature Cards */}
            <div className="horizontal-scroll-track flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 pt-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
              <div className="min-w-[230px] snap-start rounded-xl border border-[#172554] bg-[#0a0f1d]/90 p-3.5 transition hover:border-[#2563eb] sm:min-w-0">
                <Layers className="mb-2 h-4 w-4 text-[#60a5fa]" />
                <p className="text-xs font-semibold text-white">Sequential Progress</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Phase-by-phase updates from indent to UAT handover.
                </p>
              </div>
              <div className="min-w-[230px] snap-start rounded-xl border border-[#172554] bg-[#0a0f1d]/90 p-3.5 transition hover:border-[#2563eb] sm:min-w-0">
                <FileCheck2 className="mb-2 h-4 w-4 text-[#60a5fa]" />
                <p className="text-xs font-semibold text-white">Document Vault</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Direct PDF access to verified POs & DP Invoices.
                </p>
              </div>
              <div className="min-w-[230px] snap-start rounded-xl border border-[#172554] bg-[#0a0f1d]/90 p-3.5 transition hover:border-[#2563eb] sm:min-w-0">
                <Server className="mb-2 h-4 w-4 text-[#60a5fa]" />
                <p className="text-xs font-semibold text-white">Hardware & Staging</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Live status of distributor stock, warehouse & rack tests.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Login Card (No Demo Credentials Shown) */}
          <div
            className="transition-transform duration-200 ease-out lg:col-span-5"
            style={{
              transform: `translate3d(${mouseOffset.x * 6}px, ${
                scrollY * 0.04 + mouseOffset.y * 6
              }px, 0)`,
            }}
          >
            <div className="rounded-2xl border border-[#1e3a8a]/70 bg-[#0a0f1d]/95 p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[#172554] pb-4">
                <div>
                  <h2 className="text-lg font-bold text-white">Client Portal Sign In</h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Enter your assigned project credentials
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1e3a8a] bg-[#0f172a] text-white">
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
                      className="w-full rounded-xl border border-[#1e293b] bg-[#050811] py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-[#3b82f6] focus:outline-none"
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
                      className="w-full rounded-xl border border-[#1e293b] bg-[#050811] py-2.5 pl-9 pr-10 text-sm text-white placeholder-slate-500 focus:border-[#3b82f6] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-500 hover:text-white"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-[#111827] px-3 py-2 text-xs text-slate-200">
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#60a5fa]" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[#2563eb] bg-[#1d4ed8] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1e40af]"
                >
                  <span>Access Project Dashboard</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-[#172554]/70 py-4 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Powered by <span className="font-semibold text-white">PT. Atras Teknologi Inovatif</span> • System Integrator & Infrastructure
          </p>
        </footer>
      </div>
    );
  }

  // ==========================================================================
  // 2. AUTHENTICATED CLIENT COMMAND DASHBOARD (BLACK, WHITE & DARK BLUE)
  // ==========================================================================
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (project.overallProgress / 100) * circumference;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#050811] text-white">
      {/* Subtle Parallax Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute right-[-8%] top-[-10%] h-[26rem] w-[26rem] rounded-full bg-[#172554]/30 blur-[130px]"
          style={{ transform: `translate3d(0, ${scrollY * 0.15}px, 0)` }}
        />
        <div
          className="absolute bottom-[-12%] left-[-6%] h-[24rem] w-[24rem] rounded-full bg-[#1e3a8a]/20 blur-[130px]"
          style={{ transform: `translate3d(0, ${scrollY * -0.1}px, 0)` }}
        />
      </div>

      {/* Top Navigation Header (Matches Reference Bar) */}
      <header className="sticky top-0 z-30 border-b border-[#172554] bg-[#050811]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-9 items-center justify-center rounded-lg border border-[#1e3a8a]/70 bg-white px-2.5 py-1">
              <img
                src="/atras-logo.png"
                alt="ATRAS"
                className="h-5 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                ATRAS
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                CLIENT PORTAL
              </p>
            </div>

            <div className="ml-2 hidden h-6 w-px bg-[#1e293b] md:block" />

            <div className="hidden items-center rounded-full border border-[#1e3a8a]/60 bg-[#0b132b] px-3.5 py-1.5 font-mono text-[11px] text-slate-200 md:flex">
              <span>
                {project.clientName} • <span className="text-slate-400">{project.locationShort}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 rounded-full border border-[#1e3a8a] bg-[#0b132b] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-white" />
              PROJECT ACTIVE
            </span>

            <button
              type="button"
              onClick={() => triggerToast('All milestones and PDF records are synced.')}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1e293b] bg-[#0a0f1d] text-slate-300 transition hover:border-[#3b82f6] hover:text-white"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-full border border-[#1e293b] bg-[#0a0f1d] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-white/40 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 mx-auto w-full max-w-[1380px] flex-1 space-y-5 px-4 py-6 sm:px-6">
        {/* Top Project Title Banner with Subtle Parallax */}
        <section className="relative overflow-hidden rounded-2xl border border-[#172554] bg-[#0a0f1d]/95 px-6 py-5 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.85)]">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#1e3a8a]/25 blur-2xl"
            style={{
              transform: `translate3d(${mouseOffset.x * -12}px, ${scrollY * 0.16}px, 0)`,
            }}
          />
          <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {project.projectTitle}
              </h1>
              <p className="mt-1 text-xs text-slate-400">{project.subtitle}</p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#1e3a8a]/80 bg-[#0f172a] px-3.5 py-2 font-mono text-[11px] text-slate-200 sm:self-auto">
              <Calendar className="h-3.5 w-3.5 text-[#60a5fa]" />
              <span>{project.targetCompletion}</span>
            </div>
          </div>
        </section>

        {/* 3-Column Command Grid (Matches Reference Layout) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* ================================================================
              LEFT COLUMN (3 cols): 35% CIRCULAR RING + 3 TILES + BLUEPRINT
             ================================================================ */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#172554] bg-[#0a0f1d]/95 p-5 lg:col-span-3">
            {/* Circular Progress Gauge */}
            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative flex h-40 w-40 items-center justify-center">
                <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 140 140">
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke="#111c33"
                    strokeWidth="10"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke="#ffffff"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold tracking-tight text-white">
                    {project.overallProgress}%
                  </span>
                  <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                    OVERALL PROGRESS
                  </span>
                  <span className="mt-1 max-w-[100px] text-[10px] leading-tight text-slate-300">
                    {project.currentStageLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Mini Metric Cards */}
            <div className="grid grid-cols-3 gap-2">
              {project.summaryTiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <div
                    key={tile.id}
                    className="flex flex-col justify-between rounded-xl border border-[#172554] bg-[#070b16] p-2.5 transition hover:border-[#2563eb]"
                  >
                    <Icon className="h-4 w-4 text-[#60a5fa]" />
                    <div className="mt-3">
                      <p className="text-[10px] font-semibold leading-tight text-white">
                        {tile.title}
                      </p>
                      <p className="mt-1 font-mono text-[9px] text-slate-400">{tile.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Server Room Blueprint Box */}
            <div className="flex items-center gap-3 rounded-xl border border-[#172554] bg-[#070b16] p-3.5 transition hover:border-[#2563eb]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1e3a8a] bg-[#0b132b] text-[#60a5fa]">
                <LayoutGrid className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white">Server Room Blueprint</p>
                <p className="truncate font-mono text-[10px] text-slate-400">
                  SCBD 25F Server Room • 27U Rack Layout
                </p>
              </div>
            </div>
          </div>

          {/* ================================================================
              CENTER COLUMN (6 cols): HORIZONTAL TIMELINE + PROCUREMENT TRACKER
             ================================================================ */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#172554] bg-[#0a0f1d]/95 p-5 lg:col-span-6">
            {/* Project Timeline & Milestones (Horizontal Scrollable Stepper) */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
                  PROJECT TIMELINE & MILESTONES
                </h2>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => scrollHorizontal('left')}
                    className="rounded-lg border border-[#1e293b] bg-[#070b16] p-1 text-slate-400 transition hover:border-[#3b82f6] hover:text-white"
                    aria-label="Scroll milestones left"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollHorizontal('right')}
                    className="rounded-lg border border-[#1e293b] bg-[#070b16] p-1 text-slate-400 transition hover:border-[#3b82f6] hover:text-white"
                    aria-label="Scroll milestones right"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Horizontal Scroll Stepper Nodes */}
              <div
                ref={milestoneRailRef}
                onWheel={handleHorizontalWheel}
                className="horizontal-scroll-track relative flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3"
              >
                {project.milestones.map((m, idx) => {
                  const Icon = m.icon;
                  const isSelected = selectedMilestone.step === m.step;
                  const isCompleted = m.state === 'completed';
                  const isActive = m.state === 'active';

                  return (
                    <button
                      key={m.step}
                      type="button"
                      onClick={() => setSelectedMilestone(m)}
                      className={`group relative flex min-w-[122px] flex-1 shrink-0 snap-start flex-col items-center rounded-xl border p-3 text-center transition ${
                        isSelected
                          ? 'border-[#3b82f6] bg-[#0f172a]'
                          : 'border-transparent bg-[#070b16]/60 hover:border-[#1e3a8a]'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-semibold text-slate-400">
                        {m.step}
                      </span>

                      {/* Connector Line */}
                      {idx < project.milestones.length - 1 && (
                        <div className="pointer-events-none absolute left-[62%] top-[44px] hidden h-[2px] w-[76%] bg-[#1e293b] sm:block" />
                      )}

                      {/* Node Circle */}
                      <div
                        className={`relative z-10 mt-2 flex h-10 w-10 items-center justify-center rounded-full border transition ${
                          isCompleted
                            ? 'border-white bg-[#172554] text-white'
                            : isActive
                            ? 'border-white bg-[#1e3a8a] text-white shadow-[0_0_20px_rgba(255,255,255,0.35)]'
                            : 'border-[#1e293b] bg-[#0a0f1d] text-slate-500'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      <p className="mt-2.5 text-[11px] font-bold leading-tight text-white">
                        {m.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] text-slate-400">
                        {m.statusText}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Selected Milestone Detail Strip */}
              <div className="mt-2 flex flex-col justify-between gap-1 rounded-xl border border-[#172554] bg-[#070b16] px-4 py-2.5 text-xs sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[10px] font-bold text-[#60a5fa]">
                    PHASE {selectedMilestone.step} • {selectedMilestone.period}:{' '}
                  </span>
                  <span className="text-slate-300">{selectedMilestone.detail}</span>
                </div>
              </div>
            </div>

            {/* Procurement & Indent Tracker (Progress Bars matching reference) */}
            <div className="space-y-3 border-t border-[#172554] pt-4">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
                PROCUREMENT & INDENT TRACKER
              </h2>

              <div className="space-y-2.5">
                {project.procurementTracks.map((track) => (
                  <div
                    key={track.id}
                    className="rounded-xl border border-[#172554] bg-[#070b16] p-3.5 transition hover:border-[#2563eb]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-white">{track.title}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{track.subtitle}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#1e3a8a] bg-[#0f172a] px-2.5 py-0.5 font-mono text-[10px] text-slate-200">
                        {track.badge}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#111c33]">
                        <div
                          className="h-full rounded-full bg-white transition-all duration-500"
                          style={{ width: `${track.percent}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10px] font-semibold text-slate-300">
                        {track.percent}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================================================================
              RIGHT COLUMN (3 cols): 2x2 DOCUMENT VAULT + CONTACT PILLS
             ================================================================ */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#172554] bg-[#0a0f1d]/95 p-5 lg:col-span-3">
            <div>
              <h2 className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
                DOCUMENT VAULT
              </h2>

              {/* 2x2 Document Cards Grid (Matches Reference Right Panel) */}
              <div className="grid grid-cols-2 gap-3">
                {project.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="group flex flex-col items-center justify-between rounded-xl border border-[#172554] bg-[#070b16] p-3.5 text-center transition hover:border-[#3b82f6]"
                  >
                    <div className="flex w-full items-start justify-between">
                      <span className="w-4" />
                      <div className="flex h-10 w-9 items-center justify-center rounded-lg border border-[#1e3a8a] bg-[#0f172a] font-mono text-[9px] font-bold text-white">
                        PDF
                      </div>
                      <a
                        href={doc.fileUrl}
                        download={doc.fileName}
                        onClick={() => triggerToast(`Downloading ${doc.fileName}...`)}
                        className="text-slate-400 transition hover:text-white"
                        title={`Download ${doc.fileName}`}
                      >
                        <Download className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => triggerToast(`Opening ${doc.fileName}...`)}
                      className="mt-3 block"
                    >
                      <p className="text-[11px] font-bold text-white group-hover:text-[#60a5fa]">
                        {doc.code}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-slate-400">
                        {doc.subtitle}
                      </p>
                    </a>

                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => triggerToast(`Opening ${doc.fileName}...`)}
                      className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#1e3a8a] bg-[#0f172a] px-3 py-0.5 font-mono text-[10px] font-medium text-white transition hover:border-white"
                    >
                      <span>{doc.status}</span>
                      <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Support & PIC Pills (Matches Reference Footer Pills) */}
            <div className="space-y-2 border-t border-[#172554] pt-4">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={project.picAtras.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#172554] bg-[#070b16] px-2.5 py-2 text-[11px] font-medium text-slate-200 transition hover:border-[#3b82f6] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#60a5fa]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={project.picAtras.meetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#172554] bg-[#070b16] px-2.5 py-2 text-[11px] font-medium text-slate-200 transition hover:border-[#3b82f6] hover:text-white"
                >
                  <Video className="h-3.5 w-3.5 text-[#60a5fa]" />
                  <span>Google Meet</span>
                </a>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#172554] bg-[#070b16] px-3 py-2 text-[11px]">
                <div className="flex items-center gap-2 text-slate-300">
                  <User className="h-3.5 w-3.5 text-[#60a5fa]" />
                  <span>Atras PM: <strong className="text-white">{project.picAtras.lead}</strong></span>
                </div>
                <span className="font-mono text-[9px] text-slate-400">SCBD • 25F</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[#1e3a8a] bg-[#0a0f1d]/95 px-4 py-3 text-xs font-medium text-white shadow-2xl backdrop-blur">
          <FileText className="h-4 w-4 text-[#60a5fa]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
