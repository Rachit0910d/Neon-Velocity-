import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Trophy,
  Wallet,
  Key,
  Bell,
  Users,
  Shield,
  Save,
  RotateCcw,
  Upload,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  ExternalLink,
  Zap,
  AlertCircle,
  Clock,
  Globe,
  Mail,
  Lock,
  DollarSign,
  Smartphone,
  MessageSquare,
  ChevronRight,
  ArrowLeft,
  X,
  RefreshCw,
  Check,
  Radio,
  Sliders,
  Sparkles
} from "lucide-react";
import bg from "../assets/screen1.png";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const GLASS = {
  background: "rgba(10,12,26,0.78)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.08)",
};

const GLASS_CARD = {
  background: "rgba(18,22,45,0.55)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.06)",
};

const PURPLE = "#8b5cf6";
const CYAN = "#06b6d4";
const GREEN = "#22c55e";
const AMBER = "#f59e0b";
const RED = "#ef4444";

// ─── Initial Mock Data ────────────────────────────────────────────────────────
const INITIAL_SETTINGS = {
  profile: {
    orgName: "NEXUS ESPORTS LABS",
    tagline: "Premier Competitive Esports Circuit & Tournament Hosts",
    supportEmail: "support@nexusesports.gg",
    website: "https://nexusesports.gg",
    country: "United States",
    timezone: "UTC-05:00 (EST - Eastern Time)",
    currency: "USD ($)",
    bio: "Hosting high-stakes competitive tournaments for Valorant, BGMI, CS2, and Rocket League across NA & EU regions.",
    logoUrl: "https://cdn.vectorstock.com/i/1000v/32/38/esports-logo-with-eagle-head-vector-27923238.jpg",
    bannerUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    games: ["Valorant", "BGMI", "CS2", "Rocket League", "Apex Legends"]
  },
  rules: {
    defaultFormat: "Single Elimination",
    checkInWindow: "30 Minutes",
    autoDisqualifyMinutes: 15,
    maxRosterSize: 5,
    allowSubstitutes: true,
    requireScreenshotProof: true,
    mandatoryAntiCheat: true,
    spectatorDelayMinutes: 3,
    disputeGracePeriodHours: 24,
    autoDisqualifyNoShow: true
  },
  payouts: {
    payoutProvider: "Stripe Connect",
    organizerFeePercent: 5.0,
    autoDisburseWinners: true,
    minPayoutThreshold: 50,
    taxId: "TAX-9982-US-EXEMPT",
    connectedAccount: "acct_1NvX99EsportsPrt",
    payoutMethodStatus: "Active & Verified"
  },
  security: {
    twoFactorEnabled: true,
    apiKey: "nv_live_89f920194821049281a029384",
    webhookSecret: "whsec_9918239012389102938401",
    discordWebhookUrl: "https://discord.com/api/webhooks/129381029/abcxyz_nv_events",
    twitchChannel: "nexusesports_live",
    autoEmbedStream: true,
    sessionTimeoutMinutes: 60
  },
  notifications: {
    emailOnRegistration: true,
    discordMatchDisputeAlert: true,
    smsPayoutAlert: false,
    dailyFinancialDigest: true,
    weeklyAnalyticsReport: true,
    soundAlerts: true
  }
};

const STAFF_MEMBERS = [
  {
    id: 1,
    name: "Alex Vance",
    email: "alex@nexusesports.gg",
    role: "Owner / Master Admin",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    lastActive: "2 mins ago"
  },
  {
    id: 2,
    name: "Elena Rostova",
    email: "elena@nexusesports.gg",
    role: "Tournament Director",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    lastActive: "1 hour ago"
  },
  {
    id: 3,
    name: "Marcus Brody",
    email: "marcus@nexusesports.gg",
    role: "Head Referee",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    lastActive: "Yesterday"
  },
  {
    id: 4,
    name: "Sarah Chen",
    email: "sarah@nexusesports.gg",
    role: "Financial Auditor",
    status: "Away",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    lastActive: "3 days ago"
  }
];

// ─── Custom Toggle Switch Component ───────────────────────────────────────────
const ToggleSwitch = ({ enabled, onChange, label, description }) => (
  <div className="flex items-center justify-between p-4 rounded-xl transition-all" style={GLASS_CARD}>
    <div className="space-y-0.5 pr-4">
      <p className="text-sm font-semibold text-white" style={{ fontFamily: "Rajdhani, sans-serif", letterSpacing: "0.02em" }}>
        {label}
      </p>
      {description && <p className="text-xs text-white/50">{description}</p>}
    </div>
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none ${
        enabled ? "bg-purple-600 shadow-[0_0_12px_rgba(139,92,246,0.6)]" : "bg-white/10"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-300 ease-in-out ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const OrganizerSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [staff, setStaff] = useState(STAFF_MEMBERS);
  const [isDirty, setIsDirty] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Modals state
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: "", email: "", role: "Tournament Referee" });
  const [isRegenerateKeyOpen, setIsRegenerateKeyOpen] = useState(false);

  const showToast = (msg, type = "success") => {
    setToastMessage({ text: msg, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  const updateSetting = (section, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
    setIsDirty(true);
  };

  const handleSave = () => {
    setIsDirty(false);
    showToast("Settings successfully saved and updated live!", "success");
  };

  const handleReset = () => {
    setSettings(INITIAL_SETTINGS);
    setIsDirty(false);
    showToast("Settings restored to defaults", "info");
  };

  const handleAddStaffSubmit = (e) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.email) return;
    const added = {
      id: Date.now(),
      name: newStaff.name,
      email: newStaff.email,
      role: newStaff.role,
      status: "Invited",
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${newStaff.name}`,
      lastActive: "Never"
    };
    setStaff((prev) => [...prev, added]);
    setNewStaff({ name: "", email: "", role: "Tournament Referee" });
    setIsAddStaffOpen(false);
    showToast(`Invitation sent to ${newStaff.email}`, "success");
  };

  const handleRemoveStaff = (id) => {
    setStaff((prev) => prev.filter((item) => item.id !== id));
    showToast("Staff member removed", "info");
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard!`, "success");
  };

  const generateNewKey = () => {
    const newKey = "nv_live_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    updateSetting("security", "apiKey", newKey);
    setIsRegenerateKeyOpen(false);
    showToast("New API Key generated successfully!", "success");
  };

  const TABS = [
    { id: "profile", label: "Organization Profile", icon: Building2, color: PURPLE },
    { id: "rules", label: "Match & Tournament Defaults", icon: Trophy, color: CYAN },
    { id: "payouts", label: "Payouts & Financials", icon: Wallet, color: GREEN },
    { id: "security", label: "Security & API Keys", icon: Key, color: AMBER },
    { id: "notifications", label: "Notification Channels", icon: Bell, color: "#ec4899" },
    { id: "staff", label: "Staff & RBAC", icon: Users, color: "#6366f1" }
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8 pb-12 pt-6 min-h-screen relative text-white">
      {/* Dynamic Background Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          alt="Background"
          className="w-screen h-screen object-cover opacity-40 mix-blend-luminosity"
          src={bg}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#060713] via-[#090b1e]/90 to-[#050512]" />
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div
            className="flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl border border-white/10"
            style={{
              background: toastMessage.type === "success" ? "rgba(16,185,129,0.9)" : "rgba(59,130,246,0.9)",
              color: "#fff",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
            }}
          >
            {toastMessage.type === "success" ? <CheckCircle2 className="size-5 shrink-0" /> : <AlertCircle className="size-5 shrink-0" />}
            <span className="text-sm font-semibold" style={{ fontFamily: "Rajdhani, sans-serif" }}>
              {toastMessage.text}
            </span>
          </div>
        </div>
      )}

      {/* Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto space-y-8">

        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl" style={GLASS}>
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <Link
                to="/organizer-dashboard"
                className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                title="Back to Dashboard"
              >
                <ArrowLeft className="size-5" />
              </Link>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide" style={{ fontFamily: "Metrophobic" }}>
                ORGANIZER SETTINGS
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1.5">
                <Zap className="size-3 text-purple-400" /> CONSOLE v2.4
              </span>
            </div>
            <p className="text-sm text-white/50 pl-11" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              Manage brand profile, tournament rules, payout gateways, API keys, and staff roles.
            </p>
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            {isDirty && (
              <span className="text-xs text-amber-400 font-mono flex items-center gap-1.5 animate-pulse mr-2">
                <AlertCircle className="size-4" /> Unsaved changes
              </span>
            )}
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white/70 hover:text-white border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              <RotateCcw className="size-4" /> Discard
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-black bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400 hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)]"
              style={{ fontFamily: "Rajdhani, sans-serif", letterSpacing: "0.04em" }}
            >
              <Save className="size-4 text-black" /> Save Changes
            </button>
          </div>
        </div>

        {/* Main Grid: Tabs Sidebar + Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Navigation Sidebar Tabs */}
          <div className="lg:col-span-3 space-y-2">
            <div className="p-3 rounded-2xl space-y-1.5" style={GLASS}>
              <p className="text-xs font-mono text-white/40 px-3 py-2 uppercase tracking-wider">
                Settings Navigation
              </p>
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 text-left ${
                      active
                        ? "bg-white/10 text-white border border-white/15 shadow-lg"
                        : "text-white/60 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                    style={{ fontFamily: "Rajdhani, sans-serif", letterSpacing: "0.02em" }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="size-8 rounded-lg flex items-center justify-center border"
                        style={{
                          background: active ? `${tab.color}30` : "rgba(255,255,255,0.03)",
                          borderColor: active ? tab.color : "rgba(255,255,255,0.08)",
                          color: active ? tab.color : "#94a3b8"
                        }}
                      >
                        <Icon className="size-4" />
                      </div>
                      <span>{tab.label}</span>
                    </div>
                    {active && <ChevronRight className="size-4 text-white/80" />}
                  </button>
                );
              })}
            </div>

            {/* Quick Status Card */}
            <div className="p-5 rounded-2xl space-y-3" style={GLASS_CARD}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-white/50">PLATFORM STATUS</span>
                <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-white/60">Payout Gateway:</span>
                  <span className="text-emerald-400 font-bold">ACTIVE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">2FA Security:</span>
                  <span className="text-purple-400 font-bold">ENABLED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Discord Bot:</span>
                  <span className="text-cyan-400 font-bold">CONNECTED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Content Display Area */}
          <div className="lg:col-span-9">
            <div className="p-6 sm:p-8 rounded-2xl space-y-8" style={GLASS}>

              {/* ──────────────── TAB 1: ORGANIZATION PROFILE ──────────────── */}
              {activeTab === "profile" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2" style={{ fontFamily: "Metrophobic" }}>
                      <Building2 className="size-5 text-purple-400" /> Organization Branding & Details
                    </h2>
                    <p className="text-xs text-white/50 mt-1 font-mono">
                      This information will be displayed on tournament pages, winner certificates, and live leaderboard footers.
                    </p>
                  </div>

                  {/* Logo & Banner Preview Card */}
                  <div className="p-6 rounded-2xl relative overflow-hidden space-y-4" style={GLASS_CARD}>
                    <label className="text-xs font-mono text-white/60 uppercase tracking-wider block">
                      Brand Visual Assets
                    </label>

                    <div className="relative h-32 rounded-xl overflow-hidden border border-white/10">
                      <img
                        src={settings.profile.bannerUrl}
                        alt="Banner Preview"
                        className="w-full h-full object-cover opacity-60"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                      <button className="absolute top-3 right-3 px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center gap-1.5 backdrop-blur-md transition-all">
                        <Upload className="size-3.5" /> Change Banner
                      </button>

                      <div className="absolute bottom-3 left-4 flex items-end gap-3">
                        <div className="relative size-16 rounded-xl overflow-hidden border-2 border-purple-500 bg-black/80 shrink-0">
                          <img
                            src={settings.profile.logoUrl}
                            alt="Logo Preview"
                            className="w-full h-full object-contain p-1"
                          />
                        </div>
                        <div>
                          <p className="text-base font-bold text-white" style={{ fontFamily: "Metrophobic" }}>
                            {settings.profile.orgName || "Organization Name"}
                          </p>
                          <p className="text-xs text-white/60 font-mono">{settings.profile.supportEmail}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600/30 border border-purple-500/50 hover:bg-purple-600/50 text-purple-200 flex items-center gap-2 transition-all">
                        <Upload className="size-4" /> Upload New Logo
                      </button>
                      <button
                        onClick={() => copyToClipboard(settings.profile.website, "Public Profile Link")}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 flex items-center gap-2 transition-all"
                      >
                        <ExternalLink className="size-4" /> Copy Public Profile Link
                      </button>
                    </div>
                  </div>

                  {/* Form Inputs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">ORGANIZATION NAME</label>
                      <input
                        type="text"
                        value={settings.profile.orgName}
                        onChange={(e) => updateSetting("profile", "orgName", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">SUPPORT EMAIL</label>
                      <input
                        type="email"
                        value={settings.profile.supportEmail}
                        onChange={(e) => updateSetting("profile", "supportEmail", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">OFFICIAL WEBSITE</label>
                      <input
                        type="text"
                        value={settings.profile.website}
                        onChange={(e) => updateSetting("profile", "website", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">TIMEZONE</label>
                      <select
                        value={settings.profile.timezone}
                        onChange={(e) => updateSetting("profile", "timezone", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#0d1024] border border-white/10 focus:border-purple-500 focus:outline-none text-sm text-white font-medium transition-all"
                      >
                        <option value="UTC-05:00 (EST - Eastern Time)">UTC-05:00 (EST - Eastern Time)</option>
                        <option value="UTC+00:00 (GMT / London)">UTC+00:00 (GMT / London)</option>
                        <option value="UTC+05:30 (IST - New Delhi)">UTC+05:30 (IST - New Delhi)</option>
                        <option value="UTC+08:00 (SGT - Singapore)">UTC+08:00 (SGT - Singapore)</option>
                      </select>
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <label className="text-xs font-mono text-white/70">ORGANIZATION TAGLINE</label>
                      <input
                        type="text"
                        value={settings.profile.tagline}
                        onChange={(e) => updateSetting("profile", "tagline", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <label className="text-xs font-mono text-white/70">ORGANIZATION BIO / DESCRIPTION</label>
                      <textarea
                        rows={3}
                        value={settings.profile.bio}
                        onChange={(e) => updateSetting("profile", "bio", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none text-sm text-white font-medium transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ──────────────── TAB 2: MATCH & TOURNAMENT DEFAULTS ──────────────── */}
              {activeTab === "rules" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2" style={{ fontFamily: "Metrophobic" }}>
                      <Trophy className="size-5 text-cyan-400" /> Match & Competition Defaults
                    </h2>
                    <p className="text-xs text-white/50 mt-1 font-mono">
                      Preset configurations applied whenever you initialize new tournament bracket matches.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">DEFAULT BRACKET FORMAT</label>
                      <select
                        value={settings.rules.defaultFormat}
                        onChange={(e) => updateSetting("rules", "defaultFormat", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#0d1024] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white font-medium transition-all"
                      >
                        <option value="Single Elimination">Single Elimination</option>
                        <option value="Double Elimination">Double Elimination</option>
                        <option value="Swiss System">Swiss System</option>
                        <option value="Round Robin">Round Robin</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">CHECK-IN WINDOW</label>
                      <select
                        value={settings.rules.checkInWindow}
                        onChange={(e) => updateSetting("rules", "checkInWindow", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#0d1024] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white font-medium transition-all"
                      >
                        <option value="15 Minutes">15 Minutes Before Start</option>
                        <option value="30 Minutes">30 Minutes Before Start</option>
                        <option value="60 Minutes">60 Minutes Before Start</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">AUTO-DISQUALIFICATION TIMER (MINUTES)</label>
                      <input
                        type="number"
                        value={settings.rules.autoDisqualifyMinutes}
                        onChange={(e) => updateSetting("rules", "autoDisqualifyMinutes", parseInt(e.target.value) || 10)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">SPECTATOR STREAM DELAY (MINUTES)</label>
                      <input
                        type="number"
                        value={settings.rules.spectatorDelayMinutes}
                        onChange={(e) => updateSetting("rules", "spectatorDelayMinutes", parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>
                  </div>

                  {/* Toggle Rules Section */}
                  <div className="space-y-4">
                    <p className="text-xs font-mono text-white/60 uppercase tracking-wider">
                      Fair Play & Integrity Controls
                    </p>

                    <div className="grid grid-cols-1 gap-4">
                      <ToggleSwitch
                        label="Require Match Victory Screenshot Proof"
                        description="Team captains must submit screenshot verification to complete match outcome."
                        enabled={settings.rules.requireScreenshotProof}
                        onChange={(val) => updateSetting("rules", "requireScreenshotProof", val)}
                      />

                      <ToggleSwitch
                        label="Mandatory Anti-Cheat Execution"
                        description="Enforces background anti-cheat validation prior to lobby launch."
                        enabled={settings.rules.mandatoryAntiCheat}
                        onChange={(val) => updateSetting("rules", "mandatoryAntiCheat", val)}
                      />

                      <ToggleSwitch
                        label="Auto-Disqualify on No-Show"
                        description="Automatically award match win to present team after timeout countdown expires."
                        enabled={settings.rules.autoDisqualifyNoShow}
                        onChange={(val) => updateSetting("rules", "autoDisqualifyNoShow", val)}
                      />

                      <ToggleSwitch
                        label="Allow Roster Substitutes Mid-Tournament"
                        description="Permits teams to register emergency bench players between rounds."
                        enabled={settings.rules.allowSubstitutes}
                        onChange={(val) => updateSetting("rules", "allowSubstitutes", val)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ──────────────── TAB 3: PAYOUTS & FINANCIALS ──────────────── */}
              {activeTab === "payouts" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2" style={{ fontFamily: "Metrophobic" }}>
                      <Wallet className="size-5 text-emerald-400" /> Payout Gateways & Revenue Splits
                    </h2>
                    <p className="text-xs text-white/50 mt-1 font-mono">
                      Configure payout destinations for winning teams, fee structures, and merchant accounts.
                    </p>
                  </div>

                  {/* Gateway Provider Selection Cards */}
                  <div className="space-y-3">
                    <label className="text-xs font-mono text-white/70 uppercase">PRIMARY PAYOUT GATEWAY</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { id: "Stripe Connect", name: "Stripe Connect", status: "Connected & Live", color: "#6366f1" },
                        { id: "PayPal Payouts", name: "PayPal Business", status: "Ready to Connect", color: "#3b82f6" },
                        { id: "Crypto USDT", name: "Crypto USDT (Web3)", status: "Configured", color: "#10b981" }
                      ].map((provider) => {
                        const selected = settings.payouts.payoutProvider === provider.id;
                        return (
                          <div
                            key={provider.id}
                            onClick={() => updateSetting("payouts", "payoutProvider", provider.id)}
                            className={`p-4 rounded-xl cursor-pointer transition-all border flex flex-col justify-between h-28 ${
                              selected
                                ? "bg-emerald-500/10 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                                : "bg-white/5 border-white/10 hover:border-white/20"
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-sm font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                                {provider.name}
                              </span>
                              {selected && <CheckCircle2 className="size-5 text-emerald-400" />}
                            </div>
                            <span className="text-xs font-mono text-white/60">{provider.status}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Financial Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">ORGANIZER PLATFORM FEE (%)</label>
                      <input
                        type="number"
                        step="0.5"
                        value={settings.payouts.organizerFeePercent}
                        onChange={(e) => updateSetting("payouts", "organizerFeePercent", parseFloat(e.target.value) || 0)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-emerald-400 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">MINIMUM DISBURSEMENT THRESHOLD ($)</label>
                      <input
                        type="number"
                        value={settings.payouts.minPayoutThreshold}
                        onChange={(e) => updateSetting("payouts", "minPayoutThreshold", parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-emerald-400 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">CONNECTED MERCHANT ACCOUNT ID</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          readOnly
                          value={settings.payouts.connectedAccount}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white/80 font-mono transition-all"
                        />
                        <button
                          onClick={() => copyToClipboard(settings.payouts.connectedAccount, "Merchant ID")}
                          className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                        >
                          <Copy className="size-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-white/70">TAX IDENTIFIER / EIN</label>
                      <input
                        type="text"
                        value={settings.payouts.taxId}
                        onChange={(e) => updateSetting("payouts", "taxId", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-emerald-400 focus:outline-none text-sm text-white font-medium transition-all"
                      />
                    </div>
                  </div>

                  <ToggleSwitch
                    label="Automated Prize Distribution to Winners"
                    description="Instantly credit winning teams' wallets upon match referee verification."
                    enabled={settings.payouts.autoDisburseWinners}
                    onChange={(val) => updateSetting("payouts", "autoDisburseWinners", val)}
                  />
                </div>
              )}

              {/* ──────────────── TAB 4: SECURITY & API KEYS ──────────────── */}
              {activeTab === "security" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2" style={{ fontFamily: "Metrophobic" }}>
                      <Key className="size-5 text-amber-400" /> Security, API Keys & Webhooks
                    </h2>
                    <p className="text-xs text-white/50 mt-1 font-mono">
                      Manage secret API access tokens, 2FA settings, and external bot integrations.
                    </p>
                  </div>

                  {/* 2FA Status Box */}
                  <div className="p-5 rounded-2xl flex items-center justify-between border border-amber-500/30 bg-amber-500/10">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Shield className="size-5 text-amber-400" />
                        <span className="text-sm font-bold text-white" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                          Two-Factor Authentication (2FA)
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/20 text-emerald-300">
                          PROTECTED
                        </span>
                      </div>
                      <p className="text-xs text-white/60">
                        Authenticator app (TOTP) is required for high-privilege administrative actions.
                      </p>
                    </div>
                    <button
                      onClick={() => showToast("2FA re-configuration wizard opened", "info")}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition-all"
                    >
                      Re-Configure 2FA
                    </button>
                  </div>

                  {/* API Key Management */}
                  <div className="space-y-4">
                    <p className="text-xs font-mono text-white/60 uppercase tracking-wider">
                      Live Secret API Keys
                    </p>

                    <div className="p-4 rounded-xl space-y-3" style={GLASS_CARD}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-white/70">ORGANIZER SECRET KEY</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="p-1.5 rounded text-white/60 hover:text-white"
                          >
                            {showApiKey ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                          </button>
                          <button
                            onClick={() => copyToClipboard(settings.security.apiKey, "API Key")}
                            className="p-1.5 rounded text-white/60 hover:text-white"
                          >
                            <Copy className="size-4" />
                          </button>
                        </div>
                      </div>
                      <input
                        type={showApiKey ? "text" : "password"}
                        readOnly
                        value={settings.security.apiKey}
                        className="w-full px-4 py-2.5 rounded-lg bg-black/50 border border-white/10 font-mono text-xs text-amber-300"
                      />
                      <div className="flex justify-between items-center pt-1">
                        <span className="text-xs text-white/40 font-mono">Full admin permissions</span>
                        <button
                          onClick={() => setIsRegenerateKeyOpen(true)}
                          className="text-xs text-amber-400 hover:text-amber-300 font-mono underline"
                        >
                          Regenerate Key
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Discord Webhook Integration */}
                  <div className="space-y-4">
                    <p className="text-xs font-mono text-white/60 uppercase tracking-wider">
                      Discord Match Webhook
                    </p>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={settings.security.discordWebhookUrl}
                        onChange={(e) => updateSetting("security", "discordWebhookUrl", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-400 focus:outline-none text-sm text-white font-mono transition-all"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => showToast("Discord webhook test payload sent!", "success")}
                          className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-all"
                        >
                          <Zap className="size-3.5 text-amber-400" /> Send Test Webhook
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ──────────────── TAB 5: NOTIFICATION CHANNELS ──────────────── */}
              {activeTab === "notifications" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2" style={{ fontFamily: "Metrophobic" }}>
                      <Bell className="size-5 text-pink-400" /> Alert & Notification Channels
                    </h2>
                    <p className="text-xs text-white/50 mt-1 font-mono">
                      Choose which events trigger real-time alerts via Email, Discord, or SMS.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <ToggleSwitch
                      label="Email Alert on New Team Registration"
                      description="Receive instant notifications whenever a new roster registers for an active tournament."
                      enabled={settings.notifications.emailOnRegistration}
                      onChange={(val) => updateSetting("notifications", "emailOnRegistration", val)}
                    />

                    <ToggleSwitch
                      label="Discord Alert on Match Dispute Flag"
                      description="Push immediate high-priority alerts to moderator Discord channel when players flag match conflicts."
                      enabled={settings.notifications.discordMatchDisputeAlert}
                      onChange={(val) => updateSetting("notifications", "discordMatchDisputeAlert", val)}
                    />

                    <ToggleSwitch
                      label="SMS Alert on High-Value Prize Payouts"
                      description="Require SMS approval notice for single payouts exceeding $1,000.00."
                      enabled={settings.notifications.smsPayoutAlert}
                      onChange={(val) => updateSetting("notifications", "smsPayoutAlert", val)}
                    />

                    <ToggleSwitch
                      label="Daily Financial Performance Digest"
                      description="Receive end-of-day summary of net revenue, entry fee totals, and payout totals."
                      enabled={settings.notifications.dailyFinancialDigest}
                      onChange={(val) => updateSetting("notifications", "dailyFinancialDigest", val)}
                    />

                    <ToggleSwitch
                      label="In-Browser Cyberpunk Audio Cues"
                      description="Play sound effects for match lobby status changes and spectator alerts."
                      enabled={settings.notifications.soundAlerts}
                      onChange={(val) => updateSetting("notifications", "soundAlerts", val)}
                    />
                  </div>
                </div>
              )}

              {/* ──────────────── TAB 6: STAFF & ACCESS CONTROL ──────────────── */}
              {activeTab === "staff" && (
                <div className="space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-white flex items-center gap-2" style={{ fontFamily: "Metrophobic" }}>
                        <Users className="size-5 text-indigo-400" /> Staff & Role-Based Access Control
                      </h2>
                      <p className="text-xs text-white/50 mt-1 font-mono">
                        Manage co-organizers, referees, and auditors with customized permissions.
                      </p>
                    </div>

                    <button
                      onClick={() => setIsAddStaffOpen(true)}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-2 transition-all self-start sm:self-auto shadow-lg"
                      style={{ fontFamily: "Rajdhani, sans-serif" }}
                    >
                      <Plus className="size-4" /> Add Staff Member
                    </button>
                  </div>

                  {/* Staff Table */}
                  <div className="overflow-x-auto rounded-xl border border-white/10" style={GLASS_CARD}>
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-xs font-mono text-white/50 bg-white/5">
                          <th className="p-4">STAFF MEMBER</th>
                          <th className="p-4">ROLE</th>
                          <th className="p-4">STATUS</th>
                          <th className="p-4">LAST ACTIVE</th>
                          <th className="p-4 text-right">ACTION</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-sm">
                        {staff.map((member) => (
                          <tr key={member.id} className="hover:bg-white/5 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={member.avatar}
                                  alt={member.name}
                                  className="size-9 rounded-full object-cover border border-white/20"
                                />
                                <div>
                                  <p className="font-semibold text-white">{member.name}</p>
                                  <p className="text-xs text-white/40 font-mono">{member.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4 font-mono text-xs text-indigo-300">{member.role}</td>
                            <td className="p-4">
                              <span
                                className={`px-2.5 py-1 rounded-full text-xs font-mono ${
                                  member.status === "Active"
                                    ? "bg-emerald-500/20 text-emerald-300"
                                    : "bg-amber-500/20 text-amber-300"
                                }`}
                              >
                                {member.status}
                              </span>
                            </td>
                            <td className="p-4 font-mono text-xs text-white/50">{member.lastActive}</td>
                            <td className="p-4 text-right">
                              {member.role.includes("Owner") ? (
                                <span className="text-xs font-mono text-white/30">Owner</span>
                              ) : (
                                <button
                                  onClick={() => handleRemoveStaff(member.id)}
                                  className="p-2 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                                  title="Remove Member"
                                >
                                  <Trash2 className="size-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* Modal: Add Staff Member */}
      {isAddStaffOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-2xl space-y-6" style={GLASS}>
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2" style={{ fontFamily: "Metrophobic" }}>
                <Users className="size-5 text-indigo-400" /> Invite Staff Member
              </h3>
              <button onClick={() => setIsAddStaffOpen(false)} className="text-white/60 hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleAddStaffSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-mono text-white/70">FULL NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jordan Miller"
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none text-sm text-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-white/70">EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  placeholder="jordan@esports.gg"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none text-sm text-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-white/70">ROLE ASSIGNMENT</label>
                <select
                  value={newStaff.role}
                  onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0d1024] border border-white/10 focus:border-indigo-500 focus:outline-none text-sm text-white"
                >
                  <option value="Tournament Director">Tournament Director</option>
                  <option value="Tournament Referee">Match Referee</option>
                  <option value="Financial Auditor">Financial Auditor</option>
                  <option value="Support Moderator">Support Moderator</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddStaffOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white/60 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Regenerate API Key Warning */}
      {isRegenerateKeyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-2xl space-y-6" style={GLASS}>
            <div className="flex items-center gap-3 text-amber-400">
              <AlertCircle className="size-6 shrink-0" />
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: "Metrophobic" }}>
                Regenerate API Key?
              </h3>
            </div>
            <p className="text-xs text-white/70 font-mono leading-relaxed">
              Warning: Generating a new key will immediately revoke the current key. Any active Discord bots, custom integrations, or score-reporting scripts will stop working until updated.
            </p>

            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setIsRegenerateKeyOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white/60 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={generateNewKey}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-black"
              >
                Yes, Regenerate Key
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default OrganizerSettings;
